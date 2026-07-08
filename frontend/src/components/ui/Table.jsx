import React from 'react';

export default function Table({
  headers,
  rows,
  className = '',
  emptyMessage = "No records available"
}) {
  return (
    <div className={`w-full overflow-x-auto rounded-xl border border-white/5 bg-obsidian-surface/30 backdrop-blur-md ${className}`}>
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-white/5 bg-white/2">
            {headers.map((h, i) => (
              <th key={i} className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-gray-400 font-primary">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-white/5">
          {rows.length === 0 ? (
            <tr>
              <td colSpan={headers.length} className="px-5 py-8 text-center text-sm text-gray-400 font-medium font-primary">
                {emptyMessage}
              </td>
            </tr>
          ) : (
            rows.map((row, rIndex) => (
              <tr key={rIndex} className="hover:bg-white/2 transition-colors duration-150">
                {row.map((cell, cIndex) => (
                  <td key={cIndex} className="px-5 py-4 text-sm text-gray-300 font-medium font-primary">
                    {cell}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
