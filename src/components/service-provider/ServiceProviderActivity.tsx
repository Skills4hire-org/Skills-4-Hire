import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import PostCard from '../home/PostCard'
import type { Post } from '@/types/post.types'
import { useSelector } from 'react-redux'
import type { UserType } from '@/types/user.types'

export default function ServiceProviderActivity({
  posts,
  user_id,
}: {
  posts: Post[]
  user_id: string | undefined
}) {
  const { userType }: { userType: UserType } = useSelector(
    (state: any) => state.userState,
  )

  return (
    <section className="space-y-3">
      <h2 className="font-semibold text-lg md:text-xl">Activity</h2>
      <PostCard
        {...posts[0]}
        queryKey={['user-posts', user_id].filter(
          (key): key is string => Boolean(key),
        )}
      />
      {posts.length > 1 && (
        <Link
          to={`/${userType}/professionals/${user_id}/activity`}
          className="flex items-center justify-center gap-2 border-t py-2 text-base font-medium hover:bg-gray-100 md:text-lg"
        >
          Show all posts
          <ArrowRight strokeWidth={3} className="size-4" />
        </Link>
      )}
    </section>
  )
}
