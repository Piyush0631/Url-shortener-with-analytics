import { Router } from "express";
import linkController from "./linkController.js";
import { authMiddleware } from "../auth/authMiddleware.js";
import { authorizeLinkOwner as linkMiddleware } from "./linkMiddleware.js";
const linkRouter = Router();

/**
 * @swagger
 * /api/v1/links:
 *   post:
 *     tags: [Links]
 *     summary: Create a shortened URL
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [longUrl]
 *             properties:
 *               longUrl:
 *                 type: string
 *                 format: uri
 *     responses:
 *       201:
 *         description: Short URL created
 *       400:
 *         description: Invalid URL
 *       401:
 *         description: Missing or invalid access token
 */
linkRouter.post("/", authMiddleware, linkController.createShortUrl);

/**
 * @swagger
 * /api/v1/links:
 *   get:
 *     tags: [Links]
 *     summary: List the authenticated user's links
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           minimum: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           minimum: 1
 *       - in: query
 *         name: sort
 *         schema:
 *           type: string
 *           enum: [asc, desc]
 *           default: desc
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: User links returned
 *       401:
 *         description: Missing or invalid access token
 */
linkRouter.get("/", authMiddleware, linkController.getLinks);

/**
 * @swagger
 * /api/v1/links/{shortCode}:
 *   get:
 *     tags: [Links]
 *     summary: Get a link owned by the authenticated user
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
 *         description: Link details returned
 *       401:
 *         description: Missing or invalid access token
 *       403:
 *         description: Link belongs to another user
 *       404:
 *         description: Link not found
 */
linkRouter.get(
  "/:shortCode",
  authMiddleware,
  linkMiddleware,
  linkController.getLinkByShortCode,
);

/**
 * @swagger
 * /api/v1/links/{shortCode}:
 *   delete:
 *     tags: [Links]
 *     summary: Delete a link owned by the authenticated user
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
 *         description: Link deleted successfully
 *       401:
 *         description: Missing or invalid access token
 *       403:
 *         description: Link belongs to another user
 *       404:
 *         description: Link not found
 */
linkRouter.delete(
  "/:shortCode",
  authMiddleware,
  linkMiddleware,
  linkController.deleteLinkByShortCode,
);

export default linkRouter;
