const db = require("../configs/db");
const TABLE_NAMES = require("../constants/tableNames");
const campaignModel = require("../models/campaignModel");
const { ERROR } = require("../constants/messages");
const { generateUUID, uuidTextToBin } = require("../utils/uuid");

class campaignService {
  // ########################## ADD NEW CAMPAIGN ######################################

  titleCheck(campTitle) {
    if (!campTitle) {
      return { valid: false, message: ERROR.TITLE };
    }
    if (campTitle.length < 3 || campTitle.length > 20) {
      return { valid: false, message: ERROR.TITLE_LENGTH };
    }
    const titleRegex = /^[A-Za-z0-9\s\-\_\.\,\!\?]+$/;

    if (!titleRegex.test(campTitle)) {
      return { valid: false, message: ERROR.SPECIAL_CHARACTER };
    }

    return { valid: true };
  }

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

  async addCamp(campaignModel) {
    const check = this.titleCheck(campaignModel.campTitle);
    const locChk = this.locationCheck(
      campaignModel.latitude,
      campaignModel.longitude,
      campaignModel.radius,
    );

    if (!check.valid) {
      throw new Error(check.message);
    }
    if (!locChk.valid) {
      throw new Error(locChk.message);
    }
    const campUUID = generateUUID();
    const campBinary = uuidTextToBin(campaignModel.campType);
    const sql = `INSERT INTO ${TABLE_NAMES.CAMPAIGNS} (camp_id, camp_title, camp_message, camp_type_id, scheduleDate, added_by)
    VALUES (?, ?, ?, ?, ?, ?)`;
    const [result] = await db.query(sql, [
      campUUID.uuid_bin,
      campaignModel.campTitle,
      campaignModel.campMessage,
      campBinary,
      campaignModel.scheduleDate,
      campaignModel.added_by,
    ]);
    const locUUID = generateUUID();
    const insertLocation = `INSERT INTO ${TABLE_NAMES.CAMPAIGNS_LOCATIONS}  (location_id,camp_id, location_name, latitude, longitude, radius, added_by)
                            VALUES (?,?, ?, ?, ?, ?, ?)`;
    await db.query(insertLocation, [
      locUUID.uuid_bin,
      campUUID.uuid_bin,
      campaignModel.location_name,
      campaignModel.latitude,
      campaignModel.longitude,
      campaignModel.radius,
      campaignModel.added_by,
    ]);

    // ########################## GET TOTAL CAMPAIGN ######################################
    const campResult = `SELECT * FROM ${TABLE_NAMES.CAMPAIGNS} WHERE status=1`;
    const total = campResult.length;
    const sent = total;
    const percentage = Math.round((sent / total) * 100);

    // ########################## INSERT INTO CAMPAIGN_LOGS ######################################
    const logUUID = generateUUID();
    const campLog = `
      INSERT INTO ${TABLE_NAMES.CAMPAIGN_LOGS}
      (camp_log_id,camp_id, total, sent, percentage,added_by)
      VALUES (?, ?, ?, ?, ?, ?)
    `;

    await db.query(campLog, [
      logUUID.uuid_bin,
      campUUID.uuid_bin,
      total,
      sent,
      percentage,
      campaignModel.added_by,
    ]);

    return {
      camp_id: campUUID.uuid_text,
    };
  }
  // ########################## GET ALL CAMPAIGNS ######################################
  async getAllCamp() {
    const sql = `SELECT
     c.camp_id_text,c.camp_title,c.camp_message,c.scheduleDate,c.status,c.created_at,c.updated_at,
     l.location_name, l.latitude, l.longitude, l.radius, ct.camp_type_id_text, ct.type_name, 
     u.user_id_text,u.user_name, u.user_email
     FROM ${TABLE_NAMES.CAMPAIGNS} c
     LEFT JOIN ${TABLE_NAMES.CAMPAIGNS_LOCATIONS} l
     ON c.camp_id = l.camp_id
     LEFT JOIN ${TABLE_NAMES.CAMPAIGN_TYPES} ct 
     ON c.camp_type_id = ct.camp_type_id
     LEFT JOIN ${TABLE_NAMES.USERS} u
     ON c.added_by = u.user_id
     WHERE c.status=1`;
    const [result] = await db.query(sql);

    const camp_type = result.map((result) => ({
      camp_id_text: result.camp_id_text,
      camp_title: result.camp_title,
      camp_message: result.camp_message,
      scheduleDate: result.scheduleDate,
      status: result.status,
      location_name: result.location_name,
      latitude: result.latitude,
      longitude: result.longitude,
      radius: result.radius,
      created_at: result.created_at,
      updated_at: result.updated_at,
      campType: {
        camp_type_id: result.camp_type_id_text,
        camp_type_name: result.type_name,
      },
      AddedBy: {
        user_id: result.user_id_text,
        user_name: result.user_name,
        user_email: result.user_email,
      },
    }));

    return camp_type;
  }
  // ########################## GET ALL CAMPAIGN TYPES ######################################
  async getCampType() {
    const sql = `SELECT camp_type_id_text, type_name FROM ${TABLE_NAMES.CAMPAIGN_TYPES}`;
    const [result] = await db.query(sql);
    return result;
  }

