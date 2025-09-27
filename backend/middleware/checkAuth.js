const auth=require("../model/user.js");

const checkauth = async (req, res) => {
    try {
        const user = await auth.findById(req.userId).select("-password");
        if (!user) {
            return res.status(404).json({ success: false, message: "User not found" });
        }
        return res.status(200).json({ success: true, user });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ success: false, message: "Server error", error });
    }
};

    module.exports= {checkauth}