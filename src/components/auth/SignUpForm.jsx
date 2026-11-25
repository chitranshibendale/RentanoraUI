import { useEffect, useRef, useState } from 'react';
import { State } from 'country-state-city';

import userDisplayStrings from '../../constants/userDisplayStrings.jsx';
import countryOptions from '../../constants/countryOptions.js';
import validatePincode from '../../utils/validatePincode.js';
import validatePhoneNumber from '../../utils/validatePhoneNumber.js';
import ContactVerificationModal from './ContactVerificationModal.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import { HTTP_STATUS } from '../../constants/apiConstants.js';
import * as signUpApi from '../../services/signUpService.js';

import MarketplaceIcon from '../MarketplaceIcon.jsx';
import PhoneNumberField from '../PhoneNumberField.jsx';
import CityField from '../CityField.jsx';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/;
const RESEND_COOLDOWN_SECONDS = 60;

const inputClassName = `
    box-border block h-14 w-full min-w-0 shrink-0 rounded-xl
    border border-solid border-[#d9c9bb]
    bg-[#fffdf9] px-4 py-3
    font-sans text-base text-[#30251f]
    placeholder:text-[#8b7d72]
    focus:border-[#570b24]
    focus-visible:outline-2
    focus-visible:outline-offset-2
    focus-visible:outline-[#570b24]
`;

function SignUpField({
                         id,
                         label,
                         hint,
                         verificationAction,
                         ...inputProps
                     }) {
    const hintId = hint ? `${id}-hint` : undefined;

    return (
        <div className="flex min-w-0 flex-col gap-2">
            <label
                htmlFor={id}
                className="font-sans text-sm font-semibold text-[#45301f]"
            >
                {label}
            </label>

            <div className="flex min-w-0 items-start gap-2">
                <input
                    {...inputProps}
                    id={id}
                    aria-describedby={hintId}
                    className={`${inputClassName} flex-1`}
                />

                {verificationAction && (
                    <div className="shrink-0">
                        {verificationAction}
                    </div>
                )}
            </div>

            {hint && (
                <p
                    id={hintId}
                    className="m-0 font-sans text-xs leading-relaxed text-[#75675c]"
                >
                    {hint}
                </p>
            )}
        </div>
    );
}

function apiErrorMessage(error, fallback) {
    return error?.apiMessage || fallback;
}

function isSessionError(error) {
    return error?.status === HTTP_STATUS.UNAUTHORIZED ||
        error?.status === HTTP_STATUS.FORBIDDEN;
}

const EMAIL_VERIFICATION_ENABLED = true;
const PHONE_VERIFICATION_ENABLED = false;

function createVerificationState() {
    return {
        destination: '',
        status: 'idle',
        code: '',
        error: '',
    };
}

