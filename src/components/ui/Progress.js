import { useState, useEffect } from "react";

export const Progress = ({ value = 0, className = "" }) => {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    requestAnimationFrame(() => setWidth(Math.min(100, Math.max(0, value))));
  }, [value]);

  return (
    <div
      className={`h-2 bg-gray-200 rounded-full overflow-hidden ${className}`}
    >
      <div
        className="h-full bg-emerald-600 transition-all duration-500 ease-out"
        style={{ width: `${width}%` }}
      />
    </div>
  );
};
