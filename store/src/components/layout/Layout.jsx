import { Outlet } from 'react-router-dom'
import Header from './Header'
import CategoryNav from './CategoryNav'
import Footer from './Footer'
import BottomNav from './BottomNav'

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-[#f1e2d7]">
      <Header />
      <CategoryNav />
      <main className="flex-1 pb-[90px] md:pb-0">
        <Outlet />
      </main>
      <Footer />
      <BottomNav />
    </div>
  )
}
