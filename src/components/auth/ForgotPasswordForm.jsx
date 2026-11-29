import { useEffect, useState } from 'react';
import userDisplayStrings from '../../constants/userDisplayStrings.jsx';
import { HTTP_STATUS, VERIFICATION_PURPOSE } from '../../constants/apiConstants.js';
import * as verificationApi from '../../services/signUpService.js';

const RESEND_COOLDOWN_SECONDS = 60;
const inputClassName = `
    box-border block h-14 w-full min-w-0 rounded-xl border border-solid border-[#d9c9bb]
    bg-[#fffdf9] px-4 py-3 font-sans text-base text-[#30251f] placeholder:text-[#8b7d72]
    focus:border-[#570b24] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#570b24]
`;
const linkButtonClassName = `
    cursor-pointer border-0 bg-transparent p-0 font-sans text-sm font-semibold text-[#570b24]
    underline underline-offset-4 disabled:cursor-not-allowed disabled:opacity-60
`;
const submitClassName = `
    mt-2 w-full cursor-pointer rounded-xl border-0 bg-[#570b24] px-6 py-4 font-sans text-base font-semibold
    text-white transition-colors hover:bg-[#760f32] disabled:cursor-not-allowed disabled:opacity-60
`;

function Field({ id, label, hint, ...inputProps }) {
    return (
        <div className="flex min-w-0 flex-col gap-2">
            <label htmlFor={id} className="font-sans text-sm font-semibold text-[#45301f]">{label}</label>
            <input id={id} required className={inputClassName} {...inputProps} />
            {hint && <p className="m-0 font-sans text-xs leading-relaxed text-[#75675c]">{hint}</p>}
        </div>
    );
}

export default function ForgotPasswordForm({ onBackToSignIn, onPasswordReset }) {
    const text = userDisplayStrings.forgotPassword;
    const [step, setStep] = useState('email');
    const [email, setEmail] = useState('');
    const [code, setCode] = useState('');
    const [sessionToken, setSessionToken] = useState(null);
    const [isBusy, setIsBusy] = useState(false);
    const [error, setError] = useState('');
    const [resendSeconds, setResendSeconds] = useState(0);
    const [showPassword, setShowPassword] = useState(false);

    useEffect(() => {
        if (resendSeconds <= 0) return undefined;
        const timer = window.setTimeout(() => setResendSeconds(seconds => seconds - 1), 1000);
        return () => window.clearTimeout(timer);
    }, [resendSeconds]);

    async function run(action, fallback) {
        setIsBusy(true);
        setError('');
        try { await action(); } catch (failure) {
            if (failure?.status === HTTP_STATUS.UNAUTHORIZED) {
                setSessionToken(null);
                setStep('email');
                setError(text.sessionExpired);
            } else {
                if (failure?.status === HTTP_STATUS.TOO_MANY_REQUESTS) setResendSeconds(RESEND_COOLDOWN_SECONDS);
                setError(failure?.apiMessage || fallback);
            }
        } finally { setIsBusy(false); }
    }
    function sendCode(destination) {
        return run(async () => {
            const token = sessionToken ?? (await verificationApi.startVerification()).sessionToken;
            setSessionToken(token);
            const result = await verificationApi.sendVerificationCode(token, 'email', destination, VERIFICATION_PURPOSE.PASSWORD_RESET);
            setResendSeconds(result?.resendAfterSeconds ?? RESEND_COOLDOWN_SECONDS);
            setCode('');
            setStep('code');
        }, text.sendError);
    }
    function handleSubmit(event) {
        event.preventDefault();
        if (isBusy) return;
        const data = new FormData(event.currentTarget);
        if (step === 'email') {
            const destination = String(data.get('email') ?? '').trim();
            setEmail(destination);
            sendCode(destination);
        } else if (step === 'code') {
            run(async () => {
                await verificationApi.confirmVerificationCode(sessionToken, 'email', email, code);
                setStep('password');
            }, text.verifyError);
        } else if (data.get('newPassword') !== data.get('confirmPassword')) {
            setError(text.passwordsDontMatch);
        } else {
            run(async () => {
                await verificationApi.resetPassword(sessionToken, email, String(data.get('newPassword')));
                onPasswordReset(email);
            }, text.resetError);
        }
    }

    const subtitle = { email: text.emailSubtitle, code: text.codeSubtitle(email), password: text.passwordSubtitle }[step];
    const submitLabel = { email: [text.sendCode, text.sendingCode], code: [text.verifyCode, text.verifyingCode],
        password: [text.submit, text.submitting] }[step][isBusy ? 1 : 0];
    const passwordType = showPassword ? 'text' : 'password';

    return (
        <>
            <div className="mb-8">
                <h2 className="m-0 text-3xl font-semibold leading-tight text-[#570b24] sm:text-4xl">{text.title}</h2>
                <p role="status" className="mt-4 mb-0 break-words font-sans text-sm leading-relaxed text-[#62554d]">{subtitle}</p>
            </div>
            <form key={step} onSubmit={handleSubmit} aria-busy={isBusy} className="grid gap-5">
                {step === 'email' && (
                    <Field id="reset-email" name="email" type="email" label={text.emailLabel}
                           placeholder={text.emailPlaceholder} autoComplete="username" autoCapitalize="none"
                           spellCheck={false} defaultValue={email} readOnly={isBusy} />
                )}
                {step === 'code' && (
                    <>
                        <Field id="reset-code" name="code" label={text.codeLabel} placeholder={text.codePlaceholder} inputMode="numeric"
                               autoComplete="one-time-code" value={code} onChange={event => setCode(event.target.value.replace(/\D/g, '').slice(0, 6))} />
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <button type="button" className={linkButtonClassName} disabled={isBusy || resendSeconds > 0} onClick={() => sendCode(email)}>
                                {resendSeconds > 0 ? text.resendCountdown(resendSeconds) : text.resendCode}
                            </button>
                            <button type="button" className={linkButtonClassName} disabled={isBusy} onClick={() => { setStep('email'); setError(''); }}>
                                {text.changeEmail}
                            </button>
                        </div>
                    </>
                )}
                {step === 'password' && (
                    <>
                        <input type="email" name="username" autoComplete="username" value={email} readOnly hidden />
                        <Field id="reset-new-password" name="newPassword" type={passwordType}
                               label={text.newPasswordLabel} placeholder={text.newPasswordPlaceholder}
                               autoComplete="new-password" minLength={8} maxLength={256} hint={text.passwordRules} />
                        <Field id="reset-confirm-password" name="confirmPassword" type={passwordType}
                               label={text.confirmPasswordLabel} placeholder={text.confirmPasswordPlaceholder}
                               autoComplete="new-password" maxLength={256} />
                        <button type="button" className={`${linkButtonClassName} justify-self-start`} aria-pressed={showPassword} onClick={() => setShowPassword(value => !value)}>
                            {showPassword ? text.hidePassword : text.showPassword}
                        </button>
                    </>
                )}
                {error && <p role="alert" className="m-0 rounded-xl bg-[#fae8e4] px-4 py-3 font-sans text-sm leading-relaxed text-[#9c3029]">{error}</p>}
                <button type="submit" disabled={isBusy || (step === 'code' && code.length !== 6)} className={submitClassName}>
                    {submitLabel}
                </button>
                <button type="button" onClick={onBackToSignIn} className={`${linkButtonClassName} justify-self-center`}>
                    {text.backToSignIn}
                </button>
            </form>
        </>
    );
}
