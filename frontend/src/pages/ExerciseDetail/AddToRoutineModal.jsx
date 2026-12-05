import { useState } from "react";
import Button from "../../components/ui/Button";
import Modal from "../../components/ui/Modal";
import NumberStepper from "../../components/ui/NumberStepper";
import useLocalStorage from "../../hooks/useLocalStorage";

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export default function AddToRoutineModal({ open, onClose, exercise, onAdded }) {
  const [routine, setRoutine] = useLocalStorage("fit99.customRoutine", []);
  const [day, setDay] = useState("Monday");
  const [sets, setSets] = useState(exercise.defaults.sets);
  const [reps, setReps] = useState(exercise.defaults.reps);

  const save = () => {
    setRoutine([...routine, { exerciseId: exercise.id, name: exercise.name, day, sets, reps }]);
    onAdded(`${exercise.name} added to ${day}`);
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={`Add ${exercise.name}`}
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>Cancel</Button>
          <Button icon="add" onClick={save}>Add to routine</Button>
        </>
      }
    >
      <div className="space-y-5">
        <div className="flex flex-col gap-1">
          <label htmlFor="routine-day" className="text-xs font-bold uppercase tracking-wider text-slate-500">Day</label>
          <select
            id="routine-day"
            value={day}
            onChange={(e) => setDay(e.target.value)}
            className="rounded-xl border border-sky-200 bg-white px-3 py-2 text-sm"
          >
            {DAYS.map((d) => <option key={d}>{d}</option>)}
          </select>
        </div>
        <div className="grid grid-cols-2 gap-4 text-center">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-500">Sets</p>
            <NumberStepper value={sets} onChange={setSets} min={1} label="sets" />
          </div>
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-500">Reps</p>
            <NumberStepper value={reps} onChange={setReps} min={1} label="reps" />
          </div>
        </div>
      </div>
    </Modal>
  );
}
