import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { Sparkles, ArrowRight, Zap, Users, Shield, Heart } from "lucide-react";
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
                </section>

                {/* Features Section */}
                <section className="features-section">
                    <div className="feature-card card">
                        <div className="feature-icon-wrapper blue-grad">
                            <Zap className="feature-icon" size={24} />
                        </div>
                        <h3>Instant Sharing</h3>
                        <p>Share posts, code snippets, project milestones, and tech blogs effortlessly in a modern, streamlined feed.</p>
                    </div>

                    <div className="feature-card card">
                        <div className="feature-icon-wrapper purple-grad">
                            <Users className="feature-icon" size={24} />
                        </div>
                        <h3>Build Relationships</h3>
                        <p>Follow top-tier tech professionals, create meaningful connections, and explore user portfolios.</p>
                    </div>

                    <div className="feature-card card">
                        <div className="feature-icon-wrapper blue-grad">
                            <Shield className="feature-icon" size={24} />
                        </div>
                        <h3>Protected Network</h3>
                        <p>Equipped with state-of-the-art secure JWT authorization. Feel confident communicating in a professional sandbox.</p>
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
