export default function Table({ headers, children }) {
  return (
    <div className="overflow-x-auto bg-white shadow-sm rounded-xl">
      <table className="min-w-full text-left border-collapse">
        <thead className="bg-green-700 text-white">
          <tr>
            {headers.map((header) => (
              <th key={header} className="px-6 py-3 text-sm font-semibold">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}
