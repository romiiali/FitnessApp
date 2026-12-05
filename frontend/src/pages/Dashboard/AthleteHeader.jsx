import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import Card from "../../components/ui/Card";
import Icon from "../../components/ui/Icon";
import { user } from "../../data/user";

export default function AthleteHeader() {
  return (
    <Card as="section" padding="lg">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-tr from-sky-400 to-sky-800 text-2xl font-bold text-white ring-2 ring-sky-400/60">
            {user.initials}
          </div>
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="font-headline text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">{user.name}</h1>
              <Badge icon="verified">{user.tier}</Badge>
              <Badge tone="amber" icon="local_fire_department">{user.streakDays}-day streak</Badge>
            </div>
            <div className="flex flex-wrap items-center gap-3 text-sm font-medium text-slate-600">
              <span className="flex items-center gap-1.5">
                <Icon name="fitness_center" className="text-base text-sky-500" />
                Phase: <span className="font-semibold text-sky-700">{user.phase}</span>
              </span>
              <span className="flex items-center gap-1.5">
                <Icon name="location_on" className="text-base text-slate-500" />
                {user.location}
              </span>
              <span className="flex items-center gap-1.5 text-cyan-700">
                <Icon name="sports" className="text-base" />
                {user.coach}
              </span>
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
