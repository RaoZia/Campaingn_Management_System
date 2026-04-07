const db = require("../configs/db");
const TABLE_NAMES = require("../constants/tableNames");
const { ERROR } = require("../constants/messages");
const { generateUUID, uuidTextToBin } = require("../utils/uuid");

class customerService {
  // ************************** Check Function for Latitude, longitude, radius **********************
  locationCheck(latitude, longitude, radius) {
    if (!latitude || !longitude || !radius) {
      return {
        valid: false,
        message: ERROR.LATITUDE_REQUIRED,
      };
    }
    if (latitude < -90 || latitude > 90) {
      return { valid: false, message: ERROR.LATITUDE_LIMIT };
    }

    if (longitude < -180 || longitude > 180) {
      return {
        valid: false,
        message: ERROR.LONGITUDE_LIMIT,
      };
    }

    if (radius < 100) {
      return { valid: false, message: ERROR.RADIUS_LIMIT };
    }

    return { valid: true };
  }
  // ************************** Chack Function for Email  **********************
  async EmailCheck(email) {
    const sql = `SELECT * FROM ${TABLE_NAMES.CUSTOMERS} WHERE customer_email=? AND status=1`;
    const [result] = await db.query(sql, [email]);
    return result.length > 0;
  }
  // ########################## FUNCTION TO ADD CUSTOMER ######################################
  async addCustomer(customerModel) {
    const locChk = this.locationCheck(
      customerModel.latitude,
      customerModel.longitude,
      customerModel.radius
    );
    if (!locChk.valid) {
      throw new Error(locChk.message);
    }
    const custUUID = generateUUID();
    const sql = `
      INSERT INTO ${TABLE_NAMES.CUSTOMERS}
      (customer_id,customer_name, customer_email, customer_contact,added_by)
      VALUES (?,?, ?, ?,?)
    `;
    let [insertResult] = await db.query(sql, [
      custUUID.uuid_bin,
      customerModel.customerName,
      customerModel.customerEmail,
      customerModel.customerContact,
      customerModel.added_by,
    ]);

    const locUUID = generateUUID();
    // ########################## QUERY TO ADD CUSTOMER LOCATION IN tbl_customer_locaitons ######################################
    const insertLocation = `INSERT INTO ${TABLE_NAMES.CUSTOMER_LOCATION}  (customer_location_id,customer_id, location_name, latitude, longitude, radius,added_by)
                            VALUES (?,?, ?, ?, ?, ?,?)`;
    const [custLocation] = await db.query(insertLocation, [
      locUUID.uuid_bin,
      custUUID.uuid_bin,
      customerModel.location_name,
      customerModel.latitude,
      customerModel.longitude,
      customerModel.radius,
      customerModel.added_by,
    ]);

    const customerLoc = `UPDATE ${TABLE_NAMES.CUSTOMERS} SET  customer_location_id=?
                         WHERE customer_id=?`;
    await db.query(customerLoc, [locUUID.uuid_bin, custUUID.uuid_bin]);
    return {
      customer_id: custUUID.uuid_text,
    };
  }
  // ########################## GET ALL CUSTOMERS ######################################
  async getAllCustomer() {
    const result = `SELECT c.customer_id_text,c.customer_name,c.customer_email,c.customer_contact,
    c1.customer_location_id_text, c1.location_name, c1.latitude, c1.longitude, c1.radius,
    u.user_id_text,u.user_name,u.user_email
    FROM ${TABLE_NAMES.CUSTOMERS} c
    LEFT JOIN ${TABLE_NAMES.CUSTOMER_LOCATION} c1
    ON c.customer_id = c1.customer_id 
    LEFT JOIN ${TABLE_NAMES.USERS} u
    ON c.added_by = u.user_id
    WHERE c.status = 1`;
    const [rows] = await db.execute(result);
    const obj = rows.map((rows) => ({
      customer_id_text: rows.customer_id_text,
      customer_name: rows.customer_name,
      customer_email: rows.customer_email,
      customer_contact: rows.customer_contact,
      scheduleDate: rows.scheduleDate,
      status: rows.status,
      location_name: rows.location_name,
      latitude: rows.latitude,
      longitude: rows.longitude,
      radius: rows.radius,
      created_at: rows.created_at,
      updated_at: rows.updated_at,
      AddedBy: {
        user_id: rows.user_id_text,
        user_name: rows.user_name,
        user_email: rows.user_email,
      },
    }));
    return obj;
  }

