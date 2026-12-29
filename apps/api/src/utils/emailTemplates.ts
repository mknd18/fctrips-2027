import config from "../config/config";

// Base Interface for Common Fields
interface BaseEmailData {
  readonly mailto: string;
  readonly subject: string;
  readonly fullname: string;
}

export interface WelcomeEmailData extends BaseEmailData {
  readonly id: string;
}

export interface VerificationEmailData extends BaseEmailData {
  readonly verificationSlug: string;
  readonly verificationCode: string;
}

export interface ResetPasswordEmailData extends BaseEmailData {
  readonly resetLink: string;
}

export interface EnquiryEmailData extends BaseEmailData {
  readonly phone: string;
  readonly email: string;
  readonly message?: string;
  readonly createdAt: Date;
}

export interface DefaultEmailData extends BaseEmailData {
  readonly message: string;
}

export type EmailBody = {
  to: string;
  subject: string;
  text: string;
  html: string;
  senderName: "DONOTREPLY" | typeof config.WEBSITE.brandName;
};

export type EmailJobData =
  | { type: "welcome"; data: WelcomeEmailData }
  | { type: "verification"; data: VerificationEmailData }
  | { type: "resetPassword"; data: ResetPasswordEmailData }
  | { type: "contact"; data: DefaultEmailData }
  | { type: "enquiry"; data: EnquiryEmailData }
  | { type: "default"; data: DefaultEmailData };

export const welcomeEmailTemplate = (user: WelcomeEmailData): EmailBody => {
  const { name: companyName, contact, copyright, slugs } = config.WEBSITE;
  const firstName = user.fullname.split(" ")[0] || user.fullname;

  const text = `Welcome to ${companyName}! \nHi ${firstName}, \n Thank you for subscribing to our newsletter! We're excited to have you on board. \n Here’s what you can expect: \nExclusive updates and news \nSpecial offers and promotions \nInsights and tips tailored for you \nStart exploring by clicking the button below: \nExplore Now: ${contact.website} \nStay tuned for our latest updates \nIf you have any questions or need assistance, feel free to reply to ${contact.email} or contact our support team ${contact.phone}. \nHappy exploring, \nThe ${companyName} Team \nYou're receiving this email because you subscribed to our newsletter. If you wish to unsubscribe, ${slugs.unsubscribe}?id=${user.id} \n&copy; ${copyright.year} ${copyright.name}. All rights reserved.`;

  const html = `
        <!doctype html>
        <html lang="en">
        <head>
            <meta charset="UTF-8" />
            <meta name="viewport" content="width=device-width, initial-scale=1.0" />
            <title>Welcome Email</title>
        </head>
        <body
            style="
            margin: 0;
            padding: 0;
            background-color: #f4f4f4;
            font-family: Arial, sans-serif;
            "
        >
            <table
            align="center"
            border="0"
            cellpadding="0"
            cellspacing="0"
            width="100%"
            style="
                max-width: 600px;
                background-color: #ffffff;
                margin: 20px auto;
                border-radius: 8px;
                box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
            "
            >
            <tr>
                <td
                align="center"
                style="
                    background-color: #4caf50;
                    padding: 20px;
                    color: #ffffff;
                    font-size: 24px;
                    font-weight: bold;
                    border-top-left-radius: 8px;
                    border-top-right-radius: 8px;
                "
                >
                Welcome to ${companyName}!
                </td>
            </tr>
            <tr>
                <td
                style="
                    padding: 20px;
                    color: #333333;
                    font-size: 16px;
                    line-height: 1.5;
                "
                >
                <p>Hi ${firstName},</p>
                <p>
                    Thank you for subscribing to our newsletter! We're excited to have
                    you on board.
                </p>
                <p>Here’s what you can expect:</p>
                <ul style="margin: 10px 0; padding-left: 20px; color: #555555">
                    <li>Exclusive updates and news</li>
                    <li>Special offers and promotions</li>
                    <li>Insights and tips tailored for you</li>
                </ul>
                <p style="margin-top: 20px">
                    Start exploring by clicking the button below:
                </p>
                <p style="text-align: center; margin: 20px 0">
                    <a
                    href="${contact.website}"
                    style="
                        display: inline-block;
                        padding: 10px 20px;
                        background-color: #4caf50;
                        color: #ffffff;
                        text-decoration: none;
                        font-size: 16px;
                        border-radius: 4px;
                    "
                    >Explore Now</a
                    >
                </p>
                <p>Stay tuned for our latest updates</p>
                <p>
                    If you have any questions or need assistance, feel free to reply to
                    ${contact.email} or contact our support team ${contact.phone}.
                </p>
                
                <p>Happy exploring,</p>
                <p><strong>The ${companyName} Team</strong></p>
                </td>
            </tr>

            <!-- Footer Section -->
            <tr>
                <td
                style="
                    background-color: #f4f4f4;
                    text-align: center;
                    padding: 20px;
                    font-size: 12px;
                    color: #777777;
                "
                >
                <p>
                    You're receiving this email because you subscribed to our
                    newsletter.
                </p>
                <p>
                    If you wish to unsubscribe,
                    <a
                    href="${slugs.unsubscribe}?id=${user.id}"
                    style="color: #4caf50; text-decoration: none"
                    >click here</a
                    >.
                </p>
                <p>&copy; ${copyright.year} ${copyright.name}. All rights reserved.</p>
                </td>
            </tr>
            </table>
        </body>
        </html>

    `;
  return {
    to: user.mailto,
    subject: user.subject,
    text,
    html,
    senderName: config.WEBSITE.brandName,
  };
};

