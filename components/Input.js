const Input = ({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  className = "",
  required = false,
  variant = "default",
  ...props
}) => {
  const variants = {
    default:
      "bg-surface border-border hover:border-primary/50 focus:border-primary",
    filled:
      "bg-surface-hover border-border/50 hover:border-primary/50 focus:border-primary",
    glass:
      "glass border-border/20 hover:border-primary/30 focus:border-primary",
  };

  return (
    <div className="mb-4 sm:mb-5">
      {label && (
        <label className="block text-sm sm:text-base font-semibold mb-1 sm:mb-2 text-foreground">
          {label}
          {required && <span className="text-error ml-2">*</span>}
        </label>
      )}
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className={`w-full touch-target px-4 py-3 sm:px-4 sm:py-3 rounded-xl text-foreground placeholder-foreground-muted focus:ring-2 focus:ring-primary/20 text-sm sm:text-base transition-all duration-300 border ${variants[variant]} ${className}`}
        {...props}
      />
    </div>
  );
};

export default Input;
