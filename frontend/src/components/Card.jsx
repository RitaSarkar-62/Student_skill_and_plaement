import './Card.css';

export default function Card({
  children,
  className = '',
  hoverable = false,
  header = null,
  footer = null,
  onClick = null,
  ...props
}) {
  return (
    <div
      className={`custom-card ${hoverable ? 'card-hoverable' : ''} ${onClick ? 'card-clickable' : ''} ${className}`}
      onClick={onClick}
      {...props}
    >
      {header && <div className="card-header">{header}</div>}
      <div className="card-body">{children}</div>
      {footer && <div className="card-footer">{footer}</div>}
    </div>
  );
}
