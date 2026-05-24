const express = require("express");
const {
    getPosts,
    createPost,
    getMyPosts,
    getUserPosts,
    likePost,
    commentPost,
    deletePost,
} = require("../controllers/postController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", protect, getPosts);
router.post("/", protect, createPost);
router.get("/my-posts", protect, getMyPosts);
router.get("/user/:id", protect, getUserPosts);
router.put("/:id/like", protect, likePost);
router.post("/:id/comment", protect, commentPost);
router.delete("/:id", protect, deletePost);

module.exports = router;