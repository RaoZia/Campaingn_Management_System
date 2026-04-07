const express = require("express");
const Router = express.Router();
const campaignController = require("../controllers/campaignController");
const auth = require("../middlewares/authMiddleware");
// ########################## ROUTE FOR ADDING NEW CAMPAIGN  ######################################
/**
 * @swagger
 * /add:
 *   post:
 *     summary: Add a new campaign
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               camp_title:
 *                 type: string
 *               camp_message:
 *                 type: string
 *               camp_type:
 *                 type: string
 *               scheduleDate:
 *                 type: string
 *                 format: date-time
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
 *         description: New campaign added
 */
Router.post("/add", auth, campaignController.addCamp);

// ########################## ROUTE TO GET ALL CAMPAIGNS ######################################
/**
 * @swagger
 * /camp:
 *   get:
 *     summary: Get all campaigns
 *     responses:
 *       200:
 *         description: A list of campaigns
 *         content:
 *           application/json:
 *             example:
 *               data:
 *                 - camp_id: 1
 *                   camp_title: "title"
 *                   camp_message: "Message here"
 *                   camp_type: "Type of campaign"
 *                   status: 1
 *                   added_by: 0
 *                   created_at: "2025-11-24T20:36:18.000Z"
 *                   updated_at: "2025-11-24T20:36:18.000Z"
 *                   location_name: "location"
 *                   latitude: "latitude"
 *                   longitude: "longitude"
 *                   radius: "radius"
 *                 - camp_id: 1
 *                   camp_title: "title"
 *                   camp_message: "Message here"
 *                   camp_type: "Type of campaign"
 *                   status: 1
 *                   added_by: 1
 *                   created_at: "2025-11-24T20:40:00.000Z"
 *                   updated_at: "2025-11-24T20:40:00.000Z"
 *                   location_name: "location"
 *                   latitude: "latitude"
 *                   longitude: "longitude"
 *                   radius: "radius"
 */
Router.get("/camp", auth, campaignController.getAllCamp);

// ########################## ROUTE TO GET ALL CAMPAIGNS TYPES ######################################
/**
 * @swagger
 * /campType:
 *   get:
 *     summary: Get all campaigns Types
 *     responses:
 *       200:
 *         description: A list of campaign Types
 *         content:
 *           application/json:
 *             example:
 *               data:
 *                 - camp_type_id: E89DA890
 *                   camp_type: "type"
 */
Router.get("/campType", auth, campaignController.getAllCampType);

// ########################## ROUTE TO GET CAMPAIGN BY ID ######################################
/**
 * @swagger
 * /camp/{id}:
 *   get:
 *     summary: Get Campaign by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *
 *     responses:
 *       200:
 *         description: Campaign Fetched successfully
 */
Router.get("/camp/:id", auth, campaignController.getById);
// ########################## ROUTE TO UPDATE CAMPAIGN BY ID ######################################
/**
 * @swagger
 * /camp/{id}:
 *   put:
 *     summary: Update Campaign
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
 *               properties:
 *               camp_title:
 *                 type: string
 *               camp_message:
 *                 type: string
 *               camp_type:
 *                 type: string
 *               scheduleDate:
 *                 type: string
 *                 format: date-time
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
 *         description: Campaign updated
 */
Router.put("/camp/:id", auth, campaignController.updateCampById);

// ########################## ROUTE TO DELETE CAMPAIGN BY ID ######################################
/**
 * @swagger
 * /camp/{id}:
 *   delete:
 *     summary: Delete Campaign by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *
 *     responses:
 *       200:
 *         description: Campaign Deleted successfully
 */
Router.delete("/camp/:id", auth, campaignController.DeleteById);

module.exports = Router;
