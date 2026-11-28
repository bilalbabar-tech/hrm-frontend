const TableShell = ({ headers, children }) => {
    return (
        <div className="overflow-x-auto rounded-sm border border-white/[0.07]">
            <table className="w-full min-w-[760px] text-left text-sm">
                <thead className="bg-white/[0.045] text-[11px] uppercase tracking-wider text-[#8EABC4]">
                    <tr>
                        {headers.map((header) => (
                            <th key={header} className="px-4 py-3 font-semibold">
                                {header}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.07]">{children}</tbody>
            </table>
        </div>
    );
}

export default TableShell