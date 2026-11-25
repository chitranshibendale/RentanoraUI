import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import { useAuth } from '../context/AuthContext.jsx';
import userDisplayStrings from '../constants/userDisplayStrings.jsx';
import urls from '../constants/urls.js';
import { completeGoogleSignIn } from '../services/googleSignIn.js';

export default function AuthCallback() {
    const text = userDisplayStrings.googleSignIn;
    const navigate = useNavigate();
    const { refreshUser } = useAuth();
    const [failed, setFailed] = useState(false);
    const started = useRef(false);

    useEffect(() => {
        if (started.current) return;
        started.current = true;

        completeGoogleSignIn(new URLSearchParams(window.location.search))
            .then(async returnTo => {
                if (!returnTo) return;
                await refreshUser();
                navigate(returnTo, { replace: true });
            })
            .catch(() => setFailed(true));
    }, [navigate, refreshUser]);

    return (
        <section className="mx-auto grid max-w-xl justify-items-center gap-4 px-5 py-20 text-center font-sans">
            {failed ? (
                <>
                    <h1 className="m-0 text-2xl font-semibold text-[#570b24]">{text.failedTitle}</h1>
                    <p className="m-0 text-[#62554d]">{text.failedText}</p>
                    <Link to={urls.signIn} className="font-semibold text-[#570b24] underline underline-offset-4">
                        {text.backToSignIn}
                    </Link>
                </>
            ) : (
                <p role="status" className="m-0 text-[#62554d]">{text.signingIn}</p>
            )}
        </section>
    );
}
