"use client";

import type { ComponentPropsWithRef, ReactNode } from "react";
import { AlertCircle, Check, ChevronDown, Search, X } from "lucide-react";
import { cn } from "@/lib/cn";

export interface FieldProps {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  required?: boolean;
  className?: string;
  children: ReactNode;
}

export function Field({
  id,
  label,
  hint,
  error,
  required = false,
  className,
  children,
}: FieldProps) {
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;

  return (
    <div className={cn("flex min-w-0 flex-col gap-2", className)}>
      <label
        htmlFor={id}
        className="text-ui font-semibold text-ink"
      >
        {label}
        {required && (
          <span className="ml-1 text-button" aria-hidden="true">
            *
          </span>
        )}
      </label>

      {children}

      {hint && !error && (
        <p id={hintId} className="text-ui text-ink-secondary">
          {hint}
        </p>
      )}

      {error && (
        <p
          id={errorId}
          role="alert"
          className="flex items-start gap-2 text-ui font-semibold text-error"
        >
          <AlertCircle
            className="mt-0.5 h-5 w-5 shrink-0"
            aria-hidden="true"
            strokeWidth={2.2}
          />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}

const baseControlClasses =
  "w-full min-w-0 rounded-[var(--radius-control)] border bg-surface-elevated text-base text-ink placeholder:text-ink-secondary " +
  "transition-[border-color,background-color,box-shadow] duration-[var(--duration-tap)] ease-[var(--ease-soft)] " +
  "disabled:cursor-not-allowed disabled:bg-surface disabled:opacity-70";

export interface InputProps extends ComponentPropsWithRef<"input"> {
  invalid?: boolean;
}

export function Input({ invalid = false, className, ...props }: InputProps) {
  return (
    <input
      aria-invalid={invalid || undefined}
      className={cn(
        baseControlClasses,
        "min-h-12 px-4 py-2.5",
        invalid
          ? "border-2 border-error bg-error-surface/55"
          : "border-line-strong hover:border-button",
        className,
      )}
      {...props}
    />
  );
}

export interface SearchInputProps extends Omit<InputProps, "type"> {
  onClear?: () => void;
  clearLabel?: string;
}

export function SearchInput({
  value,
  onClear,
  clearLabel = "Clear search",
  className,
  invalid = false,
  ...props
}: SearchInputProps) {
  const hasValue = typeof value === "string" ? value.length > 0 : Boolean(value);

  return (
    <div className="relative flex w-full min-w-0 items-center">
      <Search
        className="pointer-events-none absolute left-4 h-5 w-5 text-ink-secondary"
        aria-hidden="true"
        strokeWidth={2.2}
      />
      <input
        type="search"
        value={value}
        aria-invalid={invalid || undefined}
        className={cn(
          baseControlClasses,
          "min-h-12 rounded-full py-2.5 pr-12 pl-12 [&::-webkit-search-cancel-button]:hidden",
          invalid
            ? "border-2 border-error bg-error-surface/55"
            : "border-line-strong hover:border-button",
          className,
        )}
        {...props}
      />
      {hasValue && onClear && (
        <button
          type="button"
          onClick={onClear}
          aria-label={clearLabel}
          className="tap-control absolute right-1 inline-flex h-11 w-11 min-w-11 cursor-pointer items-center justify-center rounded-full text-ink-secondary hover:bg-surface hover:text-ink"
        >
          <X className="h-5 w-5" aria-hidden="true" strokeWidth={2.2} />
        </button>
      )}
    </div>
  );
}

export interface TextareaProps extends ComponentPropsWithRef<"textarea"> {
  invalid?: boolean;
}

export function Textarea({
  invalid = false,
  className,
  rows = 4,
  ...props
}: TextareaProps) {
  return (
    <textarea
      rows={rows}
      aria-invalid={invalid || undefined}
      className={cn(
        baseControlClasses,
        "min-h-28 resize-y px-4 py-3 leading-relaxed",
        invalid
          ? "border-2 border-error bg-error-surface/55"
          : "border-line-strong hover:border-button",
        className,
      )}
      {...props}
    />
  );
}

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps extends ComponentPropsWithRef<"select"> {
  invalid?: boolean;
  options: SelectOption[];
  placeholder?: string;
}

export function Select({
  invalid = false,
  options,
  placeholder,
  className,
  ...props
}: SelectProps) {
  return (
    <div className="relative w-full min-w-0">
      <select
        aria-invalid={invalid || undefined}
        className={cn(
          baseControlClasses,
          "min-h-12 cursor-pointer appearance-none py-2.5 pr-12 pl-4",
          invalid
            ? "border-2 border-error bg-error-surface/55"
            : "border-line-strong hover:border-button",
          className,
        )}
        {...props}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <ChevronDown
        className="pointer-events-none absolute top-1/2 right-4 h-5 w-5 -translate-y-1/2 text-ink-secondary"
        aria-hidden="true"
        strokeWidth={2.2}
      />
    </div>
  );
}

export interface CheckboxProps
  extends Omit<ComponentPropsWithRef<"input">, "type"> {
  label: string;
  description?: string;
}

export function Checkbox({
  id,
  label,
  description,
  className,
  ...props
}: CheckboxProps) {
  return (
    <label
      htmlFor={id}
      className={cn(
        "group flex min-h-11 cursor-pointer items-start gap-3 py-1.5 select-none",
        props.disabled && "cursor-not-allowed opacity-65",
        className,
      )}
    >
      <span className="relative mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center">
        <input
          id={id}
          type="checkbox"
          className="peer h-6 w-6 cursor-pointer appearance-none rounded-[0.5rem] border-2 border-line-strong bg-surface-elevated transition-colors duration-[var(--duration-tap)] checked:border-button checked:bg-button hover:border-button disabled:cursor-not-allowed"
          {...props}
        />
        <Check
          className="pointer-events-none absolute h-4 w-4 text-button-text opacity-0 transition-opacity duration-[var(--duration-tap)] peer-checked:opacity-100"
          aria-hidden="true"
          strokeWidth={3}
        />
      </span>
      <span className="flex min-w-0 flex-col gap-0.5">
        <span className="text-ui font-semibold text-ink leading-snug">
          {label}
        </span>
        {description && (
          <span className="text-ui text-ink-secondary leading-snug">
            {description}
          </span>
        )}
      </span>
    </label>
  );
}

export interface RadioOptionProps
  extends Omit<ComponentPropsWithRef<"input">, "type"> {
  label: string;
  description?: string;
}

export function RadioOption({
  id,
  label,
  description,
  className,
  ...props
}: RadioOptionProps) {
  return (
    <label
      htmlFor={id}
      className={cn(
        "flex min-h-12 cursor-pointer items-start gap-3 rounded-[var(--radius-control)] border border-line bg-surface-elevated px-4 py-3 transition-colors duration-[var(--duration-tap)]",
        "hover:border-line-strong has-[:checked]:border-2 has-[:checked]:border-button has-[:checked]:bg-surface",
        props.disabled && "cursor-not-allowed opacity-65",
        className,
      )}
    >
      <span className="relative mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center">
        <input
          id={id}
          type="radio"
          className="peer h-6 w-6 cursor-pointer appearance-none rounded-full border-2 border-line-strong bg-surface-elevated transition-colors duration-[var(--duration-tap)] checked:border-button hover:border-button disabled:cursor-not-allowed"
          {...props}
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute h-3 w-3 rounded-full bg-button opacity-0 transition-opacity duration-[var(--duration-tap)] peer-checked:opacity-100"
        />
      </span>
      <span className="flex min-w-0 flex-col gap-0.5">
        <span className="text-ui font-semibold text-ink leading-snug">
          {label}
        </span>
        {description && (
          <span className="text-ui text-ink-secondary leading-snug">
            {description}
          </span>
        )}
      </span>
    </label>
  );
}
