import { ArrowRight, ImageIcon } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import type { ServiceCategory } from '@/data/staticServices'

export default function ServiceCategoryCard({
  id,
  name,
  image,
  roles,
  variant = 'row',
}: ServiceCategory & { variant?: 'row' | 'tile' }) {
  const [imgError, setImgError] = useState(false)

  if (variant === 'tile') {
    return (
      <Link
        to={`/customer/services/available-services/${id}`}
        className="group flex h-full flex-col overflow-hidden rounded-xl border border-gray-200 bg-white p-2.5 shadow-sm transition hover:border-primary/40 hover:shadow-md sm:p-3"
      >
        <div className="h-24 w-full shrink-0 overflow-hidden rounded-lg bg-gray-100 sm:h-28">
          {image && !imgError ? (
            <img src={image} alt="" className="size-full object-cover" loading="lazy" onError={() => setImgError(true)} />
          ) : (
            <div className="flex size-full items-center justify-center"><ImageIcon className="size-7 text-gray-300" /></div>
          )}
        </div>
        <div className="mt-2.5 flex flex-1 flex-col justify-between gap-2">
          <h3 className="text-sm font-semibold capitalize leading-snug text-gray-900 group-hover:text-primary sm:text-base">
            {name}
          </h3>
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs text-gray-500">
              {roles.length} {roles.length === 1 ? 'category' : 'categories'}
            </p>
            <ArrowRight className="size-4 shrink-0 text-primary" />
          </div>
        </div>
      </Link>
    )
  }

  return (
    <Link
      to={`/customer/services/available-services/${id}`}
      className="group relative grid h-full min-h-[112px] grid-cols-[56px_minmax(0,1fr)] items-center gap-2 rounded-xl border border-gray-200 bg-white p-2.5 pr-8 shadow-sm transition hover:border-primary/40 hover:shadow-md sm:grid-cols-[68px_minmax(0,1fr)] sm:gap-3 sm:p-3 sm:pr-9"
    >
      <div className="size-14 shrink-0 overflow-hidden rounded-lg bg-gray-100 sm:size-[68px]">
        {image && !imgError ? (
          <img src={image} alt="" className="size-full object-cover" loading="lazy" onError={() => setImgError(true)} />
        ) : (
          <div className="flex size-full items-center justify-center"><ImageIcon className="size-7 text-gray-300" /></div>
        )}
      </div>
      <div className="min-w-0 flex-1">
        <h3 className="line-clamp-3 break-words text-sm font-semibold capitalize leading-5 text-gray-900 group-hover:text-primary sm:text-base">{name}</h3>
        <p className="mt-1 text-xs text-gray-500">{roles.length} {roles.length === 1 ? 'category' : 'categories'}</p>
      </div>
      <ArrowRight className="absolute right-2 top-1/2 size-4 -translate-y-1/2 text-primary sm:right-3" />
    </Link>
  )
}
