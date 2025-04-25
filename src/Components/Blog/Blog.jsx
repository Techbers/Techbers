import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight, FaCalendarAlt, FaUserTie, FaBookmark, FaCheck, FaTimes, FaExclamationTriangle } from 'react-icons/fa';
import emailjs from '@emailjs/browser';

const featuredStories = [
    {
        id: 1,
        title: "Quantum Leap: TechBers' Breakthrough in Quantum Computing",
        excerpt: "How our research team achieved 90% error reduction in qubit operations, paving the way for practical quantum applications.",
        date: "June 15, 2023",
        author: "Dr. Elena Rodriguez",
        category: "Quantum Computing",
        image: "./🔮 The_Quantum_power.jpeg",
        featured: true
    },
    {
        id: 2,
        title: "The AI Governance Framework Every Enterprise Needs",
        excerpt: "TechBers releases open-source framework for responsible AI implementation in corporate environments.",
        date: "June 10, 2023",
        author: "Marcus Wong",
        category: "Artificial Intelligence",
        image: "./AI_Governance.jpeg",
        featured: true

    },
    {
        id: 3,
        title: "Zero Trust Architecture: TechBers' Implementation Blueprint",
        excerpt: "Detailed walkthrough of our award-winning security infrastructure now adopted by Fortune 500 companies.",
        date: "June 5, 2023",
        author: "Sarah Chen",
        category: "Cybersecurity",
        image: "./Zero_Trust.jpeg",
        featured: true

    }
];

const latestArticles = [
    {
        id: 4,
        title: "Edge Computing: Redefining Data Processing Paradigms",
        excerpt: "How TechBers' edge solutions are reducing latency by 78% for IoT networks.",
        date: "May 28, 2023 - Research Lab",
        image: "./Edge_comjpeg.jpeg"
    },
    {
        id: 5,
        title: "Blockchain Interoperability: Solving the Web3 Fragmentation",
        excerpt: "Our engineers reveal the cross-chain protocol under development at TechBers Labs.",
        date: "May 22, 2023 - Development",
        image: "./Blockchain_Interoperability.jpeg"
    },
    {
        id: 6,
        title: "The Future of Work: TechBers' Hybrid Collaboration Suite",
        excerpt: "Preview of our upcoming all-in-one platform for distributed engineering teams.",
        date: "May 15, 2023 - Product",
        image: "./Feature_of_Work.jpeg"
    }
];

const staffPicks = [
    {
        id: 7,
        title: "Why We Switched to Rust for Mission-Critical Systems",
        excerpt: "CTO David Kim explains the technical and business rationale behind our infrastructure overhaul.",
        category: "Engineering",
        image: "./Critical_Systems.jpeg"
    },
    {
        id: 8,
        title: "The UX Revolution in Enterprise Software",
        excerpt: "How TechBers' design team is making complex systems intuitive through cognitive modeling.",
        category: "Design",
        image: "./UX_Revolution.jpeg"
    }
];

