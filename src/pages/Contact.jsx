import { useState } from "react"
import { useAuth } from "../store/auth"

const DefaultContactForm={
    username:"",
    email:"",
    message:"",
}
export const Contact=()=>{
    
    const [contact,setContact]=useState(DefaultContactForm)
    const [userData,setUserData]=useState(true)

    const {user}=useAuth();

    if(userData && user){
        setContact({
            username:user.username,
            email:user.email,
            message:""
        })
        setUserData(false)
    }

    const handleInput=(e)=>{
        let name=e.target.name;
        let value=e.target.value;

        setContact({
            ...contact,
            [name]:value
        })

    }
    const handleSubmit=async(e)=>{
        e.preventDefault()
        try{
            const response=fetch('http://localhost:5000/api/form/contact',{
                method:"POST",
                headers:{
                    'Content-Type':'application/json'
                },
                body:JSON.stringify(contact)
            })
            if(response.ok){
                setContact(DefaultContactForm)
                
            }
        }catch(error){
            console.log(error)
        }
    }
    return<>
    <section className="section-contact">
        <div className="contact-content container">
            <h1 className="main-heading">contact us</h1>
        </div>
        <div className="container grid grid-two-cols">
            <div className="contact-img">
                <img src="/images/support.png" alt="contact image" width="10" height="10"/>
            </div>
            <section className="section-form">
                <form onSubmit={handleSubmit}>
                    <div>
                        <label htmlFor="username">username</label>
                        <input type="text"
                        name="username"
                        id="username"
                        autoComplete="off"
                        value={contact.username}
                        onChange={handleInput}
                        required></input>
                    </div>
                    <div>
                        <label htmlFor="email">email</label>
                        <input type="email"
                        name="email"
                        id="email"
                        autoComplete="off"
                        value={contact.email}
                        onChange={handleInput}
                        required></input>
                    </div>
                    <div>
                        <label htmlFor="message">message</label>
                        <textarea name="message" id="message" cols="30" rows="5"
                        autoComplete="off"
                        value={contact.message}
                        onChange={handleInput}
                        required></textarea>
                    </div>
                    <div>
                        <button type="submit">hello</button>
                    </div>
                </form>
            </section>
        </div>
    </section>
    </>
}