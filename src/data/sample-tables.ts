import { ComparisonTableData } from "@/types/comparison-table";

// Health Vital — "Benefits" is now columns[0] with textAlign: start
export const healthVitalData: ComparisonTableData = {
  title: "Plans that we offer Health Vital",
  showSerialNumber: true,
  serialNumberLabel: "S.No.",
  columns: [
    { id: 0, name: "Benefits", columnGroupLabel: null, textAlign: "start" },
    { id: 1, name: "Rs. 5 lakh Sum Insured", columnGroupLabel: "Sum Insured", textAlign: "center" },
    { id: 2, name: "Rs. 10 lakh Sum Insured", columnGroupLabel: "Sum Insured", textAlign: "center" },
    { id: 3, name: "Rs. 15 lakh Sum Insured", columnGroupLabel: "Sum Insured", textAlign: "center" },
  ],
  rows: [
    { id: 1, rowType: "section_header", label: "Base Coverage", textAlign: "center" },
    {
      id: 2, rowType: "data", serialNumber: "1",
      cells: [
        { id: 0, value: "In-patient hospitalization" },
        { id: 1, value: "Up to Sum Insured" },
        { id: 2, value: "Up to Sum Insured" },
        { id: 3, value: "Up to Sum Insured" },
      ],
    },
    { id: 3, rowType: "sub_header", serialNumber: "2", label: "Room rent limit", textAlign: "center" },
    {
      id: 4, rowType: "data",
      cells: [
        { id: 0, value: "Normal room" },
        { id: 4, value: "Rs. 5,000 per day" },
        { id: 5, value: "Rs. 10,000 per day" },
        { id: 6, value: "Rs. 10,000 per day" },
      ],
    },
    {
      id: 5, rowType: "data",
      cells: [
        { id: 0, value: "ICU" },
        { id: 7, value: "Rs. 7,500 per day" },
        { id: 8, value: "Rs. 15,000 per day" },
        { id: 9, value: "Rs. 15,000 per day" },
      ],
    },
    { id: 6, rowType: "sub_header", serialNumber: "3", label: "Disease/Procedure", textAlign: "center" },
    {
      id: 7, rowType: "data",
      cells: [
        { id: 0, value: "Cataract (per eye)" },
        { id: 10, value: "Rs. 25,000" },
        { id: 11, value: "Rs. 35,000" },
        { id: 12, value: "Rs. 50,000" },
      ],
    },
    {
      id: 8, rowType: "data",
      cells: [
        { id: 0, value: "Lasik (per eye)" },
        { id: 13, value: "Rs. 25,000" },
        { id: 14, value: "Rs. 35,000" },
        { id: 15, value: "Rs. 50,000" },
      ],
    },
    {
      id: 9, rowType: "data",
      cells: [
        { id: 0, value: "Normal delivery" },
        { id: 16, value: "Rs. 25,000" },
        { id: 17, value: "Rs. 35,000" },
        { id: 18, value: "Rs. 50,000" },
      ],
    },
    {
      id: 10, rowType: "data",
      cells: [
        { id: 0, value: "ENT disorder" },
        { id: 19, value: "Rs. 25,000" },
        { id: 20, value: "Rs. 35,000" },
        { id: 21, value: "Rs. 50,000" },
      ],
    },
    {
      id: 11, rowType: "note",
      noteContent: "Disease wise sublimit shall be applicable for the listed diseases/procedures.",
      textAlign: "center",
    },
    { id: 12, rowType: "section_header", label: "Optional Coverage", textAlign: "center" },
    {
      id: 13, rowType: "data", serialNumber: "1",
      cells: [
        { id: 0, value: "Consumables/non-medical expenses" },
        { id: 22, value: "Covered" },
        { id: 23, value: "Covered" },
        { id: 24, value: "Covered" },
      ],
    },
  ],
};

