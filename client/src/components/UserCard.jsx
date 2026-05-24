import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { MapPin, UserPlus, UserMinus, Eye } from "lucide-react";
import "./UserCard.css";

const UserCard = ({ user, onFollowToggle }) => {
    const { user: currentUser } = useAuth();

    const isFollowing = currentUser?.following?.includes(user._id || user.id);

    const handleFollowClick = (e) => {
        e.preventDefault();
        if (onFollowToggle) {
            onFollowToggle(user._id || user.id);
        }
    };

    return (
        <div className="user-card card card-hover">
            <div className="user-card-avatar-wrapper">
                <img 
                    src={user.avatar || "https://images.unsplash.com/photo-1511367461989-f85a21fda167"} 
                    alt={user.name} 
                    className="user-card-avatar" 
                />
            </div>
            
            <div className="user-card-info">
                <h3 className="user-card-name">{user.name}</h3>
                <p className="user-card-bio">{user.bio || "Tech Enthusiast"}</p>
                
                {user.location && (
                    <div className="user-card-location">
                        <MapPin size={14} />
                        <span>{user.location}</span>
                    </div>
                )}
            </div>

            <div className="user-card-stats">
                <div>
                    <span>{user.followers?.length || user.followersCount || 0}</span>
                    <label>Followers</label>
                </div>
                <div className="stat-divider"></div>
                <div>
                    <span>{user.following?.length || user.followingCount || 0}</span>
                    <label>Following</label>
                </div>
            </div>

            <div className="user-card-actions">
                <Link to={`/profile/${user._id || user.id}`} className="btn btn-secondary user-card-btn action-view">
                    <Eye size={14} />
                    <span>View Profile</span>
                </Link>

                {currentUser && (currentUser.id || currentUser._id) !== (user._id || user.id) && (
                    <button 
                        onClick={handleFollowClick}
                        className={`btn user-card-btn action-follow ${isFollowing ? "btn-secondary" : "btn-primary"}`}
                    >
                        {isFollowing ? (
                            <>
                                <UserMinus size={14} />
                                <span>Following</span>
                            </>
                        ) : (
                            <>
                                <UserPlus size={14} />
                                <span>Follow</span>
                            </>
                        )}
                    </button>
                )}
            </div>
        </div>
    );
};

export default UserCard;