export const emailVerificationTemplate = (
  data: VerificationEmailData,
): EmailBody => {
  const firstName = data.fullname.split(" ")[0] || data.fullname;
  const verificationSlug = data.verificationSlug;
  const verificationCode = data.verificationCode;
  const { copyright } = config.WEBSITE;
  const text = `
  Hi ${firstName}, \n
  Thank you for registering with us! Please use the verification code below to verify your email address: \n
  Verification Code: ${verificationCode} \n
  If you didn’t sign up for this account, you can safely ignore this email. \n
  Verify Email \n
  ${verificationSlug}
  `;
  const html = `
          <!doctype html>
              <html lang="en">
              <head>
                  <meta charset="UTF-8" />
                  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
                  <title>Email Verification</title>
              </head>
              <body
                  style="
                  margin: 0;
                  padding: 0;
                  background-color: #f4f4f4;
                  font-family: Arial, sans-serif;
                  "
              >
                  <table
                  align="center"
                  border="0"
                  cellpadding="0"
                  cellspacing="0"
                  width="100%"
                  style="
                      max-width: 600px;
                      background-color: #ffffff;
                      margin: 20px auto;
                      border-radius: 8px;
                      box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
                  "
                  >
                  <!-- Header Section -->
                  <tr>
                      <td
                      align="center"
                      style="
                          background-color: #007bff;
                          padding: 20px;
                          color: #ffffff;
                          font-size: 24px;
                          font-weight: bold;
                          border-top-left-radius: 8px;
                          border-top-right-radius: 8px;
                      "
                      >
                      Email Verification
                      </td>
                  </tr>
  
                  <!-- Body Section -->
                  <tr>
                      <td
                      style="
                          padding: 20px;
                          color: #333333;
                          font-size: 16px;
                          line-height: 1.5;
                      "
                      >
                      <p>Hi ${firstName},</p>
                      <p>
                      Thank you for registering with us! Please use the verification code below to
                          verify your email address:
                      </p>
                      <p style="text-align: center; margin: 20px 0">
                          <span
                          style="
                              display: inline-block;
                              background-color: #f9f9f9;
                              border: 1px solid #dddddd;
                              padding: 10px 20px;
                              font-size: 18px;
                              font-weight: bold;
                              color: #333333;
                              border-radius: 4px;
                          "
                          >${verificationCode}</span
                          >
                      </p>
                      <p>
                          If you didn’t sign up for this account, you can safely ignore this
                          email.
                      </p>
                      <p style="text-align: center; margin-top: 20px">
                          <a
                          href="${verificationSlug}" 
                          target="_blank"
                          style="
                              display: inline-block;
                              padding: 10px 20px;
                              background-color: #007bff;
                              color: #ffffff;
                              text-decoration: none;
                              font-size: 16px;
                              border-radius: 4px;
                          "
                          >Verify Email</a
                          >
                      </p>
                      </td>
                  </tr>
  
                  <!-- Footer Section -->
                  <tr>
                      <td
                      style="
                          background-color: #f4f4f4;
                          text-align: center;
                          padding: 20px;
                          font-size: 12px;
                          color: #777777;
                      "
                      >
                      <p>
                          If you have any questions, feel free to contact our support team.
                      </p>
                      <p>&copy; ${copyright.year} ${copyright.name}. All rights reserved.</p>
                      </td>
                  </tr>
                  </table>
              </body>
              </html>
      `;

  return {
    to: data.mailto,
    subject: data.subject,
    text,
    html,
    senderName: "DONOTREPLY",
  };
};

