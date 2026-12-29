import Container from '@/components/global/Container'
import Error from '@/components/global/Error'
import Loading from '@/components/global/Loading'
import HeaderWithBackNavigation from '@/components/header/HeaderWithBackNavigation'
import NetworkProfessionalCard from '@/components/service-provider/NetworkProfessionalCard'
import { Input } from '@/components/ui/input'
import { useFavourites } from '@/hooks/useFavourites'
import { useInfiniteScroll } from '@/hooks/useInfiniteScroll'
import { useAllProviders } from '@/hooks/useUsers'
import type { Favorite } from '@/types/favourites.type'
import { Search } from 'lucide-react'
import { useState, useEffect, useMemo } from 'react'
import { useSelector } from 'react-redux'
import type { RootState } from '@/store'
import type { Provider } from '@/types/user.types'
import { Link } from 'react-router-dom'

export default function ServicesAroundYou() {
  const currentUserId = useSelector((state: RootState) => state.userState.user_data?.user_id)
  const [serviceFilter, setServiceFilter] = useState('')
  const [debouncedServiceFilter, setDebouncedServiceFilter] = useState('')
  const [locationFilter, setLocationFilter] = useState('')

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedServiceFilter(serviceFilter), 350)
    return () => clearTimeout(timer)
  }, [serviceFilter])

  const {
    data,
    isLoading,
    isError,
    refetch,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isFetchNextPageError,
  } = useAllProviders({
    profession: debouncedServiceFilter,
  })

  const {
    data: favoritesData,
    isLoading: favoritesLoading,
    isError: favouritesError,
  } = useFavourites()

  const favourites: Favorite[] =
    favoritesData?.pages?.flatMap(
      (page) => page?.data?.results ?? page?.results ?? [],
    ) ?? []
  const allFavourites =
    favourites?.flatMap((favourite) => favourite?.providers ?? []) ?? []
  const providersID =
    allFavourites?.map((fav) => fav?.provider_id).filter(Boolean) ?? []
  const favoriteID =
    favourites
      ?.flatMap((favourite) => favourite?.favourite_id ?? [])
      .filter(Boolean) ?? []

  const shuffledProfessionals = useMemo(() => {
    const unique = new Map<string, Provider>()
    for (const professional of data?.pages?.flatMap(
      (page) => page?.data?.results ?? page?.results ?? [],
    ) ?? []) {
      if (professional.provider_id && professional.user?.user_id !== currentUserId) {
        unique.set(professional.provider_id, professional)
      }
    }
    const shuffled = [...unique.values()]
    for (let index = shuffled.length - 1; index > 0; index -= 1) {
      const other = Math.floor(Math.random() * (index + 1))
      ;[shuffled[index], shuffled[other]] = [shuffled[other], shuffled[index]]
    }
    return shuffled
  }, [currentUserId, data])
  const professionals = useMemo(() => {
    const query = locationFilter.trim().toLowerCase()
    return shuffledProfessionals.filter((professional) => {
      if (!query) return true
      const profile = professional.user?.profile
      return [profile?.city, profile?.state, profile?.location]
        .filter(Boolean)
        .some((value) => value.toLowerCase().includes(query))
    })
  }, [locationFilter, shuffledProfessionals])

  const loadMoreRef = useInfiniteScroll({
    hasNextPage,
    isFetchingNextPage,
    fetchNextPage,
  })

  const handleProviderFetchingError = async () => {
    if (!data) {
      refetch()
    } else {
      fetchNextPage()
    }
  }

  return (
    <div className="space-y-2 md:space-y-6 lg:ml-17 md:ml-17">
      <HeaderWithBackNavigation title="Professionals for you" />
      <Container>
        <div className="space-y-4 md:space-y-6">
          {/* Search bar and inline filters */}
          <div className="flex flex-col sm:flex-row gap-2 items-center">
            <Link to="/customer/services/search" className="w-full sm:flex-1">
              <div className="relative w-full mx-auto">
                <Input
                  type="text"
                  className="pl-3 pr-10 rounded-md border h-8 md:h-9 text-sm md:text-base"
                  placeholder="Search for services"
                  name="searchQuery"
                  id="searchQuery"
                />
                <button
                  type="submit"
                  className="absolute top-1/2 -translate-y-1/2 h-full right-0 w-8 bg-primary text-white rounded-r-md flex items-center justify-center"
                >
                  <Search className="w-4.5 h-4.5" />
                </button>
              </div>
            </Link>

            {/* Service & Location Filter Inputs */}
            <div className="flex gap-2 w-full sm:w-auto">
              <Input
                type="text"
                placeholder="Filter service"
                value={serviceFilter}
                onChange={(e) => setServiceFilter(e.target.value)}
                className="h-8 md:h-9 text-sm md:text-base px-2 rounded-md border w-full sm:w-36"
              />
              <Input
                type="text"
                placeholder="Filter location"
                value={locationFilter}
                onChange={(e) => setLocationFilter(e.target.value)}
                className="h-8 md:h-9 text-sm md:text-base px-2 rounded-md border w-full sm:w-36"
              />
            </div>
          </div>

          {isLoading || favoritesLoading ? (
            <div className="h-24">
              <Loading />
            </div>
          ) : (
            <>
              {isError || favouritesError ? (
                <div className="py-10">
                  <Error
                    text="Failed to load professionals"
                    buttonFunc={handleProviderFetchingError}
                  />
                </div>
              ) : (
                <>
                  <div className="divide-y divide-gray-100 rounded-lg border border-gray-200 bg-white px-4">
                    {professionals?.map((professional) => {
                      if (!professional?.provider_id) return null
                      return (
                        <NetworkProfessionalCard
                          key={professional.provider_id}
                          provider={professional}
                          providerIDs={providersID}
                          favouriteID={favoriteID[0]}
                          showFollow={false}
                        />
                      )
                    })}
                  </div>
                  <div ref={loadMoreRef} />
                  {isFetchingNextPage && (
                    <div className="py-4 text-center">
                      <Loading />
                    </div>
                  )}
                  {hasNextPage && (
                    <button
                      className="shadow-sm px-4 py-1 text-sm md:text-base font-medium rounded-sm cursor-pointer hover:shadow-md block w-max mx-auto"
                      onClick={() => fetchNextPage()}
                    >
                      Load more
                    </button>
                  )}
                  {isFetchNextPageError && (
                    <Error
                      text="Failed to load more professionals"
                      buttonFunc={fetchNextPage}
                      buttonText="Retry"
                    />
                  )}
                </>
              )}
            </>
          )}
        </div>
      </Container>
    </div>
  )
}
