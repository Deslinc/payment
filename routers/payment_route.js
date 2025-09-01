import {Router} from "express";
import { initializePayment, verifyPayment } from "../controllers/payment_controller.js";

export const Paymentrouter = Router();

Paymentrouter.post("/initialize", initializePayment);
Paymentrouter.get("/verify/:reference", verifyPayment);


