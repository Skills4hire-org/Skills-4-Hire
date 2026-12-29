import Container from '@/components/global/Container'
import Error from '@/components/global/Error'
import Loading from '@/components/global/Loading'
import HeaderWithBackNavigation from '@/components/header/HeaderWithBackNavigation'
import ServiceProviderActivity from '@/components/service-provider/ServiceProviderActivity'
import ServiceProviderOverview from '@/components/service-provider/ServiceProviderOverview'
import ServiceProviderServices from '@/components/service-provider/ServiceProviderServices'
import ServiceProviderTab from '@/components/service-provider/ServiceProviderTab'
import { Button } from '@/components/ui/button'
import { useCreateConversation } from '@/hooks/useChats'
import { useAllProviders, useProfileDetails } from '@/hooks/useUsers'
import type { Profile, Provider } from '@/types/user.types'
import type { UserType } from '@/utils/types'
import { useSelector } from 'react-redux'
import { useMemo } from 'react'
import { toast } from 'sonner'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useFavourites } from '@/hooks/useFavourites'
import NetworkProfessionalCard from '@/components/service-provider/NetworkProfessionalCard'
import { Briefcase } from 'lucide-react'

export default function ServiceProviderProfile() {
  const { id } = useParams()
  const { data, isLoading, isError, refetch } = useProfileDetails({ id })
  const profile: Profile | undefined = data

  const { userType, user_data }: { userType: UserType; user_data: { user_id?: string } | null } = useSelector(
    (state: any) => state.userState,
  )
  const { data: providerData } = useAllProviders({
    enabled: userType === 'customer',
  })
  const { data: favoritesData } = useFavourites({
    enabled: userType === 'customer',
  })
  const providers: Provider[] = useMemo(() => {
    const suggestions: Provider[] = providerData?.pages
      .flatMap((page) => page?.data?.results ?? page?.results ?? [])
      .filter((provider) => provider.provider_id !== id && provider.user?.user_id !== user_data?.user_id) ?? []
    const shuffled = [...new Map(suggestions.map((provider) => [provider.provider_id, provider])).values()]
    for (let index = shuffled.length - 1; index > 0; index -= 1) {
      const randomIndex = Math.floor(Math.random() * (index + 1))
      const current = shuffled[index]
      shuffled[index] = shuffled[randomIndex]
      shuffled[randomIndex] = current
    }
    return shuffled.slice(0, 3)
  }, [providerData, id, user_data?.user_id])
  const favorites = favoritesData?.pages.flatMap(
    (page) => page?.data?.results ?? page?.results ?? [],
  ) ?? []
  const favoriteProviders = favorites.flatMap(
    (favorite) => favorite?.providers ?? [],
  )
  const favoriteProviderIDs = favoriteProviders.map(
    (provider) => provider.provider_id,
  )
  const favoriteID = favorites[0]?.favourite_id
  const hasAbout = Boolean(profile?.overview?.trim())
  const hasPosts = Boolean(profile?.posts?.length)
  const hasServices = Boolean(profile?.services?.length)
  const hasGallery = Boolean(profile?.gallary?.length)
  const hasProfileActivity = hasAbout || hasPosts || hasServices || hasGallery
  const { mutate: createConversation, isPending } = useCreateConversation()
  const handleProfileFetchingError = () => {
    refetch()
  }

  const navigate = useNavigate()
  const handleMessageMe = () => {
    const profileUserId = profile?.user?.user_id

    if (!profileUserId)
      return toast.error('Unable to open a conversation.')

    createConversation(
      {
        participant_two_id: profileUserId,
      },
      {
        onSuccess: (conversation) => {
          const conversationId = conversation?.conversation_id
          if (!conversationId)
            return toast.error('Unable to open a conversation.')
          const basePath =
            userType == 'customer' ? '/customer' : '/professional'
          navigate(`${basePath}/messages/${conversationId}`)
        },
        onError: (error) => {
          toast.error(error.message)
        },
      },
    )
  }

  return (
    <div className="lg:ml-17 md:ml-17">
      <HeaderWithBackNavigation title="Profile" />
      <div className="pb-10 lg:pb-16">
        {isLoading ? (
          <div className="h-24">
            <Loading />
          </div>
        ) : (
          <>
            {isError && !data ? (
              <div className="py-6">
                <Error
                  text="Failed to load professional's profile"
                  buttonFunc={handleProfileFetchingError}
                />
              </div>
            ) : (
              <div className="-mt-2 md:-mt-6">
                <ServiceProviderOverview profile={profile} />
                {hasProfileActivity ? (
                  <>
                    {(hasAbout || hasGallery) && (
                      <Container className="relative border-b-8 py-2 md:py-4">
                        <ServiceProviderTab
                          about={profile?.overview}
                          gallery={profile?.gallary}
                          user_id={profile?.user?.user_id}
                        />
                      </Container>
                    )}
                    {hasPosts && (
                      <Container className="relative border-b-8 py-2 md:py-4">
                        <ServiceProviderActivity
                          posts={profile?.posts ?? []}
                          user_id={profile?.user?.user_id}
                        />
                      </Container>
                    )}
                    {hasServices && (
                      <Container className="relative border-b-8 pt-2 pb-4 md:py-4">
                        <ServiceProviderServices
                          services={profile?.services}
                          user_id={id}
                          profession={profile?.professional_title}
                        />
                      </Container>
                    )}
                  </>
                ) : (
                  <Container className="border-b-8 py-8 text-center text-gray-600">
                    <p>No activity yet</p>
                  </Container>
                )}
                {userType === 'customer' && providers.length > 0 && (
                  <Container className="border-b-8 py-4 md:py-6">
                    <section aria-labelledby="suggested-professionals-heading">
                      <h2
                        id="suggested-professionals-heading"
                        className="mb-2 text-lg font-semibold text-gray-950 md:text-xl"
                      >
                        Other skilled professionals
                      </h2>
                      <div className="divide-y divide-gray-200 rounded-lg border border-gray-200 bg-white px-4">
                        {providers.map((provider) => (
                          <NetworkProfessionalCard
                            key={provider.provider_id}
                            provider={provider}
                            providerIDs={favoriteProviderIDs}
                            favouriteID={favoriteID}
                            showFollow={false}
                          />
                        ))}
                      </div>
                    </section>
                  </Container>
                )}
                <div className="fixed bottom-16 left-1/2 z-50 flex w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 items-center justify-center gap-3 rounded-xl border border-gray-200 bg-white/95 p-2 shadow-lg md:bottom-4 md:ml-[6rem]">
                  <Button
                    className="min-w-0 flex-1 rounded-md bg-green-700 hover:bg-green-700/80"
                    onClick={handleMessageMe}
                    disabled={isPending}
                  >
                    Message Me
                  </Button>
                  {userType == 'customer' && (
                    <Link to={`/customer/professionals/${id}/booking`} className="min-w-0 flex-1">
                      <Button className="w-full rounded-md">
                        <Briefcase className="mr-2 size-4" /> Book now
                      </Button>
                    </Link>
                  )}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}
