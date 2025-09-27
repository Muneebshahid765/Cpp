// emailVerificationScript.js
const { verifyEmailAddress, listVerifiedEmails, isEmailVerified } = require('./mailtrap.config.js');

const verifyEmails = async () => {
    console.log("🚀 Starting email verification process...");
    
    try {
        // List currently verified emails
        console.log("\n📋 Current verified emails:");
        await listVerifiedEmails();
        
        // Emails to verify
        const emailsToVerify = [
            'comender786@gmail.com',      // Sender email
            'muneebshahid765@gmail.com'   // Recipient email
        ];
        
        console.log("\n🔄 Verifying emails...");
        
        for (const email of emailsToVerify) {
            try {
                // Check if already verified
                const isVerified = await isEmailVerified(email);
                
                if (isVerified) {
                    console.log(`✅ ${email} is already verified`);
                } else {
                    console.log(`📧 Sending verification request to ${email}`);
                    await verifyEmailAddress(email);
                    console.log(`✅ Verification request sent to ${email}`);
                }
            } catch (error) {
                console.error(`❌ Failed to verify ${email}:`, error.message);
            }
        }
        
        console.log("\n📧 Please check your email(s) and click the verification links from AWS SES");
        console.log("🔗 You can also verify emails manually in AWS SES Console:");
        console.log("   https://console.aws.amazon.com/ses/home?region=ap-south-1#/comender786@gmail.com");
        
    } catch (error) {
        console.error("❌ Error in verification process:", error);
    }
};

// Run the verification
verifyEmails();