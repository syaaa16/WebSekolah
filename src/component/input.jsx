import '../style/input.css';

function Input({
  label,
  type = 'text',
  placeholder,
  onClick,
  onChange,
  value,
  name,
  id,
  className,
  required = false,
  ...props
}) {
  return (
    <div className="form-field">
      {label && (
        <label className="input-label" htmlFor={id || name}>
          {label}
        </label>
      )}
      <input
        id={id || name}
        name={name}
        type={type}
        placeholder={placeholder}
        value={value}
        onClick={onClick}
        onChange={onChange}
        className={["input-field", className].filter(Boolean).join(' ')}
        required={required}
        {...props}
      />
    </div>
  );
}

export default Input;