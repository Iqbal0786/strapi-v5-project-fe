"use client";

import { ComparisonTableData } from "@/types/comparison-table";
import { useComparisonTable } from "./useComparisonTable";
import { TableHeader } from "./TableHeader";
import { TableBody } from "./buildBodyRows";

export default function ComparisonTable({
  data,
}: {
  data: ComparisonTableData;
}) {
  const {
    title,
    showSerialNumber,
    serialNumberLabel,
    columns,
    rows,
    groups,
    hasGroupHeaders,
    singleGroup,
    totalCols,
  } = useComparisonTable(data);

  return (
    <div className="max-w-[1000px] mx-auto mb-12 font-sans">
      <h2 className="text-center text-lg font-bold text-slate-800 mb-4">
        {title}
      </h2>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-sm border border-slate-300">
          <TableHeader
            showSerialNumber={showSerialNumber}
            serialNumberLabel={serialNumberLabel}
            columns={columns}
            groups={groups}
            hasGroupHeaders={hasGroupHeaders}
            singleGroup={singleGroup}
          />
          <TableBody
            rows={rows}
            singleGroup={singleGroup}
            showSerialNumber={showSerialNumber}
            columns={columns}
            totalCols={totalCols}
            columnCount={columns.length}
          />
        </table>
      </div>
    </div>
  );
}
