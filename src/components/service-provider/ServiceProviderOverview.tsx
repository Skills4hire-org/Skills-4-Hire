import Container from '../global/Container'
import { currencyFormatter, formatSpaceToString } from '@/utils/format'
import { FileText, MapPin, Minus, Star } from 'lucide-react'
import defaultImage from '../../assets/images/profile.jpg'
import { Link } from 'react-router-dom'
import EndorseDialog from '../endorse/EndorseDialog'
import type { Profile } from '@/types/user.types'
import { useSelector } from 'react-redux'
import type { RootState } from '@/store'
import type { UserType } from '@/types/user.types'
import { compressCloudinaryUrl } from '@/utils/imageTransform'
import { Button } from '../ui/button'
import { useState } from 'react'
import Lightbox from 'yet-another-react-lightbox'
import 'yet-another-react-lightbox/styles.css'

export default function ServiceProviderOverview({
  profile,
}: {
  profile: Profile | undefined
}) {
  const { userType }: { userType: UserType } = useSelector(
    (state: RootState) => state.userState,
  )
  const [previewIndex, setPreviewIndex] = useState<number | null>(null)
  const coverUrl = compressCloudinaryUrl(profile?.user?.profile?.cover_photo?.image_url, 1600)
  const avatarUrl = compressCloudinaryUrl(profile?.user?.profile?.avatar?.avatar, 800) || defaultImage
  const previewSlides = [coverUrl, avatarUrl].filter(Boolean).map((src) => ({ src }))
  return (
    <div>
      <button
        type="button"
        aria-label="View cover photo"
        onClick={() => coverUrl && setPreviewIndex(0)}
        className="relative -mt-2 block h-[14vh] min-h-24 max-h-40 w-full bg-slate-300 bg-cover bg-center text-left md:-mt-6 md:h-[19vh] md:max-h-52"
        style={{ backgroundImage: coverUrl ? `url(${coverUrl})` : undefined }}
      >
        <span className="absolute inset-0 bg-slate-950/35" aria-hidden="true" />
      </button>
      <Container className="border-b-8 relative">
        <button
          type="button"
          aria-label="View profile picture"
          onClick={() => setPreviewIndex(coverUrl ? 1 : 0)}
          className="-mt-16 mb-1 block w-max rounded-full border-4 border-background md:-mt-20 md:mb-2"
        >
          <img
            src={avatarUrl}
            alt={profile?.user?.profile?.display_name}
            className="aspect-square object-cover w-24 md:w-34 rounded-full"
          />
        </button>

        {userType == 'customer' && !profile?.has_endorsed && (
          <div className="flex justify-end md:justify-start bg-blue-400 absolute top-10 md:top-14 right-2 md:right-4 rounded-md p-2">
            <EndorseDialog
              provider_pk={profile?.provider_id}
              name={profile?.user?.profile?.display_name}
            />
          </div>
        )}

        <div className=" pb-3 md:pb-4 text-start">
          <div className="space-y-0.5">
            <div className="flex items-center gap-4 ">
              <h1 className="font-semibold text-lg md:text-xl">
                {profile?.user?.profile?.display_name}
              </h1>
              <span className="text-base md:text-lg capitalize text-primary font-medium block">
                {formatSpaceToString(profile?.professional_title)}
              </span>
            </div>
            <p className=" text-base md:text-lg">{profile?.headline}</p>
            <Link
              to="endorsers"
              className="text-primary font-semibold text-sm md:text-base -mt-0.5 block capitalize"
            >
              {profile?.endorsement_count} endoser
              {profile && profile?.endorsement_count > 1 && 's'}
            </Link>
            <p className="flex items-center justify-start gap-1  text-sm md:text-base ">
              From
              <span className="flex items-center gap-0.5">
                <span>{currencyFormatter(Number(profile?.min_charge))}</span>
                <Minus className="w-4 h-4" />
                <span>{currencyFormatter(Number(profile?.min_charge))}</span>
              </span>
            </p>
            <p className="flex items-center gap-2 text-sm md:text-base  ">
              <MapPin className="w-4 h-4" />
              <span>
                {profile?.user?.profile?.location},{' '}
                {profile?.user?.profile?.city}, {profile?.user?.profile?.state}, {' '}
                {profile?.user?.profile?.country}
              </span>
            </p>
            {userType === 'customer' && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled
                title="Follow actions are not available until the follow API is enabled"
                className="mt-3 rounded-full px-5"
              >
                + Follow
              </Button>
            )}
            {!profile?.avg_rating || !profile?.completed_bookings || (
              <div className="text-xs md:text-sm flex items-center justify-start gap-4 mt-1">
                {!profile?.avg_rating || (
                  <span className="flex items-center text-xs gap-1">
                    <Star className="w-4 h-4 md:w-5 md:h-5 fill-yellow-500 text-yellow-500" />
                    {profile?.avg_rating} ({profile?.total_reviews}{' '}
                    {profile && profile?.total_reviews > 1
                      ? 'comments'
                      : 'comment'}
                    )
                  </span>
                )}

                {!profile?.completed_bookings || (
                  <span className="flex items-center gap-1">
                    <FileText className="w-4 h-4 md:w-5 md:h-5" />{' '}
                    {profile?.completed_bookings}{' '}
                    {profile?.completed_bookings &&
                    profile?.completed_bookings > 1
                      ? 'tasks'
                      : 'task'}
                    {}
                  </span>
                )}
              </div>
            )}
          </div>
        </div>
      </Container>
      <Lightbox
        open={previewIndex !== null}
        close={() => setPreviewIndex(null)}
        index={previewIndex ?? 0}
        slides={previewSlides}
      />
    </div>
  )
}
