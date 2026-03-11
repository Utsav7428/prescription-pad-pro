import { Document, Page, View, Text, StyleSheet } from "@react-pdf/renderer";
import { PrescriptionData } from "@/types/prescription";

const styles = StyleSheet.create({
  page: {
    position: "relative",
    width: "100%",
    height: "100%",
  },
  content: {
    marginTop: 50,
    marginBottom: 50,
    marginHorizontal: 40,
    flex: 1,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: "bold",
    marginBottom: 8,
    color: "#1a6fa0",
    borderBottomWidth: 1,
    borderBottomColor: "#d0e8f5",
    paddingBottom: 4,
  },
  row: {
    flexDirection: "row",
    marginBottom: 4,
  },
  label: {
    fontSize: 10,
    fontWeight: "bold",
    width: 100,
    color: "#333",
  },
  value: {
    fontSize: 10,
    color: "#555",
    flex: 1,
  },
  table: {
    marginTop: 12,
  },
  tableHeader: {
    flexDirection: "row",
    backgroundColor: "#e8f4fa",
    paddingVertical: 5,
    paddingHorizontal: 4,
    borderRadius: 3,
    marginBottom: 4,
  },
  tableRow: {
    flexDirection: "row",
    paddingVertical: 4,
    paddingHorizontal: 4,
    borderBottomWidth: 0.5,
    borderBottomColor: "#eee",
  },
  cellNo: { width: 25, fontSize: 9 },
  cellName: { width: 150, fontSize: 9 },
  cellDosage: { width: 55, fontSize: 9 },
  cellFreq: { width: 50, fontSize: 9 },
  cellDuration: { width: 55, fontSize: 9 },
  cellInstr: { flex: 1, fontSize: 9 },
  headerText: {
    fontWeight: "bold",
    fontSize: 9,
    color: "#1a6fa0",
  },
  genericText: {
    fontSize: 7,
    color: "#888",
  },
});

const PrescriptionDocument = ({ data }: { data: PrescriptionData }) => {
  const { patient, medicines } = data;

  return (
    <Document>
      <Page size="A4" style={styles.page}>

        <View style={styles.content}>
          <Text style={styles.sectionTitle}>Patient Information</Text>
          <View style={styles.row}>
            <Text style={styles.label}>Name:</Text>
            <Text style={styles.value}>{patient.name || "—"}</Text>
            <Text style={styles.label}>Date:</Text>
            <Text style={styles.value}>{patient.date || "—"}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Age / Gender:</Text>
            <Text style={styles.value}>
              {patient.age || "—"} / {patient.gender || "—"}
            </Text>
            <Text style={styles.label}>Weight:</Text>
            <Text style={styles.value}>{patient.weight ? `${patient.weight} kg` : "—"}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>BP:</Text>
            <Text style={styles.value}>{patient.bp || "—"}</Text>
            <Text style={styles.label}>Complaint:</Text>
            <Text style={styles.value}>{patient.complaint || "—"}</Text>
          </View>

          {medicines.length > 0 && (
            <View style={styles.table}>
              <Text style={styles.sectionTitle}>Prescription</Text>
              <View style={styles.tableHeader}>
                <Text style={[styles.cellNo, styles.headerText]}>#</Text>
                <Text style={[styles.cellName, styles.headerText]}>Medicine</Text>
                <Text style={[styles.cellDosage, styles.headerText]}>Dosage</Text>
                <Text style={[styles.cellFreq, styles.headerText]}>Freq</Text>
                <Text style={[styles.cellDuration, styles.headerText]}>Duration</Text>
                <Text style={[styles.cellInstr, styles.headerText]}>Instructions</Text>
              </View>
              {medicines.map((m, i) => (
                <View style={styles.tableRow} key={m.id}>
                  <Text style={styles.cellNo}>{i + 1}</Text>
                  <View style={styles.cellName}>
                    <Text style={{ fontSize: 9 }}>{m.brand || m.name || "—"}</Text>
                    {m.generic ? <Text style={styles.genericText}>({m.generic})</Text> : null}
                  </View>
                  <Text style={styles.cellDosage}>{m.dosage || "—"}</Text>
                  <Text style={styles.cellFreq}>{m.frequency || "—"}</Text>
                  <Text style={styles.cellDuration}>{m.duration || "—"}</Text>
                  <Text style={styles.cellInstr}>{m.instructions || "—"}</Text>
                </View>
              ))}
            </View>
          )}
        </View>
      </Page>
    </Document>
  );
};

export default PrescriptionDocument;
