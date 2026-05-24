import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import api from "../api/axios.js";
import PostCard from "../components/PostCard.jsx";
import Loader from "../components/Loader.jsx";
import { MapPin, Edit3, UserPlus, UserMinus, FileText, Check, X, Camera } from "lucide-react";
import "./Profile.css";

const Profile = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user: currentUser, refreshProfile } = useAuth();

    const [user, setUser] = useState(null);
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [postsLoading, setPostsLoading] = useState(true);
    const [error, setError] = useState("");

    // Editing State
    const [isEditing, setIsEditing] = useState(false);
    const [editData, setEditData] = useState({
        name: "",
        bio: "",
        avatar: "",
        location: "",
    });
    const [editError, setEditError] = useState("");
    const [editLoading, setEditLoading] = useState(false);

    const isOwnProfile = currentUser && (currentUser.id || currentUser._id) === id;

    const fetchProfileData = async () => {
        setLoading(true);
        try {
            const { data } = await api.get(`/users/${id}`);
            setUser(data.user);
            setEditData({
                name: data.user.name,
                bio: data.user.bio || "",
                avatar: data.user.avatar || "",
                location: data.user.location || "",
            });
        } catch (err) {
            console.error("Failed to fetch user profile", err);
            // Mock profile fallback
            if (isOwnProfile) {
                setUser({
                    ...currentUser,
                    followersCount: currentUser.followers?.length || 0,
                    followingCount: currentUser.following?.length || 0,
                });
                setEditData({
                    name: currentUser.name,
                    bio: currentUser.bio || "",
                    avatar: currentUser.avatar || "",
                    location: currentUser.location || "",
                });
            } else {
                setUser({
                    id: id,
                    name: "Mock Professional",
                    bio: "Software Engineer | Tech Enthusiast | Open Source Contributor",
                    location: "Austin, TX",
                    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d",
                    followersCount: 15,
                    followingCount: 30,
                    followers: [],
                    following: [],
                });
            }
        } finally {
            setLoading(false);
        }
    };

    const fetchUserPosts = async () => {
        setPostsLoading(true);
        try {
            const endpoint = isOwnProfile ? "/posts/my-posts" : `/posts/user/${id}`;
            const { data } = await api.get(endpoint);
            setPosts(data.posts || []);
        } catch (err) {
            console.error("Failed to fetch user posts", err);
            setPosts([]);
        } finally {
            setPostsLoading(false);
        }
    };

    useEffect(() => {
        if (id) {
            fetchProfileData();
            fetchUserPosts();
        }
    }, [id, currentUser]);

    const handleFollowToggle = async () => {
        if (!user) return;
        try {
            const { data } = await api.put(`/users/${user._id || user.id}/follow`);
            setUser({
                ...user,
                followersCount: data.followersCount,
                followers: data.isFollowing 
                    ? [...(user.followers || []), currentUser._id || currentUser.id]
                    : (user.followers || []).filter(i => i !== (currentUser._id || currentUser.id))
            });
            // Update AuthContext user with new following array
            await refreshProfile();
        } catch (err) {
            console.error("Follow action failed", err);
            // Mock follow toggle if API fails
            const isFollowingMock = currentUser?.following?.includes(user._id || user.id);
            const newFollowCount = isFollowingMock ? user.followersCount - 1 : user.followersCount + 1;
            setUser({
                ...user,
                followersCount: newFollowCount
            });
        }
    };

    const handleEditChange = (e) => {
        setEditData({ ...editData, [e.target.name]: e.target.value });
        if (editError) setEditError("");
    };

    const handleEditSubmit = async (e) => {
        e.preventDefault();
        setEditError("");

        const trimmedName = editData.name.trim();

        if (!trimmedName) {
            setEditError("Name cannot be empty.");
            return;
        }

        if (trimmedName.length < 2) {
            setEditError("Name must be at least 2 characters long.");
            return;
        }

        if (editData.bio && editData.bio.length > 160) {
            setEditError("Bio cannot exceed 160 characters.");
            return;
        }

        if (editData.avatar.trim()) {
            const urlRegex = /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([\/\w .-]*)*\/?$/;
            if (!urlRegex.test(editData.avatar.trim())) {
                setEditError("Avatar must be a valid URL (e.g., https://example.com/avatar.jpg).");
                return;
            }
        }

        setEditLoading(true);
        try {
            const { data } = await api.put("/users/profile", editData);
            setUser({
                ...user,
                ...data.user,
                followersCount: user.followersCount,
                followingCount: user.followingCount,
            });
            await refreshProfile();
            setIsEditing(false);
        } catch (err) {
            setEditError(err.response?.data?.message || "Failed to update profile.");
        } finally {
            setEditLoading(false);
        }
    };

    if (loading) {
        return (
            <main className="page profile-page">
                <div className="profile-loader-wrapper">
                    <Loader text="Loading profile details..." />
                </div>
            </main>
        );
    }

    if (!user) {
        return (
            <main className="page profile-page">
                <div className="container error-container card">
                    <h2>Profile Not Found</h2>
                    <p>The user profile you are looking for does not exist or has been removed.</p>
                    <button onClick={() => navigate("/feed")} className="btn btn-primary">Go to Feed</button>
                </div>
            </main>
        );
    }

    const isFollowing = currentUser?.following?.includes(user._id || user.id);

    return (
        <main className="page profile-page">
            <div className="profile-container container">
                {/* Profile Card */}
                <section className="profile-header-card card">
                    <div className="profile-banner"></div>
                    
                    <div className="profile-header-content">
                        <div className="avatar-section">
                            <img 
                                src={user.avatar || "https://images.unsplash.com/photo-1511367461989-f85a21fda167"} 
                                alt={user.name} 
                                className="profile-avatar-large" 
                            />
                        </div>

                        {!isEditing ? (
                            <div className="profile-info-section">
                                <div className="info-title-row">
                                    <h2>{user.name}</h2>
                                    {isOwnProfile ? (
                                        <button onClick={() => setIsEditing(true)} className="btn btn-secondary btn-edit-profile">
                                            <Edit3 size={14} />
                                            <span>Edit Profile</span>
                                        </button>
                                    ) : (
                                        <button 
                                            onClick={handleFollowToggle} 
                                            className={`btn btn-follow-profile ${isFollowing ? "btn-secondary" : "btn-primary"}`}
                                        >
                                            {isFollowing ? <UserMinus size={14} /> : <UserPlus size={14} />}
                                            <span>{isFollowing ? "Unfollow" : "Follow"}</span>
                                        </button>
                                    )}
                                </div>
                                <p className="profile-bio-text">{user.bio || "Tech Enthusiast. Ready to connect."}</p>
                                
                                <div className="profile-meta-row">
                                    {user.location && (
                                        <span className="location-badge">
                                            <MapPin size={14} />
                                            <span>{user.location}</span>
                                        </span>
                                    )}
                                </div>

                                <div className="profile-stats-row">
                                    <div className="stat-item">
                                        <strong>{user.followersCount || 0}</strong>
                                        <span>followers</span>
                                    </div>
                                    <div className="stat-item">
                                        <strong>{user.followingCount || 0}</strong>
                                        <span>following</span>
                                    </div>
                                    <div className="stat-item">
                                        <strong>{posts.length}</strong>
                                        <span>posts</span>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <form onSubmit={handleEditSubmit} className="profile-edit-form">
                                <div className="form-grid">
                                    <div className="form-group">
                                        <label>Full Name</label>
                                        <input
                                            type="text"
                                            name="name"
                                            className="input"
                                            value={editData.name}
                                            onChange={handleEditChange}
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label>Location</label>
                                        <input
                                            type="text"
                                            name="location"
                                            className="input"
                                            value={editData.location}
                                            onChange={handleEditChange}
                                            placeholder="e.g. San Francisco, CA"
                                        />
                                    </div>
                                    <div className="form-group full-width">
                                        <label>Avatar URL</label>
                                        <input
                                            type="text"
                                            name="avatar"
                                            className="input"
                                            value={editData.avatar}
                                            onChange={handleEditChange}
                                            placeholder="Image URL"
                                        />
                                    </div>
                                    <div className="form-group full-width">
                                        <label>Short Bio</label>
                                        <textarea
                                            name="bio"
                                            className="input textarea-bio"
                                            value={editData.bio}
                                            onChange={handleEditChange}
                                            placeholder="Tell others about yourself..."
                                            rows={3}
                                        />
                                    </div>
                                </div>

                                {editError && <div className="form-error">{editError}</div>}

                                <div className="edit-form-actions">
                                    <button 
                                        type="button" 
                                        onClick={() => setIsEditing(false)} 
                                        className="btn btn-secondary"
                                        disabled={editLoading}
                                    >
                                        <X size={14} />
                                        <span>Cancel</span>
                                    </button>
                                    <button 
                                        type="submit" 
                                        className="btn btn-primary"
                                        disabled={editLoading}
                                    >
                                        <Check size={14} />
                                        <span>{editLoading ? "Saving..." : "Save Changes"}</span>
                                    </button>
                                </div>
                            </form>
                        )}
                    </div>
                </section>

                {/* User's Posts Section */}
                <section className="profile-posts-section">
                    <div className="section-title">
                        <FileText size={18} />
                        <h3>{isOwnProfile ? "My Posts" : `${user.name}'s Posts`}</h3>
                    </div>

                    {postsLoading ? (
                        <div className="profile-posts-loader">
                            <Loader text="Fetching posts..." />
                        </div>
                    ) : (
                        <div className="profile-posts-list">
                            {posts.length > 0 ? (
                                posts.map((post) => (
                                    <PostCard
                                        key={post._id || post.id}
                                        post={post}
                                        onLike={async (postId) => {
                                            try {
                                                const { data } = await api.put(`/posts/${postId}/like`);
                                                setPosts(posts.map((p) => (p._id === postId || p.id === postId ? data.post : p)));
                                            } catch (err) {
                                                console.error(err);
                                            }
                                        }}
                                        onComment={async (postId, text) => {
                                            try {
                                                const { data } = await api.post(`/posts/${postId}/comment`, { text });
                                                setPosts(posts.map((p) => (p._id === postId || p.id === postId ? data.post : p)));
                                            } catch (err) {
                                                console.error(err);
                                            }
                                        }}
                                        onDelete={async (postId) => {
                                            try {
                                                await api.delete(`/posts/${postId}`);
                                                setPosts(posts.filter((p) => p._id !== postId && p.id !== postId));
                                            } catch (err) {
                                                console.error(err);
                                            }
                                        }}
                                    />
                                ))
                            ) : (
                                <div className="empty-profile-posts card">
                                    <p>No posts published yet.</p>
                                </div>
                            )}
                        </div>
                    )}
                </section>
            </div>
        </main>
    );
};

export default Profile;
