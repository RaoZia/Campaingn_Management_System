const express = require("express");
const userController = require("../controllers/userController");

const Router = express.Router();
// ########################## ROUTE FOR REGISTER NEW USER ######################################
/**
 * @swagger
 * /auth/register:
 *   post:
 *     summary: Register a new user
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               user_name:
 *                 type: string
 *               user_email:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: User registered
 */
Router.post("/auth/register", userController.register);

// ########################## ROUTE FOR LOGIN USER ######################################
/**
 * @swagger
 * /auth/login:
 *   post:
 *     summary: Login user
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               user_email:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: Login success
 */
Router.post("/auth/login", userController.login);

module.exports = Router;
