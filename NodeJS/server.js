import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import bodyParser from "body-parser";

import connectDB from "./config/db.js";

import authRoutes from "./routes/auth.routes.js";
import companyRoutes from "./routes/company.routes.js";
import enrichRoutes from "./routes/enrich.routes.js";


dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(bodyParser.json());

// ROUTES
app.use("/api/auth", authRoutes);
app.use("/api/companies", companyRoutes);
app.use("/api/enrich", enrichRoutes);

app.get("/", (req, res) => {
  res.send("Xartup API running");
});

app.listen(5000, () => console.log("Server running on port 5000"));