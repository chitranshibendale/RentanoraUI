import ClothingCard from './ClothingCard.jsx';
import userDisplayStrings from '../constants/userDisplayStrings.jsx';

export default function ClothingGrid({ clothes }) {
    return (
        <section className="clothing-section">
            <h2>{userDisplayStrings.home.exploreClothes}</h2>

            <div className="clothing-grid">
                {clothes.map((clothing) => (
                    <ClothingCard key={clothing.id} clothing={clothing} />
                ))}
            </div>
        </section>
    );
}