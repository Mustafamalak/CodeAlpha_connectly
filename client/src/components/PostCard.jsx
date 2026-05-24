import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { Heart, MessageSquare, Send, Trash2 } from "lucide-react";
import "./PostCard.css";

const formatDate = (dateString) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    });
};

const formatCommentDate = (dateString) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    });
};

const PostCard = ({ post, onLike, onComment, onDelete }) => {
    const { user: currentUser } = useAuth();
    const [commentText, setCommentText] = useState("");
    const [showComments, setShowComments] = useState(false);

    // Fallbacks for mock presentation in shell
    const author = post?.user || {
        name: "Anonymous User",
        avatar: "https://images.unsplash.com/photo-1511367461989-f85a21fda167",
        bio: "Explorer",
    };
    const likes = post?.likes || [];
    const comments = post?.comments || [];
    const isLiked = currentUser ? likes.includes(currentUser.id || currentUser._id) : false;

    const handleLikeClick = () => {
        if (onLike) {
            onLike(post._id || post.id);
        }
    };

    const handleCommentSubmit = (e) => {
        e.preventDefault();
        if (!commentText.trim()) return;
        if (onComment) {
            onComment(post._id || post.id, commentText);
            setCommentText("");
        }
    };

    const handleDeleteClick = () => {
        if (window.confirm("Are you sure you want to delete this post?") && onDelete) {
            onDelete(post._id || post.id);
        }
    };

    const isAuthor = currentUser && author && (author._id || author.id) === (currentUser.id || currentUser._id);

    return (
        <article className="post-card card">
            {/* Header */}
            <div className="post-header">
                <Link to={`/profile/${author._id || author.id}`} className="post-author-info">
                    <img 
                        src={author.avatar || "https://images.unsplash.com/photo-1511367461989-f85a21fda167"} 
                        alt={author.name} 
                        className="post-avatar" 
                    />
                    <div>
                        <h4 className="post-author-name">{author.name}</h4>
                        <div className="post-meta-sub">
                            <span className="post-author-bio">{author.bio}</span>
                            {post.createdAt && (
                                <>
                                    <span className="meta-bullet">•</span>
                                    <span className="post-date">{formatDate(post.createdAt)}</span>
                                </>
                            )}
                        </div>
                    </div>
                </Link>

                {isAuthor && onDelete && (
                    <button onClick={handleDeleteClick} className="btn-delete-post" title="Delete Post">
                        <Trash2 size={16} />
                    </button>
                )}
            </div>

            {/* Content */}
            <div className="post-content">
                <p className="post-text">{post.content}</p>
                {post.image && (
                    <div className="post-image-wrapper">
                        <img src={post.image} alt="Post attachment" className="post-image" />
                    </div>
                )}
            </div>

            {/* Actions Bar */}
            <div className="post-actions">
                <button 
                    onClick={handleLikeClick} 
                    className={`action-btn like-btn ${isLiked ? "active" : ""}`}
                >
                    <Heart size={18} fill={isLiked ? "currentColor" : "none"} />
                    <span>{likes.length} Likes</span>
                </button>

                <button 
                    onClick={() => setShowComments(!showComments)} 
                    className="action-btn comment-btn"
                >
                    <MessageSquare size={18} />
                    <span>{comments.length} Comments</span>
                </button>
            </div>

            {/* Comments Section */}
            {showComments && (
                <div className="comments-section">
                    <form onSubmit={handleCommentSubmit} className="comment-form">
                        <input
                            type="text"
                            placeholder="Add a comment..."
                            className="input comment-input"
                            value={commentText}
                            onChange={(e) => setCommentText(e.target.value)}
                        />
                        <button type="submit" className="btn-send-comment">
                            <Send size={16} />
                        </button>
                    </form>

                    {comments.length > 0 ? (
                        <div className="comments-list">
                            {comments.map((comment, index) => {
                                const commentUser = comment.user || {
                                    name: "Anonymous",
                                    avatar: "https://images.unsplash.com/photo-1511367461989-f85a21fda167",
                                };
                                return (
                                    <div key={comment._id || index} className="comment-item">
                                        <img 
                                            src={commentUser.avatar || "https://images.unsplash.com/photo-1511367461989-f85a21fda167"} 
                                            alt={commentUser.name} 
                                            className="comment-avatar" 
                                        />
                                        <div className="comment-bubble">
                                            <div className="comment-user-header">
                                                <h5>{commentUser.name}</h5>
                                                {comment.createdAt && (
                                                    <span className="comment-date">
                                                        {formatCommentDate(comment.createdAt)}
                                                    </span>
                                                )}
                                            </div>
                                            <p>{comment.text}</p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    ) : (
                        <p className="no-comments">No comments yet. Be the first to comment!</p>
                    )}
                </div>
            )}
        </article>
    );
};

export default PostCard;
