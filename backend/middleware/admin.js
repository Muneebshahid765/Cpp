const jwt = require('jsonwebtoken');
const auth = require('../model/user');
const JWT_SECRET = "Mun+eeb@-Hello#(*(+dB+)*)"


const requireAdmin = async(req, res, next) => {
    try {
       
          const token = req.cookies.token || req.header('Authorization')?.replace('Bearer ', '');

        if (!token) {
            return res.status(401).json({ success: false, message: "Not authorized" });
        }

        // Verify token
        const decoded = jwt.verify(token, JWT_SECRET);
        const user = await auth.findById(decoded.userId);

        if (!user) {
            return res.status(401).json({ success: false, message: "Not authorized" });
        }

        // Check if user is admin
        if (user.role !== 'admin') {
            return res.status(403).json({ success: false, message: "Admin access required" });
        }

        req.user = user;
        next();
    } catch (error) {
        console.error("Admin middleware error:", error);
        res.status(500).json({ success: false, message: "Internal server error" });
    }
};

module.exports = requireAdmin;