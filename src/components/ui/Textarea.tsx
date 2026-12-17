import { useId, type TextareaHTMLAttributes } from "react";
import {
  Field,
  FIELD_CONTROL_CLASSES,
  FIELD_ERROR_CONTROL_CLASSES,
} from "./Field";

export interface TextareaProps
  extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  hint?: string;
  error?: string;
  containerClassName?: string;
}

/**
 * Accessible multi-line textarea with optional integrated Field label, hint, and error.
 */
export function Textarea({
  id,
  label,
  hint,
  error,
  required,
  rows = 4,
  className = "",
  containerClassName,
  ...props
}: TextareaProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const describedBy = error
    ? `${fieldId}-error`
    : hint
      ? `${fieldId}-hint`
      : undefined;

  const textareaElement = (
    <textarea
      id={fieldId}
      rows={rows}
      required={required}
      aria-invalid={Boolean(error)}
      aria-describedby={describedBy}
      className={`${FIELD_CONTROL_CLASSES} ${error ? FIELD_ERROR_CONTROL_CLASSES : ""} ${className}`.trim()}
      {...props}
    />
  );

  if (!label) {
    return textareaElement;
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
      {textareaElement}
    </Field>
  );
}
