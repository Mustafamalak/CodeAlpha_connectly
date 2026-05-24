const Post = require("../models/Post");

// @desc    Get all posts (sorted latest first, populated)
// @route   GET /api/posts
// @access  Private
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

// @desc    Create a post
// @route   POST /api/posts
// @access  Private
const createPost = async (req, res) => {
    try {
        const { content, image } = req.body;

        if (!content || !content.trim()) {
            return res.status(400).json({
                message: "Post content cannot be empty",
            });
        }

        const post = await Post.create({
            user: req.user._id,
            content: content.trim(),
            image: image || "",
        });

        const populatedPost = await Post.findById(post._id)
            .populate("user", "name avatar bio")
            .populate("comments.user", "name avatar");

        res.status(201).json({
            message: "Post created successfully",
            post: populatedPost,
        });
    } catch (error) {
        res.status(500).json({
            message: "Could not create post",
            error: error.message,
        });
    }
};

// @desc    Get logged-in user's posts
// @route   GET /api/posts/my-posts
// @access  Private
const getMyPosts = async (req, res) => {
    try {
        const posts = await Post.find({ user: req.user._id })
            .populate("user", "name avatar bio")
            .populate("comments.user", "name avatar")
            .sort({ createdAt: -1 });

        res.status(200).json({
            count: posts.length,
            posts,
        });
    } catch (error) {
        res.status(500).json({
            message: "Could not fetch your posts",
            error: error.message,
        });
    }
};

// @desc    Get posts by specific user
// @route   GET /api/posts/user/:id
// @access  Private
const getUserPosts = async (req, res) => {
    try {
        const posts = await Post.find({ user: req.params.id })
            .populate("user", "name avatar bio")
            .populate("comments.user", "name avatar")
            .sort({ createdAt: -1 });

        res.status(200).json({
            count: posts.length,
            posts,
        });
    } catch (error) {
        res.status(500).json({
            message: "Could not fetch user's posts",
            error: error.message,
        });
    }
};

// @desc    Like or unlike a post
// @route   PUT /api/posts/:id/like
// @access  Private
const likePost = async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);

        if (!post) {
            return res.status(404).json({
                message: "Post not found",
            });
        }

        const isLiked = post.likes.includes(req.user._id);

        if (isLiked) {
            post.likes = post.likes.filter(
                (id) => id.toString() !== req.user._id.toString()
            );
        } else {
            post.likes.push(req.user._id);
        }

        await post.save();

        const updatedPost = await Post.findById(post._id)
            .populate("user", "name avatar bio")
            .populate("comments.user", "name avatar");

        res.status(200).json({
            message: isLiked ? "Post unliked" : "Post liked",
            post: updatedPost,
        });
    } catch (error) {
        res.status(500).json({
            message: "Like toggle failed",
            error: error.message,
        });
    }
};

// @desc    Comment on a post
// @route   POST /api/posts/:id/comment
// @access  Private
const commentPost = async (req, res) => {
    try {
        const { text } = req.body;

        if (!text || !text.trim()) {
            return res.status(400).json({
                message: "Comment text cannot be empty",
            });
        }

        const post = await Post.findById(req.params.id);

        if (!post) {
            return res.status(404).json({
                message: "Post not found",
            });
        }

        post.comments.push({
            user: req.user._id,
            text: text.trim(),
        });

        await post.save();

        const updatedPost = await Post.findById(post._id)
            .populate("user", "name avatar bio")
            .populate("comments.user", "name avatar");

        res.status(201).json({
            message: "Comment added successfully",
            post: updatedPost,
        });
    } catch (error) {
        res.status(500).json({
            message: "Could not add comment",
            error: error.message,
        });
    }
};

// @desc    Delete a post
// @route   DELETE /api/posts/:id
// @access  Private
const deletePost = async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);

        if (!post) {
            return res.status(404).json({
                message: "Post not found",
            });
        }

        if (post.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                message: "Not authorized to delete this post",
            });
        }

        await Post.deleteOne({ _id: post._id });

        res.status(200).json({
            message: "Post deleted successfully",
            id: post._id,
        });
    } catch (error) {
        res.status(500).json({
            message: "Could not delete post",
            error: error.message,
        });
    }
};

module.exports = {
    getPosts,
    createPost,
    getMyPosts,
    getUserPosts,
    likePost,
    commentPost,
    deletePost,
};