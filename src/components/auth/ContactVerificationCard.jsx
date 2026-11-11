import { useId } from 'react';

import userDisplayStrings from '../../constants/userDisplayStrings.jsx';

export default function ContactVerificationCard({
                                                    channel,
                                                    destination = '',
                                                    status = 'idle',
                                                    code = '',
                                                    error = '',
                                                    resendSeconds = 0,
                                                    disabled = false,
                                                    onSendCode,
                                                    onCodeChange,
                                                    onVerifyCode,
                                                }) {
    const text = userDisplayStrings.contactVerification;
    const id = useId();

    const titleId = `${id}-title`;
    const codeId = `${id}-code`;
    const messageId = `${id}-message`;
    const errorId = `${id}-error`;

    const isEmail = channel === 'email';
    const isSending = status === 'sending';
    const isVerifying = status === 'verifying';
    const isVerified = status === 'verified';
    const isBusy = isSending || isVerifying;

    const hasSentCode =
        status === 'codeSent' || isVerifying;

    const canSend =
        Boolean(destination.trim()) &&
        !disabled &&
        !isBusy &&
        !isVerified &&
        resendSeconds <= 0 &&
        typeof onSendCode === 'function';

    const canVerify =
        hasSentCode &&
        /^[0-9]{6}$/.test(code) &&
        !disabled &&
        !isBusy &&
        typeof onVerifyCode === 'function';

    const title = isEmail
        ? text.emailTitle
        : text.phoneTitle;

    const description = isEmail
        ? text.emailDescription
        : text.phoneDescription;

    const verifiedMessage = isEmail
        ? text.emailVerified
        : text.phoneVerified;

    function handleCodeChange(event) {
        const value = event.target.value
            .replace(/\D/g, '')
            .slice(0, 6);

        onCodeChange?.(value);
    }

    function handleCodeKeyDown(event) {
        if (event.key === 'Enter') {
            event.preventDefault();

            if (canVerify) {
                onVerifyCode();
            }
        }
    }

    return (
        <section
            aria-labelledby={titleId}
            aria-busy={isBusy}
            className="
                min-w-0 rounded-2xl
                border border-solid border-[#e7cfc8]
                bg-[#fff8f3] p-4
                shadow-[0_3px_10px_rgba(87,11,36,0.05)]
                sm:p-5
            "
        >
            <div className="flex items-start gap-3">
                <span
                    aria-hidden="true"
                    className="
                        flex h-10 w-10 shrink-0
                        items-center justify-center
                        rounded-full bg-[#f5e1dc]
                        text-[#570b24]
                    "
                >
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-5 w-5"
                    >
                        {isEmail ? (
                            <>
                                <rect
                                    x="3"
                                    y="5"
                                    width="18"
                                    height="14"
                                    rx="2"
                                />
                                <path d="m3 6 9 7 9-7" />
                            </>
                        ) : (
                            <path
                                d="
                                    M22 16.9v3a2 2 0 0 1-2.2 2
                                    19.8 19.8 0 0 1-8.6-3.1
                                    19.5 19.5 0 0 1-6-6
                                    19.8 19.8 0 0 1-3.1-8.7
                                    A2 2 0 0 1 4.1 2h3
                                    a2 2 0 0 1 2 1.7
                                    c.1 1 .4 2 .7 2.9
                                    a2 2 0 0 1-.5 2.1L8 10
                                    a16 16 0 0 0 6 6l1.3-1.3
                                    a2 2 0 0 1 2.1-.5
                                    c.9.3 1.9.6 2.9.7
                                    a2 2 0 0 1 1.7 2Z
                                "
                            />
                        )}
                    </svg>
                </span>

                <div className="min-w-0 flex-1">
                    <h3
                        id={titleId}
                        className="
                            m-0 text-lg font-semibold
                            leading-snug text-[#570b24]
                        "
                    >
                        {title}
                    </h3>

                    <p
                        id={messageId}
                        role="status"
                        className="
                            mt-1 mb-0 break-words
                            font-sans text-xs
                            leading-relaxed text-[#75675c]
                        "
                    >
                        {isVerified
                            ? verifiedMessage
                            : hasSentCode
                                ? text.codeSent(destination)
                                : description}
                    </p>
                </div>
            </div>

            {isVerified ? (
                <p
                    role="status"
                    className="
                        mt-4 mb-0 flex items-center gap-2
                        rounded-lg bg-[#e8f1dc] px-3 py-2
                        font-sans text-sm font-semibold
                        text-[#356319]
                    "
                >
                    <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-5 w-5 shrink-0"
                    >
                        <path d="m5 12 4 4L19 6" />
                    </svg>

                    {verifiedMessage}
                </p>
            ) : (
                <div className="mt-4 grid gap-3">

                    <label
                        htmlFor={codeId}
                        className="
                            font-sans text-sm
                            font-semibold text-[#45301f]
                        "
                    >
                        {text.codeLabel}
                    </label>

                    <div className="flex flex-wrap gap-3">
                        <input
                            id={codeId}
                            type="text"
                            inputMode="numeric"
                            autoComplete="one-time-code"
                            value={code}
                            onChange={handleCodeChange}
                            onKeyDown={handleCodeKeyDown}
                            maxLength={6}
                            placeholder={text.codePlaceholder}
                            disabled={
                                !hasSentCode || disabled || isBusy
                            }
                            aria-describedby={
                                error
                                    ? `${messageId} ${errorId}`
                                    : messageId
                            }
                            aria-invalid={Boolean(error)}
                            className="
                                box-border h-12 w-full
                                min-w-0 flex-1 rounded-xl
                                border border-solid border-[#d9c9bb]
                                bg-[#fffdf9] px-4 py-3
                                font-sans text-base text-[#30251f]
                                placeholder:text-[#8b7d72]
                                focus:border-[#570b24]
                                disabled:cursor-not-allowed
                                disabled:opacity-50
                            "
                        />

                        <button
                            type="button"
                            onClick={onVerifyCode}
                            disabled={!canVerify}
                            className="
                                rounded-xl border-0
                                bg-[#570b24] px-4 py-3
                                font-sans text-sm
                                font-semibold text-white
                                enabled:cursor-pointer
                                enabled:hover:bg-[#760f32]
                                disabled:cursor-not-allowed
                                disabled:opacity-50
                            "
                        >
                            {isVerifying
                                ? text.verifyingCode
                                : text.verifyCode}
                        </button>
                    </div>

                    <button
                        type="button"
                        onClick={onSendCode}
                        disabled={!canSend}
                        className="justify-self-start rounded-lg
                                border-0 bg-transparent px-1 py-2
                                font-sans text-sm font-semibold
                                text-[#570b24]
                                enabled:cursor-pointer
                                enabled:underline enabled:underline-offset-4
                                disabled:cursor-not-allowed disabled:opacity-50
                                focus-visible:outline-2
                                focus-visible:outline-offset-2
                                focus-visible:outline-[#570b24]"
                    >
                        {isSending
                            ? text.sendingCode
                            : resendSeconds > 0
                                ? text.resendCountdown(resendSeconds)
                                : text.resendCode}
                    </button>

                    {error && (
                        <p
                            id={errorId}
                            role="alert"
                            className="
                                m-0 font-sans text-xs
                                leading-relaxed text-[#9c3029]
                            "
                        >
                            {error}
                        </p>
                    )}
                </div>
            )}
        </section>
    );
}