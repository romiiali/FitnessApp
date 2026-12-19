import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import Card from "../../components/ui/Card";
import Icon from "../../components/ui/Icon";
import { branches } from "../../data/club";

function initials(name = "") {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
}

// user comes from AuthContext, so a profile change shows here at once.
export default function AthleteHeader({ user, streak }) {
  const branch = branches.find((b) => b.id === user.branch);

  return (
    <Card as="section" padding="lg" aria-label="Athlete">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
          <div
            aria-hidden="true"
            className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-tr from-sky-400 to-sky-800 text-2xl font-bold text-white ring-2 ring-sky-400/60"
          >
            {initials(user.name)}
          </div>
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="font-headline text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl">{user.name}</h1>
              {user.tier && <Badge icon="verified">{user.tier}</Badge>}
              {streak > 0 && <Badge tone="amber" icon="local_fire_department">{streak}-day streak</Badge>}
            </div>
            <div className="flex flex-wrap items-center gap-3 text-sm font-medium text-slate-600 dark:text-slate-300">
              {user.goal && (
                <span className="flex items-center gap-1.5">
                  <Icon name="flag" className="text-base text-sky-500" />
                  Goal: <span className="font-semibold text-sky-700 dark:text-ice">{user.goal}</span>
                </span>
              )}
              {branch && (
                <span className="flex items-center gap-1.5">
                  <Icon name="location_on" className="text-base text-slate-500 dark:text-slate-400" />
                  {branch.name}
                </span>
              )}
              {user.plan && (
                <span className="flex items-center gap-1.5 text-cyan-700 dark:text-cyan-300">
                  <Icon name="card_membership" className="text-base" />
                  {user.plan}
                </span>
              )}
            </div>
          </div>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button variant="secondary" size="lg" icon="event_available" to="/profile">Book PT Session</Button>
          <Button size="lg" icon="add_circle" to="/routine-builder">Log Workout</Button>
        </div>
      </div>
    </Card>
  );
}
