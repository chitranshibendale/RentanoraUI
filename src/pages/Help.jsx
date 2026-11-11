import { Link } from 'react-router-dom';

import userDisplayStrings from '../constants/userDisplayStrings.jsx';
import urls from '../constants/urls.js';

export default function Help() {
    const text = userDisplayStrings.help;

    return (
        <section className="mx-auto max-w-4xl px-5 py-12 sm:px-8 sm:py-16">
            <header className="mb-10 text-center">
                <p
                    className="
                        mt-0 mb-4 font-sans text-xs font-semibold
                        tracking-[0.2em] text-[#946716]
                    "
                >
                    {text.eyebrow}
                </p>

                <h1
                    className="
                        m-0 text-4xl font-semibold
                        leading-tight text-[#570b24] sm:text-5xl
                    "
                >
                    {text.title}
                </h1>

                <p
                    className="
                        mx-auto mt-5 mb-0 max-w-2xl
                        font-sans text-base leading-relaxed
                        text-[#62554d] sm:text-lg
                    "
                >
                    {text.description}
                </p>
            </header>

            <div className="grid gap-4">
                {text.items.map(item => (
                    <details
                        key={item.id}
                        className="
                            rounded-2xl border border-solid
                            border-[#e8ded2] bg-[#fffaf3]
                        "
                    >
                        <summary
                            className="
                                cursor-pointer rounded-2xl
                                px-5 py-5 font-sans text-base
                                font-semibold leading-relaxed
                                text-[#570b24] marker:text-[#946716]
                                focus-visible:outline-2
                                focus-visible:outline-offset-4
                                focus-visible:outline-[#570b24]
                                sm:px-6
                            "
                        >
                            {item.question}
                        </summary>

                        <p
                            className="
                                m-0 px-5 pb-6 font-sans
                                text-base leading-relaxed
                                text-[#62554d] sm:px-6
                            "
                        >
                            {item.answer}
                        </p>
                    </details>
                ))}
            </div>

            <aside
                className="
                    mt-10 rounded-3xl border border-solid
                    border-[#e8ded2] bg-[#f2e8da]
                    px-6 py-8 text-center sm:p-10
                "
            >
                <h2 className="m-0 text-3xl font-semibold text-[#570b24]">
                    {text.contactTitle}
                </h2>

                <p
                    className="
                        mx-auto mt-4 mb-0 max-w-xl
                        font-sans text-base leading-relaxed
                        text-[#62554d]
                    "
                >
                    {text.contactDescription}
                </p>

                <div
                    className="
                        mt-6 flex flex-col items-stretch
                        justify-center gap-4
                        sm:flex-row sm:items-center
                    "
                >
                    <a
                        href={urls.whatsapp}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="
                            inline-flex items-center justify-center
                            rounded-xl bg-[#570b24] px-6 py-3.5
                            font-sans text-base font-semibold
                            text-white no-underline transition-colors
                            hover:bg-[#760f32]
                            focus-visible:outline-2
                            focus-visible:outline-offset-4
                            focus-visible:outline-[#570b24]
                        "
                    >
                        {text.contactButton}
                    </a>

                    <Link
                        to={urls.categories}
                        className="
                            inline-flex items-center justify-center
                            rounded-xl border border-solid
                            border-[#570b24] px-6 py-3.5
                            font-sans text-base font-semibold
                            text-[#570b24] no-underline
                            transition-colors hover:bg-[#eadbc9]
                            focus-visible:outline-2
                            focus-visible:outline-offset-4
                            focus-visible:outline-[#570b24]
                        "
                    >
                        {text.browseButton}
                    </Link>
                </div>
            </aside>
        </section>
    );
}