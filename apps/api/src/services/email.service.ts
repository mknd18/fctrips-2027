import "dotenv/config";
import nodemailer from "nodemailer";
import config from "../config/config";
import logger from "../config/logger";
import { LogEventsKey } from "../constants/application";

export default async function sendMail(
  to: string,
  subject: string,
  text: string,
  html?: string,
  senderName: string = "FCTRIPS",
) {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: config.USER_EMAIL,
      pass: config.APP_PASSWORD,
    },
  });

  const mailOptions = {
    from: `${senderName} <${process.env.USER_EMAIL}>`,
    to,
    subject,
    text,
    html: html ? html : `<p>${text}</p>`,
  };

  //verifyEmail

  try {
    return await transporter.sendMail(mailOptions);
  } catch (error) {
    logger.error(LogEventsKey.EMAIL_ERROR, { meta: { error } });
    throw error; // Lets the queue try again
  }
}