export const resetPasswordEmailTemplate = (
  data: ResetPasswordEmailData,
): EmailBody => {
  const firstName = data.fullname.split(" ")[0] || data.fullname;
  const resetLink = data.resetLink;
  const { copyright, contact } = config.WEBSITE;

  const text = `
    Hi ${firstName}, \n
    We received a request to reset your password. Click the button below to reset it: \n
    Reset Password \n
    If you didn’t request a password reset, you can safely ignore this email. Your password will remain unchanged. \n
    If the button above doesn't work, copy and paste this link into your browser: \n
    ${resetLink} \n
    For security purposes, this link will expire in 24 hours. \n
    If you need further assistance, please contact support. \n
  `;
  const html = `
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Password Reset</title>
        </head>
        <body style="margin: 0; padding: 0; background-color: #f4f4f4; font-family: Arial, sans-serif;">
            <table align="center" border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 600px; background-color: #ffffff; margin: 20px auto; border-radius: 8px; box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);">
                <!-- Header Section -->
                <tr>
                    <td align="center" style="background-color: #007bff; padding: 20px; color: #ffffff; font-size: 24px; font-weight: bold; border-top-left-radius: 8px; border-top-right-radius: 8px;">
                        Reset Your Password
                    </td>
                </tr>

                <!-- Body Section -->
                <tr>
                    <td style="padding: 20px; color: #333333; font-size: 16px; line-height: 1.5;">
                        <p>Hi ${firstName},</p>
                        <p>We received a request to reset your password. Click the button below to reset it:</p>
                        <p style="text-align: center; margin: 20px 0;">
                            <a href="${resetLink}" style="display: inline-block; padding: 10px 20px; background-color: #007bff; color: #ffffff; text-decoration: none; font-size: 16px; border-radius: 4px;">Reset Password</a>
                        </p>
                        <p>If you didn’t request a password reset, you can safely ignore this email. Your password will remain unchanged.</p>
                        <p>If the button above doesn't work, copy and paste this link into your browser:</p>
                        <p style="word-break: break-word; color: #555555; font-size: 14px;">
                            <a href="${resetLink}" style="color: #007bff; text-decoration: none;">${resetLink}</a>
                        </p>
                        <p>For security purposes, this link will expire in 24 hours.</p>
                    </td>
                </tr>

                <!-- Footer Section -->
                <tr>
                    <td style="background-color: #f4f4f4; text-align: center; padding: 20px; font-size: 12px; color: #777777;">
                        <p>If you need further assistance, please <a href="${contact.email}" style="color: #007bff; text-decoration: none;">contact support</a>.</p>
                        <p>&copy; ${copyright.year} ${copyright.name}. All rights reserved.</p>
                    </td>
                </tr>
            </table>
        </body>
        </html>
    `;
  return {
    to: data.mailto,
    subject: data.subject,
    text,
    html,
    senderName: "DONOTREPLY",
  };
};

