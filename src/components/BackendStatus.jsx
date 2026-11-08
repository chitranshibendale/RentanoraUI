import { useEffect, useState } from 'react';
import { apiRequest } from '../services/api.js';
import userDisplayStrings from '../constants/userDisplayStrings.jsx';

export default function BackendStatus() {
    const [status, setStatus] = useState('checking');
    const text = userDisplayStrings.backendStatus;

    useEffect(() => {
        let active = true;

        async function checkBackend() {
            try {
                const response = await apiRequest('/health');

                if (active) {
                    setStatus(response.status === 'UP' ? 'connected' : 'unavailable');
                }
            } catch {
                if (active) {
                    setStatus('unavailable');
                }
            }
        }

        checkBackend();

        return () => {
            active = false;
        };
    }, []);

    return <p role="status">{text[status]}</p>;
}