function TechBersBlog() {

    const [email, setEmail] = useState('');
    const [subscriptionStatus, setSubscriptionStatus] = useState(null);
    const [isLoading, setIsLoading] = useState(false);

    const handleSubscribe = async (e) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            // Validate email
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                throw new Error('Please enter a valid email address');
            }

            // Send email using EmailJS
            await emailjs.send(
                'service_qgme187',
                'template_rvou4rc',
                {
                    to_name: 'TechBers Subscriber',
                    from_email: email,
                    message: 'New newsletter subscription request',
                    reply_to: email
                },
                '9_GtpFVdH7N156TS1'
            );

            setSubscriptionStatus('success');
            setEmail('');
        } catch (error) {
            console.error('Subscription error:', error);
            setSubscriptionStatus('error');
        } finally {
            setIsLoading(false);
            setTimeout(() => setSubscriptionStatus(null), 5000);
        }
    };

    return (
        <div className="techbers-magazine md5:mt-[-650px] mt-[-760px] relative">
            {/* Hero Feature */}
            <section className="hero-feature md4:px-4 px-[0.530rem]">
                {featuredStories.filter(post => post.featured).map(post => (
                    <div key={post.id} className="featured-story md4:py-6 py-3">
                        <div className="featured-image" style={{ backgroundImage: `url("${post.image}")` }}>
                            <div className="featured-badge">FEATURED RESEARCH</div>
                        </div>
                        <div className="featured-content">
                            <span className="post-category">{post.category}</span>
                            <h2>{post.title}</h2>
                            <p>{post.excerpt}</p>
                            <div className="post-meta">
                                <span><FaCalendarAlt /> {post.date}</span>
                                <span><FaUserTie /> {post.author}</span>
                            </div>
                            <Link className="magazine-btn">
                                READ THE FULL REPORT <FaArrowRight />
                            </Link>
                        </div>
                    </div>
                ))}
            </section>

            {/* Latest Stories */}
            <section className="latest-stories md4:px-4 px-[0.530rem]">
                <h2 className="section-title">LATEST RESEARCH</h2>
                <div className="stories-grid">
                    {latestArticles.map(article => (
                        <article key={article.id} className="story-card">
                            <div className="story-image" style={{ backgroundImage: `url(${article.image})` }}></div>
                            <div className="story-content">
                                <span className="story-date">{article.date}</span>
                                <h3>{article.title}</h3>
                                <p>{article.excerpt}</p>
                                <Link  className="read-more">
                                    READ MORE <FaArrowRight />
                                </Link>
                            </div>
                        </article>
                    ))}
                </div>
            </section>

            {/* Staff Picks */}
            <section className="staff-picks relative md4:px-4 px-[0.530rem]">
                <h2 className="section-title">TECHBERS EXPERTS PICKS</h2>
                <div className="picks-grid">
                    {staffPicks.map(pick => (
                        <div key={pick.id} className="pick-card">
                            <div className="pick-image" style={{ backgroundImage: `url(${pick.image})` }}>
                                <div className="pick-category">{pick.category}</div>
                            </div>
                            <div className="pick-content">
                                <h3>{pick.title}</h3>
                                <p>{pick.excerpt}</p>
                                <div className="pick-actions">
                                    <Link className="read-more">
                                        READ <FaArrowRight />
                                    </Link>
                                    <button className="bookmark">
                                        <FaBookmark />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Newsletter */}
            <section className="magazine-newsletter md4:mx-4 mx-[0.530rem]">
                <div className="newsletter-content">
                    <h2>JOIN THE TECHBERS INTELLIGENCE NETWORK</h2>
                    <p>Get exclusive research briefs, technology forecasts, and invitations to private events.</p>
                    <form className="newsletter-form" onSubmit={handleSubscribe}>
                        <input
                            type="email"
                            placeholder="Your professional email"
                            className='text-black'
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                        <button
                            type="submit"
                            className="magazine-btn"
                            disabled={isLoading}
                        >
                            {isLoading ? 'PROCESSING...' : 'SUBSCRIBE'}
                        </button>
                    </form>
                </div>
            </section>


            {/* Subscription Status Notification */}
            {subscriptionStatus && (
                <div className={`subscription-notification ${subscriptionStatus}`}>
                    <div className="notification-content">
                        {subscriptionStatus === 'success' ? (
                            <>
                                <FaCheck className="notification-icon" />
                                <span>Successfully subscribed! Welcome to TechBers Intelligence Network.</span>
                            </>
                        ) : (
                            <>
                                <FaExclamationTriangle className="notification-icon" />
                                <span>Subscription failed. Please try again with a valid email.</span>
                            </>
                        )}
                    </div>
                    <button
                        className="notification-close"
                        onClick={() => setSubscriptionStatus(null)}
                    >
                        <FaTimes />
                    </button>
                </div>
            )}


        </div>
    );
}

export default TechBersBlog;