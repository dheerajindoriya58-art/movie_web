import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Movie from './pages/Movie'
import AppLayout from './Layout/AppLayout'
import Detail from './pages/Detail'

function App() {
  const route = createBrowserRouter([
    {
      path: "/",          
      element: <AppLayout />,
      children: [
        {
          path: "/",
          element: <Home />
        },
        {
          path: "/about",
          element: <About/>
        },
        {
          path: "/movie",
          element: <Movie/>
        },
        {
          path: "/movie/:id",
          element: <Detail/>
        },
      ]
    }
  ])

  return <RouterProvider router={route} />
}

export default App
