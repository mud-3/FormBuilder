import React, { JSX, useCallback } from "react";
import { FormBuilder } from "./pages/FormBuilder";
import { FormPreview } from "./pages/FormPreview";
import { FormSchema } from "./field-types/formTypes";
import SavedForms from "./pages/SavedForms";
import ResponsesPage from "./pages/ResponsesPage";

// Modularized components
import Notification from "./components/Notification";
import BuilderHeader from "./components/BuilderHeader";
import WarningDialog from "./components/WarningDialog";
import PageContainer from "./components/PageContainer";

// Custom hooks
import { useFormManagement } from "./hooks/useFormManagement";
import { useNavigation, AppMode } from "./hooks/useNavigation";

/**
 * Main App component that manages the form builder application.
 * @returns {JSX.Element} The rendered App component.
 */
export default function App(): JSX.Element {
    // Custom hook for form state management
    const {
        form,
        editForm,
        setForm,
        setEditForm,
        handleSave,
        notification,
        setNotification
    } = useFormManagement();

    /**
     * Callback for navigation state changes.
     * Updates form state when navigating between modes.
     */
    const handleNavigationChange = useCallback((newMode: AppMode, formToEdit: FormSchema | null) => {
        setEditForm(formToEdit);
        // Only clear form when going to saved or builder mode, not preview/responses
        if (newMode === "saved" || newMode === "builder") {
            setForm(null);
        }
        // Set form for preview and responses modes
        if ((newMode === "preview" || newMode === "responses") && formToEdit) {
            setForm(formToEdit);
        }
    }, [setEditForm, setForm]);

    // Custom hook for navigation state management
    const {
        mode,
        showWarning,
        setShowWarning,
        navigateTo,
        confirmReturn
    } = useNavigation(handleNavigationChange);

    /**
     * Handles switching to preview mode with current form data.
     */
    const handlePreview = useCallback(() => {
        navigateTo("preview", editForm);
    }, [editForm, navigateTo]);

    /**
     * Handles switching to responses mode with current form data.
     */
    const handleResponses = useCallback(() => {
        navigateTo("responses", editForm);
    }, [editForm, navigateTo]);

    /**
     * Handles returning to builder mode from preview/responses.
     */
    const handleReturnToBuilder = useCallback(() => {
        navigateTo("builder", editForm);
    }, [navigateTo, editForm]);

    return (
        <div style={{ fontFamily: "sans-serif", background: "#f0f1f6", minHeight: "100vh", paddingTop: 32 }}>
            {/* Display notification if there is a message */}
            {notification && (
                <Notification
                    message={notification}
                    onClose={() => setNotification(null)}
                />
            )}

            {/* Render SavedForms component in "saved" mode */}
            {mode === "saved" && (
                <SavedForms
                    onEdit={(form) => navigateTo("builder", form)}
                    onCreateNew={() => navigateTo("builder")}
                />
            )}

            {/* Render FormBuilder component in "builder" mode */}
            {mode === "builder" && (
                <PageContainer>
                    <BuilderHeader
                        onReturn={() => setShowWarning(true)}
                        onPreview={handlePreview}
                        onResponses={handleResponses}
                    />

                    {/* Display warning if unsaved progress exists */}
                    {showWarning && (
                        <WarningDialog
                            message="You will lose all unsaved progress. Continue?"
                            onConfirm={confirmReturn}
                            onCancel={() => setShowWarning(false)}
                        />
                    )}

                    <FormBuilder
                        onSave={handleSave}
                        initialForm={editForm || undefined}
                    />
                </PageContainer>
            )}

            {/* Render FormPreview component in "preview" mode */}
            {mode === "preview" && form && (
                <PageContainer>
                    <FormPreview
                        form={form}
                        onReturn={handleReturnToBuilder}
                    />
                </PageContainer>
            )}

            {/* Render ResponsesPage component in "responses" mode */}
            {mode === "responses" && form && (
                <PageContainer>
                    <ResponsesPage
                        formId={form.id || ""}
                        onReturn={handleReturnToBuilder}
                    />
                </PageContainer>
            )}
        </div>
    );
}
