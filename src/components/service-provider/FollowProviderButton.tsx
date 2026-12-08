import { useState } from 'react'
import { Button } from '@/components/ui/button'

export default function FollowProviderButton() {
  const [isFollowing, setIsFollowing] = useState(false)

  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      aria-pressed={isFollowing}
      onClick={() => setIsFollowing((following) => !following)}
      className={`shrink-0 rounded-full px-5 ${isFollowing ? 'border-primary bg-primary/10 text-primary' : 'border-gray-400 text-gray-800'}`}
    >
      {isFollowing ? 'Following' : '+ Follow'}
    </Button>
  )
}
