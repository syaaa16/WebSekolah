import '../style/button.css';

const Button = ({
  children,
  onClick,
  variant = 'primary',
  className,
  disabled,
  style,
  type = 'button',
  as = 'button',
  ...props
}) => {
  const variantClass = {
    primary: 'btn btn-primary',
    secondary: 'btn btn-secondary',
    outline: 'btn btn-outline',
    ppdb: 'btn btn-ppdb-primary',
  }[variant] || 'btn btn-primary';

  const sharedProps = {
    onClick,
    className: [variantClass, className].filter(Boolean).join(' '),
    disabled,
    style,
    ...props,
  };

  if (as === 'a') {
    return <a {...sharedProps}>{children}</a>;
  }

  return (
    <button type={type} {...sharedProps}>
      {children}
    </button>
  );
};

export default Button;