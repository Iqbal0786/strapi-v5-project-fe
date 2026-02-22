import { useMemo } from "react";
import { ComparisonTableData } from "@/types/comparison-table";
import { groupColumns, isSingleGroup } from "./utils";

export function useComparisonTable(data: ComparisonTableData) {
  const { title, showSerialNumber, serialNumberLabel, columns, rows } = data;

  const groups = useMemo(() => groupColumns(columns), [columns]);
  const hasGroupHeaders = useMemo(
    () => groups.some((g) => g.label !== null),
    [groups]
  );
  const singleGroup = useMemo(() => isSingleGroup(columns), [columns]);

  const totalCols = useMemo(
    () => columns.length + (showSerialNumber ? 1 : 0),
    [columns.length, showSerialNumber]
  );

  return {
    title,
    showSerialNumber,
    serialNumberLabel,
    columns,
    rows,
    groups,
    hasGroupHeaders,
    singleGroup,
    totalCols,
  };
}
