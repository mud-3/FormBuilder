import { useState, useCallback } from "react";
import { FormSchema } from "../field-types/formTypes";

export type AppMode = "builder" | "preview" | "saved" | "responses";

type UseNavigationReturn = {
    mode: AppMode;
    showWarning: boolean;
    setShowWarning: (show: boolean) => void;
    navigateTo: (newMode: AppMode, formToEdit?: FormSchema | null) => void;
    confirmReturn: () => void;
};

/**
 * Custom hook for managing application navigation state.
 * Handles mode switching and warning dialog state.
 * @param {Function} onNavigate - Callback invoked when navigation occurs.
 * @returns {UseNavigationReturn} Object containing navigation state and handlers.
 */
export function useNavigation(
    onNavigate: (mode: AppMode, formToEdit: FormSchema | null) => void
): UseNavigationReturn {
    const [mode, setMode] = useState<AppMode>("saved");
    const [showWarning, setShowWarning] = useState(false);

    /**
     * Navigates to a different mode in the application.
     * @param {AppMode} newMode - The mode to navigate to.
     * @param {FormSchema|null} [formToEdit=null] - The form to edit, if applicable.
     */
    const navigateTo = useCallback((newMode: AppMode, formToEdit: FormSchema | null = null) => {
        setMode(newMode);
        onNavigate(newMode, formToEdit);
    }, [onNavigate]);

    /**
     * Confirms returning to the saved forms page, discarding unsaved progress.
     */
    const confirmReturn = useCallback(() => {
        setShowWarning(false);
        navigateTo("saved");
    }, [navigateTo]);

    return {
        mode,
        showWarning,
        setShowWarning,
        navigateTo,
        confirmReturn,
    };
}

