const jwt = require("jsonwebtoken");
// ######################### TOKEN VERIFICATION ##################################
function auth(req, res, next) {
  const token = req.headers["authorization"]?.split(" ")[1];
  if (!token) {
    return res.json({ message: "Token missing" });
  }
  jwt.verify(token, process.env.SECRET, (err, results) => {
    if (err) {
      return res.json({ error: "Invalid Token" });
    }
    req.user = results;
    next();
  });
}

module.exports = auth;

// INSERT INTO users (id, name, email)
// VALUES (UNHEX(REPLACE(UUID(),'-','')), 'John Doe', 'john22@example.com');
