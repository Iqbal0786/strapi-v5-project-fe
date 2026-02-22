// Types matching the Strapi comparison table component structure

export interface TableCell {
  id: number;
  value: string;
}

export interface TableColumn {
  id: number;
  name: string;
  columnGroupLabel: string | null;
  textAlign: "start" | "center" | "end";
}

export interface SubTableRow {
  id: number;
  cells: TableCell[];
}

export type RowType = "section_header" | "sub_header" | "data" | "note" | "sub_table";
export type CellType = "text" | "icon";
export type TextAlign = "start" | "center" | "end";

export interface TableRow {
  id: number;
  rowType: RowType;
  serialNumber?: string | null;
  label?: string | null;
  description?: string | null;
  cells?: TableCell[];
  cellType?: CellType;
  textAlign?: TextAlign;
  noteContent?: string | null;
  subTableLabel?: string | null;
  subTableHeaders?: TableCell[];
  subTableRows?: SubTableRow[];
  isHighlighted?: boolean;
}

export interface ComparisonTableData {
  title: string;
  showSerialNumber: boolean;
  serialNumberLabel: string;
  columns: TableColumn[];
  rows: TableRow[];
}
