export function NavLink({ active, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`px-3.5 py-1.5 rounded-full font-sans font-bold text-sm uppercase tracking-wide transition-colors cursor-pointer ${
        active
          ? 'bg-sunshine/40 text-chocolate border border-chocolate/15'
          : 'text-chocolate hover:bg-cream border-2 border-transparent'
      }`}
    >
      {children}
    </button>
  );
}

