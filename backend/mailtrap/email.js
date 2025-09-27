const { VERIFICATION_EMAIL_TEMPLATE } = require('./emailTemplate'); 
const { RESET_PASSWORD_EMAIL_TEMPLATE } = require('./resetPassword');
const { PASSWORD_RESET_SUCCESS_TEMPLATE } = require('./successfulReset');

const { sender, sendEmailSafely, verifyEmailAddress, isEmailVerified } = require('./mailtrap.config.js');

const sendVerificationEmail = async (email, name, verificationToken) => {
    const companyName = "Welcome E-Commerce Shop";
    
    try {
        console.log(`📧 Attempting to send verification email to: ${email}`);
        console.log(`📧 From: ${sender.email}`);
        console.log(`📧 Sender name: ${sender.name}`);
        
        // Check if email is verified first
        const isVerified = await isEmailVerified(email);
        if (!isVerified) {
            console.log(`⚠️  Email ${email} is not verified. Sending verification request...`);
            await verifyEmailAddress(email);
            return {
                success: false,
                message: "Recipient email not verified. Verification request sent. Please check your email and verify with AWS SES first.",
                needsVerification: true
            };
        }
        
        const mailOptions = {
            from: `"${sender.name}" <${sender.email}>`,
            to: email,
            subject: "Verify your email - E-Commerce Shop",
            html: VERIFICATION_EMAIL_TEMPLATE(name, companyName, verificationToken),
            text: `Hello ${name}, please verify your email using this token: ${verificationToken}`,
             headers: {
                'List-Unsubscribe': '<mailto:comender786@gmail.com>'
            }
        };

        const result = await sendEmailSafely(mailOptions);
        
        if (result.success) {
            console.log("✅ Verification email sent successfully:");
            console.log("📧 Message ID:", result.messageId);
            
            return {
                success: true,
                message: "Verification email sent successfully",
                response: result.response,
                verificationToken,
                messageId: result.messageId
            };
        } else {
            return result;
        }
        
    } catch (error) {
        console.error("❌ Error sending verification email:", error);
        throw new Error(`Failed to send verification email: ${error.message}`);
    }
};

const sendWelcomeEmail = async (email, name) => {
    try {
        console.log(`📧 Attempting to send welcome email to: ${email}`);
        
        // Check if email is verified first
        const isVerified = await isEmailVerified(email);
        if (!isVerified) {
            console.log(`⚠️  Email ${email} is not verified. Cannot send welcome email.`);
            return {
                success: false,
                message: "Recipient email not verified. Please verify with AWS SES first.",
                needsVerification: true
            };
        }
        
        const welcomeHtml = `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f9f9f9;">
                <div style="background-color: white; padding: 30px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
                    <h2 style="color: #333; text-align: center; margin-bottom: 30px;">🎉 Welcome to E-Commerce Shop!</h2>
                    <p style="font-size: 16px; color: #555;">Dear ${name},</p>
                    <p style="font-size: 16px; color: #555;">Welcome to our platform! We're excited to have you as part of our community.</p>
                    
                    <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 20px; border-radius: 8px; margin: 25px 0;">
                        <h3 style="margin: 0 0 15px 0; color: white;">🚀 You can now:</h3>
                        <ul style="margin: 0; padding-left: 20px; line-height: 1.6;">
                            <li>Browse our extensive product catalog</li>
                            <li>Add items to your cart</li>
                            <li>Track your orders in real-time</li>
                            <li>Manage your account settings</li>
                            <li>Enjoy exclusive member discounts</li>
                        </ul>
                    </div>
                    
                    <p style="font-size: 16px; color: #555;">If you have any questions, our support team is here to help!</p>
                    <p style="font-size: 16px; color: #555;">Happy shopping! 🛍️</p>
                    
                    <div style="text-align: center; margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee;">
                        <p style="margin: 0; color: #888;">Best regards,</p>
                        <p style="margin: 5px 0 0 0; font-weight: bold; color: #333;">The E-Commerce Team</p>
                    </div>
                </div>
            </div>
        `;

        const mailOptions = {
            from: `"${sender.name}" <${sender.email}>`,
            to: email,
            subject: "🎉 Welcome to E-Commerce Shop!",
            html: welcomeHtml,
            text: `Welcome ${name}! Thanks for joining our e-commerce platform. You can now browse products, add items to cart, track orders, and manage your account.`
        };

        const result = await sendEmailSafely(mailOptions);
        
        if (result.success) {
            console.log("✅ Welcome email sent successfully:", result.messageId);
            return {
                success: true,
                message: "Welcome email sent successfully",
                response: result.response,
                messageId: result.messageId
            };
        } else {
            return result;
        }
        
    } catch (error) {
        console.error("❌ Error sending welcome email:", error);
        throw new Error(`Failed to send welcome email: ${error.message}`);
    }
};

