import path from "node:path";
import { fileURLToPath } from "node:url";
import swaggerJsdoc from "swagger-jsdoc";

const currentDirectory = path.dirname(fileURLToPath(import.meta.url));
const modulesDirectory = path.relative(
  process.cwd(),
  path.resolve(currentDirectory, "../modules"),
);
const modulesGlob = `${modulesDirectory.split(path.sep).join("/")}/**/*.js`;

const swaggerSpec = swaggerJsdoc({
  definition: {
    openapi: "3.0.0",
    info: {
      title: "LinkTrack API",
      version: "1.0.0",
      description: "URL shortening and click analytics API",
    },
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
        refreshCookie: {
          type: "apiKey",
          in: "cookie",
          name: "refreshToken",
        },
      },
    },
  },
  apis: [modulesGlob],
});

export default swaggerSpec;
