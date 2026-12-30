import { Router } from "express";
import analyticsController from "./analyticsController.js";
import { authMiddleware } from "../auth/authMiddleware.js";
import { authorizeLinkOwner } from "../links/linkMiddleware.js";
const analyticsRouter = Router();

/**
 * @swagger
 * /api/v1/analytics/{shortCode}/raw:
 *   get:
 *     tags: [Analytics]
 *     summary: Get paginated raw click records for a link
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: shortCode
 *         required: true
 *         schema:
 *           type: string
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           minimum: 1
 *           default: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           minimum: 1
 *           maximum: 100
 *           default: 10
 *     responses:
 *       200:
 *         description: Analytics records and pagination returned
 *       401:
 *         description: Missing or invalid access token
 *       403:
 *         description: Link belongs to another user
 *       404:
 *         description: Link not found
 */
analyticsRouter.get(
  "/:shortCode/raw",
  authMiddleware,
  authorizeLinkOwner,
  analyticsController.getAnalytics,
);

/**
 * @swagger
 * /api/v1/analytics/{shortCode}/summary:
 *   get:
 *     tags: [Analytics]
 *     summary: Get a link's analytics summary
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: shortCode
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Click totals and analytics breakdown returned
 *       401:
 *         description: Missing or invalid access token
 *       403:
 *         description: Link belongs to another user
 *       404:
 *         description: Link not found
 */
analyticsRouter.get(
  "/:shortCode/summary",
  authMiddleware,
  authorizeLinkOwner,
  analyticsController.getSummary,
);

export default analyticsRouter;
