import { createContext, useEffect, useState } from "react"
import axios from "axios"
import { toast } from "react-toastify"

export const AppContext = createContext()

export const AppContextProvider = (props) => {

    axios.defaults.withCredentials = true

  const backendUrl = import.meta.env.VITE_BACKEND_URL

  const [isLoggedin, setIsLoggedin] = useState(false)
  const [userData, setUserData] = useState(null) 


  const getUserData = async () => {
    try {
      const { data } = await axios.get(
        backendUrl + '/api/user/data',
        { withCredentials: true }
      )

      if (data.success) {
        setUserData(data.userData)
      } else {
        toast.error(data.message)
        setUserData(null)
      }
    } catch (error) {
      setUserData(null)
      toast.error(
        error.response?.data?.message || "Failed to fetch user data"
      )
    }
  }


  const getAuthState = async () => {
    try {
      const { data } = await axios.get(
        backendUrl + '/api/auth/is-auth',
        { withCredentials: true }
      )

      if (data.success) {
        setIsLoggedin(true)
        getUserData()
      } else {
        setIsLoggedin(false)
        setUserData(null)
      }
    } catch (error) {
      setIsLoggedin(false)
      setUserData(null)
    }
  }


  useEffect(() => {
    getAuthState()
  }, [])

  const value = {
    backendUrl,
    isLoggedin,
    setIsLoggedin,
    userData,
    setUserData,
    getUserData
  }

  return (
    <AppContext.Provider value={value}>
      {props.children}
    </AppContext.Provider>
  )
}
