import { useState } from 'react';
import userDisplayStrings from '../constants/userDisplayStrings.jsx';
import '../styles/SignIn.css';
import signInImage from '../assets/signin-background.png';

export default function SignIn() {
    const text = userDisplayStrings.signIn;
    const [showPassword, setShowPassword] = useState(false);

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
                    onSubmit={event => event.preventDefault()}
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

                    <button className="signin-submit" type="submit" disabled>
                        {text.submit}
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
                        {text.noAccount}
                        <button type="button" disabled>
                            {text.signUp}
                        </button>
                    </p>
                </form>
            </div>
        </section>
    );
}