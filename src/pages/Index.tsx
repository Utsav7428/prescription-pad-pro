import { useState, useMemo } from "react";
import { useForm } from "react-hook-form";
import { PDFDownloadLink } from "@react-pdf/renderer";
import { Download } from "lucide-react";
import PatientVitalsForm from "@/components/PatientVitalsForm";
import MedicinePrescription from "@/components/MedicinePrescription";
import PrescriptionDocument from "@/components/PrescriptionDocument";
import { PatientDetails, PrescriptionData } from "@/types/prescription";
import { PrescriptionMedicine } from "@/data/medicines";

const today = new Date().toISOString().split("T")[0];

const Index = () => {
  const [medicines, setMedicines] = useState<PrescriptionMedicine[]>([]);

  const { register, watch } = useForm<PatientDetails>({
    defaultValues: {
      name: "",
      age: "",
      gender: "",
      date: today,
      bp: "",
      weight: "",
      complaint: "",
    },
  });

  const patient = watch();

  const prescriptionData: PrescriptionData = useMemo(
    () => ({ patient, medicines }),
    [patient, medicines]
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold">Prescription Builder</h1>
          <p className="text-sm text-muted-foreground mt-1">Create and download prescriptions as PDF</p>
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="space-y-6">
          <PatientVitalsForm register={register} />
          <MedicinePrescription medicines={medicines} onChange={setMedicines} />

          {/* Download button */}
          <div className="rounded-xl border bg-card p-6 shadow-sm">
            <h3 className="text-lg font-semibold mb-4">Download Prescription</h3>
            <PDFDownloadLink
              document={<PrescriptionDocument data={prescriptionData} />}
              fileName={`prescription-${patient.name || "patient"}-${patient.date || today}.pdf`}
            >
              {({ loading }) => (
                <button
                  className="w-full flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground hover:opacity-90 disabled:opacity-50"
                  disabled={loading}
                >
                  <Download className="h-4 w-4" />
                  {loading ? "Generating..." : "Download PDF"}
                </button>
              )}
            </PDFDownloadLink>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;
