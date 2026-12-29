import { ArrowRight, Briefcase } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function HireNowButton({
  to,
  className = '',
}: {
  to: string
  className?: string
}) {
  return (
    <Link
      to={to}
      className={`inline-flex shrink-0 items-center justify-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-primary/90 md:text-sm ${className}`}
    >
      <Briefcase className="size-3.5" />
      Hire now
      <ArrowRight className="size-3.5" />
    </Link>
  )
}
