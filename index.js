import express from "express";
import mongoose from "mongoose";
import bodyParser from "body-parser";
import 'dotenv/config';
import cors from "cors";
import { Paymentrouter } from "./routers/payment_route.js";


const PORT = process.env.PORT || 8000;

const app = express();
app.use(bodyParser.json());

const mongouri = process.env.MONGO_URI;
mongoose.connect(mongouri)

  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error(err));

await mongoose.connect(mongouri);

app.use(cors());

app.use("/api/payment", Paymentrouter);

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
