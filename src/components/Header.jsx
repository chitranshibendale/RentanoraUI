import userDisplayStrings from "../constants/userDisplayStrings.jsx";
import logo from '../assets/rentanoraLogo.png';

export default function Header() {
    return (
        <header className="site-header">
            <a className="brand" href="/">
                <img
                    className="brand-logo"
                    src={logo}
                    alt={userDisplayStrings.brand.name}
                />
            </a>

            <button className="sign-in-button" type="button">
                {userDisplayStrings.header.signIn}
            </button>
        </header>
    )
}