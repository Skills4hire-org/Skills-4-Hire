import { Bell, Search, SlidersHorizontal } from 'lucide-react'
import { SidebarTrigger } from '../ui/sidebar'
import ProfileImage from '../global/ProfileImage'
import RecentNotification from '../global/RecentNotification'
import { Input } from '../ui/input'
import Logo from '../global/Logo2'
import { Link, useNavigate } from 'react-router-dom'
import type { UserType } from '@/utils/types'
import { useSelector } from 'react-redux'
import { useState } from 'react'
import { useMyProfile } from '@/hooks/useUsers'
import type { Profile } from '@/types/user.types'
import { useUnreadNotificationCount } from '@/hooks/useNotifications'

export default function MobileHomeHeader() {
  const { data } = useMyProfile()
  const user: Profile | undefined = data
  const avatar = user?.user?.profile?.avatar?.avatar
  const {
    userType,
  }: {
    userType: UserType
  } = useSelector((state: any) => state.userState)
  const navigate = useNavigate()
  const [searchQuery, setSearchQuery] = useState('')

  const handleSearchQuery = () => {
    navigate(`/${userType}/search?query=${encodeURIComponent(searchQuery)}`)
  }

  const searchPlaceholder =
    userType == 'customer' ? 'Search for plumbers, electricians...' : 'Search'
  const is_active = navigator.onLine
  const { count: unreadCount } = useUnreadNotificationCount()
  return (
    <header className="w-full pb-3 md:hidden">
      <div className="flex items-center justify-between gap-4 py-3">
        <Logo size="h-[30px] w-auto" />
        <div className="flex items-center gap-4">
          {userType === 'service_provider' && (
            <button
              type="button"
              aria-label="Search"
              onClick={() => navigate('/professional/search')}
              className="rounded-full p-2 text-slate-700 hover:bg-slate-100"
            >
              <Search className="size-6" />
            </button>
          )}
          <Link
            to={`/${userType}/notification`}
            aria-label="Notifications"
            className="p-1"
          >
            <RecentNotification icon={Bell} count={unreadCount} />
          </Link>
          {userType === 'customer' ? (
            <SidebarTrigger className="mr-1.5 size-10">
              <ProfileImage size="size-10" is_active={is_active} avatar={avatar} />
            </SidebarTrigger>
          ) : (
            <Link to="/professional/profile" aria-label="Open profile">
              <ProfileImage size="size-10" is_active={is_active} avatar={avatar} />
            </Link>
          )}
        </div>
      </div>

      {userType === 'customer' && (
        <form onSubmit={(event) => { event.preventDefault(); handleSearchQuery() }} className="flex items-center gap-2">
          <label className="flex h-12 min-w-0 flex-1 items-center gap-3 rounded-full border border-slate-200 bg-slate-100 px-4 shadow-inner">
            <Search className="size-5 shrink-0 text-slate-500" />
            <Input
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder={searchPlaceholder}
              aria-label="Search verified professionals and services"
              className="h-full min-w-0 border-0 bg-transparent p-0 text-base shadow-none placeholder:text-slate-500 focus-visible:ring-0"
            />
          </label>
          <button
            type="button"
            aria-label="Open search filters"
            onClick={() => navigate('/customer/search')}
            className="flex size-12 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm"
          >
            <SlidersHorizontal className="size-5" />
          </button>
        </form>
      )}
    </header>
  )
}
