const campaignService = require("../services/campaignService");
const { SUCCESS, ERROR } = require("../constants/messages");
const response = require("../constants/responses");
const campaignModel = require("../models/campaignModel");
const { generateUUID, uuidTextToBin } = require("../utils/uuid");

class campaignController {
  // ########################## ADD NEW CAMPAIGN ######################################
  async addCamp(req, res) {
    const { camp_title } = req.body;
    const locationCheck = campaignService.locationCheck(
      req.body.latitude,
      req.body.longitude,
      req.body.radius,
    );
    const titleCheck = campaignService.titleCheck(camp_title);

    if (!titleCheck.valid) {
      return res.json(await response.errorRes(req, titleCheck.message));
    }

    if (!locationCheck.valid) {
      return res.json(await response.errorRes(req, locationCheck.message));
    }
    const model = new campaignModel();
    model.campTitle = req.body.camp_title;
    model.campType = req.body.camp_type;
    model.campMessage = req.body.camp_message;
    model.scheduleDate = req.body.scheduleDate;
    model.locationName = req.body.location_name;
    model.latitude = req.body.latitude;
    model.longitude = req.body.longitude;
    model.radius = req.body.radius;
    model.added_by = uuidTextToBin(req.user.id);

    const result = await campaignService.addCamp(model);

    return res.json(await response.successRes(req, SUCCESS.CAMP_ADDED, result));
  }
  // ########################## GET ALL CAMPAIGNS ######################################
  async getAllCamp(req, res) {
    const result = await campaignService.getAllCamp();
    return res.json(await response.successRes(req, SUCCESS.ALL_CAMP, result));
  }
  // ########################## GET ALL CAMPAIGNS ######################################
  async getAllCampType(req, res) {
    const result = await campaignService.getCampType();
    return res.json(
      await response.successRes(req, SUCCESS.ALL_CAMPTYPE, result),
    );
  }

  // ########################## GET CAMPAIGN BY ID ######################################
  async getById(req, res) {
    const id = req.params.id;
    const result = await campaignService.getCampById(id);
    return res.json(await response.successRes(req, SUCCESS.CAMP_BYID, result));
  }
  // ########################## UPDATE CAMPAIGN BY ID ######################################
  async updateCampById(req, res) {
    const id = req.params.id;
    const { camp_title } = req.body;
    const locationCheck = campaignService.locationCheck(
      req.body.latitude,
      req.body.longitude,
      req.body.radius,
    );
    const titleCheck = campaignService.titleCheck(camp_title);

    if (!titleCheck.valid) {
      return res.json(await response.errorRes(req, titleCheck.message));
    }

    if (!locationCheck.valid) {
      return res.json(await response.errorRes(req, locationCheck.message));
    }
    const model = new campaignModel();
    model.campTitle = req.body.camp_title;
    model.campType = req.body.camp_type;
    model.campMessage = req.body.camp_message;
    model.scheduleDate = req.body.scheduleDate;
    model.locationName = req.body.location_name;
    model.latitude = req.body.latitude;
    model.longitude = req.body.longitude;
    model.radius = req.body.radius;
    const [result] = await campaignService.updateCampById(id, model);
    if (result.affectedRows === 0) {
      return res.json(await response.errorRes(req, ERROR.USER_NOT_FOUND));
    } else {
      return res.json(
        await response.successRes(req, SUCCESS.USER_UPDATED, result),
      );
    }
  }

  // ########################## DELETE CUSTOMER BY ID ######################################
  async DeleteById(req, res) {
    const id = req.params.id;
    const result = await campaignService.DeleteCAMPById(id);
    if (result.affectedRows === 0) {
      return res.json(await response.errorRes(req, ERROR.USER_NOT_FOUND));
    } else {
      return res.json(await response.successRes(req, SUCCESS.CAMP_DELETED));
    }
  }
}
module.exports = new campaignController();
