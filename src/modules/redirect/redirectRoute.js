import { Router } from "express";
import redirect from "./redirectController.js";
const redirectRouter = Router();

/**
 * @swagger
 * /{shortCode}:
 *   get:
 *     tags: [Redirect]
 *     summary: Redirect to the original URL
 *     description: Redirects to the destination and records click analytics.
 *     parameters:
 *       - in: path
 *         name: shortCode
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       302:
 *         description: Redirect to the original URL
 *       404:
 *         description: Short URL not found
 */
redirectRouter.get("/:shortCode", redirect);

export default redirectRouter;
