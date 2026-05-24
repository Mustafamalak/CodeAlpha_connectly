import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { Sparkles, ArrowRight, FileText, Heart, UserPlus, Users } from "lucide-react";
import "./Home.css";

const Home = () => {
    const { user } = useAuth();

    return (
        <main className="page home-page">
            <div className="home-container">
                {/* Hero Section */}
                <section className="hero-section">
                    <div className="hero-badge">
                        <Sparkles size={16} />
                        <span>The professional network for creators & developers</span>
                    </div>
                    <h1 className="hero-title">
                        Connect, Collaborate & <br />
                        <span className="gradient-text">Grow Your Tech Network</span>
                    </h1>
                    <p className="hero-description">
                        Connectly helps engineers, designers, and innovators share their journey, discover new trends, build a premium tech profile, and establish professional relationships.
                    </p>
                    <div className="hero-ctas">
                        {user ? (
                            <Link to="/feed" className="btn btn-primary btn-hero">
                                <span>Go to Feed</span>
                                <ArrowRight size={18} />
                            </Link>
                        ) : (
                            <>
                                <Link to="/signup" className="btn btn-primary btn-hero">
                                    <span>Get Started Free</span>
                                    <ArrowRight size={18} />
                                </Link>
                                <Link to="/login" className="btn btn-secondary btn-hero">
                                    <span>Sign In</span>
                                </Link>
                            </>
                        )}
                    </div>

                    {/* Demo Account Credentials */}
                    {!user && (
                        <div className="demo-credentials card">
                            <h4>Quick Demo Accounts</h4>
                            <div className="demo-accounts-grid">
                                <div className="demo-account-item">
                                    <span className="demo-label">Admin Demo:</span>
                                    <code>alex@connectly.com</code>
                                </div>
                                <div className="demo-account-item">
                                    <span className="demo-label">User Demo:</span>
                                    <code>jessica@connectly.com</code>
                                </div>
                                <div className="demo-account-item">
                                    <span className="demo-label">Password:</span>
                                    <code>123456</code>
                                </div>
                            </div>
                        </div>
                    )}
                </section>

                {/* Features Section */}
                <section className="features-section">
                    <div className="feature-card card">
                        <div className="feature-icon-wrapper blue-grad">
                            <FileText className="feature-icon" size={24} />
                        </div>
                        <h3>Create posts</h3>
                        <p>Share posts, code snippets, project milestones, and tech blogs effortlessly in a modern, streamlined feed.</p>
                    </div>

                    <div className="feature-card card">
                        <div className="feature-icon-wrapper purple-grad">
                            <Heart className="feature-icon" size={24} />
                        </div>
                        <h3>Like and comment</h3>
                        <p>Engage with the community by liking updates and discussing topics in comment sections.</p>
                    </div>

                    <div className="feature-card card">
                        <div className="feature-icon-wrapper blue-grad">
                            <UserPlus className="feature-icon" size={24} />
                        </div>
                        <h3>Follow people</h3>
                        <p>Discover other tech professionals, explore their profiles, and toggle follow/unfollow relations.</p>
                    </div>

                    <div className="feature-card card">
                        <div className="feature-icon-wrapper purple-grad">
                            <Users className="feature-icon" size={24} />
                        </div>
                        <h3>Build your network</h3>
                        <p>Keep track of your professional relationships with structured followers and following lists.</p>
                    </div>
                </section>

                {/* Mockup Preview Section */}
                <section className="preview-section card">
                    <div className="preview-header">
                        <div className="preview-dots">
                            <span className="dot"></span>
                            <span className="dot"></span>
                            <span className="dot"></span>
                        </div>
                        <div className="preview-search-bar">connectly.com/feed</div>
                    </div>
                    <div className="preview-content">
                        <div className="mock-post card">
                            <div className="mock-post-author">
                                <div className="mock-avatar">AM</div>
                                <div>
                                    <h4>Alex Morgan</h4>
                                    <span>Software Engineer @Google</span>
                                </div>
                            </div>
                            <p className="mock-post-body">
                                Just deployed my first Node.js microservice architecture with auto-scaling to production! Absolutely amazed by the performance gains. 🚀
                            </p>
                            <div className="mock-post-footer">
                                <span className="mock-action"><Heart size={16} /> 18 Likes</span>
                                <span className="mock-action">💬 4 Comments</span>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </main>
    );
};

export default Home;
