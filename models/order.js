import {Schema, model, mongoose} from "mongoose";
import normalize from "normalize-mongoose";

const orderSchema = new Schema({
  email: { type: String, required: true },
  phone: { type: String, required: true },
  provider: { type: String, required: true }, // MTN, Telecel, AirtelTigo
  amount: { type: Number, required: true }, 
  reference: { type: String, required: true },
  status: { type: String, default: "pending" },
  createdAt: { type: Date, default: Date.now }

}, {timestamps: true});

orderSchema.plugin(normalize);
export const Order = model("Order", orderSchema);

