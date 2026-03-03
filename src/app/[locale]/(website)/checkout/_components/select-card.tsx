export default function SelectCard({
  selected,
  onClick,
  children,
}: {
  selected: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full text-start p-4 rounded-xl border-2 flex items-center gap-3 transition-all duration-200 cursor-pointer ${
        selected
          ? "border-[var(--main-color)] bg-[var(--main-more-light-color)]"
          : "border-neutral-100 bg-neutral-50 hover:border-neutral-300 hover:bg-white"
      }`}
    >
      <div
        className={`shrink-0 w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
          selected ? "border-[var(--main-color)]" : "border-neutral-300"
        }`}
      >
        {selected && (
          <div
            className="w-2 h-2 rounded-full"
            style={{ background: "var(--main-color)" }}
          />
        )}
      </div>
      {children}
    </button>
  );
}
