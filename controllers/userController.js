const db = require("../configs/db");
const userService = require("../services/userService");
const userModel = require("../models/userModel");
const { SUCCESS, ERROR } = require("../constants/messages");
const response = require("../constants/responses");
// ########################## REGISTER NEW USER ######################################
class userController {
  async register(req, res) {
    const model = new userModel();
    model.userName = req.body.user_name;
    model.userEmail = req.body.user_email;
    model.password = req.body.password;

    if (!model.userEmail) {
      return res.json(response.errorRes(ERROR.EMAIL_REQUIRED));
    }
    const EmailExist = await userService.EmailCheck(model.userEmail);
    if (EmailExist) {
      return res.json(response.errorRes(ERROR.EMAIL_EXIST));
    }
    const result = await userService.register(model);
    return res.json(await response.successRes(req, SUCCESS.USER_REGISTER));
  }

  // ########################## USER LOGIN ######################################
  async login(req, res) {
    const model = new userModel();
    model.userEmail = req.body.user_email;
    model.password = req.body.password;

    const token = await userService.login(model);

    return res.json(await response.successRes(req, SUCCESS.USER_LOGIN, token));
  }
}

module.exports = new userController();
