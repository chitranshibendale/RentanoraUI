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
import userDisplayStrings from '../constants/userDisplayStrings.jsx';

const SignUpForm = lazy(() => import('../components/auth/SignUpForm.jsx'));
const ForgotPasswordForm = lazy(() => import('../components/auth/ForgotPasswordForm.jsx'));

export default function AuthPage() {
    const location = useLocation();
    const navigate = useNavigate();
    const { user, isLoading } = useAuth();

    const authMode = location.state?.authMode;
    const returnTo = location.state?.from ?? urls.home;

    function openAuthMode(nextMode, extraState = {}) {
        navigate(urls.signIn, {
            replace: true,
            state: { from: location.state?.from, authMode: nextMode, ...extraState },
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
            {authMode === 'forgot' ? (
                <Suspense fallback={null}>
                    <ForgotPasswordForm
                        onBackToSignIn={() => openAuthMode('signin')}
                        onPasswordReset={email => openAuthMode('signin', {
                            notice: userDisplayStrings.forgotPassword.success,
                            email,
                        })}
                    />
                </Suspense>
            ) : authMode === 'signup' ? (
                <Suspense fallback={null}>
                    <SignUpForm
                        onSignIn={() => openAuthMode('signin')}
                        socialSignIn={<GoogleSignInButton returnTo={returnTo} />}
                    />
                </Suspense>
            ) : (
                <SignInForm
                    onSignUp={() => openAuthMode('signup')}
                    onForgotPassword={() => openAuthMode('forgot')}
                    notice={location.state?.notice}
                    defaultEmail={location.state?.email}
                    socialSignIn={<GoogleSignInButton returnTo={returnTo} />}
                />
            )}
        </AuthLayout>
    );
}