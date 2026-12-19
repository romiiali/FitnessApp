import { useState } from "react";
import Modal from "../../components/ui/Modal";
import Button from "../../components/ui/Button";
import FormField from "../../components/forms/FormField";
import TextInput from "../../components/forms/TextInput";
import SelectField from "../../components/forms/SelectField";
import { useToast } from "../../context/ToastContext";
import { branches, goals } from "../../utils/profileStats";

const inRange = (value, min, max) =>
  value !== "" && !Number.isNaN(Number(value)) && Number(value) >= min && Number(value) <= max;

// Mounted only while open, so the form always starts from the current user.
// onClose must be a stable function (useCallback in the page): Modal re-focuses when it changes.
export default function EditProfileModal({ user, onClose, onSave }) {
  const { showToast } = useToast();
  const t = user.targets || {};
  const [values, setValues] = useState({
    name: user.name,
    branch: user.branch,
    goal: user.goal,
    kcal: String(t.kcal ?? ""),
    protein: String(t.protein ?? ""),
    carbs: String(t.carbs ?? ""),
    fats: String(t.fats ?? ""),
    waterMl: String(t.waterMl ?? ""),
    weightKg: String(t.weightKg ?? ""),
  });
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);

  const set = (field) => (e) => setValues({ ...values, [field]: e.target.value });
  const goalOptions = goals.includes(values.goal) ? goals : [values.goal, ...goals];

  const validate = () => {
    const found = {};
    if (values.name.trim().length < 2) found.name = "Name must be at least 2 letters.";
    if (!inRange(values.kcal, 800, 6000)) found.kcal = "Calories must be 800-6000.";
    if (!inRange(values.protein, 0, 500)) found.protein = "Protein must be 0-500 g.";
    if (!inRange(values.carbs, 0, 1000)) found.carbs = "Carbs must be 0-1000 g.";
    if (!inRange(values.fats, 0, 300)) found.fats = "Fats must be 0-300 g.";
    if (!inRange(values.waterMl, 500, 10000)) found.waterMl = "Water must be 500-10000 ml.";
    if (!inRange(values.weightKg, 30, 300)) found.weightKg = "Weight must be 30-300 kg.";
    return found;
  };

  const handleSave = async () => {
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setBusy(true);
    try {
      await onSave({
        name: values.name.trim(),
        branch: values.branch,
        goal: values.goal,
        targets: {
          ...user.targets,
          kcal: Number(values.kcal),
          protein: Number(values.protein),
          carbs: Number(values.carbs),
          fats: Number(values.fats),
          waterMl: Number(values.waterMl),
          weightKg: Number(values.weightKg),
        },
      });
      onClose();
    } catch (err) {
      showToast(err.message, "error");
      setBusy(false);
    }
  };

  return (
    <Modal
      open
      onClose={onClose}
      title="Edit profile"
      footer={
        <>
          <Button variant="secondary" onClick={onClose} disabled={busy}>
            Cancel
          </Button>
          <Button onClick={handleSave} disabled={busy}>
            {busy ? "Saving…" : "Save changes"}
          </Button>
        </>
      }
    >
      <div className="max-h-[60vh] space-y-4 overflow-y-auto pr-1">
        <FormField id="profile-name" label="Name" error={errors.name}>
          <TextInput value={values.name} onChange={set("name")} />
        </FormField>
        <FormField id="profile-branch" label="Branch">
          <SelectField value={values.branch} onChange={set("branch")} options={branches} />
        </FormField>
        <FormField id="profile-goal" label="Goal">
          <SelectField value={values.goal} onChange={set("goal")} options={goalOptions} />
        </FormField>

        <div className="grid grid-cols-2 gap-3">
          <FormField id="profile-kcal" label="Calories (kcal)" error={errors.kcal}>
            <TextInput type="number" value={values.kcal} onChange={set("kcal")} />
          </FormField>
          <FormField id="profile-water" label="Water (ml)" error={errors.waterMl}>
            <TextInput type="number" value={values.waterMl} onChange={set("waterMl")} />
          </FormField>
          <FormField id="profile-protein" label="Protein (g)" error={errors.protein}>
            <TextInput type="number" value={values.protein} onChange={set("protein")} />
          </FormField>
          <FormField id="profile-carbs" label="Carbs (g)" error={errors.carbs}>
            <TextInput type="number" value={values.carbs} onChange={set("carbs")} />
          </FormField>
          <FormField id="profile-fats" label="Fats (g)" error={errors.fats}>
            <TextInput type="number" value={values.fats} onChange={set("fats")} />
          </FormField>
          <FormField id="profile-weight" label="Target weight (kg)" error={errors.weightKg}>
            <TextInput type="number" value={values.weightKg} onChange={set("weightKg")} />
          </FormField>
        </div>
      </div>
    </Modal>
  );
}