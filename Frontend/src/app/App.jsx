import './App.css'
import { RouterProvider } from 'react-router'
import { routes } from './app.routes'
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {

  return (
    <>
      <RouterProvider router={routes} />
       <ToastContainer
    position="top-right"
    autoClose={2500}
    hideProgressBar
    newestOnTop
    closeOnClick
    pauseOnHover
    draggable
    theme="dark"
    toastClassName="snitch-toast"
    bodyClassName="snitch-toast-body"
/>
    </>
  )
}

export default App