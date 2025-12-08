import React, { JSX } from "react";

type WarningDialogProps = {
    message: string;
    onConfirm: () => void;
    onCancel: () => void;
};

/**
 * WarningDialog component displays a confirmation dialog with Yes/No options.
 * Used to warn users about potentially losing unsaved progress.
 * @param {WarningDialogProps} props - Component props.
 * @param {string} props.message - The warning message to display.
 * @param {Function} props.onConfirm - Callback when user confirms (Yes).
 * @param {Function} props.onCancel - Callback when user cancels (No).
 * @returns {JSX.Element} The rendered warning dialog component.
 */
export default function WarningDialog({ message, onConfirm, onCancel }: WarningDialogProps): JSX.Element {
    return (
        <div
            style={{
                background: "#fffbe6",
                border: "1px solid #ffe58f",
                padding: 16,
                borderRadius: 8,
                marginBottom: 16
            }}
        >
            <div style={{ marginBottom: 8 }}>{message}</div>
            <button onClick={onConfirm} style={{ marginRight: 8 }}>
                Yes
            </button>
            <button onClick={onCancel}>No</button>
        </div>
    );
}

