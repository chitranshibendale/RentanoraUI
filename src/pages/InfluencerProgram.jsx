import MarketplaceIcon from '../components/MarketplaceIcon.jsx';
import userDisplayStrings from '../constants/userDisplayStrings.jsx';
import urls from '../constants/urls.js';
import gownImage from '../assets/aurora-luxe-gown.webp';

const text = userDisplayStrings.influencerProgram;
const joinUrl = `${urls.whatsapp}?text=${encodeURIComponent(text.whatsappMessage)}`;

const joinButtonClass = `
    inline-flex items-center justify-center gap-2 rounded-xl
    bg-[#570b24] px-6 py-3.5 font-sans font-semibold
    text-white no-underline transition-colors hover:bg-[#760f32]
`;

function JoinButton() {
    return (
        <a
            href={joinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={joinButtonClass}
        >
            <MarketplaceIcon name="chat" className="h-5 w-5" />
            {text.joinButton}
        </a>
    );
}

export default function InfluencerProgram() {
    return (
        <article className="bg-[#faf7f2] text-[#30251f]">
            <section className="bg-[#f7f0e7]">
                <div
                    className="
                        mx-auto grid max-w-[1440px] items-center gap-10
                        px-5 py-14 sm:px-8 lg:grid-cols-[1.1fr_0.9fr]
                        lg:px-12 lg:py-20
                    "
                >
                    <div className="max-w-[640px]">
                        <p
                            className="
                                m-0 inline-flex rounded-full bg-[#f2e4ce]
                                px-4 py-2 font-sans text-sm font-semibold
                                uppercase tracking-wide text-[#85520e]
                            "
                        >
                            {text.badge}
                        </p>

                        <h1
                            className="
                                mt-5 mb-0 text-[clamp(2.3rem,4.5vw,4rem)]
                                font-semibold leading-tight text-[#570b24]
                            "
                        >
                            {text.title}
                        </h1>

                        <p className="mt-5 mb-0 font-sans text-lg leading-relaxed">
                            {text.description}
                        </p>

                        <div className="mt-7 flex flex-wrap gap-3">
                            <JoinButton />

                            <a
                                href="#perks"
                                className="
                                    inline-flex items-center rounded-xl
                                    border border-solid border-[#570b24]
                                    px-6 py-3.5 font-sans font-semibold
                                    text-[#570b24] no-underline hover:bg-[#f2e8da]
                                "
                            >
                                {text.perksButton}
                            </a>
                        </div>
                    </div>

                    <img
                        src={gownImage}
                        alt={text.imageAlt}
                        width="1024"
                        height="1536"
                        fetchPriority="high"
                        className="
                            mx-auto block aspect-[4/5] h-auto w-full max-w-[420px]
                            rounded-3xl object-cover object-top shadow-xl
                        "
                    />
                </div>
            </section>

            <section
                id="perks"
                className="mx-auto max-w-[1440px] scroll-mt-6 px-5 py-14 sm:px-8 lg:px-12"
            >
                <h2 className="m-0 text-center text-3xl font-semibold text-[#570b24] sm:text-4xl">
                    {text.perksTitle}
                </h2>

                <ul className="mt-8 grid list-none gap-5 p-0 sm:grid-cols-2 lg:grid-cols-4">
                    {text.perks.map(perk => (
                        <li key={perk.title} className="rounded-2xl bg-[#f6eadc] p-6">
                            <span
                                className="
                                    flex h-14 w-14 items-center justify-center
                                    rounded-xl bg-[#f9e8d1] text-[#570b24]
                                "
                            >
                                <MarketplaceIcon name={perk.icon} className="h-8 w-8" />
                            </span>

                            <h3 className="mt-4 mb-0 text-xl font-semibold text-[#570b24]">
                                {perk.title}
                            </h3>

                            <p className="mt-2 mb-0 font-sans text-sm leading-relaxed">
                                {perk.description}
                            </p>
                        </li>
                    ))}
                </ul>
            </section>

            <section className="mx-auto max-w-[1440px] px-5 pb-14 sm:px-8 lg:px-12">
                <h2 className="m-0 text-center text-3xl font-semibold text-[#570b24] sm:text-4xl">
                    {text.stepsTitle}
                </h2>

                <ol className="mt-8 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-4">
                    {text.steps.map((step, index) => (
                        <li
                            key={step.title}
                            className="relative flex items-start gap-4 rounded-2xl bg-[#f6eadc] p-5"
                        >
                            <span
                                className="
                                    absolute -top-3 left-5 flex h-8 w-8 items-center
                                    justify-center rounded-full bg-[#ad7a20]
                                    font-sans font-bold text-white
                                "
                            >
                                {index + 1}
                            </span>

                            <span
                                className="
                                    mt-3 flex h-12 w-12 shrink-0 items-center justify-center
                                    rounded-xl bg-[#f9e8d1] text-[#570b24]
                                "
                            >
                                <MarketplaceIcon name={step.icon} className="h-7 w-7" />
                            </span>

                            <div className="pt-3">
                                <h3 className="m-0 text-lg font-semibold leading-tight text-[#570b24]">
                                    {step.title}
                                </h3>

                                <p className="mt-2 mb-0 font-sans text-sm leading-relaxed">
                                    {step.description}
                                </p>
                            </div>
                        </li>
                    ))}
                </ol>
            </section>

            <section className="mx-auto max-w-[1440px] px-5 pb-16 sm:px-8 lg:px-12">
                <div
                    className="
                        grid gap-8 rounded-3xl bg-[#570b24] p-8 text-white
                        sm:p-10 lg:grid-cols-2 lg:items-center
                    "
                >
                    <div>
                        <h2 className="m-0 text-2xl font-semibold sm:text-3xl">
                            {text.audienceTitle}
                        </h2>

                        <ul className="mt-5 mb-0 grid list-none gap-3 p-0 font-sans">
                            {text.audience.map(item => (
                                <li key={item} className="flex items-center gap-3">
                                    <MarketplaceIcon name="check" className="h-5 w-5 text-[#f2c98a]" />
                                    {item}
                                </li>
                            ))}
                        </ul>

                        <p className="mt-5 mb-0 font-sans text-sm text-white/75">
                            {text.termsNote}
                        </p>
                    </div>

                    <div className="rounded-2xl bg-[#faf7f2] p-6 text-[#30251f] sm:p-8">
                        <h2 className="m-0 text-2xl font-semibold text-[#570b24]">
                            {text.ctaTitle}
                        </h2>

                        <p className="mt-3 mb-6 font-sans leading-relaxed">
                            {text.ctaDescription}
                        </p>

                        <JoinButton />
                    </div>
                </div>
            </section>
        </article>
    );
}
