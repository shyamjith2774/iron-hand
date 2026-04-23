export default function SectionTag({ children }) {
  return (
    <div className="flex items-center gap-3 mb-3">
      <span className="w-7 h-0.5 bg-red inline-block" />
      <span className="font-condensed font-bold text-xs tracking-[0.35em] uppercase text-red">
        {children}
      </span>
    </div>
  )
}
