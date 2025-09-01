import axios from "axios";
import { Order } from "../models/order.js";
import { paymentSchema } from "../Schemas/payment_schema.js";
import 'dotenv/config';

const PAYSTACK_SECRET_KEY = process.env.PAYSTACK_SECRET_KEY;

// @desc Initialize MoMo payment
// @route POST /api/payment/initialize
export const initializePayment = async (req, res) => {
  const { email, phone, provider, amount } = req.body;

  // Validate request body against schema
  const { error } = paymentSchema.validate(req.body);
  if (error) {
    return res.status(400).json({ status: "error", message: error.details[0].message });
  }


  if (!email || !phone || !provider || !amount) {
    return res.status(400).json({ status: "error", message: "All fields are required" });
  }

  try {
    const response = await axios.post(
      "https://api.paystack.co/transaction/initialize",
      {
        email,
        amount: amount * 100, // convert GHS to pesewas
        metadata: {
          phone,
          provider
        },
        channels: ["mobile_money"] // restrict to MoMo only
      },
      {
        headers: {
          Authorization: `Bearer ${PAYSTACK_SECRET_KEY}`,
          "Content-Type": "application/json"
        }
      }
    );

    const { data } = response.data;

    // Save pending order to DB
    const order = new Order({
      email,
      phone,
      provider,
      amount: amount * 100,
      reference: data.reference
    });
    await order.save();

    res.json({
      status: "success",
      authorization_url: data.authorization_url,
      reference: data.reference
    });
  } catch (error) {
    console.error(error.response?.data || error.message);
    res.status(500).json({ status: "error", message: "Payment initialization failed" });
  }
};

// @desc Verify MoMo payment
// @route GET /api/payment/verify/:reference
export const verifyPayment = async (req, res) => {
  const { reference } = req.params;

  try {
    const response = await axios.get(
      `https://api.paystack.co/transaction/verify/${reference}`,
      {
        headers: {
          Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`
        }
      }
    );

    const { data } = response.data;

    // Update DB order status
    const order = await Order.findOne({ reference });
    if (!order) {
      return res.status(404).json({ status: "error", message: "Order not found" });
    }

    order.status = data.status === "success" ? "success" : "failed";
    await order.save();

    res.json({ status: order.status, data });
  } catch (error) {
    console.error(error.response?.data || error.message);
    res.status(500).json({ status: "error", message: "Payment verification failed" });
  }
};
