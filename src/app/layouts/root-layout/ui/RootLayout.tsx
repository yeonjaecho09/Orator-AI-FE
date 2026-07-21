import { Outlet } from 'react-router-dom'
import { MainNav } from '../../../../widgets/main-nav'

export function RootLayout() {
  return (
    <>
      <MainNav />
      <Outlet />
    </>
  )
}
