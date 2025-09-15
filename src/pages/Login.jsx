import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useAuth } from "../store/auth"
import { toast } from "react-toastify"

export const Login=()=>{
    const [user,setUser]=useState({
        email:"",
        password:"",
    })
    const navigate=useNavigate();
    const {storetokenInLS}=useAuth();

    const handleInput=(e)=>{
        let name=e.target.name
        let value=e.target.value

        setUser({
            ...user,
            [name]:value
        })  
    }
    const handleSubmit=async(e)=>{
        e.preventDefault()
        try{
            const response=await fetch(`http://localhost:5000/api/auth/login`,{
                method:"POST",
                headers:{
                    "Content-Type":"application/json"
                },
                body:JSON.stringify(user)
            });
            
            console.log("login form",response)
            const res_data=await response.json();
            if(response.ok){
                //alert("login successful")
               
                storetokenInLS(res_data.token)

                setUser({email:"",password:""});
                toast.success("login succesful")
                navigate("/")
            }else{
                toast.error(res_data.extraDetails?res_data.extraDetails:res_data.message)
                console.log("invalid credentials")
            }

        }catch(error){
            console.log(error)
        }

    }
    return<>
    <section>
        <main>
            <div className="section-registration">
                <div className="container grid grid-two-cols">
                    <div className="registration-image">
                        <img src="/images/login.png" 
                        alt="login image" 
                        width="500"
                        height="500"/>
                    </div>
                    <div className="registration-form">
                        <h1 className="main-heading mb-3">login form</h1>
                        <br/>
                        <form onSubmit={handleSubmit}>
                            
                                                        <div>
                                <label htmlFor="email">email=</label>
                                <input type="text"
                                name="email"
                                placeholder="email"
                                id="email"
                                required
                                autoComplete="off"
                                value={user.email}
                                onChange={handleInput}></input>
                            </div>
                                                       
                             <div>
                                <label htmlFor="password">password=</label>
                                <input type="password"
                                name="password"
                                placeholder="password"
                                id="password"
                                required
                                autoComplete="off"
                                value={user.password}
                                onChange={handleInput}></input>
                            </div>
                            <br/>
                            <button type="submit" className="btn btn-submit">login</button>
                        </form>
                    </div>
                </div>
            </div>
        </main>
    </section>
    </>
}