import nodemailer from 'nodemailer'

const CLIENT_URL = process.env.CLIENT_URL || 'http://localhost:5173'

// Create transporter for Mailtrap
const transporter = nodemailer.createTransport({
  host: "sandbox.smtp.mailtrap.io",
  port: 2525,
  secure: false, // Mailtrap uses unencrypted connection on port 2525
  auth: {
    user: "f5b36c99d89f32",
    pass: "b452ee734d8628"
  }
})

// Send verification email
export async function sendVerificationEmail(email, fullName, userId, verificationToken) {
  try {
    const verificationLink = `${CLIENT_URL}/verify?token=${verificationToken}&id=${userId}`

    const mailOptions = {
      from: process.env.EMAIL_FROM || 'noreply@hirehub.com',
      to: email,
      subject: 'Email Verification - HireHub',
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <style>
              body { font-family: Arial, sans-serif; }
              .container { max-width: 600px; margin: 0 auto; padding: 20px; }
              .header { background-color: #4F46E5; color: white; padding: 20px; text-align: center; }
              .content { padding: 20px; background-color: #f9fafb; }
              .button { display: inline-block; padding: 12px 30px; background-color: #4F46E5; color: white; text-decoration: none; border-radius: 5px; margin: 20px 0; }
              .footer { text-align: center; font-size: 12px; color: #999; margin-top: 20px; }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h1>HireHub</h1>
              </div>
              <div class="content">
                <p>Hi ${fullName},</p>
                <p>Thank you for signing up at HireHub! To complete your registration, please verify your email address by clicking the button below:</p>
                <center>
                  <a href="${verificationLink}" class="button">Verify Email</a>
                </center>
                <p>Or copy and paste this link in your browser:</p>
                <p><a href="${verificationLink}">${verificationLink}</a></p>
                <p>This link will expire in 24 hours.</p>
                <p>If you didn't create this account, please ignore this email.</p>
              </div>
              <div class="footer">
                <p>&copy; 2025 HireHub. All rights reserved.</p>
              </div>
            </div>
          </body>
        </html>
      `
    }

    const info = await transporter.sendMail(mailOptions)
    console.log('Verification email sent:', info.response)
    return { success: true, message: 'Verification email sent' }
  } catch (error) {
    console.error('Error sending verification email:', error)
    return { success: false, error: error.message }
  }
}

// Send password reset email (for future use)
export async function sendPasswordResetEmail(email, fullName, resetToken) {
  try {
    const resetLink = `${CLIENT_URL}/reset-password?token=${resetToken}`

    const mailOptions = {
      from: process.env.EMAIL_FROM || 'noreply@hirehub.com',
      to: email,
      subject: 'Password Reset - HireHub',
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <style>
              body { font-family: Arial, sans-serif; }
              .container { max-width: 600px; margin: 0 auto; padding: 20px; }
              .header { background-color: #4F46E5; color: white; padding: 20px; text-align: center; }
              .content { padding: 20px; background-color: #f9fafb; }
              .button { display: inline-block; padding: 12px 30px; background-color: #4F46E5; color: white; text-decoration: none; border-radius: 5px; margin: 20px 0; }
              .footer { text-align: center; font-size: 12px; color: #999; margin-top: 20px; }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h1>HireHub</h1>
              </div>
              <div class="content">
                <p>Hi ${fullName},</p>
                <p>We received a request to reset your password. Click the button below to set a new password:</p>
                <center>
                  <a href="${resetLink}" class="button">Reset Password</a>
                </center>
                <p>This link will expire in 1 hour.</p>
                <p>If you didn't request this, please ignore this email.</p>
              </div>
              <div class="footer">
                <p>&copy; 2025 HireHub. All rights reserved.</p>
              </div>
            </div>
          </body>
        </html>
      `
    }

    const info = await transporter.sendMail(mailOptions)
    console.log('Password reset email sent:', info.response)
    return { success: true, message: 'Password reset email sent' }
  } catch (error) {
    console.error('Error sending password reset email:', error)
    return { success: false, error: error.message }
  }
}

// Test email configuration
export async function testEmailConfiguration() {
  try {
    await transporter.verify()
    console.log('Email configuration is valid and ready to send emails')
    return { success: true, message: 'Email service is ready' }
  } catch (error) {
    console.error('Email configuration error:', error)
    return { success: false, error: error.message }
  }
}
