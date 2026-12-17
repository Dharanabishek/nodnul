import { useId, type ReactNode, type SelectHTMLAttributes } from "react";
import {
  Field,
  FIELD_CONTROL_CLASSES,
  FIELD_ERROR_CONTROL_CLASSES,
} from "./Field";

export interface SelectOption {
  label: string;
  value: string;
  disabled?: boolean;
}

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  hint?: string;
  error?: string;
  options?: SelectOption[];
  placeholder?: string;
  containerClassName?: string;
  children?: ReactNode;
}

/**
 * Accessible select dropdown supporting an `options` array or `<option>` children.
 */
export function Select({
  id,
  label,
  hint,
  error,
  required,
  options,
  placeholder,
  className = "",
  containerClassName,
  children,
  ...props
}: SelectProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const describedBy = error
    ? `${fieldId}-error`
    : hint
      ? `${fieldId}-hint`
      : undefined;

  const selectElement = (
    <select
      id={fieldId}
      required={required}
      aria-invalid={Boolean(error)}
      aria-describedby={describedBy}
      className={`${FIELD_CONTROL_CLASSES} ${error ? FIELD_ERROR_CONTROL_CLASSES : ""} ${className}`.trim()}
      {...props}
    >
      {placeholder ? (
        <option value="" disabled>
          {placeholder}
        </option>
      ) : null}
      {options
        ? options.map((option) => (
            <option
              key={option.value}
              value={option.value}
              disabled={option.disabled}
            >
              {option.label}
            </option>
          ))
        : children}
    </select>
  );

  if (!label) {
    return selectElement;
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
      {selectElement}
    </Field>
  );
}
