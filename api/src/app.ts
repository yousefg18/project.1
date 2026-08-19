import express from "express";
import cors from "cors";

import imageRouter
  from "./routes/image.routes";

import userRouter
  from "./routes/user.routes";

const app = express();

app.use(express.json());

app.use(cors({
  origin: "http://localhost:4200"
}));

app.get(
  "/api/health",
  (_request, response) => {

    response.json({
      success: true,
      message: "API is running"
    });
  }
);

app.use(
  "/api/images",
  imageRouter
);

app.use(
  "/api/users",
  userRouter
);

export default app;