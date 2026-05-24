import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import api from "../api/axios.js";
import PostCard from "../components/PostCard.jsx";
import Loader from "../components/Loader.jsx";
import { Image, Send, Sparkles, TrendingUp, UserPlus } from "lucide-react";
import "./Feed.css";

const Feed = () => {
    const { user, refreshProfile } = useAuth();
    const [posts, setPosts] = useState([]);
    const [suggestions, setSuggestions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [content, setContent] = useState("");
    const [image, setImage] = useState("");
    const [showImageInput, setShowImageInput] = useState(false);
    const [error, setError] = useState("");
    const [submitLoading, setSubmitLoading] = useState(false);

    const fetchPosts = async () => {
        try {
            const { data } = await api.get("/posts");
            setPosts(data.posts || []);
        } catch (err) {
            console.error("Failed to fetch posts", err);
            // Fallback mock posts for visual shell if API fails
            setPosts([
                {
                    _id: "mock1",
                    content: "Just configured the backend JWT authentication and seed script for Connectly! Ready for full-stack integration.",
                    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c",
                    user: {
                        name: "Alex Morgan",
                        avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde",
                        bio: "Senior Software Engineer @Google",
                    },
                    likes: ["mock_user_1", "mock_user_2"],
                    comments: [
                        {
                            user: { name: "Jessica Chen", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330" },
                            text: "Incredible speed! Let's test the UI integration next.",
                        }
                    ],
                },
                {
                    _id: "mock2",
                    content: "UI UX mockups look super clean. The glassmorphism card style is a game-changer.",
                    image: "",
                    user: {
                        name: "Jessica Chen",
                        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330",
                        bio: "UI/UX Designer",
                    },
                    likes: ["mock_user_1"],
                    comments: [],
                }
            ]);
        } finally {
            setLoading(false);
        }
    };

    const fetchSuggestions = async () => {
        try {
            const { data } = await api.get("/users");
            const followedIds = user?.following || [];
            const notFollowed = data.users.filter(
                (u) => !followedIds.includes(u._id || u.id) && (u._id || u.id) !== (user?._id || user?.id)
            );
            setSuggestions(notFollowed.slice(0, 3));
        } catch (err) {
            console.error("Failed to fetch suggestions", err);
            setSuggestions([
                {
                    _id: "mock_s1",
                    name: "David Smith",
                    bio: "Product Manager @TechCorp",
                    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
                },
                {
                    _id: "mock_s2",
                    name: "Sarah Jenkins",
                    bio: "Developer Advocate @AWS",
                    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80",
                },
            ]);
        }
    };

    useEffect(() => {
        fetchPosts();
        if (user) {
            fetchSuggestions();
        }
    }, [user]);

    const handleCreatePost = async (e) => {
        e.preventDefault();
        setError("");
        
        if (!content.trim()) {
            setError("Post content cannot be empty.");
            return;
        }

        if (content.length > 500) {
            setError("Post content cannot exceed 500 characters.");
            return;
        }

        setSubmitLoading(true);
        try {
            const { data } = await api.post("/posts", { content, image });
            setPosts([data.post, ...posts]);
            setContent("");
            setImage("");
            setShowImageInput(false);
        } catch (err) {
            setError(err.response?.data?.message || "Failed to create post.");
        } finally {
            setSubmitLoading(false);
        }
    };

    const handleLike = async (postId) => {
        try {
            const { data } = await api.put(`/posts/${postId}/like`);
            setPosts(posts.map((p) => (p._id === postId || p.id === postId ? data.post : p)));
        } catch (err) {
            console.error("Failed to like post", err);
        }
    };

    const handleComment = async (postId, text) => {
        try {
            const { data } = await api.post(`/posts/${postId}/comment`, { text });
            setPosts(posts.map((p) => (p._id === postId || p.id === postId ? data.post : p)));
        } catch (err) {
            console.error("Failed to add comment", err);
        }
    };

    const handleDelete = async (postId) => {
        try {
            await api.delete(`/posts/${postId}`);
            setPosts(posts.filter((p) => p._id !== postId && p.id !== postId));
        } catch (err) {
            console.error("Failed to delete post", err);
        }
    };

    const handleFollowSuggestion = async (userId) => {
        try {
            await api.put(`/users/${userId}/follow`);
            setSuggestions(suggestions.filter((s) => s._id !== userId && s.id !== userId));
            if (refreshProfile) {
                await refreshProfile();
            }
        } catch (err) {
            console.error("Failed to follow user", err);
        }
    };

    return (
        <main className="page feed-page">
            <div className="feed-container container">
                {/* Left Sidebar Info */}
                <aside className="feed-sidebar">
                    <div className="sidebar-profile-card card">
                        <div className="profile-bg-gradient"></div>
                        <img 
                            src={user?.avatar || "https://images.unsplash.com/photo-1511367461989-f85a21fda167"} 
                            alt={user?.name} 
                            className="sidebar-avatar" 
                        />
                        <div className="sidebar-info">
                            <h3>{user?.name}</h3>
                            <p>{user?.bio || "Tech Enthusiast"}</p>
                            {user?.location && <span className="sidebar-location">{user.location}</span>}
                        </div>
                        <div className="sidebar-stats">
                            <div className="sidebar-stat-row">
                                <span>Followers</span>
                                <strong>{user?.followers?.length || 0}</strong>
                            </div>
                            <div className="sidebar-stat-row">
                                <span>Following</span>
                                <strong>{user?.following?.length || 0}</strong>
                            </div>
                        </div>
                    </div>
                </aside>

                {/* Center Feed Column */}
                <section className="feed-content">
                    {/* Share Post Editor */}
                    <div className="post-creator card">
                        <div className="creator-header">
                            <img 
                                src={user?.avatar || "https://images.unsplash.com/photo-1511367461989-f85a21fda167"} 
                                alt={user?.name} 
                                className="creator-avatar" 
                            />
                            <form onSubmit={handleCreatePost} className="creator-form">
                                <textarea
                                    placeholder="What is on your mind? Share a post, code snippet, or link..."
                                    value={content}
                                    onChange={(e) => setContent(e.target.value)}
                                    rows={2}
                                />
                                
                                {showImageInput && (
                                    <div className="image-input-container">
                                        <input
                                            type="text"
                                            placeholder="Enter optional image URL..."
                                            className="input image-url-input"
                                            value={image}
                                            onChange={(e) => setImage(e.target.value)}
                                        />
                                    </div>
                                )}

                                {error && <p className="creator-error">{error}</p>}

                                <div className="creator-footer">
                                    <button 
                                        type="button" 
                                        onClick={() => setShowImageInput(!showImageInput)} 
                                        className={`btn-media-toggle ${showImageInput ? "active" : ""}`}
                                    >
                                        <Image size={18} />
                                        <span>Image Link</span>
                                    </button>

                                    <div className="creator-actions-right">
                                        <span className={`char-counter ${content.length > 500 ? "char-over" : ""}`}>
                                            {content.length}/500
                                        </span>
                                        <button 
                                            type="submit" 
                                            className="btn btn-primary btn-post-submit"
                                            disabled={submitLoading || content.length > 500}
                                        >
                                            <span>{submitLoading ? "Sharing..." : "Post"}</span>
                                            <Send size={14} />
                                        </button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>

                    {/* Posts List */}
                    {loading ? (
                        <div className="feed-loader-wrapper">
                            <Loader text="Retrieving posts..." />
                        </div>
                    ) : (
                        <div className="posts-container">
                            {posts.length > 0 ? (
                                posts.map((post) => (
                                    <PostCard
                                        key={post._id || post.id}
                                        post={post}
                                        onLike={handleLike}
                                        onComment={handleComment}
                                        onDelete={handleDelete}
                                    />
                                ))
                            ) : (
                                <div className="empty-feed card">
                                    <Sparkles size={36} className="empty-feed-icon" />
                                    <h3>Feed is empty</h3>
                                    <p>Follow users or post your first update to start building your timeline!</p>
                                </div>
                            )}
                        </div>
                    )}
                </section>

                {/* Right Sidebar: Trends and Suggestions */}
                <aside className="feed-trends">
                    {/* Hashtags Card */}
                    <div className="trends-card card">
                        <div className="trends-card-header">
                            <TrendingUp size={18} className="trend-icon" />
                            <h3>Trending Topics</h3>
                        </div>
                        <div className="trends-list">
                            <div className="trend-item">
                                <span className="trend-name">#javascript</span>
                                <span className="trend-count">1.4k posts</span>
                            </div>
                            <div className="trend-item">
                                <span className="trend-name">#reactjs</span>
                                <span className="trend-count">920 posts</span>
                            </div>
                            <div className="trend-item">
                                <span className="trend-name">#mongodb</span>
                                <span className="trend-count">560 posts</span>
                            </div>
                            <div className="trend-item">
                                <span className="trend-name">#webdevelopment</span>
                                <span className="trend-count">480 posts</span>
                            </div>
                        </div>
                    </div>

                    {/* Recommendations Card */}
                    {suggestions.length > 0 && (
                        <div className="trends-card card recommendations-card">
                            <h3>People You May Know</h3>
                            <div className="suggestions-list">
                                {suggestions.map((sug) => (
                                    <div key={sug._id || sug.id} className="suggestion-item">
                                        <Link to={`/profile/${sug._id || sug.id}`} className="suggestion-link">
                                            <img 
                                                src={sug.avatar || "https://images.unsplash.com/photo-1511367461989-f85a21fda167"} 
                                                alt={sug.name} 
                                                className="suggestion-avatar" 
                                            />
                                            <div className="suggestion-info">
                                                <h4 className="suggestion-name">{sug.name}</h4>
                                                <p className="suggestion-bio">{sug.bio || "Developer"}</p>
                                            </div>
                                        </Link>
                                        <button 
                                            onClick={() => handleFollowSuggestion(sug._id || sug.id)}
                                            className="btn btn-secondary btn-follow-suggestion"
                                            title="Follow User"
                                        >
                                            <UserPlus size={14} />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </aside>
            </div>
        </main>
    );
};

export default Feed;
