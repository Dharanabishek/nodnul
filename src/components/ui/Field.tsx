import type { ReactNode } from "react";

export interface FieldProps {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  required?: boolean;
  className?: string;
  children: ReactNode;
}

export const FIELD_CONTROL_CLASSES =
  "block w-full rounded-md border border-border-strong bg-background px-3 py-2 text-sm text-foreground placeholder:text-subtle transition-colors focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-primary focus-visible:border-primary disabled:cursor-not-allowed disabled:bg-surface disabled:opacity-60";

export const FIELD_ERROR_CONTROL_CLASSES =
  "border-danger focus-visible:outline-danger focus-visible:border-danger";

/**
 * Form field wrapper providing accessible label, optional hint, and error message.
 */
export function Field({
  id,
  label,
  hint,
  error,
  required,
  className = "",
  children,
}: FieldProps) {
  return (
    <div className={`space-y-1.5 ${className}`.trim()}>
      <label htmlFor={id} className="block text-sm font-medium text-foreground">
        {label}
        {required ? (
          <span className="ml-1 text-danger" aria-hidden="true">
            *
          </span>
        ) : null}
      </label>

      {children}

      {hint && !error ? (
        <p id={`${id}-hint`} className="text-xs text-subtle">
          {hint}
        </p>
      ) : null}

      {error ? (
        <p id={`${id}-error`} role="alert" className="text-xs font-medium text-danger">
          {error}
        </p>
      ) : null}
    </div>
  );
}
