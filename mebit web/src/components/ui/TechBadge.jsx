export default function TechBadge({ name, small = false }) {
  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-full font-mono font-medium border
        bg-primary-500/10 text-primary-300 border-primary-500/25 hover:bg-primary-500/20 
        hover:border-primary-400/40 transition-colors duration-200 cursor-default
        ${small ? 'text-xs' : 'text-xs sm:text-sm'}`}
    >
      {name}
    </span>
  );
}
