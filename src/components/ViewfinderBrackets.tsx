import React from "react";

interface Props {
  active?: boolean;
  className?: string;
}

export const ViewfinderBrackets: React.FC<Props> = ({
  active = true,
  className = "",
}) => {
  const color = active ? "border-white/90" : "border-white/35";
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${className}`}
    >
      <span
        className={`absolute top-2 left-2 h-3 w-3 border-t border-l ${color} transition-colors duration-300`}
      />
      <span
        className={`absolute top-2 right-2 h-3 w-3 border-t border-r ${color} transition-colors duration-300`}
      />
      <span
        className={`absolute bottom-2 left-2 h-3 w-3 border-b border-l ${color} transition-colors duration-300`}
      />
      <span
        className={`absolute bottom-2 right-2 h-3 w-3 border-b border-r ${color} transition-colors duration-300`}
      />
    </div>
  );
};
