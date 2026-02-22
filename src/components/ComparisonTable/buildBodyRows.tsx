import { TableColumn, TableRow } from "@/types/comparison-table";
import { TableRowRenderer } from "./TableRowRenderer";

interface TableBodyProps {
  rows: TableRow[];
  singleGroup: boolean;
  showSerialNumber: boolean;
  columns: TableColumn[];
  totalCols: number;
  columnCount: number;
}

export function TableBody({
  rows,
  singleGroup,
  showSerialNumber,
  columns,
  totalCols,
  columnCount,
}: TableBodyProps) {
  let columnLabelsRendered = false;
  const ungroupedCols = columns.filter((c) => c.columnGroupLabel === null);
  const groupedCols = columns.filter((c) => c.columnGroupLabel !== null);

  return (
    <tbody>
      {rows.flatMap((row) => {
        const elements = [
          <TableRowRenderer
            key={row.id}
            row={row}
            totalCols={totalCols}
            columnCount={columnCount}
            showSerialNumber={showSerialNumber}
            columns={columns}
          />,
        ];

        // After first section_header, inject grouped column sub-headers
        if (
          singleGroup &&
          row.rowType === "section_header" &&
          !columnLabelsRendered
        ) {
          columnLabelsRendered = true;
          elements.push(
            <tr key="col-labels">
              {showSerialNumber && (
                <td className="border border-slate-300 bg-white"></td>
              )}
              {/* Empty cells for ungrouped columns */}
              {ungroupedCols.map((col) => (
                <td
                  key={`empty-${col.id}`}
                  className="border border-slate-300 bg-white"
                ></td>
              ))}
              {/* Grouped column names */}
              {groupedCols.map((col) => (
                <td
                  key={col.id}
                  className={`bg-white px-3 py-2 font-semibold border border-slate-300 text-slate-700 text-xs text-${col.textAlign}`}
                >
                  {col.name}
                </td>
              ))}
            </tr>
          );
        }

        return elements;
      })}
    </tbody>
  );
}