export default function SignUpForm({ onSignIn, socialSignIn }) {
    const text = userDisplayStrings.signUp;

    const { login } = useAuth();

    const [showPassword, setShowPassword] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitMessage, setSubmitMessage] = useState('');
    const submitMessageRef = useRef(null);

    useEffect(() => {
        if (submitMessage) {
            submitMessageRef.current?.scrollIntoView({
                behavior: 'smooth',
                block: 'center',
            });
            submitMessageRef.current?.focus({ preventScroll: true });
        }
    }, [submitMessage]);
    const [selectedCountry, setSelectedCountry] = useState('');
    const [selectedState, setSelectedState] = useState('');
    const verificationText = userDisplayStrings.contactVerification;

    const [contacts, setContacts] = useState({
        email: '',
        phone: '',
    });

    const [verification, setVerification] = useState(() => ({
        email: createVerificationState(),
        phone: createVerificationState(),
    }));

    const emailVerified =
        verification.email.status === 'verified' &&
        verification.email.destination === contacts.email.trim() &&
        Boolean(contacts.email.trim());

    const phoneVerified =
        verification.phone.status === 'verified' &&
        verification.phone.destination === contacts.phone &&
        Boolean(contacts.phone);

    const requiredContactsVerified =
        (phoneVerified || !PHONE_VERIFICATION_ENABLED) &&
        (emailVerified || !EMAIL_VERIFICATION_ENABLED);

    const [activeVerification, setActiveVerification] = useState(null);

    // The verification session token lives only in memory for this form.
    const sessionToken = useRef(null);

    const resendDeadlines = useRef({
        email: 0,
        phone: 0,
    });

    const [resendSeconds, setResendSeconds] = useState({
        email: 0,
        phone: 0,
    });

    useEffect(() => {
        const timer = window.setInterval(() => {
            const now = Date.now();

            const next = {
                email: Math.max(
                    0,
                    Math.ceil(
                        (resendDeadlines.current.email - now) / 1000
                    ),
                ),
                phone: Math.max(
                    0,
                    Math.ceil(
                        (resendDeadlines.current.phone - now) / 1000
                    ),
                ),
            };

            setResendSeconds(current =>
                current.email === next.email &&
                current.phone === next.phone
                    ? current
                    : next
            );
        }, 1000);

        return () => window.clearInterval(timer);
    }, []);

    function startResendCooldown(channel, seconds) {
        resendDeadlines.current[channel] = Date.now() + seconds * 1000;

        setResendSeconds(current => ({
            ...current,
            [channel]: seconds,
        }));
    }

    function resetVerificationSession(channel) {
        sessionToken.current = null;
        resendDeadlines.current = { email: 0, phone: 0 };

        setResendSeconds({ email: 0, phone: 0 });
        setVerification({
            email: createVerificationState(),
            phone: createVerificationState(),
        });

        if (channel) {
            updateVerification(channel, {
                error: verificationText.sessionExpired,
            });
        }
    }

    async function getSessionToken() {
        if (!sessionToken.current) {
            const session = await signUpApi.startVerification();
            sessionToken.current = session.sessionToken;
        }

        return sessionToken.current;
    }

    async function sendVerificationCode(channel, now) {
        const destination =
            channel === 'email'
                ? contacts.email.trim()
                : contacts.phone;

        const status = verification[channel].status;

        if (
            !destination ||
            status === 'sending' ||
            status === 'verifying' ||
            resendDeadlines.current[channel] > now
        ) {
            return;
        }

        updateVerification(channel, {
            destination,
            status: 'sending',
            code: '',
            error: '',
        });

        try {
            const token = await getSessionToken();
            const result = await signUpApi.sendVerificationCode(
                token,
                channel,
                destination,
            );

            startResendCooldown(
                channel,
                result?.resendAfterSeconds ?? RESEND_COOLDOWN_SECONDS,
            );

            updateVerification(channel, {
                destination,
                status: 'codeSent',
                error: '',
            });
        } catch (error) {
            if (error?.status === HTTP_STATUS.UNAUTHORIZED) {
                resetVerificationSession(channel);
                return;
            }

            if (error?.status === HTTP_STATUS.TOO_MANY_REQUESTS) {
                startResendCooldown(channel, RESEND_COOLDOWN_SECONDS);
            }

            updateVerification(channel, {
                status: 'idle',
                error: apiErrorMessage(error, verificationText.sendError),
            });
        }
    }

    async function verifyCode(channel) {
        const current = verification[channel];

        updateVerification(channel, {
            status: 'verifying',
            error: '',
        });

        try {
            await signUpApi.confirmVerificationCode(
                sessionToken.current,
                channel,
                current.destination,
                current.code,
            );

            updateVerification(channel, {
                status: 'verified',
                code: '',
                error: '',
            });
        } catch (error) {
            if (error?.status === HTTP_STATUS.UNAUTHORIZED) {
                resetVerificationSession(channel);
                return;
            }

            updateVerification(channel, {
                status: 'codeSent',
                error: apiErrorMessage(error, verificationText.verifyError),
            });
        }
    }

    function openVerification(channel, form, now) {
        if (
            channel === 'email' &&
            !EMAIL_PATTERN.test(contacts.email.trim())
        ) {
            return;
        }
        const field = form?.elements.namedItem(
            channel === 'email' ? 'email' : 'nationalPhone'
        );

        if (!field || !field.reportValidity()) {
            return;
        }

        if (!contacts[channel].trim()) {
            return;
        }

        setActiveVerification(channel);

        const destination =
            channel === 'email'
                ? contacts.email.trim()
                : contacts.phone;

        const currentVerification = verification[channel];

        const alreadySent =
            currentVerification.destination === destination &&
            (
                currentVerification.status === 'codeSent' ||
                currentVerification.status === 'verifying' ||
                currentVerification.status === 'verified'
            );

        if (!alreadySent) {
            sendVerificationCode(channel, now);
        }
    }

    function renderVerificationAction(channel) {
        const isVerified =
            channel === 'email' ? emailVerified : phoneVerified;

        const label = isVerified
            ? verificationText.verified
            : verificationText.verifyContact;

        const contactLabel =
            channel === 'email' ? text.emailLabel : text.phoneLabel;

        const isContactValid =
            channel === 'email'
                ? EMAIL_PATTERN.test(contacts.email.trim()) &&
                contacts.email.trim().length <= 254
                : Boolean(contacts.phone.trim());

        return (
            <button
                type="button"
                aria-haspopup="dialog"
                aria-label={`${contactLabel}: ${label}`}
                disabled={isVerified || !isContactValid}
                onClick={event =>
                    openVerification(channel, event.currentTarget.form, Date.now())
                }
                className="
                box-border h-14 shrink-0 whitespace-nowrap
                rounded-xl border border-solid border-[#570b24]
                bg-transparent px-3
                font-sans text-sm font-semibold text-[#570b24]
                enabled:cursor-pointer enabled:hover:bg-[#f5e1dc]
                disabled:cursor-default disabled:opacity-60
                focus-visible:outline-2
                focus-visible:outline-offset-2
                focus-visible:outline-[#570b24]
            "
            >
                {label}
            </button>
        );
    }

    function updateContact(channel, value) {
        setContacts(current => ({
            ...current,
            [channel]: value,
        }));

        // Changing a contact clears its previous verification.
        setVerification(current => ({
            ...current,
            [channel]: createVerificationState(),
        }));
    }

    function updateVerification(channel, changes) {
        setVerification(current => ({
            ...current,
            [channel]: {
                ...current[channel],
                ...changes,
            },
        }));
    }

    const stateOptions = State.getStatesOfCountry(selectedCountry);

    function validatePostalCode(form) {
        const country = form.elements.namedItem('country').value;
        const pincodeInput = form.elements.namedItem('pincode');
        const value = pincodeInput.value.trim();

        pincodeInput.setCustomValidity(
            value && !validatePincode(country, value)
                ? text.pincodeInvalid
                : ''
        );
    }

    function validatePhone(form) {
        const phoneInput = form.elements.namedItem('nationalPhone');
        const dialCode = countryOptions.find(
            option => option.code === form.elements.namedItem('phoneCountry').value
        )?.dialCode;

        phoneInput.setCustomValidity(
            phoneInput.value && !validatePhoneNumber(dialCode, phoneInput.value)
                ? text.phoneInvalid
                : ''
        );
    }

    async function handleSubmit(event) {
        event.preventDefault();

        if (!requiredContactsVerified || isSubmitting) {
            return;
        }

        const form = event.currentTarget;
        validatePostalCode(form);
        validatePhone(form);

        if (!form.reportValidity()) {
            return;
        }

        const formData = new FormData(form);
        const field = name => String(formData.get(name) ?? '').trim();

        const email = contacts.email.trim();
        const password = String(formData.get('password') ?? '');
        const country = countryOptions.find(
            option => option.code === selectedCountry
        );

        const details = {
            firstName: field('firstName'),
            middleName: field('middleName') || undefined,
            lastName: field('lastName'),
            email,
            phone: contacts.phone,
            city: field('city'),
            state: selectedState.trim(),
            country: country?.name ?? selectedCountry,
            pincode: field('pincode'),
            password,
        };

        setIsSubmitting(true);
        setSubmitMessage('');

        try {
            await signUpApi.signUp(await getSessionToken(), details);
        } catch (error) {
            if (isSessionError(error)) {
                resetVerificationSession();
                setSubmitMessage(verificationText.sessionExpired);
            } else {
                setSubmitMessage(apiErrorMessage(error, text.signupFailed));
            }

            setIsSubmitting(false);
            return;
        }

        sessionToken.current = null;

        try {
            await login(email, password);
        } catch {
            setSubmitMessage(text.accountCreatedSignIn);
            setIsSubmitting(false);
        }
    }

    return (
        <>
            <h2
                className="
                    mt-0 mb-8 text-3xl font-semibold
                    leading-tight text-[#570b24] sm:text-4xl
                "
            >
                {text.title}
            </h2>

            <form
                onSubmit={handleSubmit}
                onChange={() => setSubmitMessage('')}
                noValidate
                aria-busy={isSubmitting}
                className="grid gap-5"
            >
                {submitMessage && (
                    <p
                        ref={submitMessageRef}
                        role="alert"
                        tabIndex={-1}
                        className={`
                            m-0 rounded-xl border border-solid
                            px-4 py-3 font-sans text-sm leading-relaxed
                            ${submitMessage === text.accountCreatedSignIn
                                ? 'border-[#cfe0bd] bg-[#e8f1dc] text-[#356319]'
                                : 'border-[#e7cfc8] bg-[#fbeceb] text-[#9c3029]'}
                        `}
                    >
                        {submitMessage}
                    </p>
                )}

                <div className="grid gap-5 sm:grid-cols-3">
                    <SignUpField
                        id="signup-first-name"
                        name="firstName"
                        type="text"
                        autoComplete="given-name"
                        label={text.firstNameLabel}
                        placeholder={text.firstNamePlaceholder}
                        maxLength={100}
                        required
                    />

                    <SignUpField
                        id="signup-middle-name"
                        name="middleName"
                        type="text"
                        autoComplete="additional-name"
                        label={text.middleNameLabel}
                        placeholder={text.middleNamePlaceholder}
                        maxLength={100}
                    />

                    <SignUpField
                        id="signup-last-name"
                        name="lastName"
                        type="text"
                        autoComplete="family-name"
                        label={text.lastNameLabel}
                        placeholder={text.lastNamePlaceholder}
                        maxLength={100}
                        required
                    />
                </div>

                <PhoneNumberField
                    inputClassName={inputClassName}
                    onPhoneChange={value => updateContact('phone', value)}
                    verificationAction={
                        PHONE_VERIFICATION_ENABLED
                            ? renderVerificationAction('phone')
                            : undefined
                    }
                />

                <SignUpField
                    id="signup-email"
                    name="email"
                    type="email"
                    autoComplete="username"
                    autoCapitalize="none"
                    value={contacts.email}
                    onChange={event =>
                        updateContact('email', event.target.value)
                    }
                    spellCheck={false}
                    label={text.emailLabel}
                    placeholder={text.emailPlaceholder}
                    hint={text.usernameNote}
                    maxLength={254}
                    verificationAction={
                        EMAIL_VERIFICATION_ENABLED
                            ? renderVerificationAction('email')
                            : undefined
                    }
                    required
                />

                <div className="flex min-w-0 flex-col gap-2">
                    <label
                        htmlFor="signup-country"
                        className="font-sans text-sm font-semibold text-[#45301f]"
                    >
                        {text.countryLabel}
                    </label>

                    <div className="relative">
                        <select
                            id="signup-country"
                            name="country"
                            autoComplete="country"
                            value={selectedCountry}
                            onChange={event => {
                                setSelectedCountry(event.target.value);
                                setSelectedState('');
                                validatePostalCode(event.currentTarget.form);
                            }}
                            required
                            className={`${inputClassName} appearance-none cursor-pointer pr-12`}
                        >
                            <option value="" disabled>
                                {text.countryPlaceholder}
                            </option>

                            {countryOptions.map(country => (
                                <option
                                    key={country.code}
                                    value={country.code}
                                >
                                    {country.name}
                                </option>
                            ))}
                        </select>

                        <MarketplaceIcon
                            name="chevronDown"
                            className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#75675c]"
                        />
                    </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                    {selectedCountry && stateOptions.length === 0 ? (
                        <SignUpField
                            id="signup-state"
                            name="state"
                            type="text"
                            autoComplete="address-level1"
                            label={text.stateLabel}
                            placeholder={text.stateManualPlaceholder}
                            value={selectedState}
                            onChange={event =>
                                setSelectedState(event.target.value)
                            }
                            maxLength={50}
                            required
                        />
                    ) : (
                        <div className="flex min-w-0 flex-col gap-2">
                            <label
                                htmlFor="signup-state"
                                className="font-sans text-sm font-semibold text-[#45301f]"
                            >
                                {text.stateLabel}
                            </label>

                            <div className="relative">
                                <select
                                    id="signup-state"
                                    name="state"
                                    autoComplete="address-level1"
                                    value={selectedState}
                                    onChange={event =>
                                        setSelectedState(event.target.value)
                                    }
                                    disabled={!selectedCountry}
                                    required
                                    className={`${inputClassName} appearance-none cursor-pointer pr-12 disabled:cursor-not-allowed disabled:opacity-60`}
                                >
                                    <option value="" disabled>
                                        {selectedCountry
                                            ? text.statePlaceholder
                                            : text.stateCountryHint}
                                    </option>

                                    {stateOptions.map(state => (
                                        <option
                                            key={state.isoCode}
                                            value={state.name}
                                        >
                                            {state.name}
                                        </option>
                                    ))}
                                </select>

                                <MarketplaceIcon
                                    name="chevronDown"
                                    className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#75675c]"
                                />
                            </div>
                        </div>
                    )}

                    <CityField
                        key={JSON.stringify([
                            selectedCountry,
                            selectedState,
                        ])}
                        countryCode={selectedCountry}
                        stateName={selectedState}
                        inputClassName={inputClassName}
                    />

                    <SignUpField
                        id="signup-pincode"
                        name="pincode"
                        type="text"
                        autoComplete="postal-code"
                        label={text.pincodeLabel}
                        placeholder={text.pincodePlaceholder}
                        maxLength={16}
                        onInput={event =>
                            validatePostalCode(event.currentTarget.form)
                        }
                        onBlur={event =>
                            validatePostalCode(event.currentTarget.form)
                        }
                        required
                    />
                </div>

                <div className="flex min-w-0 flex-col gap-2">
                    <label
                        htmlFor="signup-password"
                        className="font-sans text-sm font-semibold text-[#45301f]"
                    >
                        {text.passwordLabel}
                    </label>

                    <div className="relative">
                        <input
                            id="signup-password"
                            name="password"
                            type={showPassword ? 'text' : 'password'}
                            autoComplete="new-password"
                            placeholder={text.passwordPlaceholder}
                            required
                            className={`${inputClassName} pr-32`}
                        />

                        <button
                            type="button"
                            onClick={() =>
                                setShowPassword(value => !value)
                            }
                            aria-controls="signup-password"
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

                {!requiredContactsVerified && (
                    <p
                        id="signup-verification-requirement"
                        className="m-0 font-sans text-xs leading-relaxed text-[#75675c]"
                    >
                        {verificationText.requiredBeforeCreate}
                    </p>
                )}

                <button
                    type="submit"
                    disabled={!requiredContactsVerified || isSubmitting}
                    className="
                        mt-2 w-full rounded-xl
                        border-0 bg-[#570b24] px-6 py-4
                        font-sans text-base font-semibold text-white
                        transition-colors
                        enabled:cursor-pointer enabled:hover:bg-[#760f32]
                        disabled:cursor-not-allowed disabled:opacity-50"
                >
                    {isSubmitting ? text.submitting : text.submit}
                </button>

                {socialSignIn}

                <p
                    className="
                        m-0 text-center font-sans text-sm
                        leading-relaxed text-[#62554d]
                    "
                >
                    {text.alreadyHaveAccount}{' '}

                    <button
                        type="button"
                        onClick={onSignIn}
                        className="
                            cursor-pointer border-0 bg-transparent
                            p-0 font-sans text-sm font-semibold
                            text-[#570b24] underline underline-offset-4
                        "
                    >
                        {text.signIn}
                    </button>
                </p>
            </form>
            {activeVerification && (
                <ContactVerificationModal
                    isOpen
                    onClose={() => setActiveVerification(null)}
                    channel={activeVerification}
                    destination={
                        activeVerification === 'email'
                            ? contacts.email.trim()
                            : contacts.phone
                    }
                    status={verification[activeVerification].status}
                    code={verification[activeVerification].code}
                    error={verification[activeVerification].error}
                    onCodeChange={code =>
                        updateVerification(activeVerification, {
                            code,
                            error: '',
                        })
                    }
                    onSendCode={() =>
                        sendVerificationCode(
                            activeVerification,
                            Date.now(),
                        )
                    }
                    onVerifyCode={() => verifyCode(activeVerification)}
                    resendSeconds={resendSeconds[activeVerification]}
                />
            )}
        </>
    );
}