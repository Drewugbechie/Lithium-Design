/* eslint-disable @next/next/no-img-element -- a 5 KB SVG; next/image adds nothing here */

/** The Lithium Design mark: an L built from stacked layers. Decorative wherever the name is also written. */
export function LogoMark({ size = 28, className }: { size?: number; className?: string }) {
  return <img src="/brand/lithium-mark.svg" width={size} height={size} alt="" className={['logo-mark', className].filter(Boolean).join(' ')} />
}

/**
 * Mark and wordmark. "UI" is set in the softer brand grey, as in the logo artwork (logotypes are exempt
 * from WCAG text contrast). The text is hidden from screen readers: wrap the logo in a labelled link instead.
 */
export function Logo({ size = 28 }: { size?: number }) {
  return (
    <span className="logo">
      <LogoMark size={size} />
      <span className="logo-word" aria-hidden="true">Lithium<span className="logo-ui">UI</span></span>
    </span>
  )
}
