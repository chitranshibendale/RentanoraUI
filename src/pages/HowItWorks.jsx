import rackImage from '../assets/about-rack.webp';
import GuideIcon from '../components/GuideIcon.jsx';
import userDisplayStrings from '../constants/userDisplayStrings.jsx';
import '../styles/HowItWorks.css';

function GuideSection({ id, title, description, steps }) {
    return (
        <section id={id} className="guide-panel" aria-labelledby={`${id}-title`}>
            <h2 id={`${id}-title`}>{title}</h2>
            <p className="guide-panel-description">{description}</p>

            <ol className="guide-steps">
                {steps.map((step, index) => (
                    <li className="guide-step" key={step.id}>
            <span className="guide-icon">
              <GuideIcon name={step.icon} />
            </span>

                        <h3>
                            {index + 1}. {step.title}
                        </h3>

                        <p>{step.description}</p>
                    </li>
                ))}
            </ol>
        </section>
    );
}

export default function HowItWorks() {
    const text = userDisplayStrings.howItWorks;

    function scrollToSection(id) {
        document.getElementById(id)?.scrollIntoView({
            behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
                ? 'instant'
                : 'smooth',
            block: 'start',
        });
    }

    return (
        <article className="how-page">
            <section className="how-hero">
                <div className="how-hero-copy">
                    <p className="how-eyebrow">{text.eyebrow}</p>
                    <h1>{text.title}</h1>
                    <p className="how-introduction">{text.introduction}</p>
                </div>

                <img
                    className="how-hero-image"
                    src={rackImage}
                    alt=""
                />
            </section>

            <div className="how-content">
                <nav className="how-guide-navigation" aria-label={text.navigationLabel}>
                    <button
                        className="how-guide-button how-guide-button-primary"
                        type="button"
                        onClick={() => scrollToSection('rent-guide')}
                    >
                        <GuideIcon name="calendar" />
                        {text.rentTab}
                    </button>

                    <button
                        className="how-guide-button"
                        type="button"
                        onClick={() => scrollToSection('list-guide')}
                    >
                        <GuideIcon name="bag" />
                        {text.listTab}
                    </button>
                </nav>

                <GuideSection
                    id="rent-guide"
                    title={text.rentTitle}
                    description={text.rentDescription}
                    steps={text.rentSteps}
                />

                <GuideSection
                    id="list-guide"
                    title={text.listTitle}
                    description={text.listDescription}
                    steps={text.listSteps}
                />
            </div>
        </article>
    );
}