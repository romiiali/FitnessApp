import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import FormField from "../../components/forms/FormField";
import SelectField from "../../components/forms/SelectField";
import TextArea from "../../components/forms/TextArea";
import TextInput from "../../components/forms/TextInput";
import PageContainer from "../../components/layout/PageContainer";
import PageHeader from "../../components/layout/PageHeader";
import Button from "../../components/ui/Button";
import Card from "../../components/ui/Card";
import ConfirmDialog from "../../components/ui/ConfirmDialog";
import ErrorState from "../../components/ui/ErrorState";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import { difficulties, equipmentList, muscleGroups } from "../../data/exercises";
import useFetch from "../../hooks/useFetch";
import usePageTitle from "../../hooks/usePageTitle";
import { createExercise, deleteExercise, getExercise, isOwnExercise, updateExercise } from "../../services/exerciseService";
import { firstErrorField } from "../../utils/validation";
import { DetailSkeleton } from "../ExerciseDetail/ExerciseDetailPage";
import NotFoundCard from "../ExerciseDetail/NotFoundCard";
import { EMPTY_FORM, FIELD_ORDER, toExercise, toForm, validateExercise } from "./exerciseValidation";

const withPlaceholder = (label, options) => [{ value: "", label }, ...options];

// One page for /exercises/new and /exercises/:id/edit
export default function ExerciseFormPage() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const { user } = useAuth();
  usePageTitle(isEdit ? "Edit exercise" : "Add exercise");

  const request = useFetch((signal) => (isEdit ? getExercise(id, { signal }) : Promise.resolve(null)), [id]);

  if (request.loading) return <DetailSkeleton />;
  if (request.error?.status === 404) return <NotFoundCard message="We couldn't find that exercise. It may have been deleted." />;
  if (request.error) {
    return (
      <PageContainer>
        <ErrorState message={request.error.message} onRetry={request.refetch} />
      </PageContainer>
    );
  }
  // Club exercises (and other members' ones) are read-only.
  if (isEdit && !isOwnExercise(request.data, user)) {
    return <NotFoundCard message="Only exercises you created can be edited. Club exercises are read-only." />;
  }
  return <ExerciseForm key={id || "new"} exercise={request.data} />;
}

