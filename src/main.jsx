import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { CartProvider } from './Context/CartContext.jsx'
import './index.css'
import App from './App.jsx'
import MainLayout from './Layout/MainLayout.jsx'
import Menu from './Components/Menu/Menu.jsx'
import Cart from './Components/Cart/Cart.jsx'
import Checkout from './Components/Checkout/Checkout.jsx'
import HotDeals from './Components/HotDeals/HotDeals.jsx'
import AboutUs from './Components/AboutUs/AboutUs.jsx'

// Create a client
const queryClient = new QueryClient()

const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      {
        path: '/',
        element: <App />
      },
      {
        path: '/menu',
        element: <Menu />
      },
      {
        path: '/hot-deals',
        element: <HotDeals />
      },
      {
        path: '/about',
        element: <AboutUs />
      },
      {
        path: '/cart',
        element: <Cart />
      },
      {
        path: '/checkout',
        element: <Checkout />
      },
      // Add more routes here as needed
      // {
      //   path: '/menu/pizza',
      //   element: <PizzaPage />
      // },
    ]
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <CartProvider>
        <div className="max-w-screen-2xl mx-auto">
          <RouterProvider router={router} />
        </div>
      </CartProvider>
    </QueryClientProvider>
  </StrictMode>,
)
