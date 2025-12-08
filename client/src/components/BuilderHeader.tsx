import React, { JSX } from "react";

type BuilderHeaderProps = {
    onReturn: () => void;
    onPreview: () => void;
    onResponses: () => void;
};

/**
 * BuilderHeader component displays navigation controls for the form builder.
 * Provides buttons to return to saved forms, preview, and view responses.
 * @param {BuilderHeaderProps} props - Component props.
 * @param {Function} props.onReturn - Callback when return button is clicked.
 * @param {Function} props.onPreview - Callback when preview button is clicked.
 * @param {Function} props.onResponses - Callback when responses button is clicked.
 * @returns {JSX.Element} The rendered header component.
 */
export default function BuilderHeader({ onReturn, onPreview, onResponses }: BuilderHeaderProps): JSX.Element {
    return (
        <div
            style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 16
            }}
        >
            <button
                onClick={onReturn}
                style={{
                    background: "none",
                    border: "none",
                    color: "#333",
                    fontSize: 16,
                    cursor: "pointer"
                }}
            >
                ← Return to Saved Forms
            </button>
            <div style={{ display: "flex", gap: 8 }}>
                <button
                    onClick={onPreview}
                    style={{
                        background: "none",
                        border: "none",
                        color: "#333",
                        fontSize: 16,
                        cursor: "pointer"
                    }}
                >
                    Preview
                </button>
                <button
                    onClick={onResponses}
                    style={{
                        background: "none",
                        border: "none",
                        color: "#333",
                        fontSize: 16,
                        cursor: "pointer"
                    }}
                >
                    Responses
                </button>
            </div>
        </div>
    );
}

