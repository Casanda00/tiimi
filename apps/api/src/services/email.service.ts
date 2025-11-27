import nodemailer from 'nodemailer';
import { env } from '../config/env';

const transporter = nodemailer.createTransport({
  host: env.SMTP_HOST || 'smtp.gmail.com',
  port: env.SMTP_PORT || 587,
  secure: false,
  auth: {
    user: env.SMTP_USER,
    pass: env.SMTP_PASS,
  },
});

export const sendVerificationEmail = async (email: string, token: string) => {
  const verificationUrl = `${env.FRONTEND_URL}/auth/verify?token=${token}`;
  
  await transporter.sendMail({
    from: env.SMTP_FROM || 'noreply@tiimi.fi',
    to: email,
    subject: 'Verify your Tiimi account',
    html: `
      <h1>Welcome to Tiimi!</h1>
      <p>Please verify your email address by clicking the link below:</p>
      <a href="${verificationUrl}">${verificationUrl}</a>
      <p>This link will expire in 24 hours.</p>
    `,
  });
};

export const sendPasswordResetEmail = async (email: string, token: string) => {
  const resetUrl = `${env.FRONTEND_URL}/auth/reset-password?token=${token}`;
  
  await transporter.sendMail({
    from: env.SMTP_FROM || 'noreply@tiimi.fi',
    to: email,
    subject: 'Reset your Tiimi password',
    html: `
      <h1>Password Reset Request</h1>
      <p>Click the link below to reset your password:</p>
      <a href="${resetUrl}">${resetUrl}</a>
      <p>This link will expire in 1 hour.</p>
      <p>If you didn't request this, please ignore this email.</p>
    `,
  });
};

export const sendNotificationEmail = async (email: string, subject: string, content: string) => {
  await transporter.sendMail({
    from: env.SMTP_FROM || 'noreply@tiimi.fi',
    to: email,
    subject,
    html: content,
  });
};
