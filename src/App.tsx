import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import LessonList from './pages/LessonList'
import Lesson from './pages/Lesson'
import Results from './pages/Results'

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'lessons', element: <LessonList /> },
      { path: 'lessons/:lessonId', element: <Lesson /> },
      { path: 'lessons/:lessonId/results', element: <Results /> },
    ],
  },
])

export default function App() {
  return <RouterProvider router={router} />
}
