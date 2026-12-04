const BOX = {
  light:
    "flex items-center rounded-xl border bg-sky-50/50 px-3.5 transition-all focus-within:border-brand focus-within:ring-2 focus-within:ring-sky-600/40 dark:bg-slate-800/70 dark:focus-within:border-ice dark:focus-within:ring-ice/30",
  night:
    "flex items-center rounded-2xl border bg-night/90 px-4 transition-all focus-within:border-ice focus-within:ring-2 focus-within:ring-ice/30",
};

const BORDER = {
  light: "border-slate-400 dark:border-slate-600",
  night: "border-night-edge",
};

const BORDER_INVALID = {
  light: "border-rose-500 dark:border-rose-400",
  night: "border-rose-400",
};

const CONTROL = {
  light:
    "w-full min-w-0 bg-transparent py-2.5 text-sm font-medium text-slate-900 outline-none placeholder:text-slate-500 focus-visible:outline-none dark:text-slate-100 dark:placeholder:text-slate-400",
  night:
    "w-full min-w-0 bg-transparent py-3 text-sm font-medium text-white outline-none placeholder:text-mist-dim focus-visible:outline-none",
};

const ICON = {
  light: "text-slate-600 dark:text-slate-400",
  night: "text-mist",
};

export function boxClass(tone = "light", invalid = false) {
  return `${BOX[tone]} ${invalid ? BORDER_INVALID[tone] : BORDER[tone]}`;
}

export function controlClass(tone = "light") {
  return CONTROL[tone];
}

export function iconClass(tone = "light") {
  return ICON[tone];
}
