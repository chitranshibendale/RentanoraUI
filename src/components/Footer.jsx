import userDisplayStrings from '../constants/userDisplayStrings.jsx';

export default function Footer() {
    return (
        <footer className="site-footer">
            <a className="footer-brand" href="/">
                {userDisplayStrings.brand.name}
            </a>
        </footer>
    );
}