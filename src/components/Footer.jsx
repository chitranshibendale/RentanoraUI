import logo from '../assets/rentanoraLogo.png';
import userDisplayStrings from '../constants/userDisplayStrings.jsx';
import '../styles/Footer.css';
import urls from '../constants/urls.js';
import { Link } from 'react-router-dom';

function FooterLink({ href, children, ...props }) {
    return href ? (
        <a href={href} {...props}>
            {children}
        </a>
    ) : (
        <span {...props}>{children}</span>
    );
}

export default function Footer({ links = {} }) {
    const text = userDisplayStrings.footer;

    const supportLinks = [
        { key: 'help', label: text.help, icon: '♧' },
        { key: 'contact', label: text.contact, icon: '☏' },
    ];

    const socialLinks = [
        { key: 'instagram', label: text.instagram, symbol: '◎' },
        { key: 'youtube', label: text.youtube, symbol: '▶' },
        { key: 'pinterest', label: text.pinterest, symbol: 'P' },
        { key: 'linkedin', label: text.linkedin, symbol: 'in' },
    ];

    const policyLinks = [
        { key: 'privacy', label: text.privacy },
        { key: 'terms', label: text.terms },
        { key: 'rentalPolicy', label: text.rentalPolicy },
        { key: 'sellerPolicy', label: text.sellerPolicy },
    ];

    return (
        <footer className="site-footer">
            <div className="footer-content">
                <section className="footer-about">
                    <Link className="footer-logo-link" to={urls.home}>
                        <img
                            className="footer-logo"
                            src={logo}
                            alt={userDisplayStrings.brand.name}
                        />
                    </Link>

                    <h2 className="footer-heading">
                        <Link to={urls.about}>{text.aboutTitle}</Link>
                    </h2>
                    <p>{text.aboutDescription}</p>
                </section>

                <section className="footer-support">
                    <h2 className="footer-heading">{text.supportTitle}</h2>

                    <ul className="footer-support-list">
                        {supportLinks.map(({ key, label, icon }) => (
                            <li key={key}>
                        <span
                            className="footer-support-icon"
                            aria-hidden="true"
                        >
                            {icon}
                        </span>

                                {key === 'help' ? (
                                    <Link to={urls.help}>
                                        {label}
                                    </Link>
                                ) : (
                                    <FooterLink
                                        href={urls.whatsapp}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        {label}
                                    </FooterLink>
                                )}
                            </li>
                        ))}
                    </ul>
                </section>

                <section className="footer-newsletter">
                    <h2 className="footer-heading">{text.newsletterTitle}</h2>
                    <p>{text.newsletterDescription}</p>

                    <div className="footer-subscribe">
                        <label className="footer-sr-only" htmlFor="newsletter-email">
                            {text.emailLabel}
                        </label>

                        <input
                            id="newsletter-email"
                            type="email"
                            placeholder={text.emailPlaceholder}
                            aria-describedby="newsletter-status"
                            disabled
                        />

                        <button type="button" disabled>
                            {text.subscribe}
                        </button>
                    </div>

                    <p id="newsletter-status" className="footer-subscribe-note">
                        {text.newsletterUnavailable}
                    </p>

                    <h3 className="footer-social-heading">{text.followTitle}</h3>

                    <ul className="footer-social-list">
                        {socialLinks.map(({ key, label, symbol }) => (
                            <li key={key}>
                                <FooterLink
                                    href={links[key]}
                                    className="footer-social"
                                    aria-label={label}
                                    title={label}
                                >
                                    <span aria-hidden="true">{symbol}</span>
                                </FooterLink>
                            </li>
                        ))}
                    </ul>
                </section>
            </div>

            <div className="footer-bottom">
                <p>{text.copyright(new Date().getFullYear())}</p>

                <ul className="footer-policy-list">
                    {policyLinks.map(({ key, label }) => (
                        <li key={key}>
                            <FooterLink href={links[key]}>
                                {label}
                            </FooterLink>
                        </li>
                    ))}
                </ul>
            </div>
        </footer>
    );
}