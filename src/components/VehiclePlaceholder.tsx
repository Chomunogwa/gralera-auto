export default function VehiclePlaceholder({
  make,
  model,
  className = "",
}: {
  make: string;
  model: string;
  className?: string;
}) {
  return (
    <div
      className={`flex items-center justify-center bg-gradient-to-br from-brand-light to-brand-dark text-center text-white ${className}`}
    >
      <div className="px-4">
        <svg
          viewBox="0 0 64 32"
          className="mx-auto h-10 w-20 opacity-90"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M4 22 L10 10 L46 10 L58 22 Z M2 22 L62 22 L62 26 L2 26 Z"
            fill="currentColor"
          />
          <circle cx="16" cy="26" r="4" fill="currentColor" />
          <circle cx="48" cy="26" r="4" fill="currentColor" />
        </svg>
        <p className="mt-2 text-xs font-semibold uppercase tracking-wide opacity-80">
          {make}
        </p>
        <p className="text-sm font-bold">{model}</p>
      </div>
    </div>
  );
}
