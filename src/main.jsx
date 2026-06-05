import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router'
import { Home, IPhone, Watch, Macbook, IMac } from './pages'
import App from './App'

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,  
        element: <Home />
      },
      {
        path: "iphone",
        element: <IPhone />
      },
      {
        path: "macbook",
        element: <Macbook />
      },
      {
        path: "watch", 
        element: <Watch />
      },
      {
        path: "imac",
        element: <IMac />
      },
    ]
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
