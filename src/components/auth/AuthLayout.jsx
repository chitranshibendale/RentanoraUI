import userDisplayStrings from '../../constants/userDisplayStrings.jsx';
import authImage from '../../assets/signup-rentals.webp';

export default function AuthLayout({ children }) {
    const text = userDisplayStrings.signUp;

    return (
        <section
            className="
                mx-auto grid w-full max-w-[1320px]
                items-start gap-10 px-5 py-10
                sm:px-8 sm:py-14
                lg:grid-cols-2 lg:gap-16 lg:px-12
            "
        >
            <div className="min-w-0 lg:pt-8">
                <p
                    className="
                        mt-0 mb-4 font-sans text-xs
                        font-semibold tracking-[0.2em]
                        text-[#946716]
                    "
                >
                    {text.eyebrow}
                </p>

                <h1
                    className="
                        m-0 max-w-xl
                        text-[clamp(2.25rem,4vw,3.75rem)]
                        font-semibold leading-[1.12]
                        tracking-tight text-[#570b24]
                    "
                >
                    {text.headline}
                </h1>

                <p
                    className="
                        mt-5 mb-0 max-w-lg font-sans
                        text-base leading-relaxed
                        text-[#62554d] sm:text-lg
                    "
                >
                    {text.description}
                </p>

                <img
                    src={authImage}
                    alt=""
                    width={1448}
                    height={1086}
                    decoding="async"
                    className="
                        mt-8 hidden h-auto max-h-[420px]
                        w-full object-contain
                        mix-blend-multiply lg:block
                    "
                />
            </div>

            <div
                className="
                    w-full min-w-0 max-w-[560px]
                    justify-self-center rounded-3xl lg:self-stretch
                    border border-solid border-[#e8ded2]
                    bg-[#fffaf3] p-6
                    shadow-[0_16px_48px_rgba(87,11,36,0.06)]
                    sm:p-9
                "
            >
                {children}
            </div>
        </section>
    );
}