function StatCard({ title, value, description, icon: Icon, color }) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-teal-200 hover:shadow-lg">

      {/* Decorative Background */}
      <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-slate-50 transition-colors duration-300 group-hover:bg-teal-50" />

      {/* Card Header */}
      <div className="relative flex items-center justify-between gap-3">

        <p className="text-sm font-semibold text-slate-600">
          {title}
        </p>

        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110 ${color}`}
        >
          <Icon size={23} strokeWidth={1.8} />
        </div>

      </div>

      {/* Statistics Value */}
      <h3 className="relative mt-5 text-4xl font-bold tracking-tight text-slate-900">
        {value}
      </h3>

      {/* Description */}
      <p className="relative mt-3 text-xs leading-5 text-slate-500">
        {description}
      </p>

    </div>
  )
}

export default StatCard