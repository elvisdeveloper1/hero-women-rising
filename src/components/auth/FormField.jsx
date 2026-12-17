import { forwardRef } from "react";

const FormField = forwardRef(function FormField(
  { label, id, name, type = "text", error, hint, ...props },
  ref,
) {
  const describedBy = [error ? `${id}-error` : "", hint ? `${id}-hint` : ""]
    .filter(Boolean)
    .join(" ");

  return (
    <div>
      <label htmlFor={id} className="field-label">
        {label}
      </label>
      <input
        ref={ref}
        id={id}
        name={name || id}
        type={type}
        className={`field ${error ? "border-brand-500 focus:border-brand-500" : ""}`}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy || undefined}
        {...props}
      />
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-1.5 text-[11px] leading-5 text-ink/40">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="field-error">
          {error}
        </p>
      )}
    </div>
  );
});

export default FormField;
