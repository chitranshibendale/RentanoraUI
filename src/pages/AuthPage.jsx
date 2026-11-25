import { lazy, Suspense } from 'react';
import {
    Navigate,
    useLocation,
    useNavigate,
} from 'react-router-dom';

import AuthLayout from '../components/auth/AuthLayout.jsx';
import SignInForm from '../components/auth/SignInForm.jsx';
import GoogleSignInButton from '../components/auth/GoogleSignInButton.jsx';

import { useAuth } from '../context/AuthContext.jsx';
import urls from '../constants/urls.js';

const SignUpForm = lazy(() => import('../components/auth/SignUpForm.jsx'));

export default function AuthPage() {
    const location = useLocation();
    const navigate = useNavigate();
    const { user, isLoading } = useAuth();

    const showSignUp = location.state?.authMode === 'signup';
    const returnTo = location.state?.from ?? urls.home;

    function openAuthMode(authMode) {
        navigate(urls.signIn, {
            replace: true,
            state: { ...location.state, authMode },
        });
    }

    if (isLoading) {
        return null;
    }

    if (user) {
        return <Navigate to={returnTo} replace />;
    }

    return (
        <AuthLayout>
            {showSignUp ? (
                <Suspense fallback={null}>
                    <SignUpForm
                        onSignIn={() => openAuthMode('signin')}
                        socialSignIn={<GoogleSignInButton returnTo={returnTo} />}
                    />
                </Suspense>
            ) : (
                <SignInForm
                    onSignUp={() => openAuthMode('signup')}
                    socialSignIn={<GoogleSignInButton returnTo={returnTo} />}
                />
            )}
        </AuthLayout>
    );
}