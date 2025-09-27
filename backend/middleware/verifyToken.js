const jwt = require('jsonwebtoken');
const JWT_SECRET = "Mun+eeb@-Hello#(*(+dB+)*)";

const verifyToken = (req, res, next) => {
    let token = req.cookies.token;
    

    if (!token) {
        const authHeader = req.headers.authorization;
        if (authHeader && authHeader.startsWith('Bearer ')) {
            token = authHeader.substring(7); // Remove 'Bearer ' prefix
        }
    }
    
    if (!token) {
        return res.status(401).json({ 
            success: false, 
            message: "Unauthorized - no token provided" 
        });
    }
    
    try {
        const decode = jwt.verify(token, JWT_SECRET);
        if (!decode) {
            return res.status(401).json({ 
                success: false, 
                message: "Unauthorized - invalid token" 
            });
        }
        req.userId = decode.userId;
        next();
    } catch (error) {
        console.log(error);
        return res.status(401).json({ 
            success: false, 
            message: "Unauthorized - token verification failed", 
            error 
        });
    }
};

module.exports = verifyToken;