import express from "express";
import cors from "cors";
import router from "./routes/routes.js";
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("./views"));
app.use(router);

export default app;