export const contactEmailTemplate = (data: DefaultEmailData) => {
  const firstName = data.fullname.split(" ")[0] || data.fullname;
  const message = data.message;
  const { name: companyName, copyright, contact } = config.WEBSITE;
  const date = new Date();

  const text = `
  Hi ${firstName}, \n
  Thank you for contacting us. We’ve received your inquiry and our team will get back to you as soon as possible.\n
  Here is a quick summary of your inquiry:\n
  Date - ${date.getDate()}/${date.getMonth()}/${date.getFullYear()} Time - ${date.getHours()}:${date.getMinutes()}\n
   Inquiry Details:	${message}\n
   Submitted On:	${date}\n
   If you need immediate assistance, please feel free to reach out to us at:\n
   Email Support\n
   We appreciate your patience and look forward to assisting you.\n\n
   Best regards,\n
   The ${companyName} Team\n
  `;

  const html = `
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Thank You for Your Inquiry</title>
        </head>
        <body style="margin: 0; padding: 0; background-color: #f4f4f4; font-family: Arial, sans-serif;">
            <table align="center" border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 600px; background-color: #ffffff; margin: 20px auto; border-radius: 8px; box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);">
                <!-- Header Section -->
                <tr>
                    <td align="center" style="background-color: #007bff; padding: 20px; color: #ffffff; font-size: 24px; font-weight: bold; border-top-left-radius: 8px; border-top-right-radius: 8px;">
                        Thank You for Reaching Out!
                    </td>
                </tr>

                <!-- Body Section -->
                <tr>
                    <td style="padding: 20px; color: #333333; font-size: 16px; line-height: 1.5;">
                        <p>Hi ${firstName},</p>
                        <p>Thank you for contacting us. We’ve received your inquiry and our team will get back to you as soon as possible.</p>
                        <p>Here is a quick summary of your inquiry:</p>
                        <table style="width: 100%; border: 1px solid #ddd; border-collapse: collapse; margin: 10px 0;">
                            <tr>
                                <td style="padding: 10px; background-color: #f9f9f9; font-weight: bold;">Inquiry Details:</td>
                                <td style="padding: 10px;">${message}</td>
                            </tr>
                            ${
                              date
                                ? `
                            <tr>
                                <td style="padding: 10px; background-color: #f9f9f9; font-weight: bold;">Submitted On:</td>
                                <td style="padding: 10px;">Date - ${date.getDate()}/${date.getMonth()}/${date.getFullYear()} Time - ${date.getHours()}:${date.getMinutes()}</td>
                            </tr>`
                                : ""
                            }
                        </table>
                        <p>If you need immediate assistance, please feel free to reach out to us at:</p>
                        <p style="text-align: center; margin: 20px 0;">
                            <a href="mailto:${contact.email}" style="display: inline-block; padding: 10px 20px; background-color: #007bff; color: #ffffff; text-decoration: none; font-size: 16px; border-radius: 4px;">Email Support</a>
                        </p>
                        <p>We appreciate your patience and look forward to assisting you.</p>
                        <p>Best regards,</p>
                        <p><strong>The ${companyName} Team</strong></p>
                    </td>
                </tr>

                <!-- Footer Section -->
                <tr>
                    <td style="background-color: #f4f4f4; text-align: center; padding: 20px; font-size: 12px; color: #777777;">
                        <p>If you have further questions, feel free to contact us.</p>
                        <p>&copy; ${copyright.year} ${copyright.name}. All rights reserved.</p>
                    </td>
                </tr>
            </table>
        </body>
        </html>
    `;

  return {
    to: data.mailto,
    subject: data.subject,
    text,
    html,
    senderName: "DONOTREPLY",
  };
};

// Visitors type these values, so they must not be read as HTML.
const escapeHtml = (value: string): string =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

