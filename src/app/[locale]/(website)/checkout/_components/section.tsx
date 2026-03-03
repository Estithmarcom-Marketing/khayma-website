export default function Section({
  icon,
  title,
  step,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  step: number;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-white border border-neutral-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300">
      <div className="flex items-center gap-3 mb-6">
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-xs font-bold shrink-0"
          style={{ background: "var(--main-color)" }}
        >
          {step}
        </div>
        <div className="flex items-center gap-2 text-neutral-400">
          {icon}
          <span className="text-xs font-bold tracking-widest uppercase text-neutral-500">
            {title}
          </span>
        </div>
      </div>
      {children}
    </div>
  );
}
