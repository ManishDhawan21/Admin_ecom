import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Products from './pages/Products.jsx'
import Orders from './pages/Orders.jsx'
import Users from './pages/Users.jsx'
import Settings from './pages/settings/Settings.jsx'
import Login from './pages/Login.jsx'
import Signup from './pages/Signup.jsx'
import RequireAuth from './components/RequireAuth.jsx'
import ProductList from './pages/products/ProductList.jsx'
import ProductNew from './pages/products/ProductNew.jsx'
import ProductDetail from './pages/products/ProductDetail.jsx'
import Categories from './pages/Categories.jsx'
import OrderList from './pages/orders/OrderList.jsx'
import OrderDetail from './pages/orders/OrderDetail.jsx'
import UserList from './pages/users/UserList.jsx'
import UserDetail from './pages/users/UserDetail.jsx'
import Analytics from './pages/Analytics.jsx'
import Coupons from './pages/Coupons.jsx'
import Reviews from './pages/Reviews.jsx'
import Inventory from './pages/Inventory.jsx'
import NotFound from './pages/NotFound.jsx'
import ProfileSettings from './pages/settings/Profile.jsx'
import PaymentSettings from './pages/settings/Payment.jsx'
import ShippingSettings from './pages/settings/Shipping.jsx'
import AppearanceSettings from './pages/settings/Appearance.jsx'

const router = createBrowserRouter([
  { path: '/login', element: <Login /> },
  { path: '/signup', element: <Signup /> },
  {
    path: '/',
    element: <App />,
    children: [
      {
        element: <RequireAuth />,
        children: [
          { index: true, element: <Dashboard /> },
          { path: 'products', element: <Products /> },
          { path: 'products/list', element: <ProductList /> },
          { path: 'products/new', element: <ProductNew /> },
          { path: 'products/:id', element: <ProductDetail /> },
          { path: 'categories', element: <Categories /> },
          { path: 'orders', element: <Orders /> },
          { path: 'orders/list', element: <OrderList /> },
          { path: 'orders/:orderId', element: <OrderDetail /> },
          { path: 'users', element: <Users /> },
          { path: 'users/list', element: <UserList /> },
          { path: 'users/:userId', element: <UserDetail /> },
          { path: 'analytics', element: <Analytics /> },
          { path: 'coupons', element: <Coupons /> },
          { path: 'reviews', element: <Reviews /> },
          { path: 'inventory', element: <Inventory /> },
          { 
            path: 'settings', 
            element: <Settings />,
            children: [
              { path: 'profile', element: <ProfileSettings /> },
              { path: 'payment', element: <PaymentSettings /> },
              { path: 'shipping', element: <ShippingSettings /> },
              { path: 'appearance', element: <AppearanceSettings /> },
            ]
          },
        ],
      },
      { path: '*', element: <NotFound /> },
    ],
  },
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
