import dotenv from "dotenv";
dotenv.config();

export const PORT = process.env.PORT || 3000;
export const BASE_URL = process.env.BASE_URL || `http://localhost:${PORT}`;

export const ZARINPAL = {
  MERCHANT_ID: process.env.ZARINPAL_MERCHANT_ID,
  REQUEST_URL: "https://api.zarinpal.com/pg/v4/payment/request.json",
  VERIFY_URL: "https://api.zarinpal.com/pg/v4/payment/verify.json",
};

export const CALLBACK_URL = process.env.CALLBACK_URL || `${BASE_URL}/verify`;

// اگر مبلغ‌ها را در فرانت به "تومان" داری، باید ×10 کنیم تا ریال شود.
export const AMOUNT_IS_IN_TOMAN = String(process.env.AMOUNT_IS_IN_TOMAN).toLowerCase() === "true";

export const TELEGRAM = {
  BOT_TOKEN: process.env.TELEGRAM_BOT_TOKEN || "",
  CHAT_ID: process.env.TELEGRAM_CHAT_ID || ""
};
