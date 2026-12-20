import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useNavigate } from "react-router-dom";
import { NAV_LINKS } from "../../constants/navLinks";
import { useAuth } from "../../context/AuthContext";
import { useTheme } from "../../context/ThemeContext";
import { listExercises } from "../../services/exerciseService";
import { listRoutines } from "../../services/routineService";

const MAX_PER_GROUP = 6;

const SHORTCUTS = [
  { label: "Add an exercise", to: "/exercises/new", icon: "add" },
  { label: "New routine", to: "/routine-builder/new", icon: "add_circle" },
  { label: "Log food", to: "/food-log", icon: "edit_note" },
];

/**
 * Builds the result groups for a search text. Pure, so it is easy to test.
 * Every item is { id, group, label, hint, icon, run }.
 */
export function buildResults(query, { exercises = [], routines = [], commands = [], pages = [] }) {
  const q = query.trim().toLowerCase();
  const match = (...texts) => !q || texts.some((t) => String(t || "").toLowerCase().includes(q));
  const groups = [
    { name: "Commands", items: commands.filter((c) => match(c.label)) },
    { name: "Pages", items: pages.filter((p) => match(p.label, p.hint)) },
    { name: "My routines", items: routines.filter((r) => match(r.label, r.hint)) },
    { name: "Exercises", items: q ? exercises.filter((e) => match(e.label, e.hint)) : [] },
  ];
  return groups
    .map((g) => ({ ...g, items: g.items.slice(0, MAX_PER_GROUP) }))
    .filter((g) => g.items.length > 0);
}

// Ctrl+K (Cmd+K on Mac) palette: jump to any page, routine or exercise, or run a command.
export default function QuickSearch({ open, onClose, onLogout }) {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [exercises, setExercises] = useState([]);
  const [routines, setRoutines] = useState([]);
  const inputRef = useRef(null);
  const listRef = useRef(null);
  const userId = user?.id;

  // Load the searchable records each time the palette opens (only when signed in).
  useEffect(() => {
    if (!open) return undefined;
    setQuery("");
    setActive(0);
    const previous = document.activeElement;
    inputRef.current?.focus();
    const controller = new AbortController();
    if (userId) {
      const ignore = () => {}; // the palette still works with pages and commands
      listExercises({ signal: controller.signal }).then(setExercises, ignore);
      listRoutines(userId, { signal: controller.signal }).then(setRoutines, ignore);
    }
    return () => {
      controller.abort();
      previous?.focus?.();
    };
  }, [open, userId]);

  const groups = useMemo(() => {
    const go = (to) => () => navigate(to);
    const commands = [
      { id: "theme", label: isDark ? "Switch to light mode" : "Switch to dark mode", icon: isDark ? "light_mode" : "dark_mode", run: toggleTheme },
      ...(user ? [{ id: "logout", label: "Log out", icon: "logout", run: onLogout }] : []),
    ];
    const pages = [...NAV_LINKS, ...SHORTCUTS].map((l) => ({ id: `page-${l.to}`, label: l.label, hint: l.to, icon: l.icon, run: go(l.to) }));
    return buildResults(query, {
      commands,
      pages,
      routines: routines.map((r) => ({ id: `routine-${r.id}`, label: r.title, hint: `${r.rows.length} movements`, icon: "format_list_numbered", run: go(`/routine-builder/${r.id}`) })),
      exercises: exercises.map((e) => ({ id: `exercise-${e.id}`, label: e.name, hint: `${e.muscleGroup} · ${e.target || ""}`, icon: "fitness_center", run: go(`/exercises/${e.id}`) })),
    });
  }, [query, exercises, routines, user, isDark, toggleTheme, navigate, onLogout]);

  const items = groups.flatMap((g) => g.items);
  const current = Math.min(active, Math.max(0, items.length - 1));

  useEffect(() => {
    listRef.current?.querySelector('[aria-selected="true"]')?.scrollIntoView?.({ block: "nearest" });
  }, [current, query]);

  if (!open) return null;

  const choose = (item) => {
    onClose();
    item.run();
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((current + 1) % Math.max(1, items.length));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((current - 1 + items.length) % Math.max(1, items.length));
    } else if (e.key === "Enter" && items[current]) {
      e.preventDefault();
      choose(items[current]);
    } else if (e.key === "Escape") {
      e.preventDefault();
      onClose();
    } else if (e.key === "Tab") {
      e.preventDefault(); // focus stays in the search box; arrows move through the results
    }
  };

  let index = -1;
  return createPortal(
    <div className="fixed inset-0 z-[95] flex items-start justify-center p-4 pt-[12vh]">
      <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm" onClick={onClose} />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Quick search"
        className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-sky-100 bg-white shadow-2xl dark:border-slate-700 dark:bg-slate-900"
      >
        <div className="flex items-center gap-3 border-b border-sky-100 px-4 dark:border-slate-700">
          <span aria-hidden="true" className="material-symbols-outlined text-[22px] text-slate-500 dark:text-slate-400">search</span>
          <input
            ref={inputRef}
            role="combobox"
            aria-expanded="true"
            aria-controls="quick-search-results"
            aria-activedescendant={items[current] ? `qs-${items[current].id}` : undefined}
            aria-autocomplete="list"
            aria-label="Search pages, routines and exercises"
            placeholder="Search pages, routines, exercises…"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
            onKeyDown={onKeyDown}
            className="h-14 flex-1 bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-500 dark:text-white dark:placeholder:text-slate-400"
          />
          <kbd className="rounded border border-slate-200 px-1.5 py-0.5 text-[10px] font-semibold text-slate-500 dark:border-slate-600 dark:text-slate-400">Esc</kbd>
        </div>

        <div ref={listRef} id="quick-search-results" role="listbox" aria-label="Results" className="max-h-[60vh] overflow-y-auto p-2">
          {items.length === 0 && (
            <p className="px-3 py-8 text-center text-sm text-slate-600 dark:text-slate-300">No results for “{query}”.</p>
          )}
          {groups.map((group) => (
            <div key={group.name} role="group" aria-label={group.name} className="mb-1">
              <p className="px-3 pb-1 pt-2 text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">{group.name}</p>
              {group.items.map((item) => {
                index += 1;
                const selected = index === current;
                const myIndex = index;
                return (
                  <div
                    key={item.id}
                    id={`qs-${item.id}`}
                    role="option"
                    aria-selected={selected}
                    onMouseMove={() => setActive(myIndex)}
                    onClick={() => choose(item)}
                    className={`flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm ${
                      selected ? "bg-sky-100 text-sky-900 dark:bg-slate-800 dark:text-white" : "text-slate-700 dark:text-slate-200"
                    }`}
                  >
                    <span aria-hidden="true" className="material-symbols-outlined text-[20px] text-sky-700 dark:text-ice">{item.icon}</span>
                    <span className="flex-1 truncate font-semibold">{item.label}</span>
                    {item.hint && <span className="truncate text-xs text-slate-500 dark:text-slate-400">{item.hint}</span>}
                  </div>
                );
              })}
            </div>
          ))}
        </div>

        <p className="flex gap-4 border-t border-sky-100 px-4 py-2 text-[11px] text-slate-500 dark:border-slate-700 dark:text-slate-400">
          <span><kbd className="font-semibold">↑ ↓</kbd> move</span>
          <span><kbd className="font-semibold">Enter</kbd> open</span>
          <span><kbd className="font-semibold">Ctrl K</kbd> open or close</span>
        </p>
      </div>
    </div>,
    document.body
  );
}
