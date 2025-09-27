const express = require('express');
const authRouter = express.Router();
const { body, validationResult } = require('express-validator');
const auth = require('../model/user');
const bcrypt = require('bcrypt');
const crypto=require('crypto')
const { generateTokenAndCookie } = require('../function/TokenAndCookie');
const { sendVerificationEmail, sendWelcomeEmail, sendPasswordResetEmail, sendPasswordResetSuccessEmail} = require('../mailtrap/email');
const { ENVIRONMENT } = require('../mailtrap/mailtrap.config');
// const requireAdmin = require('../middleware/admin.js'); 
const verifyToken = require("../middleware/verifyToken.js")
// const { checkauth }=require("../middleware/checkAuth.js")

authRouter.post('/sign', [
    body("name", "Name must be at least 4 characters long").isLength({ min: 4 }),
    body("email", "Enter a valid email").isEmail(),
    body("password", "Password must be at least 8 characters long").isLength({ min: 8 }),
], async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ 
            success: false,
            errors: errors.array() 
        });
    }

    // Grab role from the body, defaulting to 'user'

    
    const { email, password, name, role = 'user' } = req.body;

    try {
        if (!email || !password || !name) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }
        
        const existingUser = await auth.findOne({ email });
        if (existingUser) {
            return res.status(409).json({ 
                success: false, 
                message: "User already exists with this email" 
            });
        }

        // *** THE FIX IS HERE ***
        // Only check for an existing admin IF the new user is trying to be an admin.
        if (role === 'admin') {
            const existingAdmin = await auth.findOne({ role: 'admin' });
            if (existingAdmin) {
                return res.status(403).json({ // 403 Forbidden is more appropriate
                    success: false, 
                    message: "An admin account already exists. Cannot create another one." 
                });
            }
        }

        const salt = await  bcrypt.genSalt(15);
        const hashpass = await bcrypt.hash(password, salt);
        const verificationToken = Math.floor(100000 + Math.random() * 900000).toString();

        const user = new auth({
            email,
            password: hashpass,
            name,
            verificationToken,
            verificationTokenExpireAt: Date.now() + 24 * 60 * 60 * 1000,
            isVerified: false,
            role: role // Use the role from the request body
        });

        await user.save();
        
        // Don't send verification email for an admin, assume they are pre-verified
        if(role !== 'admin') {
            await sendVerificationEmail(email, name, verificationToken);
        } else {
            user.isVerified = true; // Auto-verify the admin
            await user.save();
        }

        const token = generateTokenAndCookie(res, user._id);

        return res.status(201).json({
            success: true,
            message: "User created successfully. A verification email has been sent.",
            user: {
                _id: user._id,
                email: user.email,
                name: user.name,
                isVerified: user.isVerified,
                role: user.role
            },
            token
        });

    } catch (error) {
        console.error("Signup Error:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
});
 
authRouter.put('/update/:id',  [
     body("name", "Name must be at least 4 characters long").isLength({ min: 4 })
], 
// requireAdmin,
verifyToken,
async(req,res)=>{

const{name}=req.body 
const updateUser=await auth.findById(req.params.id);
if (!updateUser){
                return res.status(404).json({ error: "Product not found" });
            }
            const newUser = {};
         if(name){
        newUser.name=name
         }   
        //  if(role !== 'admin'){
        //   newUser.role=role
        //  }   
        //  else{
        //     res.status(401).json("admin is already exist")
        //  }

    const update = await auth.findByIdAndUpdate(
                  req.params.id, 
                  { $set: newUser }, 
                  { new: true } 
              );
              
              if (!update) {
                  return res.status(404).json({ error: "Could not update the product." });
              }
              return res.status(201).json(update);

})

authRouter.post('/verify', async (req, res) => {
    const { code } = req.body;
    if (!code) {
        return res.status(400).json({ success: false, message: "Verification code is required." });
    }

    try {
        const user = await auth.findOne({
            verificationToken: code,
            verificationTokenExpireAt: { $gt: Date.now() }
        });

        if (!user) {
            return res.status(400).json({ success: false, message: "Invalid or expired verification code" });
        }

        user.isVerified = true;
        user.verificationToken = undefined;
        user.verificationTokenExpireAt = undefined;
        await user.save();

        await sendWelcomeEmail(user.email, user.name);

        // Generate token after verification
        const token = generateTokenAndCookie(res, user._id);

        res.status(200).json({
            success: true,
            message: "Email has been verified successfully. Welcome!",
            user: {
                _id: user._id,
                email: user.email,
                name: user.name,
                isVerified: user.isVerified
            },
            token: token  // Include the token in the response
        });

    } catch (error) {
         // <-- FIX: Use 500 for server errors, not 404. Also, provide a cleaner error response.
         console.error("Verification Error:", error);
         return res.status(500).json({
             success: false,
             message: "Internal Server Error",
             error: ENVIRONMENT === 'development' ? error.message : undefined
         });
    }
});
authRouter.post('/logout',async(req,res)=>{
    res.clearCookie("token");
    res.status(200).json({success:true,message:"Logout Successfully"})
})

authRouter.post('/login',async(req,res)=>{
    const {password,email}=req.body
    try {
        const user=await auth.findOne({email})

        if(!user){
            return res.status(400).json({success:false, message:"Invalid credential"})
        }
        const isPassword = await bcrypt.compare(password, user.password)
        if(!isPassword){
            return res.status(400).json({success:false, message:"Invalid credential"})
        }
      const token = generateTokenAndCookie(res,user._id)
        user.date=new Date();

        await user.save();

           res.status(200).json({
            success: true,
            message: "You have Login successfully. Welcome!",
            user: {
                ...user._doc,              
              password: undefined,
            },
            token: token,
            role: user.role 
        });

    } catch (error) {
        return res.status(400).json({success:false, message:"Internal server error",error})
    }
})

