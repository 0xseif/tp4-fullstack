import React , {createContext , useContext,useState4,useEffect} from 'react'


const UserContext = () => {
  return (
    <UserContext.Provider value={{
        user: null,
        setUser: () => {}
    }}>
        {children}
    </UserContext.Provider>
  )
}

export default UserContext