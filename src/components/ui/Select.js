export const Select = ({ children, className = "", ...props }) => (
  <select
    className={`w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent ${className}`}
    {...props}
  >
    {children}
  </select>
);
