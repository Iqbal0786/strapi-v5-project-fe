import { TableColumn } from "@/types/comparison-table";

interface TableHeaderProps {
  showSerialNumber: boolean;
  serialNumberLabel: string;
  columns: TableColumn[];
  groups: { label: string | null; cols: TableColumn[] }[];
  hasGroupHeaders: boolean;
  singleGroup: boolean;
}

const thBase =
  "bg-white px-3 py-2.5 font-semibold border border-slate-300 text-slate-700 text-xs";

export function TableHeader({
  showSerialNumber,
  serialNumberLabel,
  columns,
  groups,
  hasGroupHeaders,
  singleGroup,
}: TableHeaderProps) {
  const groupedCols = columns.filter((c) => c.columnGroupLabel !== null);
  const groupLabel = groupedCols[0]?.columnGroupLabel || "";
  const needsTwoRows = hasGroupHeaders;

  return (
    <thead>
      {/* ─── Single group: ungrouped cols + group label (colspan) ─── */}
      {singleGroup && (
        <tr>
          {showSerialNumber && (
            <th className={`${thBase} text-center w-[50px]`}>
              {serialNumberLabel}
            </th>
          )}
          {/* Render groups in array order */}
          {groups.map((group, i) =>
            group.label === null ? (
              group.cols.map((col) => (
                <th
                  key={col.id}
                  className={`${thBase} text-${col.textAlign}`}
                >
                  {col.name}
                </th>
              ))
            ) : (
              <th
                key={i}
                colSpan={group.cols.length}
                className={`${thBase} text-center`}
              >
                {groupLabel}
              </th>
            )
          )}
        </tr>
      )}

      {/* ─── Multi group: 2-row header ─── */}
      {needsTwoRows && !singleGroup && (
        <>
          <tr>
            {showSerialNumber && (
              <th rowSpan={2} className={`${thBase} text-center w-[50px]`}>
                {serialNumberLabel}
              </th>
            )}
            {/* Iterate groups in order — ungrouped get rowSpan=2 with name, grouped get colspan */}
            {groups.map((group, i) =>
              group.label === null ? (
                group.cols.map((col) => (
                  <th
                    key={col.id}
                    rowSpan={2}
                    className={`${thBase} text-${col.textAlign}`}
                  >
                    {col.name}
                  </th>
                ))
              ) : (
                <th
                  key={`group-${i}`}
                  colSpan={group.cols.length}
                  className={`${thBase} text-center`}
                >
                  {group.label}
                </th>
              )
            )}
          </tr>
          <tr>
            {/* Only render sub-headers for grouped columns */}
            {groupedCols.map((col) => (
              <th key={col.id} className={`${thBase} text-${col.textAlign}`}>
                {col.name}
              </th>
            ))}
          </tr>
        </>
      )}

      {/* ─── No group: simple single row ─── */}
      {!hasGroupHeaders && (
        <tr>
          {showSerialNumber && (
            <th className={`${thBase} text-center w-[50px]`}>
              {serialNumberLabel}
            </th>
          )}
          {columns.map((col) => (
            <th key={col.id} className={`${thBase} text-${col.textAlign}`}>
              {col.name}
            </th>
          ))}
        </tr>
      )}
    </thead>
  );
}
