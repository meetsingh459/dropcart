import { createBrowserRouter } from 'react-router'
import { AppShell } from './components/AppShell'
import { NotFound } from './components/NotFound'
import { DropsPage } from './features/drops/DropsPage'
import { HomePage } from './features/home/HomePage'
import { ShopPage } from './features/shop/ShopPage'
import { SystemPage } from './features/system/SystemPage'

export const router = createBrowserRouter([
  {
    element: <AppShell />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'shop', element: <ShopPage /> },
      { path: 'drops', element: <DropsPage /> },
      { path: 'system', element: <SystemPage /> },
      { path: '*', element: <NotFound /> },
    ],
  },
])
