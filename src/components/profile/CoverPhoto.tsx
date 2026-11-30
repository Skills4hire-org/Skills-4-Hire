import CoverPhotoDialog from './CoverPhotoDialog'
import { compressCloudinaryUrl } from '@/utils/imageTransform'

export default function CoverPhoto({ cover_photo }: { cover_photo?: string }) {
  return (
    <div className="relative">
      <div
        className="relative h-[14vh] min-h-24 max-h-40 w-full bg-cover bg-center bg-gray-200 md:h-[19vh] md:max-h-52"
        style={{
          backgroundImage: `url(${compressCloudinaryUrl(cover_photo, 1200)})`,
        }}
      >
        <div className="absolute inset-0 bg-slate-950/35" aria-hidden="true" />
      </div>
      <CoverPhotoDialog cover_photo={cover_photo} />
    </div>
  )
}
