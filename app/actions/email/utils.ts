import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);
const TO_EMAIL = process.env.TO_EMAIL || "info@laundrylineroma.com";
const FROM_EMAIL = process.env.FROM_EMAIL || "info@laundrylineroma.com";

export function getResendClient() {
  return resend;
}

export function getToEmail() {
  return TO_EMAIL;
}

export function getFromEmail() {
  return FROM_EMAIL;
}

export function getEmailHeaders() {
  return {
    "List-Unsubscribe": `<mailto:${FROM_EMAIL}?subject=unsubscribe>`,
    "X-Priority": "3",
    "X-Mailer": "LaundryLine Roma",
  };
}

