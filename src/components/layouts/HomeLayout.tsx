import { Outlet } from 'react-router-dom'
import DesktopHomeHeader from '../header/DesktopHomeHeader'
import Container from '../global/Container'
import HomeNavbar from '../navbars/HomeNavbar'
import MobileHomeHeader from '../header/MobileHomeHeader'
import CustomerDesktopRightSidebar from '../sidebars/CustomerDesktopRightSidebar'

export default function HomeLayout() {
  return (
    <>
      <Container className="bg-white shadow-sm">
        <DesktopHomeHeader />
        <MobileHomeHeader />
      </Container>
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-3 px-0 sm:px-4 lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-4 lg:px-5">
        <main className="min-w-0 space-y-0 bg-gray-100 md:space-y-3 lg:mt-1">
          <HomeNavbar />
          <Outlet />
        </main>
        <aside className="hidden min-w-0 rounded-lg bg-white lg:mt-1 lg:block">
          <CustomerDesktopRightSidebar />
        </aside>
      </div>
    </>
  )
}
