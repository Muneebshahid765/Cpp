const nodemailer = require('nodemailer');
const AWS = require('aws-sdk');
require('aws-sdk/lib/maintenance_mode_message').suppress = true;

// Configure AWS SDK
AWS.config.update({
    region: process.env.AWS_REGION || 'ap-south-1',
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY
});

// Create SES instance
const ses = new AWS.SES({ apiVersion: '2010-12-01' });

// Create transporter using AWS SDK
const sesTransporter = nodemailer.createTransport({
    SES: ses,
    sendingRate: 1, // Max 1 email per second in sandbox mode
    maxConnections: 1
});

// Enhanced verification function
const verifySESConnection = async () => {
    try {
        console.log("🔍 Checking AWS SES configuration...");
        
        // Check send quota
        const quota = await ses.getSendQuota().promise();
        console.log("📊 Send Quota:", quota);
        
        // Check send statistics
        const stats = await ses.getSendStatistics().promise();
        console.log("📈 Send Statistics:", stats);
        
        // Check if in sandbox mode
        if (quota.MaxSendRate === 1 && quota.Max24HourSend === 200) {
            console.log("⚠️  WARNING: AWS SES is in SANDBOX MODE!");
            console.log("📧 You can only send emails to verified email addresses.");
            console.log("🔗 Verify emails at: https://console.aws.amazon.com/ses/");
            
            // List already verified emails
            await listVerifiedEmails();
        }
        
        // Test basic connection
        await sesTransporter.verify();
        console.log("✅ AWS SES server is ready to send emails");
        
        return true;
    } catch (error) {
        console.error("❌ AWS SES connection failed:", error);
        return false;
    }
};

// Function to verify email address
const verifyEmailAddress = async (email) => {
    try {
        console.log(`🔍 Attempting to verify email address: ${email}`);
        
        const params = {
            EmailAddress: email
        };
        
        const result = await ses.verifyEmailIdentity(params).promise();
        console.log(`✅ Verification request sent to: ${email}`);
        console.log("📧 Check your email and click the verification link from AWS SES");
        
        return result;
    } catch (error) {
        console.error(`❌ Failed to verify email ${email}:`, error);
        throw error;
    }
};

// Function to list verified emails
const listVerifiedEmails = async () => {
    try {
        const result = await ses.listVerifiedEmailAddresses().promise();
        console.log("📧 Currently verified email addresses:", result.VerifiedEmailAddresses);
        
        if (result.VerifiedEmailAddresses.length === 0) {
            console.log("⚠️  No email addresses are verified yet!");
            console.log("📧 You need to verify email addresses to send emails in sandbox mode.");
        }
        
        return result.VerifiedEmailAddresses;
    } catch (error) {
        console.error("❌ Failed to list verified emails:", error);
        throw error;
    }
};

// Function to check if email is verified
const isEmailVerified = async (email) => {
    try {
        const verifiedEmails = await listVerifiedEmails();
        const isVerified = verifiedEmails.includes(email);
        console.log(`📧 Email ${email} is ${isVerified ? 'VERIFIED' : 'NOT VERIFIED'}`);
        return isVerified;
    } catch (error) {
        console.error("❌ Failed to check email verification:", error);
        return false;
    }
};

// Function to send email only if recipient is verified (in sandbox mode)
const sendEmailSafely = async (mailOptions) => {
    try {
        // Check if we're in sandbox mode
        const quota = await ses.getSendQuota().promise();
        const isSandboxMode = quota.MaxSendRate === 1 && quota.Max24HourSend === 200;
        
        if (isSandboxMode) {
            console.log("⚠️  In sandbox mode - checking email verification...");
            
            // Check if recipient email is verified
            const isRecipientVerified = await isEmailVerified(mailOptions.to);
            
            if (!isRecipientVerified) {
                console.log(`❌ Cannot send email to ${mailOptions.to} - email not verified`);
                console.log("📧 Please verify the email address first using verifyEmailAddress()");
                
                // Automatically attempt to verify the email
                console.log("🔄 Attempting to send verification request...");
                await verifyEmailAddress(mailOptions.to);
                
                return {
                    success: false,
                    message: "Email not verified. Verification request sent to recipient.",
                    needsVerification: true
                };
            }
        }
        
        // Send the email
        const response = await sesTransporter.sendMail(mailOptions);
        console.log("✅ Email sent successfully:", response.messageId);
        
        return {
            success: true,
            message: "Email sent successfully",
            response,
            messageId: response.messageId
        };
        
    } catch (error) {
        console.error("❌ Error sending email:", error);
        throw error;
    }
};

// Initialize and verify connection
verifySESConnection();

module.exports = {
    sesTransporter,
    ses,
    sender: {
        email: process.env.SES_SENDER_EMAIL,
        name: process.env.SES_SENDER_NAME
    },
    verifyEmailAddress,
    listVerifiedEmails,
    isEmailVerified,
    verifySESConnection,
    sendEmailSafely
};