import ComparisonTable from "@/components/ComparisonTable/ComparisonTable";
import {
  healthVitalData,
  planComparisonData,
  healthXtraData,
} from "@/data/sample-tables";

export default function Home() {
  return (
    <main
      style={{
        padding: "2rem 1rem",
        background: "#f1f5f9",
        minHeight: "100vh",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          fontSize: "2rem",
          fontWeight: 800,
          color: "#1a1a2e",
          marginBottom: "2.5rem",
          fontFamily: "Inter, system-ui, sans-serif",
        }}
      >
        Insurance Product Comparison Tables
      </h1>

      {/* Table 1: Health Vital with S.No., sub-headers, grouped column header */}
      <ComparisonTable data={healthVitalData} />

      {/* Table 2: Plan Comparison with icon cells and descriptions */}
      <ComparisonTable data={planComparisonData} />

      {/* Table 3: Health Xtra with notes and sub-table */}
      <ComparisonTable data={healthXtraData} />
    </main>
  );
}
