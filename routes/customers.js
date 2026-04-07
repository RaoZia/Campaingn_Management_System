const express = require("express");
const customerController = require("../controllers/customerController");
const auth = require("../middlewares/authMiddleware");
const Router = express.Router();
// ########################## ROUTE TO ADD NEW CUSTOMER ######################################
/**
 * @swagger
 * /customers/add:
 *   post:
 *     summary: Add new customer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               customer_name:
 *                 type: string
 *               customer_email:
 *                 type: string
 *               customer_contact:
 *                 type: string
 *               location_name:
 *                 type: string
 *               latitude:
 *                 type: number
 *               longitude:
 *                 type: number
 *               radius:
 *                 type: number
 *     responses:
 *       200:
 *         description: Customer Added
 */
Router.post("/customers/add", auth, customerController.addCustomer);

// ########################## ROUTE TO GET ALL CUSTOMERS ######################################
/**
 * @swagger
 * /customers:
 *   get:
 *     summary: Get all customers
 *     responses:
 *       200:
 *         description: A list of customers
 *         content:
 *           application/json:
 *             example:
 *               data:
 *                 - customer_id: 1
 *                   customer_name: "name"
 *                   customer_email: "user@example.com"
 *                   customer_contact: "030000000000"
 *                   status: 1
 *                   added_by: 0
 *                   created_at: "2025-11-24T20:36:18.000Z"
 *                   updated_at: "2025-11-24T20:36:18.000Z"
 *                   deleted_at: null
 *                 - customer_id: 2
 *                   customer_name: "name"
 *                   customer_email: "user@example.com"
 *                   customer_contact: "030000000000"
 *                   status: 1
 *                   added_by: 1
 *                   created_at: "2025-11-24T20:40:00.000Z"
 *                   updated_at: "2025-11-24T20:40:00.000Z"
 *                   deleted_at: null
 */
Router.get("/customers", auth, customerController.getAll);

// ########################## ROUTE TO GET CUSTOMER BY ID ######################################
/**
 * @swagger
 * /customers/{id}:
 *   get:
 *     summary: Get Customer by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *
 *     responses:
 *       200:
 *         description: Customer Fetched successfully
 */
Router.get("/customers/:id", auth, customerController.getById);

// ########################## ROUTE TO UPDATE CUSTOMER BY ID ######################################
/**
 * @swagger
 * /customers/{id}:
 *   put:
 *     summary: Update Customer
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               customer_name:
 *                 type: string
 *               customer_email:
 *                 type: string
 *               customer_contact:
 *                 type: string
 *               location_name:
 *                 type: string
 *               latitude:
 *                 type: number
 *               longitude:
 *                 type: number
 *               radius:
 *                 type: number
 *     responses:
 *       200:
 *         description: Supplier updated
 */
Router.put("/customers/:id", auth, customerController.updateById);

// ########################## ROUTE TO DELETE CUSTOMER BY ID ######################################
/**
 * @swagger
 * /customers/{id}:
 *   delete:
 *     summary: Delete Customer by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *
 *     responses:
 *       200:
 *         description: Customer Deleted successfully
 */
Router.delete("/customers/:id", auth, customerController.DeleteById);
module.exports = Router;
