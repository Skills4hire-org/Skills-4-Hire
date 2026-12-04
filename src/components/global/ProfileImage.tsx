import { User } from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar'
import placeholder from '../../assets/images/profile.jpg'
import { compressCloudinaryUrl } from '@/utils/imageTransform'

export default function ProfileImage({
  size,
  avatar,
}: {
  noStatus?: boolean
  size?: string
  avatar?: string
  is_active?: boolean
}) {
  return (
    <div className="relative w-max cursor-pointer">
      <Avatar className={`${size ? size : 'size-12'}`}>
        <AvatarImage src={compressCloudinaryUrl(avatar, 200) || placeholder} />
        <AvatarFallback className="w-full">
          <User className="w-4 h-4" />
        </AvatarFallback>
      </Avatar>
    </div>
  )
}
