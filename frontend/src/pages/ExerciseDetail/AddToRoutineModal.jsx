import { useState } from "react";
import FormField from "../../components/forms/FormField";
import SelectField from "../../components/forms/SelectField";
import Button from "../../components/ui/Button";
import ErrorState from "../../components/ui/ErrorState";
import Modal from "../../components/ui/Modal";
import NumberStepper from "../../components/ui/NumberStepper";
import Skeleton from "../../components/ui/Skeleton";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import useFetch from "../../hooks/useFetch";
import { getRoutine, listRoutines, updateRoutine } from "../../services/routineService";
import { repsAverage } from "../../utils/calc";

// Appends the exercise as a new row of one of the member's routines (PATCH rows).
export default function AddToRoutineModal({ open, onClose, exercise }) {
  const { user } = useAuth();
  const { showToast } = useToast();
  const d = exercise.defaults || {};
  const [routineId, setRoutineId] = useState("");
  const [sets, setSets] = useState(Number(d.sets) || 3);
  // Library reps can be a range like "6 - 8"; routine rows store one number.
  const [reps, setReps] = useState(Math.round(repsAverage(d.reps)) || 10);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");

  const { data: routines, loading, error, refetch } = useFetch(
    (signal) => listRoutines(user.id, { signal }),
    [user.id]
  );
  const selectedId = routineId || (routines?.[0] ? String(routines[0].id) : "");

  const save = async () => {
    setSaving(true);
    setSaveError("");
    try {
      // Read the routine fresh so rows added elsewhere are not overwritten.
      const routine = await getRoutine(selectedId);
      const rows = routine.rows || [];
      const nextRowId = rows.reduce((max, r) => Math.max(max, Number(r.rowId) || 0), 0) + 1;
      const row = {
        rowId: nextRowId,
        exerciseId: exercise.id,
        name: exercise.name,
        muscleGroup: exercise.muscleGroup,
        sets,
        reps,
        load: Number(d.load) || 0,
        rpe: Number(d.rpe) || 8,
        rest: Number(d.rest) || routine.defaultRest || 90,
      };
      await updateRoutine(selectedId, { rows: [...rows, row] });
      showToast(`${exercise.name} added to ${routine.title}`, "success");
      onClose();
    } catch (err) {
      setSaveError(err.message);
      setSaving(false);
    }
  };

  const hasRoutines = routines && routines.length > 0;

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={`Add ${exercise.name}`}
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>Cancel</Button>
          {hasRoutines ? (
            <Button icon="add" onClick={save} disabled={saving} aria-busy={saving}>
              {saving ? "Adding…" : "Add to routine"}
            </Button>
          ) : (
            !loading && !error && <Button icon="add_circle" to="/routine-builder/new">Create a routine</Button>
          )}
        </>
      }
    >
      {error ? (
        <ErrorState message={error.message} onRetry={refetch} />
      ) : loading ? (
        <div className="space-y-3" aria-busy="true">
          <Skeleton shape="title" />
          <Skeleton />
        </div>
      ) : !hasRoutines ? (
        <p className="text-sm text-slate-600 dark:text-slate-300">
          You have no routines yet. Create one in the Routine Builder, then add exercises to it.
        </p>
      ) : (
        <div className="space-y-5">
          <FormField id="routine-select" label="Routine">
            <SelectField
              value={selectedId}
              onChange={(e) => setRoutineId(e.target.value)}
              options={routines.map((r) => ({ value: String(r.id), label: r.title }))}
            />
          </FormField>
          <div className="grid grid-cols-2 gap-4 text-center">
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">Sets</p>
              <NumberStepper value={sets} onChange={setSets} min={1} label="sets" />
            </div>
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">Reps</p>
              <NumberStepper value={reps} onChange={setReps} min={1} label="reps" />
            </div>
          </div>
          {saveError && (
            <p role="alert" className="text-sm font-semibold text-rose-700 dark:text-rose-400">{saveError}</p>
          )}
        </div>
      )}
    </Modal>
  );
}
