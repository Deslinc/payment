import Joi from "joi";
import mongoose from "mongoose";

export const paymentSchema = new mongoose.Schema({
  email: Joi.string().email().required(),
  phone: Joi.string().min(10).max(15).required(),
  provider: Joi.string().valid("mtn", "airtel", "vodafone").required(),
  amount: Joi.number().min(1).required()
});
