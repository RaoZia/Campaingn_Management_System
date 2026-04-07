const swaggerJSDoc = require("swagger-jsdoc");
const swaggerUi = require("swagger-ui-express");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Campaigns In Node + MySQL API",
      version: "1.0.0",
      description: "Campaigns System API Documentation",
    },
    components: {
      securitySchemes: {
        BearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
    },
    security: [
      {
        BearerAuth: [],
      },
    ],
  },

  // IMPORTANT — scan ALL js files
  apis: ["../routes/*.js", "../src/server.js"],
};

const swaggerSpec = swaggerJSDoc(options);

module.exports = (app, port) => {
  app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
  console.log(`Swagger Docs running at http://localhost:${port}/api-docs`);
};
