export default function DetailRows({ title, rows }) {
    return (
        <section>
            <h2 className="mt-0 mb-2 font-sans text-base font-semibold text-[#30251f]">
                {title}
            </h2>

            <dl className="m-0 grid gap-0 font-sans text-sm">
                {rows.map(({ label, value }) => (
                    <div
                        key={label}
                        className="
                            flex justify-between gap-4 border-0 border-b
                            border-solid border-[#ecdcd2] py-2
                        "
                    >
                        <dt className="text-[#75675c]">{label}</dt>
                        <dd className="m-0 text-right font-medium text-[#30251f]">{value}</dd>
                    </div>
                ))}
            </dl>
        </section>
    );
}
