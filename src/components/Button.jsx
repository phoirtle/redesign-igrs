const Button = ({
  children,
  variant = "primary",
  className = "",
  ...props
}) => {
  const baseStyle =
    "px-6 py-2 rounded-full font-bold transition-all duration-300";

  const variants = {
    primary: "bg-[#00c950] text-white hover:bg-[#00ab44]",
    outline: "border-2 border-[#00c950] text-[#00c950] hover:bg-[#00c950]/10 transition-colors",
    secondary: "bg-white text-color-primary-dark hover:bg-gray-100",
  };

  return (
    <button
      className={`${baseStyle} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
