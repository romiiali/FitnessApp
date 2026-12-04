export default function SecurityBadge({ text, tag, tagIcon }) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-xl border border-night-line bg-night-input/80 px-4 py-2.5 text-xs">
      <span className="flex items-center gap-2 text-frost-dim">
        <span aria-hidden="true" className="material-symbols-outlined text-[17px] text-ice">verified_user</span>
        <span>{text}</span>
      </span>
      <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-[10px] font-bold uppercase text-ice">
        {tagIcon && <span aria-hidden="true" className="material-symbols-outlined text-[13px]">{tagIcon}</span>}
        {tag}
      </span>
    </div>
  );
}