  // ########################## GET CAMPAIGN BY ID ######################################
  async getCampById(id) {
    const UUID_REGEX =
      /^[0-9A-Fa-f]{8}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{12}$/;

    if (!id || !UUID_REGEX.test(id)) {
      return { Message: ERROR.INVALID_CAMPID };
    }
    const uuid = uuidTextToBin(id);
    const sql = `SELECT 
      c.camp_id_text,c.camp_title,c.camp_message,
      c.scheduleDate,c.status,c.added_by,c.created_at,c.updated_at,
       l.location_name, l.latitude, l.longitude ,l.radius, ct.camp_type_id_text, ct.type_name,
       u.user_id_text,u.user_name, u.user_email
       FROM ${TABLE_NAMES.CAMPAIGNS} c 
       LEFT JOIN ${TABLE_NAMES.CAMPAIGNS_LOCATIONS} l 
       ON c.camp_id = l.camp_id
       LEFT JOIN ${TABLE_NAMES.CAMPAIGN_TYPES} ct
       ON c.camp_type_id = ct.camp_type_id
       LEFT JOIN ${TABLE_NAMES.USERS} u
       ON c.added_by = u.user_id
       WHERE c.camp_id = ? AND c.status=1`;
    const [result] = await db.query(sql, [uuid]);
    const Obj = result.map((result) => ({
      camp_id_text: result.camp_id_text,
      camp_title: result.camp_title,
      camp_message: result.camp_message,
      scheduleDate: result.scheduleDate,
      status: result.status,
      location_name: result.location_name,
      latitude: result.latitude,
      longitude: result.longitude,
      radius: result.radius,
      created_at: result.created_at,
      updated_at: result.updated_at,
      campType: {
        camp_type_id: result.camp_type_id_text,
        camp_type_name: result.type_name,
      },
      AddedBy: {
        user_id: result.user_id_text,
        user_name: result.user_name,
        user_email: result.user_email,
      },
    }));
    return Obj;
  }
  // ########################## UPDATE CAMP BY ID ######################################

  titleCheck(campTitle) {
    if (!campTitle) {
      return { valid: false, message: ERROR.TITLE };
    }
    if (campTitle.length < 3 || campTitle.length > 20) {
      return { valid: false, message: ERROR.TITLE_LENGTH };
    }
    const titleRegex = /^[A-Za-z0-9\s\-\_\.\,\!\?]+$/;

    if (!titleRegex.test(campTitle)) {
      return { valid: false, message: ERROR.SPECIAL_CHARACTER };
    }

    return { valid: true };
  }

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

  async updateCampById(id, campaignModel) {
    const check = await this.titleCheck(campaignModel.campTitle);
    const locChk = this.locationCheck(
      campaignModel.latitude,
      campaignModel.longitude,
      campaignModel.radius,
    );
    if (!check.valid) {
      throw new Error(check.message);
    }
    if (!locChk.valid) {
      throw new Error(locChk.message);
    }
    const uuid = uuidTextToBin(id);
    const campBinary = uuidTextToBin(campaignModel.campType);
    const sql = await db.query(
      `UPDATE ${TABLE_NAMES.CAMPAIGNS} SET camp_title=?, camp_message=?,  camp_type_id=?, scheduleDate=? WHERE camp_id=? AND status=1`,
      [
        campaignModel.campTitle,
        campaignModel.campMessage,
        campBinary,
        campaignModel.scheduleDate,
        uuid,
      ],
    );
    const db = require("../config/db");
    const TABLE_NAMES = require("../constants/tableNames");
    const { error } = require("../constants/messages");

    await db.query(
      `UPDATE ${TABLE_NAMES.CAMPAIGNS_LOCATIONS} SET location_name=?, latitude=?, longitude=?, radius=? WHERE camp_id=? AND status=1`,
      [
        campaignModel.locationName,
        campaignModel.latitude,
        campaignModel.longitude,
        campaignModel.radius,
        uuid,
      ],
    );
    return sql;
  }
  // ########################## DELETE CAMP BY ID ######################################
  async DeleteCAMPById(id) {
    const uuid = uuidTextToBin(id);
    const [result] = await db.query(
      `UPDATE ${TABLE_NAMES.CAMPAIGNS} SET status=0 WHERE camp_id=? AND status=1`,
      [uuid],
    );
    return result;
  }
}
module.exports = new campaignService();