  // ########################## GET CUSTOMER BY ID ######################################
  async customerById(id) {
    const UUID_REGEX =
      /^[0-9A-Fa-f]{8}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{12}$/;

    if (!id || !UUID_REGEX.test(id)) {
      return { Message: ERROR.INVALID_CUSTOMERID };
    }
    const uuid = uuidTextToBin(id);
    const sql = `SELECT c.customer_id_text, c.customer_name,c.customer_email, c.customer_contact ,
    c1.location_name, c1.latitude, c1.longitude, c1.radius,
    u.user_id_text,u.user_name,u.user_email
    FROM ${TABLE_NAMES.CUSTOMERS} c
    LEFT JOIN ${TABLE_NAMES.CUSTOMER_LOCATION} c1
    ON c.customer_id = c1.customer_id 
    LEFT JOIN ${TABLE_NAMES.USERS} u
    ON c.added_by = u.user_id
    WHERE c.customer_id = ? AND c.status = 1`;
    const [result] = await db.query(sql, [uuid]);
    const obj = result.map((result) => ({
      customer_id_text: result.customer_id_text,
      customer_name: result.customer_name,
      customer_email: result.customer_email,
      customer_contact: result.customer_contact,
      scheduleDate: result.scheduleDate,
      status: result.status,
      location_name: result.location_name,
      latitude: result.latitude,
      longitude: result.longitude,
      radius: result.radius,
      created_at: result.created_at,
      updated_at: result.updated_at,
      AddedBy: {
        user_id: result.user_id_text,
        user_name: result.user_name,
        user_email: result.user_email,
      },
    }));
    return obj;
  }
  // ########################## UPDATE CUSTOMER BY ID ######################################
  // ************************** Check Function for Latitude, longitude, radius **********************
  locationCheck(latitude, longitude, radius) {
    if (!latitude || !longitude || !radius) {
      return {
        valid: false,
        message: ERROR.LATITUDE_REQUIRED,
      };
    }
    if (latitude < -90 || latitude > 90) {
      return { valid: false, message: ERROR.LATITUDE_LIMIT };
    }

    if (longitude < -180 || longitude > 180) {
      return {
        valid: false,
        message: ERROR.LONGITUDE_LIMIT,
      };
    }

    if (radius < 100) {
      return { valid: false, message: ERROR.RADIUS_LIMIT };
    }

    return { valid: true };
  }
  // ************************** Function for update customerById  **********************
  async updateCustomerById(id, customerModel) {
    const locChk = this.locationCheck(
      customerModel.latitude,
      customerModel.longitude,
      customerModel.radius
    );
    if (!locChk.valid) {
      throw new Error(locChk.message);
    }
    const uuid = uuidTextToBin(id);
    const result = await db.query(
      `UPDATE ${TABLE_NAMES.CUSTOMERS} SET customer_name=?, customer_email=?, customer_contact=? WHERE customer_id=? AND status=1`,
      [
        customerModel.customerName,
        customerModel.customerEmail,
        customerModel.customerContact,
        uuid,
      ]
    );
    // ************************** Query for adding Latitude, longitude, radius in Customer_location **********************
    await db.query(
      `UPDATE ${TABLE_NAMES.CUSTOMER_LOCATION} SET location_name=?, latitude=?, longitude=?, radius=? WHERE customer_id=? AND status=1`,
      [
        customerModel.location_name,
        customerModel.latitude,
        customerModel.longitude,
        customerModel.radius,
        uuid,
      ]
    );
    return result;
  }
  // ########################## DELETE CUSTOMER BY ID ######################################
  async DeleteCustomerById(id) {
    const uuid = uuidTextToBin(id);
    const [result] = await db.query(
      `UPDATE ${TABLE_NAMES.CUSTOMERS} SET status=0 WHERE customer_id=? AND status=1`,
      [uuid]
    );
    return result;
  }
}

module.exports = new customerService();
