const User = require("../models/User");

// @desc    Get all users except logged-in user
// @route   GET /api/users
// @access  Private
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

// @desc    Get single user profile
// @route   GET /api/users/:id
// @access  Private
const getUserProfile = async (req, res) => {
    try {
        const user = await User.findById(req.params.id).select("-password");

        if (!user) {
            return res.status(404).json({
                message: "User not found",
            });
        }

        res.status(200).json({
            user: {
                ...user.toObject(),
                followersCount: user.followers.length,
                followingCount: user.following.length,
            },
        });
    } catch (error) {
        res.status(500).json({
            message: "Could not fetch user profile",
            error: error.message,
        });
    }
};

// @desc    Update user profile
// @route   PUT /api/users/profile
// @access  Private
const updateProfile = async (req, res) => {
    try {
        const { name, bio, avatar, location } = req.body;
        const user = await User.findById(req.user._id);

        if (!user) {
            return res.status(404).json({
                message: "User not found",
            });
        }

        if (name !== undefined) {
            if (!name.trim()) {
                return res.status(400).json({
                    message: "Name cannot be empty",
                });
            }
            user.name = name;
        }

        if (bio !== undefined) user.bio = bio;
        if (avatar !== undefined) user.avatar = avatar;
        if (location !== undefined) user.location = location;

        await user.save();

        res.status(200).json({
            message: "Profile updated successfully",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                bio: user.bio,
                avatar: user.avatar,
                location: user.location,
                followers: user.followers,
                following: user.following,
            },
        });
    } catch (error) {
        res.status(500).json({
            message: "Could not update profile",
            error: error.message,
        });
    }
};

// @desc    Follow or unfollow a user
// @route   PUT /api/users/:id/follow
// @access  Private
const followUser = async (req, res) => {
    try {
        const targetUserId = req.params.id;
        const currentUserId = req.user._id;

        if (targetUserId.toString() === currentUserId.toString()) {
            return res.status(400).json({
                message: "You cannot follow yourself",
            });
        }

        const targetUser = await User.findById(targetUserId);
        const currentUser = await User.findById(currentUserId);

        if (!targetUser || !currentUser) {
            return res.status(404).json({
                message: "User not found",
            });
        }

        const isFollowing = currentUser.following.includes(targetUserId);

        if (isFollowing) {
            // Unfollow
            currentUser.following = currentUser.following.filter(
                (id) => id.toString() !== targetUserId.toString()
            );
            targetUser.followers = targetUser.followers.filter(
                (id) => id.toString() !== currentUserId.toString()
            );
            
            await currentUser.save();
            await targetUser.save();

            res.status(200).json({
                message: "Unfollowed successfully",
                isFollowing: false,
                followersCount: targetUser.followers.length,
                followingCount: currentUser.following.length,
                user: {
                    id: currentUser._id,
                    name: currentUser.name,
                    following: currentUser.following,
                },
            });
        } else {
            // Follow
            currentUser.following.push(targetUserId);
            targetUser.followers.push(currentUserId);

            await currentUser.save();
            await targetUser.save();

            res.status(200).json({
                message: "Followed successfully",
                isFollowing: true,
                followersCount: targetUser.followers.length,
                followingCount: currentUser.following.length,
                user: {
                    id: currentUser._id,
                    name: currentUser.name,
                    following: currentUser.following,
                },
            });
        }
    } catch (error) {
        res.status(500).json({
            message: "Action failed",
            error: error.message,
        });
    }
};

// @desc    Get user network (followers and following)
// @route   GET /api/users/:id/network
// @access  Private
const getUserNetwork = async (req, res) => {
    try {
        const user = await User.findById(req.params.id)
            .populate("followers", "name avatar bio location")
            .populate("following", "name avatar bio location");

        if (!user) {
            return res.status(404).json({
                message: "User not found",
            });
        }

        res.status(200).json({
            followers: user.followers,
            following: user.following,
        });
    } catch (error) {
        res.status(500).json({
            message: "Could not fetch network data",
            error: error.message,
        });
    }
};

module.exports = {
    getUsers,
    getUserProfile,
    updateProfile,
    followUser,
    getUserNetwork,
};