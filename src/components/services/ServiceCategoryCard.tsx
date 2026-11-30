import { ArrowRight, ImageIcon } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import type { ServiceCategory } from '@/data/staticServices'

export default function ServiceCategoryCard({ id, name, image, roles }: ServiceCategory) {
  const [imgError, setImgError] = useState(false)
  return (
    <Link
      to={`/customer/services/available-services/${id}`}
      className="group flex h-full min-h-[112px] items-center gap-3 rounded-xl border border-gray-200 bg-white p-3 shadow-sm transition hover:border-primary/40 hover:shadow-md"
    >
      <div className="size-[76px] shrink-0 overflow-hidden rounded-lg bg-gray-100">
        {image && !imgError ? (
          <img src={image} alt="" className="size-full object-cover" loading="lazy" onError={() => setImgError(true)} />
        ) : (
          <div className="flex size-full items-center justify-center"><ImageIcon className="size-7 text-gray-300" /></div>
        )}
      </div>
      <div className="min-w-0 flex-1">
        <h3 className="line-clamp-2 font-semibold capitalize text-gray-900 group-hover:text-primary">{name}</h3>
        <p className="mt-1 text-xs text-gray-500">{roles.length} {roles.length === 1 ? 'category' : 'categories'}</p>
      </div>
      <ArrowRight className="size-4 shrink-0 text-primary" />
    </Link>
  )
}
