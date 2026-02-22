import { TableColumn } from "@/types/comparison-table";

/**
 * Groups consecutive columns that share the same columnGroupLabel.
 */
export function groupColumns(columns: TableColumn[]) {
  const groups: { label: string | null; cols: TableColumn[] }[] = [];
  let currentGroup: { label: string | null; cols: TableColumn[] } | null = null;

  columns.forEach((col) => {
    if (!currentGroup || currentGroup.label !== col.columnGroupLabel) {
      currentGroup = { label: col.columnGroupLabel, cols: [col] };
      groups.push(currentGroup);
    } else {
      currentGroup.cols.push(col);
    }
  });

  return groups;
}

/**
 * Returns true if all columns that HAVE a group label share the same one.
 * This means grouped columns should be rendered after the first section_header.
 */
export function isSingleGroup(columns: TableColumn[]) {
  const grouped = columns.filter((c) => c.columnGroupLabel !== null);
  if (grouped.length === 0) return false;
  const first = grouped[0].columnGroupLabel;
  return grouped.every((c) => c.columnGroupLabel === first);
}
