import { useId, type ReactNode } from 'react'

export type AuthTemplateProps = {
  bannerSrc: string
  bannerAlt: string
  title: string
  subtitle: string
  children: ReactNode
  socialSection?: ReactNode
  footer?: ReactNode
}

export function AuthTemplate({
  bannerSrc,
  bannerAlt,
  title,
  subtitle,
  children,
  socialSection,
  footer,
}: AuthTemplateProps) {
  const headingId = useId()

  return (
    <main className="flex min-h-screen items-center justify-center bg-canvas px-4 py-8">
      <div className="grid w-full max-w-[996px] grid-cols-1 items-center gap-8 rounded-[32px] bg-surface p-6 sm:p-10 md:grid-cols-[minmax(0,407px)_1fr] lg:gap-14 lg:px-14 lg:py-14">
        <aside className="flex justify-center">
          <img
            src={bannerSrc}
            alt={bannerAlt}
            className="h-auto w-full max-w-[407px] object-cover"
          />
        </aside>

        <section aria-labelledby={headingId} className="flex flex-col">
          <header className="flex flex-col gap-3">
            <h1
              id={headingId}
              className="text-[31px] leading-tight font-semibold text-ink"
            >
              {title}
            </h1>
            <p className="text-[22px] leading-snug font-normal text-ink">{subtitle}</p>
          </header>

          <div className="mt-8">{children}</div>

          {socialSection ? <div className="mt-8">{socialSection}</div> : null}

          {footer ? <footer className="mt-8">{footer}</footer> : null}
        </section>
      </div>
    </main>
  )
}
