import type { SVGProps } from 'react'

export type IconProps = SVGProps<SVGSVGElement> & { size?: number }

function Icon({ size = 16, children, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" {...props}>
      {children}
    </svg>
  )
}

export const CheckIcon = (props: IconProps) => <Icon {...props}><path d="M5 12.5l4.5 4.5L19 7" /></Icon>
export const CloseIcon = (props: IconProps) => <Icon {...props}><path d="M6 6l12 12M18 6L6 18" /></Icon>
export const InfoIcon = (props: IconProps) => <Icon {...props}><circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 8h.01" /></Icon>
export const WarningIcon = (props: IconProps) => <Icon {...props}><path d="M12 4l9 16H3z" /><path d="M12 10v4M12 17h.01" /></Icon>
export const ErrorIcon = (props: IconProps) => <Icon {...props}><circle cx="12" cy="12" r="9" /><path d="M15 9l-6 6M9 9l6 6" /></Icon>
export const SuccessIcon = (props: IconProps) => <Icon {...props}><circle cx="12" cy="12" r="9" /><path d="M8 12.5l2.7 2.7L16 10" /></Icon>
export const RefreshIcon = (props: IconProps) => <Icon {...props}><path d="M20 11a8 8 0 1 0-2.3 5.7" /><path d="M20 4v7h-7" /></Icon>
export const ChevronDownIcon = (props: IconProps) => <Icon {...props}><path d="M6 9l6 6 6-6" /></Icon>
export const ChevronRightIcon = (props: IconProps) => <Icon {...props}><path d="M9 6l6 6-6 6" /></Icon>
export const SearchIcon = (props: IconProps) => <Icon {...props}><circle cx="11" cy="11" r="6.5" /><path d="M20 20l-4.2-4.2" /></Icon>
export const MoreIcon = (props: IconProps) => <Icon {...props}><circle cx="5" cy="12" r="1.2" /><circle cx="12" cy="12" r="1.2" /><circle cx="19" cy="12" r="1.2" /></Icon>
export const SortIcon = (props: IconProps) => <Icon {...props}><path d="M8 9l4-4 4 4M8 15l4 4 4-4" /></Icon>
export const ArrowDownIcon = (props: IconProps) => <Icon {...props}><path d="M12 5v14M6 13l6 6 6-6" /></Icon>
export const ArrowUpIcon = (props: IconProps) => <Icon {...props}><path d="M12 19V5M6 11l6-6 6 6" /></Icon>
export const ChevronUpIcon = (props: IconProps) => <Icon {...props}><path d="M6 15l6-6 6 6" /></Icon>
export const ChevronLeftIcon = (props: IconProps) => <Icon {...props}><path d="M15 6l-6 6 6 6" /></Icon>
export const MinusIcon = (props: IconProps) => <Icon {...props}><path d="M5 12h14" /></Icon>
export const PlusIcon = (props: IconProps) => <Icon {...props}><path d="M12 5v14M5 12h14" /></Icon>
export const CalendarIcon = (props: IconProps) => <Icon {...props}><rect x="4" y="5" width="16" height="15" rx="2" /><path d="M4 10h16M9 3v4M15 3v4" /></Icon>
export const UploadIcon = (props: IconProps) => <Icon {...props}><path d="M12 16V4M7 9l5-5 5 5" /><path d="M5 15v4h14v-4" /></Icon>
export const FileIcon = (props: IconProps) => <Icon {...props}><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" /><path d="M14 3v5h5" /></Icon>
export const TrashIcon = (props: IconProps) => <Icon {...props}><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3" /></Icon>
export const SparkleIcon = (props: IconProps) => <Icon {...props}><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" /><path d="M19 15l.7 1.8 1.8.7-1.8.7L19 20l-.7-1.8-1.8-.7 1.8-.7z" /></Icon>
export const ArrowRightIcon = (props: IconProps) => <Icon {...props}><path d="M5 12h14M13 6l6 6-6 6" /></Icon>
export const ExternalIcon = (props: IconProps) => <Icon {...props}><path d="M14 4h6v6M20 4l-9 9" /><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" /></Icon>
export const HomeIcon = (props: IconProps) => <Icon {...props}><path d="M4 11l8-7 8 7v9H4z" /><path d="M10 20v-5h4v5" /></Icon>
export const GridIcon = (props: IconProps) => <Icon {...props}><rect x="4" y="4" width="7" height="7" rx="1.5" /><rect x="13" y="4" width="7" height="7" rx="1.5" /><rect x="4" y="13" width="7" height="7" rx="1.5" /><rect x="13" y="13" width="7" height="7" rx="1.5" /></Icon>
export const MegaphoneIcon = (props: IconProps) => <Icon {...props}><path d="M4 10v4l11 4V6z" /><path d="M15 9a3 3 0 0 1 0 6M7 15l1 5h3l-1-4" /></Icon>
export const UsersIcon = (props: IconProps) => <Icon {...props}><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20a6.5 6.5 0 0 1 13 0" /><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 3.5 6" /></Icon>
export const BellIcon = (props: IconProps) => <Icon {...props}><path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z" /><path d="M10 20a2 2 0 0 0 4 0" /></Icon>
export const LockIcon = (props: IconProps) => <Icon {...props}><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></Icon>
export const MessageIcon = (props: IconProps) => <Icon {...props}><path d="M4 5h16v11H9l-5 4z" /></Icon>
export const CompassIcon = (props: IconProps) => <Icon {...props}><circle cx="12" cy="12" r="9" /><path d="M15.5 8.5l-2 5-5 2 2-5z" /></Icon>
export const SettingsIcon = (props: IconProps) => <Icon {...props}><circle cx="12" cy="12" r="3" /><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1" /></Icon>
export const DownloadIcon = (props: IconProps) => <Icon {...props}><path d="M12 4v11M7 10l5 5 5-5" /><path d="M5 19h14" /></Icon>
export const QuestionIcon = (props: IconProps) => <Icon {...props}><circle cx="12" cy="12" r="9" /><path d="M9.8 9.8a2.3 2.3 0 1 1 3.2 2.1c-.6.3-1 .8-1 1.5v.3M12 16.8h.01" /></Icon>

