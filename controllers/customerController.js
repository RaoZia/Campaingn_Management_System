const db = require("../configs/db");
const customerModel = require("../models/customerModel");
const customerService = require("../services/customerService");
const { SUCCESS, ERROR } = require("../constants/messages");
const response = require("../constants/responses");
const { generateUUID, uuidTextToBin } = require("../utils/uuid");

// ########################## REGISTER NEW CUSTOMER ######################################
class customerController {
  async addCustomer(req, res) {
    const locationCheck = customerService.locationCheck(
      req.body.latitude,
      req.body.longitude,
      req.body.radius
    );
    if (!locationCheck.valid) {
      return res.json(await response.errorRes(req, locationCheck.message));
    }
    const model = new customerModel();
    model.customerName = req.body.customer_name;
    model.customerEmail = req.body.customer_email;
    model.customerContact = req.body.customer_contact;
    model.locationName = req.body.location_name;
    model.latitude = req.body.latitude;
    model.longitude = req.body.longitude;
    model.radius = req.body.radius;
    model.added_by = uuidTextToBin(req.user.id);

    if (!model.customerEmail) {
      return res.json(await response.errorRes(req, ERROR.EMAIL_REQUIRED));
    }

    const EmailExist = await customerService.EmailCheck(model.customerEmail);
    if (EmailExist) {
      return res.json(await response.errorRes(req, ERROR.EMAIL_EXIST));
    }
    const result = await customerService.addCustomer(model);
    return res.json(
      await response.successRes(req, SUCCESS.CUSTOMER_ADD, result)
    );
  }

  // ########################## GET ALL CUSTOMERS ######################################
  async getAll(req, res) {
    const result = await customerService.getAllCustomer();
    return res.json(
      await response.successRes(req, SUCCESS.ALL_CUSTOMERS, result)
    );
  }
  // ########################## GET CUSTOMER BY ID ######################################
  async getById(req, res) {
    const id = req.params.id;
    const result = await customerService.customerById(id);
    return res.json(
      await response.successRes(req, SUCCESS.CUSTOMER_BY_ID, result)
    );
  }

  // ########################## UPDATE CUSTOMER BY ID ######################################
  async updateById(req, res) {
    const id = req.params.id;
    const locationCheck = customerService.locationCheck(
      req.body.latitude,
      req.body.longitude,
      req.body.radius
    );
    if (!locationCheck.valid) {
      return res.json(await response.errorRes(req, locationCheck.message));
    }
    const model = new customerModel();
    model.customerName = req.body.customer_name;
    model.customerEmail = req.body.customer_email;
    model.customerContact = req.body.customer_contact;
    model.locationName = req.body.location_name;
    model.latitude = req.body.latitude;
    model.longitude = req.body.longitude;
    model.radius = req.body.radius;

    const [result] = await customerService.updateCustomerById(id, model);
    if (result.affectedRows === 0) {
      return res.json(await response.errorRes(req, ERROR.USER_NOT_FOUND));
    } else {
      return res.json(
        await response.successRes(req, SUCCESS.USER_UPDATED, result)
      );
    }
  }
  // ########################## DELETE CUSTOMER BY ID ######################################
  async DeleteById(req, res) {
    const id = req.params.id;
    const result = await customerService.DeleteCustomerById(id);
    if (result.affectedRows === 0) {
      return res.json(await response.errorRes(req, ERROR.USER_NOT_FOUND));
    } else {
      return res.json(await response.successRes(req, SUCCESS.CUSTOMER_DELETED));
    }
  }
}
module.exports = new customerController();
