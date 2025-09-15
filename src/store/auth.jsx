import { createContext, useContext, useEffect, useState } from "react";
export const AuthContext=createContext();

export const AuthProvider=({children})=>{
    
    const [token,setToken]=useState(localStorage.getItem('token'))
    const [user,setUser]=useState("")
    const [isLoading,setIsLoading]=useState(true)
    const [services,setServices]=useState([])
    const authorizationToken= `Bearer ${token}`;

    const storetokenInLS=(serverToken)=>{
        setToken(serverToken);
        return localStorage.setItem('token',serverToken)
    }
    
    let isLoggedIn=!!token;

    //logout functionality
    const LogoutUser=()=>{
        setToken("")
        return localStorage.removeItem('token')
    }
    //get currently logged in user data
    const userAuthentication=async()=>{
        try{
            setIsLoading(true);
            const response=await fetch("http://localhost:5000/api/auth/user",{
                method:"GET",
                headers:{
                    Authorization:authorizationToken,

                }
            })
            if(response.ok){
                const data=await response.json();
                setUser(data.userData)
                setIsLoading(false)

            }else{
                console.error("Error fetching user data");
                setIsLoading(false)
            }
            
        }catch(error){
            console.error('error fetching user data')
        }
    }
    const getServices=async()=>{
        try{
            const response=await fetch('http://localhost:5000/api/data/service',{
                method:"GET"
            })
            if(response.ok){
                const data=await response.json();
                setServices(data.msg)
            }
        }catch(error){
            console.log(`services frontend error ${error}`)
        }
    }
    useEffect(()=>{
        getServices()
        userAuthentication()
    },[])
return <AuthContext.Provider value={{isLoggedIn,storetokenInLS,LogoutUser,user,services,authorizationToken,isLoading}}>
    {children}
</AuthContext.Provider>
}

export const useAuth=()=>{
    return useContext(AuthContext)
}
