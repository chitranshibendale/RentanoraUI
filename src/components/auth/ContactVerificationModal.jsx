import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';

import ContactVerificationCard from './ContactVerificationCard.jsx';
import userDisplayStrings from '../../constants/userDisplayStrings.jsx';

export default function ContactVerificationModal({
                                                     isOpen,
                                                     onClose,
                                                     ...verificationProps
                                                 }) {
    const dialogRef = useRef(null);
    const text = userDisplayStrings.contactVerification;

    const title =
        verificationProps.channel === 'email'
            ? text.emailTitle
            : text.phoneTitle;

    useEffect(() => {
        if (!isOpen) {
            return;
        }

        const dialog = dialogRef.current;

        if (!dialog) {
            return;
        }

        const previouslyFocused = document.activeElement;
        const previousOverflow = document.body.style.overflow;

        if (!dialog.open) {
            dialog.showModal();
        }

        document.body.style.overflow = 'hidden';

        return () => {
            if (dialog.open) {
                dialog.close();
            }

            document.body.style.overflow = previousOverflow;

            if (
                previouslyFocused instanceof HTMLElement &&
                previouslyFocused.isConnected
            ) {
                previouslyFocused.focus({ preventScroll: true });
            }
        };
    }, [isOpen]);

    if (!isOpen || typeof document === 'undefined') {
        return null;
    }

    return createPortal(
        <dialog
            ref={dialogRef}
            aria-label={title}
            onCancel={(event) => {
                event.preventDefault();
                onClose();
            }}
            className="
                fixed inset-0 m-auto
                max-h-[90dvh] w-[92vw] max-w-lg
                overflow-y-auto rounded-3xl border-0
                bg-[#fffaf3] p-5 text-[#30251f]
                shadow-2xl
                backdrop:bg-black/40
                backdrop:backdrop-blur-sm
                sm:p-6
            "
        >
            <div className="mb-3 flex justify-end">
                <button
                    type="button"
                    onClick={onClose}
                    aria-label={text.closeDialog}
                    className="
                        flex h-10 w-10 cursor-pointer
                        items-center justify-center
                        rounded-full border-0 bg-transparent
                        text-[#570b24]
                        hover:bg-[#f5e1dc]
                        focus-visible:outline-2
                        focus-visible:outline-offset-2
                        focus-visible:outline-[#570b24]
                    "
                >
                    <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        className="h-5 w-5"
                    >
                        <path d="m6 6 12 12M18 6 6 18" />
                    </svg>
                </button>
            </div>

            <ContactVerificationCard {...verificationProps} />
        </dialog>,
        document.body,
    );
}