const sendPasswordResetEmail = async (email, name, resetToken) => {
    const companyName = "E-Commerce Shop";
    const resetUrl = `http://localhost:5173/reset-password/${resetToken}`;

    try {
        console.log(`📧 Attempting to send password reset email to: ${email}`);
        
        // Check if email is verified first
        const isVerified = await isEmailVerified(email);
        if (!isVerified) {
            console.log(`⚠️  Email ${email} is not verified. Cannot send password reset email.`);
            return {
                success: false,
                message: "Recipient email not verified. Please verify with AWS SES first.",
                needsVerification: true
            };
        }
        
        const mailOptions = {
            from: `"${sender.name}" <${sender.email}>`,
            to: email,
            subject: "🔒 Password Reset Request - E-Commerce Shop",
            html: RESET_PASSWORD_EMAIL_TEMPLATE(name, companyName, resetUrl),
            text: `Hello ${name}, you can reset your password using this link: ${resetUrl}`
        };

        const result = await sendEmailSafely(mailOptions);
        
        if (result.success) {
            console.log("✅ Password reset email sent successfully:", result.messageId);
            return {
                success: true,
                message: "Password reset email sent successfully",
                response: result.response,
                messageId: result.messageId
            };
        } else {
            return result;
        }
        
    } catch (error) {
        console.error("❌ Error sending password reset email:", error);
        throw new Error(`Failed to send password reset email: ${error.message}`);
    }
};

const sendPasswordResetSuccessEmail = async (email, name) => {
    const companyName = "E-Commerce Shop";
    const contactSupportEmail = "support@ecommerceshop.com";

    try {
        console.log(`📧 Attempting to send password reset success email to: ${email}`);
        
        // Check if email is verified first
        const isVerified = await isEmailVerified(email);
        if (!isVerified) {
            console.log(`⚠️  Email ${email} is not verified. Cannot send success email.`);
            return {
                success: false,
                message: "Recipient email not verified. Please verify with AWS SES first.",
                needsVerification: true
            };
        }
        
        const mailOptions = {
            from: `"${sender.name}" <${sender.email}>`,
            to: email,
            subject: "✅ Password Reset Successful - E-Commerce Shop",
            html: PASSWORD_RESET_SUCCESS_TEMPLATE(name, companyName, contactSupportEmail),
            text: `Hello ${name}, your password has been successfully reset. If you didn't make this change, please contact support immediately at ${contactSupportEmail}.`
        };

        const result = await sendEmailSafely(mailOptions);
        
        if (result.success) {
            console.log(`✅ Password reset confirmation email sent successfully to ${email}:`, result.messageId);
            return {
                success: true,
                message: "Password reset confirmation email sent successfully",
                response: result.response,
                messageId: result.messageId
            };
        } else {
            return result;
        }
        
    } catch (error) {
        console.error(`❌ Failed to send password reset confirmation email to ${email}:`, error);
        throw new Error(`Failed to send password reset confirmation email: ${error.message}`);
    }
};

// Helper function to manually verify an email address
const manualEmailVerification = async (email) => {
    try {
        console.log(`🔄 Manually verifying email: ${email}`);
        const result = await verifyEmailAddress(email);
        console.log(`✅ Verification request sent to ${email}`);
        console.log("📧 Please check your email and click the verification link from AWS SES");
        return result;
    } catch (error) {
        console.error(`❌ Failed to verify email ${email}:`, error);
        throw error;
    }
};

module.exports = {
    sendVerificationEmail,
    sendWelcomeEmail,
    sendPasswordResetEmail,
    sendPasswordResetSuccessEmail,
    manualEmailVerification
};