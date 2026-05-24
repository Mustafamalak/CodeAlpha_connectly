import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import api from "../api/axios.js";
import UserCard from "../components/UserCard.jsx";
import Loader from "../components/Loader.jsx";
import { Compass, Search, Sparkles } from "lucide-react";
import "./ExploreUsers.css";

const ExploreUsers = () => {
    const { user: currentUser, refreshProfile } = useAuth();
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState("");

    const fetchUsers = async () => {
        setLoading(true);
        try {
            const { data } = await api.get("/users");
            setUsers(data.users || []);
        } catch (err) {
            console.error("Failed to fetch users", err);
            // Mock users for visual shell
            setUsers([
                {
                    _id: "mock_u1",
                    name: "David Smith",
                    bio: "Product Manager @TechCorp | Building elegant user experiences",
                    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
                    location: "Austin, TX",
                    followers: ["mock_u2"],
                    following: ["mock_u3"],
                },
                {
                    _id: "mock_u2",
                    name: "Sarah Jenkins",
                    bio: "Developer Advocate @AWS | Writer & Speaker",
                    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80",
                    location: "London, UK",
                    followers: ["mock_u1"],
                    following: ["mock_u4"],
                },
                {
                    _id: "mock_u3",
                    name: "Michael Brown",
                    bio: "Data Scientist | Deep Learning Practitioner",
                    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e",
                    location: "Boston, MA",
                    followers: ["mock_u1"],
                    following: [],
                },
                {
                    _id: "mock_u4",
                    name: "Emily Davis",
                    bio: "Content Creator | Helping developers learn coding step-by-step",
                    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2",
                    location: "New York, NY",
                    followers: ["mock_u2"],
                    following: ["mock_u1"],
                }
            ]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const handleFollowToggle = async (userId) => {
        try {
            await api.put(`/users/${userId}/follow`);
            await refreshProfile();
            // Re-fetch users to sync follow states locally
            const { data } = await api.get("/users");
            setUsers(data.users || []);
        } catch (err) {
            console.error("Follow action failed", err);
            // Mock follow state toggle in frontend
            const isFollowingMock = currentUser?.following?.includes(userId);
            let updatedFollowing = currentUser.following || [];
            if (isFollowingMock) {
                updatedFollowing = updatedFollowing.filter(id => id !== userId);
            } else {
                updatedFollowing = [...updatedFollowing, userId];
            }
            // Trigger local reload simulation
            setUsers(users.map(u => {
                if (u._id === userId || u.id === userId) {
                    const currentFollowers = u.followers || [];
                    const newFollowers = isFollowingMock 
                        ? currentFollowers.filter(i => i !== currentUser._id)
                        : [...currentFollowers, currentUser._id];
                    return { ...u, followers: newFollowers };
                }
                return u;
            }));
        }
    };

    const filteredUsers = users.filter((u) =>
        u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (u.bio && u.bio.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (u.location && u.location.toLowerCase().includes(searchQuery.toLowerCase()))
    );

    return (
        <main className="page explore-page">
            <div className="explore-container container">
                {/* Search / Title Header */}
                <header className="explore-header card">
                    <div className="title-row">
                        <Compass className="explore-icon" size={24} />
                        <h2>Explore Tech Minds</h2>
                    </div>
                    <p className="explore-tagline">Discover and connect with developers, engineers, and creators nearby.</p>
                    
                    <div className="search-bar-wrapper">
                        <Search className="search-icon" size={18} />
                        <input
                            type="text"
                            placeholder="Search by name, bio, or location..."
                            className="input search-input"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                </header>

                {/* Grid list of users */}
                {loading ? (
                    <div className="explore-loader">
                        <Loader text="Finding professionals..." />
                    </div>
                ) : (
                    <div className="explore-grid-wrapper">
                        {filteredUsers.length > 0 ? (
                            <div className="explore-grid">
                                {filteredUsers.map((userObj) => (
                                    <UserCard
                                        key={userObj._id || userObj.id}
                                        user={userObj}
                                        onFollowToggle={handleFollowToggle}
                                    />
                                ))}
                            </div>
                        ) : (
                            <div className="empty-explore card">
                                <Sparkles size={36} className="empty-icon" />
                                <h3>No members found</h3>
                                <p>Try adjusting your search keywords to discover other members.</p>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </main>
    );
};

export default ExploreUsers;
