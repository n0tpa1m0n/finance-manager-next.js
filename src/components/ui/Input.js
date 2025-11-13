export const Card = ({ children, className = "" }) => (
  <div
    className={`bg-white rounded-xl p-6 shadow-sm border border-gray-200 ${className}`}
  >
    {children}
  </div>
);

export const Input = ({ className = "", ...props }) => (
  <input
    className={`w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent ${className}`}
    {...props}
  />
);
