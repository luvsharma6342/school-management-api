import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import schoolRoutes from "./routes/schoolRoutes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/", schoolRoutes);

app.listen(process.env.PORT || 5000, () => {
  console.log("Server running");
});
