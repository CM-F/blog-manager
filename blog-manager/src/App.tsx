
import { createBrowserRouter, RouterProvider, Outlet } from 'react-router-dom'
import { PageError } from './components/pages/PageError'
import { Header } from './components/Header'
import { Home } from './components/pages/Home'
import { AllArticles } from './components/pages/AllArticles'
import { CreateNewArticle } from './components/pages/CreateNewArticle'
import { Footer } from './components/Footer'
import { SingleArticle } from './components/pages/SingleArticle'

import './App.css'

const router = createBrowserRouter([
  {
    path: '/',
    element: <Root />,
    errorElement: <PageError />,
    children: [
      {
        path: '',
        element: <Home />
      },
      {
        path: 'articles',
        children: [
          {
            path:'',
            element: <AllArticles />
          },
          {
            path: ':id',
            element: <SingleArticle />
          },
        ]
      },
      {
        path:'new',
        element: <CreateNewArticle />
      }

    ]
  }
])

function Root () {
  return <>
    <Header />
    <Outlet />
    <Footer />
  </>
}

function App() {
  
  return <RouterProvider router={router} />
}

export default App