export const enquiryEmailTemplate = (data: EnquiryEmailData): EmailBody => {
  const { name: companyName, copyright } = config.WEBSITE;

  const datePresent = new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Kolkata",
  }).format(new Date(data.createdAt));

  const text = `
    New Sales Inquiry \n
    Dear Team, \n\n
    We have received a new sales inquiry. Here are the details: \n\n
    Customer Name:	${data.fullname} \n
    Email:	${data?.email} \n
    Phone:	${data?.phone} \n
    Inquiry Details:	${data?.message} \n
    Submitted On:	${datePresent} \n
    Please follow up with the customer as soon as possible to address their inquiry. \n\n
    If you need more information or assistance, please let us know. \n\n
    Best regards, \n\n
    ${companyName}
  `;
  const html = `
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>New Sales Inquiry</title>
        </head>
        <body style="margin: 0; padding: 0; background-color: #f4f4f4; font-family: Arial, sans-serif;">
            <table align="center" border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 600px; background-color: #ffffff; margin: 20px auto; border-radius: 8px; box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);">
                <!-- Header Section -->
                <tr>
                    <td align="center" style="background-color: #007bff; padding: 20px; color: #ffffff; font-size: 24px; font-weight: bold; border-top-left-radius: 8px; border-top-right-radius: 8px;">
                        New Sales Inquiry
                    </td>
                </tr>

                <!-- Body Section -->
                <tr>
                    <td style="padding: 20px; color: #333333; font-size: 16px; line-height: 1.5;">
                        <p>Dear Team,</p>
                        <p>We have received a new sales inquiry. Here are the details:</p>
                        <table style="width: 100%; border: 1px solid #ddd; border-collapse: collapse; margin: 10px 0;">
                            <tr>
                                <td style="padding: 10px; background-color: #f9f9f9; font-weight: bold;">Customer Name:</td>
                                <td style="padding: 10px;">${escapeHtml(data.fullname)}</td>
                            </tr>
                            <tr>
                                <td style="padding: 10px; background-color: #f9f9f9; font-weight: bold;">Email:</td>
                                <td style="padding: 10px;">${escapeHtml(data.email)}</td>
                            </tr>
                            <tr>
                                <td style="padding: 10px; background-color: #f9f9f9; font-weight: bold;">Phone:</td>
                                <td style="padding: 10px;">${escapeHtml(data.phone)}</td>
                            </tr>
                            <tr>
                                <td style="padding: 10px; background-color: #f9f9f9; font-weight: bold;">Inquiry Details:</td>
                                <td style="padding: 10px;">${escapeHtml(data.message ?? "").replace(/\n/g, "<br>")}</td>
                            </tr>
                            <tr>
                                <td style="padding: 10px; background-color: #f9f9f9; font-weight: bold;">Submitted On:</td>
                                <td style="padding: 10px;">${datePresent}</td>
                            </tr>
                        </table>
                        <p>Please follow up with the customer as soon as possible to address their inquiry.</p>
                        <p>If you need more information or assistance, please let us know.</p>
                        <p>Best regards,</p>
                        <p><strong>${companyName}</strong></p>
                    </td>
                </tr>

                <!-- Footer Section -->
                <tr>
                    <td style="background-color: #f4f4f4; text-align: center; padding: 20px; font-size: 12px; color: #777777;">
                        <p>This email was automatically generated. Please respond to the inquiry promptly.</p>
                        <p>&copy; ${copyright.year} ${copyright.name}. All rights reserved.</p>
                    </td>
                </tr>
            </table>
        </body>
        </html>
    `;

  return {
    to: data.mailto,
    subject: data.subject,
    text,
    html,
    senderName: config.WEBSITE.brandName,
  };
};

/*
// order email template not completed yet
const orderEmailTemplate = (data) => {
  const firstName = data.fullname.split(" ")[0];
  const { name: companyName, contact, copyright } = COMPANY_DETAILS;
  return `
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Order Confirmation</title>
        </head>
        <body style="margin: 0; padding: 0; background-color: #f4f4f4; font-family: Arial, sans-serif;">
            <table align="center" border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 600px; background-color: #ffffff; margin: 20px auto; border-radius: 8px; box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);">
                <!-- Header Section -->
                <tr>
                    <td align="center" style="background-color: #007bff; padding: 20px; color: #ffffff; font-size: 24px; font-weight: bold; border-top-left-radius: 8px; border-top-right-radius: 8px;">
                        Thank You for Your Order!
                    </td>
                </tr>

                <!-- Body Section -->
                <tr>
                    <td style="padding: 20px; color: #333333; font-size: 16px; line-height: 1.5;">
                        <p>Hi ${firstName},</p>
                        <p>We’re excited to let you know that your order has been placed successfully! Here are the details of your order:</p>
                        <table style="width: 100%; border: 1px solid #ddd; border-collapse: collapse; margin: 20px 0;">
                            <tr>
                                <td style="padding: 10px; background-color: #f9f9f9; font-weight: bold;">Order Number:</td>
                                <td style="padding: 10px;">[Order Number]</td>
                            </tr>
                            <tr>
                                <td style="padding: 10px; background-color: #f9f9f9; font-weight: bold;">Order Date:</td>
                                <td style="padding: 10px;">[Order Date]</td>
                            </tr>
                            <tr>
                                <td style="padding: 10px; background-color: #f9f9f9; font-weight: bold;">Total Amount:</td>
                                <td style="padding: 10px;">[Total Amount]</td>
                            </tr>
                        </table>
                        <p>Here’s what you ordered:</p>
                        <table style="width: 100%; border: 1px solid #ddd; border-collapse: collapse; margin: 10px 0;">
                            <thead>
                                <tr>
                                    <th style="padding: 10px; background-color: #f9f9f9; border: 1px solid #ddd; text-align: left;">Item</th>
                                    <th style="padding: 10px; background-color: #f9f9f9; border: 1px solid #ddd; text-align: left;">Quantity</th>
                                    <th style="padding: 10px; background-color: #f9f9f9; border: 1px solid #ddd; text-align: left;">Price</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td style="padding: 10px; border: 1px solid #ddd;">[Item Name]</td>
                                    <td style="padding: 10px; border: 1px solid #ddd;">[Quantity]</td>
                                    <td style="padding: 10px; border: 1px solid #ddd;">[Price]</td>
                                </tr>
                                <!-- Repeat this <tr> for more items -->
                            </tbody>
                        </table>
                        <p>You can track your order status by clicking the button below:</p>
                        <p style="text-align: center; margin: 20px 0;">
                            <a href="[Track Order Link]" style="display: inline-block; padding: 10px 20px; background-color: #007bff; color: #ffffff; text-decoration: none; font-size: 16px; border-radius: 4px;">Track My Order</a>
                        </p>
                        <p>If you have any questions, feel free to <a href="mailto:${contact.email}" style="color: #007bff; text-decoration: none;">contact us</a>.</p>
                        <p>Thank you for shopping with us!</p>
                        <p><strong>${companyName}</strong></p>
                    </td>
                </tr>

                <!-- Footer Section -->
                <tr>
                    <td style="background-color: #f4f4f4; text-align: center; padding: 20px; font-size: 12px; color: #777777;">
                        <p>&copy; ${copyright.year} ${copyright.name}. All rights reserved.</p>
                        <p>Need help? <a href="mailto:support@example.com" style="color: #007bff; text-decoration: none;">Contact Support</a></p>
                    </td>
                </tr>
            </table>
        </body>
        </html>
    `;
};
// promotion email template not completed yet
const offerEmailTemplate = (name, email, offer) => {
  return `
        <div>
        <h1>Hello Admin</h1>
        <p>You have received a new offer from ${name}</p>
        <p>Sender's Email: ${email}</p>
        <p>Offer: ${offer}</p>
        </div>
    `;
};
*/