// Plan Comparison with icons — "Product Construct" spans 2 columns (feature + criteria)
export const planComparisonData: ComparisonTableData = {
  title: "Want to know which plan to buy?",
  showSerialNumber: false,
  serialNumberLabel: "",
  columns: [
    { id: 0, name: "", columnGroupLabel: "Product Construct", textAlign: "start" },
    { id: 1, name: "", columnGroupLabel: "Product Construct", textAlign: "start" },
    { id: 2, name: "Essential", columnGroupLabel: null, textAlign: "center" },
    { id: 3, name: "Advance", columnGroupLabel: null, textAlign: "center" },
    { id: 4, name: "Signature", columnGroupLabel: null, textAlign: "center" },
  ],
  rows: [
    {
      id: 1, rowType: "data", cellType: "text",
      cells: [
        { id: 0, value: "Sum Insured (in ₹)" },
        { id: 1, value: "As per plan opted.\nMin- 1.5L Max- ₹100L" },
        { id: 2, value: "5 lakh, 10 lakh" },
        { id: 3, value: "15 lakh, 20 lakh" },
        { id: 4, value: "25 lakh, 50 lakh, 75 lakh, 1 crore" },
      ],
    },
    { id: 2, rowType: "section_header", label: "Eligibility", textAlign: "start" },
    {
      id: 3, rowType: "data", cellType: "icon",
      cells: [
        { id: 0, value: "Proposer" },
        { id: 1, value: "Adult – 18 years & Above" },
        { id: 5, value: "✓" },
        { id: 6, value: "✓" },
        { id: 7, value: "✓" },
      ],
    },
    {
      id: 10, rowType: "data", cellType: "icon",
      cells: [
        { id: 0, value: "" },
        { id: 1, value: "Child – 1 day" },
        { id: 8, value: "✓" },
        { id: 9, value: "✓" },
        { id: 10, value: "✓" },
      ],
    },
    {
      id: 11, rowType: "data", cellType: "icon",
      cells: [
        { id: 0, value: "Minimum entry age" },
        { id: 1, value: "Adult – 18 years" },
        { id: 12, value: "✓" },
        { id: 13, value: "✓" },
        { id: 14, value: "" },
      ],
    },
    {
      id: 12, rowType: "data", cellType: "icon",
      cells: [
        { id: 0, value: "" },
        { id: 1, value: "Child – 25 years" },
        { id: 15, value: "✓" },
        { id: 16, value: "✓" },
        { id: 17, value: "" },
      ],
    },
    {
      id: 13, rowType: "data", cellType: "icon",
      cells: [
        { id: 0, value: "Maximum entry age" },
        { id: 1, value: "Adult – 65 years" },
        { id: 18, value: "" },
        { id: 19, value: "✓" },
        { id: 20, value: "✓" },
      ],
    },
    {
      id: 14, rowType: "data", cellType: "icon",
      cells: [
        { id: 0, value: "Maximum renewal age" },
        { id: 1, value: "Lifelong" },
        { id: 21, value: "✓" },
        { id: 22, value: "" },
        { id: 23, value: "✓" },
      ],
    },
    {
      id: 4, rowType: "data", cellType: "text",
      cells: [
        { id: 0, value: "Restoration of Sum Insured" },
        { id: 1, value: "Available once in a Policy Year (Up to 100% S.I.)" },
        { id: 24, value: "✗" },
        { id: 25, value: "✓" },
        { id: 26, value: "✓" },
      ],
    },
    {
      id: 5, rowType: "data", cellType: "text",
      cells: [
        { id: 0, value: "Home Health Care Expenses" },
        { id: 1, value: "Covers charges incurred towards Home Health Care Services" },
        { id: 27, value: "Not Available" },
        { id: 28, value: "Up to 20% of Sum Insured" },
        { id: 29, value: "Up to 20% of Sum Insured" },
      ],
    },
  ],
};

// Health Xtra with sub-table
export const healthXtraData: ComparisonTableData = {
  title: "Comparison for Different Sum Insureds Available Under Health Xtra",
  showSerialNumber: false,
  serialNumberLabel: "",
  columns: [
    { id: 0, name: "Sum Insured", columnGroupLabel: null, textAlign: "start" },
    { id: 1, name: "₹ 5L/ 10L", columnGroupLabel: null, textAlign: "center" },
    { id: 2, name: "₹ 15L/ 20L/ 25L/ 30L/ 35L", columnGroupLabel: null, textAlign: "center" },
    { id: 3, name: "₹ 50L/ 75L/ 100L", columnGroupLabel: null, textAlign: "center" },
  ],
  rows: [
    {
      id: 1, rowType: "data",
      cells: [
        { id: 0, value: "OPD Treatment" },
        { id: 1, value: "NA" },
        { id: 2, value: "₹ 7.5 K" },
        { id: 3, value: "₹ 10 K" },
      ],
    },
    {
      id: 2, rowType: "note",
      noteContent: "Consultations/ Diagnostics are covered. 30% Co-Pay applicable. 1st 30 days & PED Waiting Periods shall be applicable.",
      textAlign: "center",
    },
    {
      id: 3, rowType: "data",
      cells: [
        { id: 0, value: "Wellness Benefits" },
        { id: 4, value: "Available" },
        { id: 5, value: "Available" },
        { id: 6, value: "Available" },
      ],
    },
    {
      id: 4, rowType: "sub_table",
      subTableLabel: "VAS & Loyalty Benefits",
      subTableHeaders: [
        { id: 7, value: "Points Earned per member per year" },
        { id: 8, value: "Value of Points Earned" },
      ],
      subTableRows: [
        { id: 1, cells: [{ id: 9, value: "185-200" }, { id: 10, value: "20%" }] },
        { id: 2, cells: [{ id: 11, value: "150-184" }, { id: 12, value: "15%" }] },
        { id: 3, cells: [{ id: 13, value: "100-149" }, { id: 14, value: "5%" }] },
        { id: 4, cells: [{ id: 15, value: "15-99" }, { id: 16, value: "2%" }] },
      ],
    },
  ],
};
