const User = require("../models/User");

const getUsers = async (req, res) => {
    try {
        const users = await User.find({ _id: { $ne: req.user._id } })
            .select("-password")
            .sort({ createdAt: -1 });

        res.status(200).json({
            count: users.length,
            users,
        });
    } catch (error) {
        res.status(500).json({
            message: "Could not fetch users",
            error: error.message,
        });
    }
};

module.exports = {
    getUsers,
};