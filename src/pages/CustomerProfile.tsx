import { useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { MapPin, MessageCircle, UserRound } from 'lucide-react'
import { useSelector } from 'react-redux'
import { toast } from 'sonner'
import Container from '@/components/global/Container'
import Error from '@/components/global/Error'
import Loading from '@/components/global/Loading'
import ProfileImage from '@/components/global/ProfileImage'
import { Button } from '@/components/ui/button'
import { useCreateConversation } from '@/hooks/useChats'
import { useUserPosts } from '@/hooks/usePosts'
import { useMyProfile, useUserProfile } from '@/hooks/useUsers'
import CustomerProfileForm from '@/components/form/CustomerProfileForm'
import AboutDialog from '@/components/profile/AboutDialog'
import type { Post } from '@/types/post.types'
import type { UserType } from '@/types/user.types'
import { currencyFormatter } from '@/utils/format'
import Lightbox from 'yet-another-react-lightbox'
import 'yet-another-react-lightbox/styles.css'

export default function CustomerProfile() {
  const { id: routeId } = useParams()
  const navigate = useNavigate()
  const { user_data: viewer, userType }: { user_data: { user_id: string } | null; userType: UserType } = useSelector((state: any) => state.userState)
  const id = routeId ?? viewer?.user_id
  const ownProfile = viewer?.user_id === id
  const { data: ownData, isLoading: ownProfileLoading } = useMyProfile()
  const { data: publicData, isLoading: publicProfileLoading } = useUserProfile({ id: ownProfile ? undefined : id })
  const { data, isLoading, isError, refetch } = useUserPosts({ id })
  const { mutate: createConversation, isPending } = useCreateConversation()
  const [previewIndex, setPreviewIndex] = useState<number | null>(null)
  const posts: Post[] = useMemo(
    () => data?.pages.flatMap((page) => page?.results ?? []) ?? [],
    [data],
  )
  const profilePost = posts.find((post) => post.user?.user_id === id) ?? posts[0]
  const customer = ownProfile ? ownData?.user : publicData?.user ?? profilePost?.user
  const photoSlides = [
    customer?.profile?.cover_photo?.image_url,
    customer?.profile?.avatar?.avatar,
  ].filter((src): src is string => Boolean(src)).map((src) => ({ src }))
  const hasCoverPhoto = Boolean(customer?.profile?.cover_photo?.image_url)
  const hasProfilePhoto = Boolean(customer?.profile?.avatar?.avatar)
  const name = customer?.profile?.display_name || `${customer?.first_name ?? ''} ${customer?.last_name ?? ''}`.trim() || 'Customer'
  const location = [customer?.profile?.city, customer?.profile?.state].filter(Boolean).join(', ')
  const hireRequests = useMemo(() => posts.filter((post) => post.post_type === 'JOB'), [posts])
  const profileLoading = isLoading || (ownProfile ? ownProfileLoading : publicProfileLoading)

  const messageCustomer = () => {
    if (!id) return
    createConversation({ participant_two_id: id }, {
      onSuccess: (conversation) => {
        if (!conversation?.conversation_id) return toast.error('Unable to open a conversation.')
        const basePath = userType === 'customer' ? '/customer' : '/professional'
        navigate(`${basePath}/messages/${conversation.conversation_id}`)
      },
      onError: (error) => toast.error(error.message),
    })
  }

  return (
    <div className="mx-auto max-w-3xl pb-10 lg:ml-17 max-[1023px]:min-[768px]:ml-17 pt-5">
      <Container>
        <Link to={ownProfile ? '/customer/home' : `/${userType ?? 'customer'}/network`} className="mb-4 inline-block text-sm font-medium text-primary hover:underline">← {ownProfile ? 'Back to home' : 'Back to network'}</Link>
        {profileLoading ? <div className="h-32"><Loading /></div> : isError && !ownProfile && !publicData ? (
          <Error text="Could not load this customer profile" buttonFunc={refetch} />
        ) : !customer ? (
          <div className="rounded-xl border bg-white p-8 text-center text-gray-600">
            <UserRound className="mx-auto mb-2 size-8 text-gray-400" />
            <p>This customer profile is not available yet.</p>
          </div>
        ) : (
          <div className="space-y-5 rounded-xl border border-gray-200 bg-white p-5 md:p-7">
            {customer.profile?.cover_photo?.image_url && (
              <button
                type="button"
                aria-label="View cover photo"
                onClick={() => setPreviewIndex(0)}
                className="-mx-5 -mt-5 block h-28 w-[calc(100%+2.5rem)] overflow-hidden rounded-t-xl bg-gray-100 focus-visible:outline-2 focus-visible:outline-primary md:-mx-7 md:-mt-7 md:h-36 md:w-[calc(100%+3.5rem)]"
              >
                <img
                  src={customer.profile.cover_photo.image_url}
                  alt="Customer cover"
                  className="size-full object-cover"
                />
              </button>
            )}
            <div className="flex items-center gap-4">
              <button
                type="button"
                aria-label="View profile picture"
                onClick={() => setPreviewIndex(hasCoverPhoto ? 1 : 0)}
                disabled={!hasProfilePhoto}
                className="shrink-0 rounded-full focus-visible:outline-2 focus-visible:outline-primary"
              >
                <ProfileImage noStatus size="size-16 md:size-18" avatar={customer.profile?.avatar?.avatar} />
              </button>
              <div className="min-w-0 flex-1">
                <h1 className="text-xl font-bold text-gray-950 md:text-2xl">{name}</h1>
                <span className="mt-1 inline-flex rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-800">Customer</span>
                {location && <p className="mt-1 flex items-center gap-1 text-gray-600"><MapPin className="size-4" />{location}</p>}
              </div>
            </div>

            <section className="relative space-y-2">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-lg font-semibold">About</h2>
                {ownProfile && <AboutDialog about={ownData?.overview ?? ''} interests={ownData?.interests ?? ''} section="About" />}
              </div>
              <p className="text-gray-600">{(ownProfile ? ownData?.overview : publicData?.overview) || 'This customer has not added an about section yet.'}</p>
            </section>

            <section className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-lg font-semibold">Interested in</h2>
                {ownProfile && <AboutDialog about={ownData?.overview ?? ''} interests={ownData?.interests ?? ''} section="Interests" />}
              </div>
              <p className="text-sm text-gray-500">{(ownProfile ? ownData?.interests : publicData?.interests) || 'No interests shared yet.'}</p>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg font-semibold">Active hire requests</h2>
              {hireRequests.length ? hireRequests.map((post) => (
                <article key={post.post_id} className="rounded-xl bg-gray-100 p-4">
                  <h3 className="font-semibold text-gray-950">{post.post_title || 'Hire request'}</h3>
                  {post.post_content && <p className="mt-1 text-sm text-gray-600">{post.post_content}</p>}
                  {post.amount && <p className="mt-1 text-sm text-gray-600">Budget: {currencyFormatter(Number(post.amount))}</p>}
                </article>
              )) : <p className="text-sm text-gray-500">No hire requests to show.</p>}
            </section>

            <div className="grid grid-cols-2 gap-3 border-y py-4 text-center">
              <div><p className="font-semibold">—</p><p className="text-sm text-gray-500">Followers</p></div>
              <div><p className="font-semibold">—</p><p className="text-sm text-gray-500">Following</p></div>
            </div>

            <section className="space-y-3">
              <h2 className="text-lg font-semibold">Recent posts</h2>
              {posts.length ? posts.slice(0, 3).map((post) => (
                <article key={post.post_id} className="rounded-lg border border-gray-100 p-3">
                  <p className="line-clamp-3 text-sm text-gray-700">{post.post_content || post.post_title}</p>
                </article>
              )) : <p className="text-sm text-gray-500">No recent posts to show.</p>}
            </section>

            {ownProfile ? (
              <details className="rounded-lg border border-gray-200 p-4">
                <summary className="cursor-pointer font-semibold text-primary">Edit personal details</summary>
                <div className="mt-4"><CustomerProfileForm /></div>
              </details>
            ) : <div className="flex gap-3 pt-2">
              <Button type="button" disabled className="flex-1">+ Follow</Button>
              <Button type="button" variant="outline" className="flex-1" onClick={messageCustomer} disabled={isPending}>
                <MessageCircle className="mr-2 size-4" />Message
              </Button>
            </div>}
          </div>
        )}
      </Container>
      <Lightbox
        open={previewIndex !== null}
        close={() => setPreviewIndex(null)}
        index={previewIndex ?? 0}
        slides={photoSlides}
      />
    </div>
  )
}
