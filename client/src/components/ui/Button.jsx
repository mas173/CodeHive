import { Link } from "react-router-dom";
import "./Button.css";

export function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  type = "button",
  to,
  ...props
}) {
  const classes = `ch-btn ch-btn--${variant} ch-btn--${size} ${className}`.trim();

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}
