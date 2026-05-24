import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import api from "../api/axios.js";
import UserCard from "../components/UserCard.jsx";
import Loader from "../components/Loader.jsx";
import { Users, Compass, UserMinus, Sparkles } from "lucide-react";
import "./MyNetwork.css";

const MyNetwork = () => {
    const { user: currentUser, refreshProfile } = useAuth();
    const [network, setNetwork] = useState({ followers: [], following: [] });
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState("followers");

    const fetchNetwork = async () => {
        if (!currentUser) return;
        setLoading(true);
        try {
            const userId = currentUser.id || currentUser._id;
            const { data } = await api.get(`/users/${userId}/network`);
            setNetwork({
                followers: data.followers || [],
                following: data.following || [],
            });
        } catch (err) {
            console.error("Failed to fetch user network", err);
            // Mock network data
            setNetwork({
                followers: [],
                following: [],
            });
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchNetwork();
    }, [currentUser]);

    const handleFollowToggle = async (userId) => {
        try {
            await api.put(`/users/${userId}/follow`);
            await refreshProfile();
            // Re-fetch network to sync tabs
            const currentUserId = currentUser.id || currentUser._id;
            const { data } = await api.get(`/users/${currentUserId}/network`);
            setNetwork({
                followers: data.followers || [],
                following: data.following || [],
            });
        } catch (err) {
            console.error("Follow toggle failed in network page", err);
        }
    };

    const currentList = activeTab === "followers" ? network.followers : network.following;

    return (
        <main className="page network-page">
            <div className="network-container container">
                {/* Header widget */}
                <header className="network-header card">
                    <div className="title-row">
                        <Users className="network-icon" size={24} />
                        <h2>My Professional Network</h2>
                    </div>
                    <p className="network-tagline">Manage your connections, see who is following you, and who you are following.</p>
                </header>

                {/* Tabs */}
                <div className="network-tabs-wrapper">
                    <div className="network-tabs card">
                        <button 
                            className={`tab-btn ${activeTab === "followers" ? "active" : ""}`}
                            onClick={() => setActiveTab("followers")}
                        >
                            <span>Followers</span>
                            <span className="tab-count">{network.followers.length}</span>
                        </button>
                        <button 
                            className={`tab-btn ${activeTab === "following" ? "active" : ""}`}
                            onClick={() => setActiveTab("following")}
                        >
                            <span>Following</span>
                            <span className="tab-count">{network.following.length}</span>
                        </button>
                    </div>
                </div>

                {/* Grid Lists */}
                {loading ? (
                    <div className="network-loader">
                        <Loader text="Loading your network..." />
                    </div>
                ) : (
                    <div className="network-list-wrapper">
                        {currentList.length > 0 ? (
                            <div className="network-grid">
                                {currentList.map((userObj) => (
                                    <UserCard
                                        key={userObj._id || userObj.id}
                                        user={userObj}
                                        onFollowToggle={handleFollowToggle}
                                    />
                                ))}
                            </div>
                        ) : (
                            <div className="empty-network card">
                                <Sparkles size={36} className="empty-icon" />
                                <h3>No members in this list</h3>
                                <p>
                                    {activeTab === "followers" 
                                        ? "You do not have any followers yet. Post updates to grow your network!" 
                                        : "You are not following anyone yet."
                                    }
                                </p>
                                <Link to="/explore" className="btn btn-primary btn-explore-link">
                                    <Compass size={16} />
                                    <span>Explore Connections</span>
                                </Link>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </main>
    );
};

export default MyNetwork;
