import type { ButtonHTMLAttributes, ReactNode } from "react";

export type ButtonVariant = "filled" | "outlined" | "text";

export type ButtonSize = "small" | "medium" | "large";

export type ButtonColor =
  | "default"
  | "accent"
  | "dark"
  | "success"
  | "warning"
  | "danger"
  | "info"
  | "neutral";

export type ButtonRadius = "default" | "rounded" | number;

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  color?: ButtonColor;
  radius?: ButtonRadius;

  loading?: boolean;
  fullWidth?: boolean;
  iconSpacing?: number;

  beforeIcon?: ReactNode;
  afterIcon?: ReactNode;
}
