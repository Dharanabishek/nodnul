import { useId, type InputHTMLAttributes } from "react";
import {
  Field,
  FIELD_CONTROL_CLASSES,
  FIELD_ERROR_CONTROL_CLASSES,
} from "./Field";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  error?: string;
  containerClassName?: string;
}

/**
 * Accessible text input with optional integrated Field label, hint, and error.
 */
export function Input({
  id,
  label,
  hint,
  error,
  required,
  className = "",
  containerClassName,
  ...props
}: InputProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const describedBy = error
    ? `${fieldId}-error`
    : hint
      ? `${fieldId}-hint`
      : undefined;

  const inputElement = (
    <input
      id={fieldId}
      required={required}
      aria-invalid={Boolean(error)}
      aria-describedby={describedBy}
      className={`${FIELD_CONTROL_CLASSES} ${error ? FIELD_ERROR_CONTROL_CLASSES : ""} ${className}`.trim()}
      {...props}
    />
  );

  if (!label) {
    return inputElement;
  }

  return (
    <Field
      id={fieldId}
      label={label}
      hint={hint}
      error={error}
      required={required}
      className={containerClassName}
    >
      {inputElement}
    </Field>
  );
}
