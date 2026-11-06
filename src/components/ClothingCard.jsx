import userDisplayStrings from '../constants/userDisplayStrings.jsx';
import formatCurrency from '../utils/formatCurrency.js';

export default function ClothingCard({ clothing }) {
    return (
        <article className="clothing-card">
            <img
                className="clothing-image"
                src={clothing.image}
                alt={clothing.name}
                loading="lazy"
            />

            <h3>{clothing.name}</h3>

            <p className="clothing-details">
                {userDisplayStrings.clothing.size} {clothing.size}
                {' · '}
                {clothing.city}
            </p>

            <p className="clothing-price">
                {formatCurrency(clothing.dailyPrice)}
                {userDisplayStrings.clothing.perDay}
            </p>
        </article>
    );
}