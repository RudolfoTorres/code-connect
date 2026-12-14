export type TextDividerProps = {
  text: string
  className?: string
}

export function TextDivider({ text, className = '' }: TextDividerProps) {
  return (
    <div className={`flex w-full items-center gap-4 ${className}`.trim()}>
      <span aria-hidden="true" className="h-px flex-1 bg-ink-subtle/70" />
      <span className="shrink-0 text-[15px] text-ink">{text}</span>
      <span aria-hidden="true" className="h-px flex-1 bg-ink-subtle/70" />
    </div>
  )
}
