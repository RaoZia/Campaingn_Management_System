const db = require("../configs/db");
const TABLE_NAMES = require("../constants/tableNames");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { generateUUID } = require("../utils/uuid");

class userService {
  // ########################## CHECK FOR THE EXISTING EMAIL ######################################
  async EmailCheck(email) {
    const sql = `SELECT * FROM ${TABLE_NAMES.USERS} WHERE user_email=? AND status=1`;
    const [result] = await db.query(sql, [email]);
    return result.length > 0;
  }
  // ########################## FUNCTION TO REGISTER USER ######################################
  async register(userModel) {
    const userUUID = generateUUID();
    const hashedPass = await bcrypt.hash(userModel.password, 10);
    const sql = `
      INSERT INTO ${TABLE_NAMES.USERS} (user_id,user_name, user_email, password)
      VALUES (?, ?, ?, ?)`;
    const result = await db.query(sql, [
      userUUID.uuid_bin,
      userModel.userName,
      userModel.userEmail,
      hashedPass,
    ]);
  }
  // ########################## FUNCTION FOR USER LOGIN ######################################
  async login(userModel) {
    const sql = `SELECT * FROM ${TABLE_NAMES.USERS} WHERE user_email=? AND status=1`;
    const [result] = await db.query(sql, [userModel.userEmail]);
    const rows = result[0];
    const isMatch = await bcrypt.compare(userModel.password, rows.password);
    if (!isMatch) {
      return false;
    }
    const token = jwt.sign({ id: rows.user_id_text }, process.env.SECRET, {
      expiresIn: "1h",
    });
    return token;
  }
}
module.exports = new userService();
