const { VERIFICATION_EMAIL_TEMPLATE } = require('./emailTemplate'); 
const { RESET_PASSWORD_EMAIL_TEMPLATE } = require('./resetPassword');
const { PASSWORD_RESET_SUCCESS_TEMPLATE } = require('./successfulReset');
const { ses, sender } = require('./mailtrap.config.js');

// Unified email sending function
const sendEmail = async (to, subject, html, text) => {
  const params = {
    Destination: {
      ToAddresses: [to]
    },
    Message: {
      Body: {
        Html: { Charset: "UTF-8", Data: html },
        Text: { Charset: "UTF-8", Data: text || html.replace(/<[^>]*>?/gm, '') }
      },
      Subject: { Charset: "UTF-8", Data: subject }
    },
    Source: `"${sender.name}" <${sender.email}>`
  };

  try {
    const response = await ses.sendEmail(params).promise();
    return response;
  } catch (error) {
    console.error("SES Error:", error);
    throw error;
  }
};

// Verification Email
const sendVerificationEmail = async (email, name, verificationToken) => {
  const companyName = "E-Commerce Shop";
  const html = VERIFICATION_EMAIL_TEMPLATE(name, companyName, verificationToken);
  const text = `Hello ${name}, verify your email with token: ${verificationToken}`;
  
  try {
    const response = await sendEmail(email, "Verify your email", html, text);
    return {
      success: true,
      message: "Verification email sent",
      response,
      verificationToken
    };
  } catch (error) {
    throw new Error(`Failed to send verification email: ${error.message}`);
  }
};

// Welcome Email
const sendWelcomeEmail = async (email, name) => {
  const welcomeHtml = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #333;">Welcome to Our E-Commerce Shop!</h2>
      <p>Dear ${name},</p>
      <p>Welcome to our platform! We're excited to have you as part of our community.</p>
      <p>You can now:</p>
      <ul>
        <li>Browse our products</li>
        <li>Add items to your cart</li>
        <li>Track your orders</li>
        <li>Manage your account</li>
      </ul>
      <p>If you have any questions, feel free to contact our support team.</p>
      <p>Best regards,<br>The E-Commerce Team</p>
    </div>
  `;

  const text = `Welcome ${name}! Thanks for joining our e-commerce platform.`;
  
  try {
    const response = await sendEmail(email, "Welcome to Our E-Commerce Shop!", welcomeHtml, text);
    return {
      success: true,
      message: "Welcome email sent successfully",
      response
    };
  } catch (error) {
    throw new Error(`Failed to send welcome email: ${error.message}`);
  }
};

// Password Reset Email
const sendPasswordResetEmail = async (email, name, resetToken) => {
  const companyName = "E-Commerce Shop";
  const resetUrl = `http://localhost:5173/reset-password/${resetToken}`;
  const html = RESET_PASSWORD_EMAIL_TEMPLATE(name, companyName, resetUrl);
  const text = `Hello ${name}, you can reset your password using this link: ${resetUrl}`;

  try {
    const response = await sendEmail(email, "Password Reset Request", html, text);
    return {
      success: true,
      message: "Password reset email sent successfully",
      response
    };
  } catch (error) {
    throw new Error(`Failed to send password reset email: ${error.message}`);
  }
};

// Password Reset Success Email
const sendPasswordResetSuccessEmail = async (email, name) => {
  const companyName = "E-Commerce Shop";
  const contactSupportEmail = "support@yourcompany.com";
  const html = PASSWORD_RESET_SUCCESS_TEMPLATE(name, companyName, contactSupportEmail);
  const text = `Hello ${name}, your password has been successfully reset. If you didn't make this change, please contact support at ${contactSupportEmail}`;

  try {
    const response = await sendEmail(email, "Password Reset Successful", html, text);
    return {
      success: true,
      message: "Password reset confirmation email sent successfully",
      response
    };
  } catch (error) {
    throw new Error(`Failed to send password reset confirmation email: ${error.message}`);
  }
};

module.exports = {
  sendVerificationEmail,
  sendWelcomeEmail,
  sendPasswordResetEmail,
  sendPasswordResetSuccessEmail 
};