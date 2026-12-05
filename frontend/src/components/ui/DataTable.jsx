// columns: [{ key, header, render?, align? }]
export default function DataTable({ columns, rows, rowKey = "id", caption, className = "" }) {
  return (
    <div className={`overflow-x-auto ${className}`}>
      <table className="w-full border-collapse text-left text-xs">
        {caption && <caption className="sr-only">{caption}</caption>}
        <thead>
          <tr className="border-b border-sky-100 font-semibold uppercase tracking-wider text-slate-500">
            {columns.map((col) => (
              <th key={col.key} scope="col" className={`whitespace-nowrap px-4 py-3 ${col.align === "right" ? "text-right" : ""}`}>
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-sky-100/60 text-slate-700">
          {rows.map((row, i) => (
            <tr key={row[rowKey]} className="transition hover:bg-sky-50/50">
              {columns.map((col) => (
                <td key={col.key} className={`px-4 py-3.5 ${col.align === "right" ? "text-right" : ""}`}>
                  {col.render ? col.render(row, i) : row[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