export const defaultEmailTemplate = (data: DefaultEmailData): EmailBody => {
  const { fullname, message, subject } = data;
  const firstName = fullname.split(" ")[0] || fullname;
  const { copyright } = config.WEBSITE;
  const text = `
  Subject: ${subject} \n\n
    Hi ${firstName}, \n\n
    ${message} \n\n
  `;
  const html = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>${subject}</title>
    </head>
    <body style="margin: 0; padding: 0; background-color: #f4f4f4; font-family: Arial, sans-serif;">
        <table align="center" border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 600px; background-color: #ffffff; margin: 20px auto; border-radius: 8px; box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);">
            <!-- Header Section -->
            <tr>
                <td align="center" style="background-color: #007bff; padding: 20px; color: #ffffff; font-size: 24px; font-weight: bold; border-top-left-radius: 8px; border-top-right-radius: 8px;">
                    ${subject}
                </td>
            </tr>

            <!-- Body Section -->
            <tr>
                <td style="padding: 20px; color: #333333; font-size: 16px; line-height: 1.5;">
                    <p>Hi ${firstName},</p>
                    <p>${message}</p>
                    
                </td>
            </tr>

            <!-- Footer Section -->
            <tr>
                <td style="background-color: #f4f4f4; text-align: center; padding: 20px; font-size: 12px; color: #777777;">
                    <p>&copy; ${copyright.year} ${copyright.name}. All rights reserved.</p>
                    <p>Need help? <a href="mailto:support@example.com" style="color: #007bff; text-decoration: none;">Contact Support</a></p>
                </td>
            </tr>
        </table>
    </body>
    </html>
`;
  return {
    to: data.mailto,
    subject: data.subject,
    text,
    html,
    senderName: config.WEBSITE.brandName,
  };
};

/**
 * Generates the appropriate email template based on job type.
 */
export const generateEmailTemplate = (jobData: EmailJobData) => {
  const { type, data } = jobData;
  switch (type) {
    case "welcome":
      return welcomeEmailTemplate(data as WelcomeEmailData);
    case "verification":
      return emailVerificationTemplate(data as VerificationEmailData);
    case "resetPassword":
      return resetPasswordEmailTemplate(data as ResetPasswordEmailData);
    case "contact":
      return contactEmailTemplate(data as DefaultEmailData);
    case "enquiry":
      return enquiryEmailTemplate(data as EnquiryEmailData);
    default:
      return defaultEmailTemplate(data as DefaultEmailData);
  }
};
