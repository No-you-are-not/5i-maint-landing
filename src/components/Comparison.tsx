const rows = [
  { label: "Work order tracking", without: "Spreadsheets & emails", with: "Kanban boards & live status" },
  { label: "Asset history", without: "Paper folders or nothing", with: "Full digital timeline per asset" },
  { label: "Preventive scheduling", without: "Calendar reminders", with: "Automated recurring tasks" },
  { label: "Team communication", without: "Phone calls & sticky notes", with: "In-app assignments & notifications" },
  { label: "Reporting", without: "Manual data entry", with: "One-click PDF & Excel exports" },
  { label: "Mobile access", without: "Not available", with: "iOS & Android apps with QR scanning" },
];

export default function Comparison() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-4xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-primary">
            The difference
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-dark sm:text-4xl">
            Before and after Maintenance
          </h2>
        </div>

        <div className="mt-12 overflow-hidden rounded-xl border border-light-border">
          {/* Header */}
          <div className="grid grid-cols-3 bg-dark text-white text-sm font-semibold">
            <div className="px-5 py-3" />
            <div className="px-5 py-3 text-center text-alert/90">Without Maintenance</div>
            <div className="px-5 py-3 text-center text-primary-btn">With Maintenance</div>
          </div>

          {/* Rows */}
          {rows.map((row, i) => (
            <div
              key={row.label}
              className={`grid grid-cols-3 text-sm ${
                i % 2 === 0 ? "bg-white" : "bg-light-bg/40"
              }`}
            >
              <div className="px-5 py-4 font-medium text-dark">
                {row.label}
              </div>
              <div className="flex items-center justify-center gap-2 px-5 py-4 text-center text-dark/50">
                <svg className="h-4 w-4 shrink-0 text-alert/60" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
                <span>{row.without}</span>
              </div>
              <div className="flex items-center justify-center gap-2 px-5 py-4 text-center text-dark/80">
                <svg className="h-4 w-4 shrink-0 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                <span>{row.without === "Not available" ? row.with : row.with}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
