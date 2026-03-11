import { UseFormRegister } from "react-hook-form";
import { PatientDetails } from "@/types/prescription";
import { User } from "lucide-react";

interface PatientVitalsFormProps {
  register: UseFormRegister<PatientDetails>;
}

const inputClass =
  "w-full rounded-lg border bg-card px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-shadow";
const labelClass = "text-xs font-medium text-muted-foreground mb-1 block";

const PatientVitalsForm = ({ register }: PatientVitalsFormProps) => {
  return (
    <div className="rounded-xl border bg-card p-5 shadow-sm">
      <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
        <User className="h-5 w-5 text-primary" />
        Patient Details
      </h2>
      <div className="grid grid-cols-2 gap-3">
        <div className="col-span-2">
          <label className={labelClass}>Patient Name</label>
          <input {...register("name")} className={inputClass} placeholder="Full name" />
        </div>
        <div>
          <label className={labelClass}>Age</label>
          <input {...register("age")} className={inputClass} placeholder="e.g. 32" />
        </div>
        <div>
          <label className={labelClass}>Gender</label>
          <select {...register("gender")} className={inputClass}>
            <option value="">Select</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
        </div>
        <div>
          <label className={labelClass}>Date</label>
          <input {...register("date")} type="date" className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Blood Pressure</label>
          <input {...register("bp")} className={inputClass} placeholder="120/80" />
        </div>
        <div>
          <label className={labelClass}>Weight (kg)</label>
          <input {...register("weight")} className={inputClass} placeholder="70" />
        </div>
        <div>
          <label className={labelClass}>Chief Complaint</label>
          <input {...register("complaint")} className={inputClass} placeholder="e.g. Fever" />
        </div>
      </div>
    </div>
  );
};

export default PatientVitalsForm;
