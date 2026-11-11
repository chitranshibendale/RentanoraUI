import {
    Navigate,
    useLocation,
    useNavigate,
} from 'react-router-dom';

import AuthLayout from '../components/auth/AuthLayout.jsx';
import SignInForm from '../components/auth/SignInForm.jsx';
import SignUpForm from '../components/auth/SignUpForm.jsx';

import { useAuth } from '../context/AuthContext.jsx';
import urls from '../constants/urls.js';

export default function AuthPage() {
    const location = useLocation();
    const navigate = useNavigate();
    const { user, isLoading } = useAuth();

    const showSignUp = location.state?.authMode === 'signup';

    function openSignIn() {
        navigate(urls.signIn, {
            replace: true,
            state: { authMode: 'signin' },
        });
    }

    function openSignUp() {
        navigate(urls.signIn, {
            replace: true,
            state: { authMode: 'signup' },
        });
    }

    if (isLoading) {
        return null;
    }

    if (user) {
        return <Navigate to={urls.home} replace />;
    }

    return (
        <AuthLayout>
            {showSignUp ? (
                <SignUpForm onSignIn={openSignIn} />
            ) : (
                <SignInForm onSignUp={openSignUp} />
            )}
        </AuthLayout>
    );
}