/** Filled status glyphs used inside chips: a disc or shape with a knocked-out mark. */
export function StatusGlyph({ status, size = 16 }: { status: 'success' | 'info' | 'danger' | 'warning' | 'unknown'; size?: number }) {
  const mark = {
    success: <path d="M8.6 12.2l2.3 2.3 4.6-4.7" />,
    info: <><path d="M15.6 10.4a4 4 0 1 0-.9 4.4" /><path d="M15.9 7.4v3.2h-3.2" /></>,
    danger: <path d="M9.4 9.4l5.2 5.2M14.6 9.4l-5.2 5.2" />,
    warning: <path d="M12 9v4.6M12 17h.01" />,
    unknown: <path d="M9.8 9.8a2.3 2.3 0 1 1 3.2 2.1c-.6.3-1 .8-1 1.5v.3M12 16.8h.01" />,
  }[status]
  const shape = status === 'success'
    ? <path className="li-glyph-shape" d="M12 2.2l2.4 1.7 2.9-.1 1 2.8 2.4 1.7-.8 2.8.8 2.8-2.4 1.7-1 2.8-2.9-.1L12 21.8l-2.4-1.7-2.9.1-1-2.8-2.4-1.7.8-2.8-.8-2.8 2.4-1.7 1-2.8 2.9.1z" />
    : status === 'warning'
      ? <path className="li-glyph-shape" d="M12 3c.7 0 1.3.4 1.7 1l8 13.9c.7 1.3-.2 2.9-1.7 2.9H4c-1.5 0-2.4-1.6-1.7-2.9l8-13.9c.4-.6 1-1 1.7-1z" />
      : <circle className="li-glyph-shape" cx="12" cy="12" r="10" />
  return (
    <svg className="li-glyph" width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      {shape}
      <g className="li-glyph-mark" fill="none" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">{mark}</g>
    </svg>
  )
}

export function SpinnerGlyph({ size = 16 }: { size?: number }) {
  return (
    <svg className="li-spinner-glyph" width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity={0.25} strokeWidth={2.5} />
      <path d="M12 3a9 9 0 0 1 9 9" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" />
    </svg>
  )
}
