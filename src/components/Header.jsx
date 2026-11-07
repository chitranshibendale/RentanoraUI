import logo from '../assets/rentanoraLogo.png';
import userDisplayStrings from '../constants/userDisplayStrings.jsx';
import urls from '../constants/urls.js';
import '../styles/Header.css';

export default function Header() {
    const text = userDisplayStrings.header;

    return (
        <header className="site-header">
            <a className="brand" href={urls.home}>
                <img
                    className="brand-logo"
                    src={logo}
                    alt={userDisplayStrings.brand.name}
                />
            </a>

            <nav className="header-navigation" aria-label={text.navigationLabel}>
                <a className="header-link" href={urls.home}>
                    {text.home}
                </a>

                <a className="header-link" href={urls.about}>
                    {text.about}
                </a>

                <a className="header-link" href={urls.howItWorks}>
                    {text.howItWorks}
                </a>
            </nav>

            <a className="sign-in-button" href={urls.signIn}>
                {text.signIn}
            </a>
        </header>
    );
}