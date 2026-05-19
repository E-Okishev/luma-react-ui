import { type CSSProperties, type MouseEvent } from "react";
import styles from "./Button.module.css";
import type { ButtonProps } from "./Button.types";

export function Button({
  children,
  variant = "filled",
  size = "medium",
  color = "default",
  radius = "default",
  loading = false,
  fullWidth = false,
  iconSpacing = 8,
  beforeIcon,
  afterIcon,
  className = "",
  style,
  disabled,
  onClick,
  ...props
}: ButtonProps) {
  const radiusStyle: CSSProperties = {};

  if (typeof radius === "number") {
    radiusStyle.borderRadius = `${radius}px`;
  }

  const isIconOnly = !children && (beforeIcon || afterIcon);
  const isDisabled = disabled || loading;

  function handleClick(evt: MouseEvent<HTMLButtonElement>) {
    if (isDisabled) {
      evt.preventDefault();
      return;
    }

    onClick?.(evt);
  }

  return (
    <button
      className={`
      ${styles.button}
      ${styles[`button--${variant}`]}
      ${styles[`button--${size}`]}
      ${styles[`button--${color}`]}
      ${styles[`button--radius-${radius}`] || ""}
      ${isIconOnly ? styles["button--icon-only"] : ""}
      ${fullWidth ? styles["button--full-width"] : ""}
      ${loading ? styles["button--loading"] : ""}
      ${className}
    `}
      style={
        {
          "--button-icon-spacing": `${iconSpacing}px`,
          ...radiusStyle,
          ...style,
        } as CSSProperties
      }
      disabled={isDisabled}
      aria-busy={loading}
      aria-disabled={isDisabled}
      onClick={handleClick}
      {...props}
    >
      <span className={styles.button__content}>
        {loading && (
          <span className={styles.button__loader} aria-hidden="true" />
        )}

        {!loading && beforeIcon && (
          <span className={styles.button__icon}>{beforeIcon}</span>
        )}

        {children && <span className={styles.button__text}>{children}</span>}

        {!loading && afterIcon && (
          <span className={styles.button__icon}>{afterIcon}</span>
        )}
      </span>
    </button>
  );
}
