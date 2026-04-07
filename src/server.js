const swaggerDocs = require("../configs/swagger");
const express = require("express");
require("dotenv").config();

const app = express();
app.use(express.json());
const PORT = process.env.PORT || 3000;
swaggerDocs(app, PORT);

// Importing Router form ../routes/router
// ########################## USER ROUTES ######################################
const Router = require("../routes/users");
app.use("/", Router);
// ########################## CUSTOMER ROUTES ######################################
const customerRouter = require("../routes/customers");
app.use("/", customerRouter);
// ########################## CAMPAIGN ROUTE ######################################
const campRoutes = require("../routes/campaigns");
app.use("/", campRoutes);

// ########################## START SERVER  ######################################

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
