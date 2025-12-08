import React, { JSX } from "react";

type PageContainerProps = {
    children: React.ReactNode;
    maxWidth?: number;
};

/**
 * PageContainer component provides a consistent layout wrapper for pages.
 * Centers content with a max width and applies standard padding.
 * @param {PageContainerProps} props - Component props.
 * @param {React.ReactNode} props.children - The content to render inside the container.
 * @param {number} [props.maxWidth=700] - Maximum width of the container.
 * @returns {JSX.Element} The rendered container component.
 */
export default function PageContainer({ children, maxWidth = 700 }: PageContainerProps): JSX.Element {
    return (
        <div style={{ maxWidth, margin: "40px auto", padding: 24 }}>
            {children}
        </div>
    );
}

