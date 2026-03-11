import { useState, useEffect } from "react";
import { Plus, Trash2, Pill } from "lucide-react";
import { PrescriptionMedicine, Medicine } from "@/data/medicines"; // Removed dummyMedicines
import { db } from "@/db"; // <-- Import your Dexie database here

interface MedicinePrescriptionProps {
  medicines: PrescriptionMedicine[];
  onChange: (medicines: PrescriptionMedicine[]) => void;
}

const inputClass =
  "w-full rounded-lg border bg-card px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring";

const MedicinePrescription = ({ medicines, onChange }: MedicinePrescriptionProps) => {
  const addMedicine = () => {
    onChange([
      ...medicines,
      {
        id: crypto.randomUUID(),
        name: "",
        brand: "",
        generic: "",
        dosage: "",
        frequency: "",
        duration: "",
        instructions: "",
      },
    ]);
  };

  const removeMedicine = (id: string) => {
    onChange(medicines.filter((m) => m.id !== id));
  };

  const updateMedicine = (id: string, field: keyof PrescriptionMedicine, value: string) => {
    onChange(medicines.map((m) => (m.id === id ? { ...m, [field]: value } : m)));
  };

  const selectMedicine = (id: string, medicine: Medicine) => {
    onChange(
      medicines.map((m) =>
        m.id === id
          ? {
              ...m,
              name: `${medicine.brand} (${medicine.generic})`,
              brand: medicine.brand,
              generic: medicine.generic,
            }
          : m
      )
    );
  };

  return (
    <div className="rounded-xl border bg-card p-5 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold flex items-center gap-2">
          <Pill className="h-5 w-5 text-primary" />
          Medicines
        </h2>
        <button
          type="button"
          onClick={addMedicine}
          className="flex items-center gap-1 rounded-lg bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground hover:opacity-90"
        >
          <Plus className="h-4 w-4" /> Add
        </button>
      </div>

      {medicines.length === 0 && (
        <p className="text-sm text-muted-foreground text-center py-6">No medicines added yet</p>
      )}

      <div className="space-y-4">
        {medicines.map((med, idx) => (
          <MedicineRow
            key={med.id}
            med={med}
            index={idx}
            onUpdate={updateMedicine}
            onRemove={removeMedicine}
            onSelect={selectMedicine}
          />
        ))}
      </div>
    </div>
  );
};

interface MedicineRowProps {
  med: PrescriptionMedicine;
  index: number;
  onUpdate: (id: string, field: keyof PrescriptionMedicine, value: string) => void;
  onRemove: (id: string) => void;
  onSelect: (id: string, medicine: Medicine) => void;
}

const MedicineRow = ({ med, index, onUpdate, onRemove, onSelect }: MedicineRowProps) => {
  const [query, setQuery] = useState(med.name);
  const [showSuggestions, setShowSuggestions] = useState(false);
  
  // 1. Add a state to hold the dynamic database results
  const [filtered, setFiltered] = useState<Medicine[]>([]);

  // 2. Query the Dexie database asynchronously instantly when the user types
  useEffect(() => {
    // Flag to prevent older database queries from overwriting newer ones if you type super fast
    let isCurrentSearch = true; 

    if (query.trim().length < 2) {
      setFiltered([]);
      return;
    }

    const searchDatabase = async () => {
      try {
        const searchTerm = query.toLowerCase();
        
        // Querying IndexedDB without the 300ms delay
        const results = await db.medicines
          .filter((m) => 
            m.brand.toLowerCase().includes(searchTerm) || 
            m.generic.toLowerCase().includes(searchTerm)
          )
          .limit(10)
          .toArray();

        // Only update the screen if the user hasn't typed another letter while this was searching
        if (isCurrentSearch) {
          setFiltered(results);
        }
      } catch (error) {
        console.error("Failed to fetch medicines:", error);
      }
    };

    searchDatabase();

    // Cleanup function: marks the previous search as invalid the moment you type a new letter
    return () => {
      isCurrentSearch = false;
    };
  }, [query]);
  
  return (
    <div className="rounded-lg border bg-secondary/30 p-4 space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-muted-foreground">#{index + 1}</span>
        <button
          type="button"
          onClick={() => onRemove(med.id)}
          className="text-destructive hover:opacity-70"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>

      {/* Medicine Name with Autocomplete */}
      <div className="relative">
        <label className="text-xs font-medium text-muted-foreground mb-1 block">Medicine Name</label>
        <input
          className={inputClass}
          placeholder="Search medicine..."
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            // Also update the parent state so manual typing isn't lost if they don't click a suggestion
            onUpdate(med.id, "name", e.target.value);
            setShowSuggestions(true);
          }}
          onFocus={() => setShowSuggestions(true)}
          onBlur={() => setTimeout(() => setShowSuggestions(false), 200)} // Increased slightly for safer clicks
        />
        {showSuggestions && query && filtered.length > 0 && (
          <div className="absolute z-10 mt-1 w-full rounded-lg border bg-card shadow-md max-h-40 overflow-auto">
            {filtered.map((m) => (
              <button
                key={m.brand} // Use ID if available
                type="button"
                className="w-full text-left px-3 py-2 text-sm hover:bg-secondary transition-colors"
                onMouseDown={(e) => {
                  e.preventDefault(); // Crucial to stop the input from blurring before this fires
                  onSelect(med.id, m);
                  setQuery(`${m.brand} (${m.generic})`);
                  setShowSuggestions(false);
                }}
              >
                <span className="font-medium">{m.brand}</span>{" "}
                <span className="text-muted-foreground">({m.generic})</span>
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 gap-2">
        <div>
          <label className="text-xs font-medium text-muted-foreground mb-1 block">Dosage</label>
          <input
            className={inputClass}
            placeholder="500mg"
            value={med.dosage}
            onChange={(e) => onUpdate(med.id, "dosage", e.target.value)}
          />
        </div>
        <div>
          <label className="text-xs font-medium text-muted-foreground mb-1 block">Frequency</label>
          <input
            className={inputClass}
            placeholder="1-0-1"
            value={med.frequency}
            onChange={(e) => onUpdate(med.id, "frequency", e.target.value)}
          />
        </div>
        <div>
          <label className="text-xs font-medium text-muted-foreground mb-1 block">Duration</label>
          <input
            className={inputClass}
            placeholder="5 days"
            value={med.duration}
            onChange={(e) => onUpdate(med.id, "duration", e.target.value)}
          />
        </div>
      </div>

      {/* Instructions as Radio Buttons */}
      <div>
        <label className="text-xs font-medium text-muted-foreground mb-2 block">Instructions</label>
        <div className="flex gap-4">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name={`instructions-${med.id}`}
              value="Before meals"
              checked={med.instructions === "Before meals"}
              onChange={(e) => onUpdate(med.id, "instructions", e.target.value)}
              className="w-4 h-4"
            />
            <span className="text-sm">Before meals</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name={`instructions-${med.id}`}
              value="After meals"
              checked={med.instructions === "After meals"}
              onChange={(e) => onUpdate(med.id, "instructions", e.target.value)}
              className="w-4 h-4"
            />
            <span className="text-sm">After meals</span>
          </label>
        </div>
      </div>
    </div>
  );
};

export default MedicinePrescription;