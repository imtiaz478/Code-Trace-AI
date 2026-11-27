function StatsCard({ title, value, description, icon: Icon }) {
  return (
    <div className="h-full bg-[#111114] border border-white/10 rounded-xl p-5 flex flex-col justify-between hover:border-white/20 transition-colors">
      <div className="flex items-start justify-between gap-3 mb-4">
        <p className="text-sm font-medium text-zinc-400 leading-snug">
          {title}
        </p>

        <div className="bg-orange-500/10 text-orange-400 p-2 rounded-lg shrink-0">
          <Icon size={19} />
        </div>
      </div>

      <div>
        <h3 className="text-3xl font-bold tracking-tight text-white mb-1.5">
          {value}
        </h3>
        <p className="text-xs text-zinc-500">{description}</p>
      </div>
    </div>
  );
}

export default StatsCard;