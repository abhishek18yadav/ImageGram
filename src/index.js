import express from 'express';
import connectDB from './config/dbconfig.js';
import apiRouter from './routers/apiRouter.js';
import swaggerUi from 'swagger-ui-express';
import swaggerJsdoc from 'swagger-jsdoc';
const app = express();
const PORT = 3000;
app.use(express.json());
app.use(express.text());
app.use(express.urlencoded());

app.use('/api', apiRouter);
app.get('/ping', (req, res) => {
    console.log(req.query);
    console.log(req.body);
    return res.json({ message: 'pong' })
});

const swaggerOptions = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Cloudinary Backend API",
      version: "1.0.0",
      description:
        "API documentation for a backend project using Cloudinary for image management",
    },
    servers: [
      {
        url: "http://localhost:3000", // Update with your server URL
      },
    ],
    },
  apis: ["./src/routers/v1/*.js"], // Path to your API route files
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    connectDB();
})