function ExerciseForm({ exercise }) {
  const isEdit = Boolean(exercise);
  const { user } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [form, setForm] = useState(() => (exercise ? toForm(exercise) : EMPTY_FORM));
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const fieldRefs = useRef({});
  const [focusField, setFocusField] = useState(null);

  // Focus after the error messages have rendered
  useEffect(() => {
    if (focusField) {
      fieldRefs.current[focusField]?.focus();
      setFocusField(null);
    }
  }, [focusField]);

  const bind = (field) => ({
    ref: (el) => {
      fieldRefs.current[field] = el;
    },
    value: form[field],
    onChange: (e) => {
      setForm((current) => ({ ...current, [field]: e.target.value }));
      if (errors[field]) setErrors((current) => ({ ...current, [field]: "" }));
    },
  });

  const submit = async (e) => {
    e.preventDefault();
    const found = validateExercise(form);
    setErrors(found);
    const firstBad = firstErrorField(found, FIELD_ORDER);
    if (firstBad) {
      setFocusField(firstBad);
      return;
    }

    setSaving(true);
    try {
      const record = toExercise(form);
      const saved = isEdit
        ? await updateExercise(exercise.id, record)
        : await createExercise({ ...record, createdBy: user.id, image: "" });
      showToast(isEdit ? `${saved.name} updated` : `${saved.name} added to the library`, "success");
      navigate(`/exercises/${saved.id}`);
    } catch (err) {
      showToast(err.message, "error");
      setSaving(false);
    }
  };

  const remove = async () => {
    setDeleting(true);
    try {
      await deleteExercise(exercise.id);
      showToast(`${exercise.name} deleted`, "success");
      navigate("/exercises");
    } catch (err) {
      showToast(err.message, "error");
      setDeleting(false);
      setConfirmOpen(false);
    }
  };

  const title = isEdit ? `Edit ${exercise.name}` : "Add an exercise";

  return (
    <PageContainer className="space-y-8">
      <PageHeader
        breadcrumbs={[
          { label: "Workouts", to: "/exercises" },
          ...(isEdit ? [{ label: exercise.name, to: `/exercises/${exercise.id}` }] : []),
          { label: isEdit ? "Edit" : "New exercise" },
        ]}
        eyebrow="Exercise library"
        icon="edit_note"
        title={title}
        subtitle="Exercises you add are private to your account and can be used in your routines."
      />

      <Card as="form" padding="lg" noValidate onSubmit={submit} aria-labelledby="form-title" className="space-y-8">
        <h2 id="form-title" className="sr-only">{title}</h2>

        <fieldset className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <legend className="mb-4 font-headline text-lg font-bold text-slate-900 dark:text-white">Basics</legend>
          <FormField id="ex-name" label="Name" error={errors.name} className="md:col-span-2">
            <TextInput {...bind("name")} placeholder="e.g. Romanian Deadlift" autoComplete="off" />
          </FormField>
          <FormField id="ex-muscle" label="Muscle group" error={errors.muscleGroup}>
            <SelectField {...bind("muscleGroup")} options={withPlaceholder("Choose…", muscleGroups)} />
          </FormField>
          <FormField id="ex-equipment" label="Equipment" error={errors.equipment}>
            <SelectField {...bind("equipment")} options={withPlaceholder("Choose…", equipmentList)} />
          </FormField>
          <FormField id="ex-difficulty" label="Difficulty" error={errors.difficulty}>
            <SelectField {...bind("difficulty")} options={withPlaceholder("Choose…", difficulties)} />
          </FormField>
          <FormField id="ex-target" label="Target muscle" error={errors.target}>
            <TextInput {...bind("target")} placeholder="e.g. Hamstrings" />
          </FormField>
        </fieldset>

        <fieldset className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <legend className="mb-4 font-headline text-lg font-bold text-slate-900 dark:text-white">How to perform</legend>
          <FormField id="ex-steps" label="Steps" hint="One step per line." error={errors.steps}>
            <TextArea {...bind("steps")} rows={5} />
          </FormField>
          <FormField id="ex-tips" label="Safety tips (optional)" hint="One tip per line.">
            <TextArea {...bind("safetyTips")} rows={5} />
          </FormField>
          <FormField
            id="ex-video"
            label="Video (optional)"
            hint="A YouTube embed link: https://www.youtube.com/embed/…"
            error={errors.videoUrl}
            className="md:col-span-2"
          >
            <TextInput {...bind("videoUrl")} type="url" inputMode="url" placeholder="https://www.youtube.com/embed/…" />
          </FormField>
        </fieldset>

        <fieldset className="grid grid-cols-2 gap-5 md:grid-cols-4">
          <legend className="mb-4 font-headline text-lg font-bold text-slate-900 dark:text-white">Default prescription</legend>
          <FormField id="ex-sets" label="Sets" hint="1–10" error={errors.sets}>
            <TextInput {...bind("sets")} type="number" inputMode="numeric" min={1} max={10} step={1} />
          </FormField>
          <FormField id="ex-reps" label="Reps" hint="8 or 6 - 8" error={errors.reps}>
            <TextInput {...bind("reps")} />
          </FormField>
          <FormField id="ex-load" label="Load (kg)" hint="0 for bodyweight" error={errors.load}>
            <TextInput {...bind("load")} type="number" inputMode="decimal" min={0} step={0.5} />
          </FormField>
          <FormField id="ex-rest" label="Rest (s)" hint="15–600" error={errors.rest}>
            <TextInput {...bind("rest")} type="number" inputMode="numeric" min={15} max={600} step={5} />
          </FormField>
        </fieldset>

        <div className="flex flex-col-reverse gap-3 border-t border-sky-100 pt-6 dark:border-slate-700 sm:flex-row sm:items-center sm:justify-between">
          <div>
            {isEdit && (
              <Button variant="danger" icon="delete" onClick={() => setConfirmOpen(true)}>Delete exercise</Button>
            )}
          </div>
          <div className="flex flex-col-reverse gap-3 sm:flex-row">
            <Button variant="ghost" to={isEdit ? `/exercises/${exercise.id}` : "/exercises"}>Cancel</Button>
            <Button type="submit" icon="save" disabled={saving} aria-busy={saving}>
              {saving ? "Saving…" : isEdit ? "Save changes" : "Add exercise"}
            </Button>
          </div>
        </div>
      </Card>

      {isEdit && (
        <ConfirmDialog
          open={confirmOpen}
          title="Delete exercise?"
          message={`"${exercise.name}" will be removed from the library. Routines that already use it keep their rows.`}
          danger
          busy={deleting}
          onConfirm={remove}
          onCancel={() => setConfirmOpen(false)}
        />
      )}
    </PageContainer>
  );
}
