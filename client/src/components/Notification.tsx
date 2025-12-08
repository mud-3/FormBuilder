import React, { useEffect, JSX } from "react";

type NotificationProps = {
    message: string;
    onClose: () => void;
    duration?: number;
};

/**
 * Notification component to display temporary messages.
 * Automatically closes after a specified duration.
 * @param {NotificationProps} props - Component props.
 * @param {string} props.message - The message to display.
 * @param {Function} props.onClose - Callback to close the notification.
 * @param {number} [props.duration=2000] - Duration in milliseconds before auto-close.
 * @returns {JSX.Element} The rendered notification component.
 */
export default function Notification({ message, onClose, duration = 2000 }: NotificationProps): JSX.Element {
    useEffect(() => {
        const timer = setTimeout(onClose, duration);
        return () => clearTimeout(timer);
    }, [onClose, duration]);

    return (
        <div
            style={{
                position: "fixed",
                top: 24,
                right: 24,
                zIndex: 1000,
                background: "#222",
                color: "#fff",
                padding: "16px 32px",
                borderRadius: 8,
                boxShadow: "0 2px 12px #0003",
                fontSize: 16
            }}
        >
            {message}
        </div>
    );
}