authRouter.post('/forgot-password', async (req, res) => {
    const { email } = req.body;
    if (!email) {
        return res.status(400).json({ success: false, message: "Email is required" });
    }

    try {
        const user = await auth.findOne({ email });

        
        if (!user) {
            return res.status(200).json({ 
                success: true, 
                message: "If a user with that email exists, a password reset link has been sent." 
            });
        }

    
        const resetToken = crypto.randomBytes(20).toString('hex');
        
       
        user.resetPasswordToken = resetToken;
        
        user.resetPasswordExpireAt = Date.now() + 60 * 60 * 1000; 

        await user.save();

        
        try {
            await sendPasswordResetEmail(user.email, user.name, resetToken);
            res.status(200).json({ 
                success: true, 
                message: "If a user with that email exists, a password reset link has been sent." 
            });
        } catch (emailError) {
            
             user.resetPasswordToken = undefined;
             user.resetPasswordExpireAt = undefined;
             await user.save();
             console.error("Failed to send reset email:", emailError);
             return res.status(500).json({ success: false, message: "Could not send reset email. Please try again later." });
        }

    } catch (error) {
        console.error("Forgot Password Error:", error);
        return res.status(500).json({ success: false, message: "Internal server error" });
    }
});

authRouter.post('/reset-password/:token', [
    
    body("password", "Password must be at least 8 characters long").isLength({ min: 8 })
], async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ success: false, errors: errors.array() });
    }

    try {
        const { token } = req.params;
        const { password } = req.body;

        const user = await auth.findOne({
            resetPasswordToken: token,
            resetPasswordExpireAt: { $gt: Date.now() }
        });

        if (!user) {
            return res.status(400).json({ success: false, message: "Invalid or expired password reset token." });
        }

        const salt = await bcrypt.genSalt(15);
        user.password = await bcrypt.hash(password, salt);
        user.resetPasswordToken = undefined;
        user.resetPasswordExpireAt = undefined;

        await user.save();

        
        sendPasswordResetSuccessEmail(user.email, user.name);

        generateTokenAndCookie(res, user._id);

        res.status(200).json({ success: true, message: "Password has been reset successfully." });

    } catch (error) {
        console.error("Reset Password Error:", error);
        return res.status(500).json({ success: false, message: "Internal server error" });
    }
});


// const verifyToken  = require('../middleware/verifyToken');

// Protected route


const {oauth2client}=require('../util/googleConfig.js');
const axios = require('axios');

authRouter.get('/google', async (req, res) => {
    try {
        const { code } = req.query;
        
        if (!code) {
            return res.status(400).json({
                success: false,
                message: "Authorization code is required"
            });
        }
        
        console.log('Received Google auth code:', code);
        
        // Get tokens from Google
        const googleRes = await oauth2client.getToken(code);
        console.log('Google token response:', googleRes.tokens);
        
        oauth2client.setCredentials(googleRes.tokens);
        
        // Get user info from Google
        const userRes = await axios.get(
            `https://www.googleapis.com/oauth2/v1/userinfo?alt=json&access_token=${googleRes.tokens.access_token}`
        );
        
        console.log('Google user data:', userRes.data);
        
        const { email, name } = userRes.data;
        
        // if (!email || !name) {
        //     return res.status(400).json({
        //         success: false,
        //         message: "Failed to retrieve user information from Google"
        //     });
        // }
        
        // Check if user exists
        let user = await auth.findOne({ email });
        console.log('Existing user found:', !!user);
        
        if (!user) {
            console.log('Creating new user...');
            // Create new user if doesn't exist

                const randomPassword = crypto.randomBytes(32).toString('hex');
            
            // Salt and hash the password
            const salt = await bcrypt.genSalt(12); // 12 rounds is a good balance
            const hashedPassword = await bcrypt.hash(randomPassword, salt);  

            user = new auth({
                name,
                email,
                isVerified: true, // Google users are automatically verified
                password: hashedPassword, // Dummy password
                role: 'user', // Default role
        

            });
            
            const savedUser = await user.save();
            console.log('User saved successfully:', savedUser._id);
        } else {
            console.log('User already exists:', user._id);
        }
        
        // Generate token after user is created/saved
        const token = generateTokenAndCookie(res, user._id);
        console.log('Token generated successfully');
        
        return res.status(200).json({
            success: true,
            message: "Google authentication successful",
            
            user: {
                _id: user._id,
                name: user.name,
                email: user.email,
                isVerified: user.isVerified,
                role: user.role
            },
            token,
        });
        
    } catch (error) {
        console.error("Google auth error:", error);
        
        // More specific error handling
        if (error.response) {
            console.error("Google API error:", error.response.data);
        }
        
        return res.status(500).json({
            success: false,
            message: "Google authentication failed",
            error: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
});
// authRouter.get("/check",verifyToken,checkauth);

authRouter.get('/fetchUser/me', verifyToken, async (req, res) => {
    try {
        // Find user by the ID from the verified token (req.userId)
        const user = await auth.findById(req.userId);
        
        if (!user) {
            return res.status(404).json({ 
                success: false,
                message: "User not found"
            });
        }

        return res.status(200).json({
            success: true,
            user: {
                id:user._id,
               name:user.name,
               email:user.email,
               isVerified:user.isVerified,
               role:user.role,
               date:user.date
            }
            
        });

    } catch (error) {
        console.error("Fetch User Error:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
});

module.exports = authRouter; 

