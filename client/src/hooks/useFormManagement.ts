import { useState, useCallback } from "react";
import { FormSchema } from "../field-types/formTypes";

type UseFormManagementReturn = {
    form: FormSchema | null;
    editForm: FormSchema | null;
    setForm: (form: FormSchema | null) => void;
    setEditForm: (form: FormSchema | null) => void;
    handleSave: (form: FormSchema) => Promise<void>;
    notification: string | null;
    setNotification: (msg: string | null) => void;
};

/**
 * Custom hook for managing form state and save operations.
 * Handles creating new forms and updating existing ones via API calls.
 * @returns {UseFormManagementReturn} Object containing form state and handlers.
 */
export function useFormManagement(): UseFormManagementReturn {
    const [form, setForm] = useState<FormSchema | null>(null);
    const [editForm, setEditForm] = useState<FormSchema | null>(null);
    const [notification, setNotification] = useState<string | null>(null);

    /**
     * Saves a form to the server (creates new or updates existing).
     * @param {FormSchema} formData - The form data to save.
     */
    const handleSave = useCallback(async (formData: FormSchema) => {
        try {
            const url = editForm?.id ? `/api/forms/${editForm.id}` : `/api/forms`;
            const method = editForm?.id ? "PUT" : "POST";
            const res = await fetch(url, {
                method,
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });
            if (!res.ok) {
                setNotification("Failed to save form");
                return;
            }
            const savedForm = await res.json();
            setForm(savedForm);
            setEditForm(savedForm);
            setNotification("Form saved successfully!");
        } catch (err) {
            setNotification(`Error saving form: ${(err as Error).message}`);
        }
    }, [editForm]);

    return {
        form,
        editForm,
        setForm,
        setEditForm,
        handleSave,
        notification,
        setNotification,
    };
}

