import './Spinner.css';

export default function Spinner({ size = 'md', color = 'primary', label = '' }) {
  return (
    <div className="spinner-wrapper" role="status">
      <div className={`spinner spinner-${size} spinner-${color}`}></div>
      {label && <span className="spinner-label">{label}</span>}
    </div>
  );
}
