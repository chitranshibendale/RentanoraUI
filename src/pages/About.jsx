import aboutImage from '../assets/about-rentals.webp';
import founderImage from '../assets/chitranshi.jpeg';
import userDisplayStrings from '../constants/userDisplayStrings.jsx';
import urls from '../constants/urls.js';
import '../styles/About.css';
import { Link } from 'react-router-dom';

function StoryCard({ title, description }) {
    return (
        <section className="about-story-card">
            <h2>{title}</h2>
            <p>{description}</p>
        </section>
    );
}

export default function About() {
    const text = userDisplayStrings.about;

    return (
        <article className="about-page">
            <section className="about-hero">
                <div className="about-hero-copy">
                    <p className="about-eyebrow">{text.eyebrow}</p>
                    <h1>{text.title}</h1>
                    <p className="about-lead">{text.introduction}</p>
                </div>

                <img
                    className="about-hero-image"
                    src={aboutImage}
                    alt=""
                />
            </section>

            <div className="about-container">
                <section className="about-founder">
                    <img
                        className="about-founder-image"
                        src={founderImage}
                        alt={text.founderImageAlt}
                        loading="lazy"
                    />

                    <div className="about-founder-copy">
                        <p className="about-eyebrow">{text.founderEyebrow}</p>
                        <h2>{text.founderName}</h2>
                        <p className="about-founder-role">{text.founderRole}</p>

                        <div className="about-founder-description">
                            {text.founderParagraphs.map(paragraph => (
                                <p key={paragraph}>{paragraph}</p>
                            ))}
                        </div>
                    </div>
                </section>

                <div className="about-story-grid">
                    {text.highlights.map(item => (
                        <StoryCard
                            key={item.id}
                            title={item.title}
                            description={item.description}
                        />
                    ))}
                </div>

                <section className="about-process">
                    <h2 className="about-section-title">{text.stepsTitle}</h2>

                    <ol className="about-steps">
                        {text.steps.map((step, index) => (
                            <li key={step.id}>
                <span className="about-step-number" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>

                                <h3>{step.title}</h3>
                                <p>{step.description}</p>
                            </li>
                        ))}
                    </ol>
                </section>

                <section className="about-scope">
                    <h2>{text.scopeTitle}</h2>
                    <p>{text.scopeDescription}</p>
                </section>

                <div className="about-actions">
                    <Link className="about-explore-link" to={urls.home}>
                        {text.exploreOutfits}
                        <span aria-hidden="true">→</span>
                    </Link>
                </div>
            </div>
        </article>
    );
}