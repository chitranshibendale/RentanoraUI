import { useEffect, useState } from 'react';

import userDisplayStrings from '../constants/userDisplayStrings.jsx';
import '../styles/SignIn.css';
import signInImage from '../assets/signin-background.png';
import { useAuth } from '../context/AuthContext.jsx';
import urls from '../constants/urls.js';
import { Link, useNavigate } from 'react-router-dom';

export default function SignIn() {
    const navigate = useNavigate();
    const text = userDisplayStrings.signIn;
    const [showPassword, setShowPassword] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [feedback, setFeedback] = useState(null);

    const { user, isLoading, login } = useAuth();

    useEffect(() => {
        if (!isLoading && user) {
            navigate(urls.home, { replace: true });
        }
    }, [user, isLoading, navigate]);

    async function handleSubmit(event) {
        event.preventDefault();

        if (isSubmitting) return;

        const form = event.currentTarget;
        const formData = new FormData(form);

        const email = String(formData.get('email') ?? '').trim();
        const password = String(formData.get('password') ?? '');

        setIsSubmitting(true);
        setFeedback(null);

        try {
            await login(email, password);
            form.reset();
        } catch {
            setFeedback('error');
        } finally {
            const passwordInput = form.elements.namedItem('password');

            if (passwordInput instanceof HTMLInputElement) {
                passwordInput.value = '';
            }

            setIsSubmitting(false);
        }
    }

    if (isLoading || user) {
        return null;
    }

    return (
        <section className="signin-page">
            <div className="signin-introduction">
                <p className="signin-eyebrow">{text.eyebrow}</p>
                <h1>{text.headline}</h1>
                <p className="signin-description">{text.description}</p>

                <img
                    className="signin-image"
                    src={signInImage}
                    alt=""
                />
            </div>

            <div className="signin-card">
                <div className="signin-heading">

                    <h2>{text.title}</h2>
                    <p>{text.subtitle}</p>
                </div>

                <form
                    className="signin-form"
                    onSubmit={handleSubmit}
                    aria-busy={isSubmitting}
                >
                    <div className="signin-field">
                        <label htmlFor="signin-email">{text.emailLabel}</label>
                        <input
                            id="signin-email"
                            name="email"
                            type="email"
                            autoComplete="username"
                            placeholder={text.emailPlaceholder}
                            required
                        />
                    </div>

                    <div className="signin-field">
                        <label htmlFor="signin-password">{text.passwordLabel}</label>

                        <div className="signin-password">
                            <input
                                id="signin-password"
                                name="password"
                                type={showPassword ? 'text' : 'password'}
                                autoComplete="current-password"
                                placeholder={text.passwordPlaceholder}
                                required
                            />

                            <button
                                className="signin-password-toggle"
                                type="button"
                                onClick={() => setShowPassword(value => !value)}
                                aria-controls="signin-password"
                                aria-pressed={showPassword}
                            >
                                {showPassword ? text.hidePassword : text.showPassword}
                            </button>
                        </div>
                    </div>

                    <button
                        className="signin-forgot"
                        type="button"
                        disabled
                    >
                        {text.forgotPassword}
                    </button>

                    {feedback && (
                        <p
                            className={`signin-feedback signin-feedback-${feedback}`}
                            role={feedback === 'error' ? 'alert' : 'status'}
                        >
                            {text[feedback]}
                        </p>
                    )}

                    <button
                        className="signin-submit"
                        type="submit"
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? text.submitting : text.submit}
                    </button>

                    <div className="signin-divider">
                        <span>{text.continueWith}</span>
                    </div>

                    <div className="signin-social">
                        <button type="button" disabled>
                            {text.google}
                        </button>

                        <button type="button" disabled>
                            {text.apple}
                        </button>
                    </div>

                    <p className="signin-register">
                        {text.noAccount}{' '}
                        <Link
                            to={urls.signUp}
                            className="font-semibold text-[#570b24] underline underline-offset-4"
                        >
                            {text.signUp}
                        </Link>
                    </p>
                </form>
            </div>
        </section>
    );
}