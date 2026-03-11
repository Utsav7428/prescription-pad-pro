import { PrescriptionMedicine } from "@/data/medicines";

export interface PatientDetails {
  name: string;
  age: string;
  gender: string;
  date: string;
  bp: string;
  weight: string;
  complaint: string;
}

export interface PrescriptionData {
  patient: PatientDetails;
  medicines: PrescriptionMedicine[];
}
