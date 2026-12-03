type AgentMarkProps = {
  className?: string;
};

// Keep this geometry in sync with app/icon.svg.
export function AgentMark({ className }: AgentMarkProps) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      width="42"
      height="42"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="14" y="23" width="42" height="34" rx="8" fill="#242422" />
      <g stroke="#242422" strokeWidth="3" strokeLinejoin="round">
        <path d="M32 12V20" strokeLinecap="round" />
        <circle cx="32" cy="8" r="4" fill="#dcd5f8" />
        <rect x="5" y="31" width="8" height="12" rx="3" fill="#dcd5f8" />
        <rect x="51" y="31" width="8" height="12" rx="3" fill="#dcd5f8" />
        <rect x="11" y="20" width="42" height="34" rx="8" fill="#f7ed93" />
      </g>
      <rect x="19" y="28" width="26" height="15" rx="5" fill="#242422" />
      <g fill="#fffef8">
        <circle cx="26" cy="35.5" r="2.75" />
        <circle cx="38" cy="35.5" r="2.75" />
      </g>
      <path d="M27 48H37" stroke="#242422" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}
