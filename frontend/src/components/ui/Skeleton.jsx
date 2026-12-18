// Grey placeholder shapes shown while data loads.
const SHAPES = {
  line: "h-4 w-full rounded",
  title: "h-7 w-1/2 rounded-lg",
  card: "h-40 w-full rounded-2xl",
};

export default function Skeleton({ shape = "line", className = "" }) {
  return (
    <div
      aria-hidden="true"
      className={`animate-pulse bg-sky-100 motion-reduce:animate-none dark:bg-slate-800 ${SHAPES[shape]} ${className}`}
    />
  );
}
