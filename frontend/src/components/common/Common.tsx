import type { ReactNode } from "react";
import "./common.css";

// ---- PageHeader ----
export function PageHeader({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <header className="page-header">
      <div>
        {eyebrow && <span className="page-header__eyebrow">{eyebrow}</span>}
        <h1 className="page-header__title">{title}</h1>
        {description && <p className="page-header__desc">{description}</p>}
      </div>
      {action && <div className="page-header__action">{action}</div>}
    </header>
  );
}

// ---- Card ----
export function Card({
  children,
  className = "",
  padded = true,
}: {
  children: ReactNode;
  className?: string;
  padded?: boolean;
}) {
  return (
    <div className={`card ${padded ? "card--padded" : ""} ${className}`}>{children}</div>
  );
}

// ---- Badge ----
type BadgeTone = "mint" | "accent" | "amber" | "neutral";

export function Badge({ tone = "neutral", children }: { tone?: BadgeTone; children: ReactNode }) {
  return <span className={`badge badge--${tone}`}>{children}</span>;
}

// ---- Button ----
type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";

export function Button({
  children,
  variant = "primary",
  type = "button",
  onClick,
  disabled,
  fullWidth,
}: {
  children: ReactNode;
  variant?: ButtonVariant;
  type?: "button" | "submit";
  onClick?: () => void;
  disabled?: boolean;
  fullWidth?: boolean;
}) {
  return (
    <button
      type={type}
      className={`btn btn--${variant} ${fullWidth ? "btn--full" : ""}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}

// ---- EmptyState ----
export function EmptyState({ title, description }: { title: string; description: string }) {
  return (
    <div className="empty-state">
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}

// ---- StatTile ----
export function StatTile({
  label,
  value,
  tone = "neutral",
}: {
  label: string;
  value: string;
  tone?: BadgeTone;
}) {
  return (
    <div className="stat-tile">
      <span className="stat-tile__label">{label}</span>
      <strong className={`stat-tile__value stat-tile__value--${tone}`}>{value}</strong>
    </div>
  );
}

// ---- StockBar (signature element) ----
export function StockBar({ stok, max = 50 }: { stok: number; max?: number }) {
  const pct = Math.min(100, Math.round((stok / max) * 100));
  const tone = stok === 0 ? "danger" : stok <= 5 ? "warn" : "ok";
  return (
    <div className="stock-bar">
      <div className="stock-bar__track">
        <div
          className={`stock-bar__fill stock-bar__fill--${tone}`}
          style={{ width: `${pct}%` }}
        />
      </div>
      <span className="stock-bar__label">{stok} unit</span>
    </div>
  );
}
