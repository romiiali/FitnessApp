import { useState } from "react";
import Modal from "../../components/ui/Modal";
import Button from "../../components/ui/Button";
import FormField from "../../components/forms/FormField";
import TextInput from "../../components/forms/TextInput";
import { useToast } from "../../context/ToastContext";
import { todayISO } from "../../utils/date";

const inRange = (value, min, max) =>
  value !== "" && !Number.isNaN(Number(value)) && Number(value) >= min && Number(value) <= max;

// Mounted only while open. onClose must be a stable function (useCallback in the page).
export default function LogWeightModal({ onClose, onSave }) {
  const { showToast } = useToast();
  const [values, setValues] = useState({ date: todayISO(), weight: "", bodyFat: "", muscleMass: "" });
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);

  const set = (field) => (e) => setValues({ ...values, [field]: e.target.value });

  const validate = () => {
    const found = {};
    if (!values.date) found.date = "Pick a date.";
    else if (values.date > todayISO()) found.date = "The date cannot be in the future.";
    if (!inRange(values.weight, 30, 300)) found.weight = "Weight must be between 30 and 300 kg.";
    if (!inRange(values.bodyFat, 3, 60)) found.bodyFat = "Body fat must be between 3 and 60 %.";
    if (values.muscleMass !== "" && !inRange(values.muscleMass, 5, 150)) {
      found.muscleMass = "Muscle mass must be between 5 and 150 kg.";
    }
    return found;
  };

  const handleSave = async () => {
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setBusy(true);
    try {
      await onSave({
        date: values.date,
        weight: Number(values.weight),
        bodyFat: Number(values.bodyFat),
        ...(values.muscleMass !== "" ? { muscleMass: Number(values.muscleMass) } : {}),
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
      title="Log weight"
      footer={
        <>
          <Button variant="secondary" onClick={onClose} disabled={busy}>
            Cancel
          </Button>
          <Button onClick={handleSave} disabled={busy}>
            {busy ? "Saving…" : "Save"}
          </Button>
        </>
      }
    >
      <div className="space-y-4">
        <FormField id="weight-date" label="Date" error={errors.date}>
          <TextInput type="date" max={todayISO()} value={values.date} onChange={set("date")} />
        </FormField>
        <FormField id="weight-kg" label="Weight (kg)" error={errors.weight}>
          <TextInput type="number" step="0.1" value={values.weight} onChange={set("weight")} />
        </FormField>
        <FormField id="weight-fat" label="Body fat (%)" error={errors.bodyFat}>
          <TextInput type="number" step="0.1" value={values.bodyFat} onChange={set("bodyFat")} />
        </FormField>
        <FormField id="weight-muscle" label="Skeletal muscle (kg), optional" error={errors.muscleMass}>
          <TextInput type="number" step="0.1" value={values.muscleMass} onChange={set("muscleMass")} />
        </FormField>
      </div>
    </Modal>
  );
}