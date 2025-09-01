import Joi from "joi";

export const paymentSchema = Joi.object({
  email: Joi.string().email().required(),
  phone: Joi.string().min(10).max(15).required(),
  provider: Joi.string().valid("mtn", "airtel", "vodafone").required(),
  amount: Joi.number().min(1).required()
});
