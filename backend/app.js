import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import cors from "cors";
import userRoute from "./src/routes/user.js";
import ExpressError from "./src/utils/ExpressError.js";
import { StatusCodes } from "http-status-codes";
import modelRoutes from "./src/routes/modelRoutes.js";
import settingsRoutes from "./src/routes/settingsRoutes.js";


 



 dotenv.config();
 const dbUrl = process.env.ATLASDB_URL;   


export const app = express();

/* ================= DB ================= */
async function Main() {
  try {
    await mongoose.connect(dbUrl);
    console.log("MongoDB Connected");
  } catch (err) {
    console.log("MongoDB Error:", err);
  }
}
Main();
 

/* ================= MIDDLEWARE ================= */
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

 
app.use(
  cors({
    origin: ["https://3d-product-viewer-five.vercel.app","http://localhost:5173"],
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

 
app.get("/", (req, res) => {
 
  res.json("i am working");
});

app.get("/docker", (req, res) => {
 
  res.json("i am working");
});





app.use("/user/v1", userRoute);
app.use("/api/models", modelRoutes);
app.use("/uploads", express.static("uploads"));
app.use("/api/settings", settingsRoutes);



/* ================= ERROR ================= */
app.use((req, res, next) => {

  next(new ExpressError("Page not found", StatusCodes.NOT_FOUND));
});

app.use((err, req, res, next) => {
  res.status(err.statusCode || 500).json({
    message: err.message || "Something went wrong",
  });
});


/* ================= SERVER ================= */
const PORT = process.env.PORT || 2000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
