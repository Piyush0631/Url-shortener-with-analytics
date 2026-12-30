import { Router } from "express";
import authController from "./authController.js";
import { authMiddleware } from "./authMiddleware.js";
const authRouter = Router();

/**
 * @swagger
 * /api/v1/auth/register:
 *   post:
 *     tags: [Authentication]
 *     summary: Register a user
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [username, email, password]
 *             properties:
 *               username:
 *                 type: string
 *                 minLength: 3
 *                 maxLength: 30
 *               email:
 *                 type: string
 *                 format: email
 *               password:
 *                 type: string
 *                 minLength: 8
 *     responses:
 *       201:
 *         description: User registered
 *       400:
 *         description: Invalid input or email/username already in use
 */
authRouter.post("/register", authController.register);

/**
 * @swagger
 * /api/v1/auth/login:
 *   post:
 *     tags: [Authentication]
 *     summary: Log in and receive an access token
 *     description: Sets the refreshToken cookie and returns an access token.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, password]
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: Login successful
 *       401:
 *         description: Invalid email or password
 */
authRouter.post("/login", authController.login);

/**
 * @swagger
 * /api/v1/auth/refresh:
 *   post:
 *     tags: [Authentication]
 *     summary: Refresh the access token
 *     description: Uses and rotates the refreshToken cookie.
 *     security:
 *       - refreshCookie: []
 *     responses:
 *       200:
 *         description: Access token refreshed and refresh cookie rotated
 *       401:
 *         description: Missing or invalid refresh token
 */
authRouter.post("/refresh", authController.refresh);

/**
 * @swagger
 * /api/v1/auth/logout:
 *   post:
 *     tags: [Authentication]
 *     summary: Log out and revoke the refresh-token session
 *     security:
 *       - refreshCookie: []
 *     responses:
 *       200:
 *         description: Logged out successfully and refresh cookie cleared
 *       401:
 *         description: Missing or invalid refresh token
 */
authRouter.post("/logout", authController.logout);

export default authRouter;
