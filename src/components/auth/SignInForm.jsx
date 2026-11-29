import { useState } from 'react';

import { useAuth } from '../../context/AuthContext.jsx';
import userDisplayStrings from '../../constants/userDisplayStrings.jsx';

const inputClassName = `
    box-border block h-14 w-full min-w-0 rounded-xl
    border border-solid border-[#d9c9bb]
    bg-[#fffdf9] px-4 py-3
    font-sans text-base text-[#30251f]
    placeholder:text-[#8b7d72]
    focus:border-[#570b24]
    focus-visible:outline-2
    focus-visible:outline-offset-2
    focus-visible:outline-[#570b24]
`;

export default function SignInForm({ onSignUp, onForgotPassword, notice, defaultEmail, socialSignIn }) {
    const text = userDisplayStrings.signIn;
    const { login } = useAuth();

    const [showPassword, setShowPassword] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [hasError, setHasError] = useState(false);

    async function handleSubmit(event) {
        event.preventDefault();

        if (isSubmitting) {
            return;
        }

        const form = event.currentTarget;
        const formData = new FormData(form);

        const email = String(formData.get('email') ?? '').trim();
        const password = String(formData.get('password') ?? '');

        setIsSubmitting(true);
        setHasError(false);

        try {
            await login(email, password);
            form.reset();
        } catch {
            setHasError(true);
        } finally {
            const passwordInput = form.elements.namedItem('password');

            if (passwordInput instanceof HTMLInputElement) {
                passwordInput.value = '';
            }

            setShowPassword(false);
            setIsSubmitting(false);
        }
    }

    return (
        <>
            <div className="mb-8">
                <h2
                    className="
                        m-0 text-3xl font-semibold
                        leading-tight text-[#570b24] sm:text-4xl
                    "
                >
                    {text.title}
                </h2>

                <p
                    className="
                        mt-4 mb-0 font-sans text-sm
                        leading-relaxed text-[#62554d]
                    "
                >
                    {text.subtitle}
                </p>
            </div>

            {notice && (
                <p
                    role="status"
                    className="
                        mt-0 mb-5 rounded-xl bg-[#e7f3e9]
                        px-4 py-3 font-sans text-sm
                        leading-relaxed text-[#24572f]
                    "
                >
                    {notice}
                </p>
            )}

            <form
                onSubmit={handleSubmit}
                aria-busy={isSubmitting}
                className="grid gap-5"
            >
                <div className="flex min-w-0 flex-col gap-2">
                    <label
                        htmlFor="signin-email"
                        className="font-sans text-sm font-semibold text-[#45301f]"
                    >
                        {text.emailLabel}
                    </label>

                    <input
                        id="signin-email"
                        name="email"
                        type="email"
                        autoComplete="username"
                        autoCapitalize="none"
                        spellCheck={false}
                        placeholder={text.emailPlaceholder}
                        defaultValue={defaultEmail}
                        className={inputClassName}
                        readOnly={isSubmitting}
                        required
                    />
                </div>

                <div className="flex min-w-0 flex-col gap-2">
                    <label
                        htmlFor="signin-password"
                        className="font-sans text-sm font-semibold text-[#45301f]"
                    >
                        {text.passwordLabel}
                    </label>

                    <div className="relative">
                        <input
                            id="signin-password"
                            name="password"
                            type={showPassword ? 'text' : 'password'}
                            autoComplete="current-password"
                            placeholder={text.passwordPlaceholder}
                            className={`${inputClassName} pr-32`}
                            readOnly={isSubmitting}
                            required
                        />

                        <button
                            type="button"
                            onClick={() =>
                                setShowPassword(value => !value)
                            }
                            aria-controls="signin-password"
                            aria-pressed={showPassword}
                            className="
                                absolute top-1/2 right-3
                                -translate-y-1/2 cursor-pointer
                                rounded-md border-0 bg-transparent
                                px-2 py-2 font-sans text-xs
                                font-semibold text-[#570b24]
                            "
                        >
                            {showPassword
                                ? text.hidePassword
                                : text.showPassword}
                        </button>
                    </div>
                </div>

                <button
                    type="button"
                    onClick={onForgotPassword}
                    disabled={isSubmitting}
                    className="
                        justify-self-end cursor-pointer border-0 bg-transparent
                        p-0 font-sans text-sm font-semibold text-[#570b24]
                        underline-offset-4 hover:underline
                        disabled:cursor-wait disabled:opacity-60
                    "
                >
                    {text.forgotPassword}
                </button>

                {hasError && (
                    <p
                        role="alert"
                        className="
                            m-0 rounded-xl bg-[#fae8e4]
                            px-4 py-3 font-sans text-sm
                            leading-relaxed text-[#9c3029]
                        "
                    >
                        {text.error}
                    </p>
                )}

                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="
                        mt-2 w-full cursor-pointer rounded-xl
                        border-0 bg-[#570b24] px-6 py-4
                        font-sans text-base font-semibold text-white
                        transition-colors hover:bg-[#760f32]
                        disabled:cursor-wait disabled:opacity-60
                    "
                >
                    {isSubmitting ? (
                        <span className="inline-flex items-center justify-center gap-2">
                        <span
                            aria-hidden="true"
                            className="
                                h-5 w-5 animate-spin rounded-full
                                border-2 border-solid border-white/40 border-t-white
                                motion-reduce:animate-none
                            "
                        />
                                {text.submitting}
                    </span>
                    ) : (
                        text.submit
                    )}
                </button>

                {socialSignIn}

                <p
                    className="
                        m-0 text-center font-sans text-sm
                        leading-relaxed text-[#62554d]
                    "
                >
                    {text.noAccount}{' '}

                    <button
                        type="button"
                        onClick={onSignUp}
                        disabled={isSubmitting}
                        className="
                            cursor-pointer border-0 bg-transparent
                            p-0 font-sans text-sm font-semibold
                            text-[#570b24] underline underline-offset-4
                            disabled:cursor-wait disabled:opacity-60
                        "
                    >
                        {text.signUp}
                    </button>
                </p>
            </form>
        </>
    );
}