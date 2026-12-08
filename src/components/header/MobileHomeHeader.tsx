import { Bell, Search } from 'lucide-react'
import { SidebarTrigger } from '../ui/sidebar'
import ProfileImage from '../global/ProfileImage'
import RecentNotification from '../global/RecentNotification'
import Logo from '../global/Logo2'
import { Link, useNavigate } from 'react-router-dom'
import type { UserType } from '@/utils/types'
import { useSelector } from 'react-redux'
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
  const { count: unreadCount } = useUnreadNotificationCount()
  return (
    <header className="w-full pb-0 md:hidden">
      <div className="flex items-center justify-between gap-4 py-2">
        <Logo size="h-[30px] w-auto" />
        <div className="flex items-center gap-4">
          <button
            type="button"
            aria-label="Search"
            onClick={() => navigate(userType === 'customer' ? '/customer/search' : '/professional/search')}
            className="rounded-full p-2 text-slate-700 hover:bg-slate-100"
          >
            <Search className="size-6" />
          </button>
          <Link
            to={`/${userType}/notification`}
            aria-label="Notifications"
            className="p-1"
          >
            <RecentNotification icon={Bell} count={unreadCount} />
          </Link>
          {userType === 'customer' ? (
            <SidebarTrigger className="mr-1.5 size-9">
              <ProfileImage size="size-9" avatar={avatar} />
            </SidebarTrigger>
          ) : (
            <Link to="/professional/profile" aria-label="Open profile">
              <ProfileImage size="size-9" avatar={avatar} />
            </Link>
          )}
        </div>
      </div>

    </header>
  )
}
