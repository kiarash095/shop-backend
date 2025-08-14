import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import axios from "axios";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

const ZARINPAL_MERCHANT_ID = process.env.MERCHANT_ID || "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"; 
const CALLBACK_URL = process.env.CALLBACK_URL || "https://example.com/verify";

app.post("/create-payment", async (req, res) => {
  try {
    const { productName, productPrice, shippingCost, name, phone } = req.body;
    const amount = productPrice + shippingCost;

    const paymentData = {
      merchant_id: ZARINPAL_MERCHANT_ID,
      amount,
      callback_url: CALLBACK_URL,
      description: `سفارش ${productName} توسط ${name} (${phone})`
    };

    const response = await axios.post("https://api.zarinpal.com/pg/v4/payment/request.json", paymentData);
    if (response.data.data && response.data.data.code === 100) {
      return res.json({ paymentLink: `https://www.zarinpal.com/pg/StartPay/${response.data.data.authority}` });
    } else {
      return res.status(400).json({ error: "خطا در ایجاد پرداخت" });
    }
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "مشکل در ارتباط با درگاه" });
  }
});

app.listen(3000, () => console.log("Backend running on port 3000"));
