import { TableColumn, TableRow } from "@/types/comparison-table";
import { IconCell } from "./IconCell";
import { LabelContent } from "./LabelContent";

interface TableRowRendererProps {
  row: TableRow;
  totalCols: number;
  columnCount: number;
  showSerialNumber: boolean;
  columns: TableColumn[];
}

export function TableRowRenderer({
  row,
  totalCols,
  columnCount,
  showSerialNumber,
  columns,
}: TableRowRendererProps) {
  const alignClass =
    row.textAlign === "start"
      ? "text-left"
      : row.textAlign === "end"
        ? "text-right"
        : "text-center";

  switch (row.rowType) {
    case "section_header":
      return (
        <tr>
          <td
            colSpan={totalCols}
            className={`bg-gray-100 font-semibold text-sm text-slate-700 px-3 py-2.5 border border-slate-300 ${alignClass}`}
          >
            {row.label}
          </td>
        </tr>
      );

    case "sub_header":
      return (
        <tr>
          {showSerialNumber && (
            <td className="text-center font-semibold text-slate-500 border border-slate-300 px-3 py-2 text-xs">
              {row.serialNumber}
            </td>
          )}
          <td
            colSpan={columnCount}
            className={`bg-gray-50 font-semibold text-slate-600 text-sm px-3 py-2 border border-slate-300 ${alignClass}`}
          >
            {row.label}
          </td>
        </tr>
      );

    case "data":
      return (
        <tr className={row.isHighlighted ? "bg-blue-50 font-bold" : "bg-white"}>
          {showSerialNumber && (
            <td className="text-center text-slate-500 border border-slate-300 px-3 py-2 text-xs">
              {row.serialNumber}
            </td>
          )}
          {row.cells?.map((cell, index) => {
            const col = columns[index];
            const cellAlign = col?.textAlign || "center";
            const isValueCol = cellAlign !== "start";
            return (
              <td
                key={cell.id}
                className={`border border-slate-300 px-3 py-2 text-xs text-slate-700 text-${cellAlign}`}
              >
                {row.cellType === "icon" && isValueCol ? (
                  <IconCell value={cell.value} />
                ) : cellAlign === "start" ? (
                  <LabelContent text={cell.value} />
                ) : (
                  cell.value
                )}
              </td>
            );
          })}
        </tr>
      );

    case "note":
      return (
        <tr>
          {showSerialNumber && (
            <td className="border border-slate-300 bg-white"></td>
          )}
          <td
            colSpan={columnCount}
            className={`bg-white italic text-orange-500 text-xs leading-relaxed px-3 py-2 border border-slate-300 ${alignClass}`}
          >
            {row.noteContent}
          </td>
        </tr>
      );

    case "sub_table":
      return (
        <tr>
          {showSerialNumber && (
            <td className="border border-slate-300 bg-white"></td>
          )}
          <td
            colSpan={columnCount}
            className="bg-white px-4 py-3 border border-slate-300"
          >
            {row.subTableLabel && (
              <p className="font-semibold text-slate-700 mb-2 text-sm">
                {row.subTableLabel}
              </p>
            )}
            <table className="border-collapse text-xs border border-slate-300">
              <thead>
                <tr>
                  {row.subTableHeaders?.map((h) => (
                    <th
                      key={h.id}
                      className="bg-white text-slate-700 px-3 py-2 font-bold text-left border border-slate-300"
                    >
                      {h.value}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {row.subTableRows?.map((sr) => (
                  <tr key={sr.id}>
                    {sr.cells.map((c) => (
                      <td
                        key={c.id}
                        className="px-3 py-1.5 border border-slate-300 text-slate-600"
                      >
                        {c.value}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </td>
        </tr>
      );

    default:
      return null;
  }
}
