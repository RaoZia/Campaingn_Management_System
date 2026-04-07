const db = require("../configs/db");
const TABLE_NAMES = require("../constants/tableNames");

async function activityLog(req, message) {
  const userId = req?.user?.id || null;
  const sql = `INSERT INTO ${TABLE_NAMES.ACTIVITY_LOGS} (user_id, type, request, response_msg, ip, agent)
                 VALUES (?,?,?,?,?,?)`;
  const request = {
    url: req.originalUrl,
    method: req.method,
  };
  const values = [
    userId,
    req.method,
    JSON.stringify(request),
    message,
    req.ip || null,
    req?.headers?.["user-agent"] || null,
  ];

  await db.query(sql, values);
}
module.exports = {
  async successRes(req, message, data = []) {
    await activityLog(req, message);
    return { rescode: 1, message, data };
  },
  async errorRes(req, message, data = []) {
    await activityLog(req, message);
    return { rescode: 0, message, data };
  },
};
