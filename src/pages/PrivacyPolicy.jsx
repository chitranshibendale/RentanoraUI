import userDisplayStrings from '../constants/userDisplayStrings.jsx';

export default function PrivacyPolicy() {
    const text = userDisplayStrings.privacy;

    return (
        <article className="bg-[#faf7f2] text-[#30251f]">
            <div className="mx-auto max-w-3xl px-5 py-12 sm:px-8 sm:py-16">
                <h1 className="m-0 text-[clamp(2.2rem,5vw,3.2rem)] font-semibold leading-tight text-[#570b24]">
                    {text.title}
                </h1>
                <p className="mt-3 mb-0 font-sans text-sm text-[#75675c]">{text.updated}</p>
                <p className="mt-6 mb-0 font-sans text-base leading-relaxed sm:text-lg">{text.intro}</p>

                {text.sections.map(section => (
                    <section key={section.title} className="mt-10">
                        <h2 className="m-0 text-2xl font-semibold text-[#570b24]">{section.title}</h2>

                        {section.text && (
                            <p className="mt-3 mb-0 font-sans leading-relaxed">{section.text}</p>
                        )}

                        {section.items && (
                            <ul className="mt-3 mb-0 grid gap-2 pl-5 font-sans leading-relaxed">
                                {section.items.map(item => <li key={item}>{item}</li>)}
                            </ul>
                        )}

                        {section.note && (
                            <p className="mt-3 mb-0 font-sans font-semibold">{section.note}</p>
                        )}
                    </section>
                ))}
            </div>
        </article>
    );
}
