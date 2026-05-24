const express = require("express");
const {
    getUsers,
    getUserProfile,
    updateProfile,
    followUser,
    getUserNetwork,
} = require("../controllers/userController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", protect, getUsers);
router.put("/profile", protect, updateProfile);
router.get("/:id", protect, getUserProfile);
router.put("/:id/follow", protect, followUser);
router.get("/:id/network", protect, getUserNetwork);

module.exports = router;