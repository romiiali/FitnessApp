export default function Toast({ message, className = "" }) {
  if (!message) return null;

  return (
    <div
      role="status"
      className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-50 rounded-xl bg-brand-strong px-5 py-3 text-sm font-medium text-white shadow-lg ${className}`}
    >
      {message}
    </div>
  );
}