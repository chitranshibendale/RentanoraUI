import userDisplayStrings from '../constants/userDisplayStrings.jsx';

export default function Hero() {
    return (
        <section className="hero">
            <h1>{userDisplayStrings.home.title}</h1>
            <p>{userDisplayStrings.home.subtitle}</p>
        </section>
    );
}