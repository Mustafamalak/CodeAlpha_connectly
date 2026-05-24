const Post = require("../models/Post");

const getPosts = async (req, res) => {
    try {
        const posts = await Post.find()
            .populate("user", "name avatar bio")
            .populate("comments.user", "name avatar")
            .sort({ createdAt: -1 });

        res.status(200).json({
            count: posts.length,
            posts,
        });
    } catch (error) {
        res.status(500).json({
            message: "Could not fetch posts",
            error: error.message,
        });
    }
};

module.exports = {
    getPosts,
};