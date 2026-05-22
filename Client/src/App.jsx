import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './components/Layout'
import ErrorPage from './Pages/ErrorPage'
import Home from './Pages/Home'
import PostDetail from './Pages/Posts/PostDetail'
import Register from './Pages/Authentication/Register'
import UserProfile from './Pages/Profile/UserProfile'
import Authors from './Pages/Author/Authors'
import CreatePost from './Pages/Posts/CreatePost'
import CategoryPosts from './Pages/Posts/CategoryPosts'
import AuthorPosts from './Pages/Author/AuthorPosts'
import Dashboard from './Pages/Dashboard/Dashboard'
import EditPost from './Pages/Posts/EditPost'
import DeletePost from './Pages/Posts/DeletePost'
import Logout from './Pages/Authentication/Logout'
import Login from './Pages/Authentication/Login'
import './App.css'

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <Home url={BACKEND_URL} /> },
      { path: 'post/:id', element: <PostDetail /> },
      { path: 'register', element: <Register url={BACKEND_URL} /> },
      { path: 'login', element: <Login url={BACKEND_URL} /> },
      { path: 'profile/:id', element: <UserProfile url={BACKEND_URL} /> },
      { path: 'authors', element: <Authors url={BACKEND_URL} /> },
      { path: 'create', element: <CreatePost /> },
      { path: 'posts/categories/:category', element: <CategoryPosts /> },
      { path: 'posts/users/:id', element: <AuthorPosts url={BACKEND_URL} /> },
      { path: 'myposts/:id', element: <Dashboard /> },
      { path: 'posts/:id/edit', element: <EditPost /> },
      { path: 'posts/:id/delete', element: <DeletePost /> },
      { path: 'logout', element: <Logout /> }
    ]
  }
])

const App = () => {
  return (
    <>
      <RouterProvider router={router} />
    </>
  )
}

export default App
