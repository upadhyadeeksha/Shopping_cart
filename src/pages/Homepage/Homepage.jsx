import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import UserData from "../../mockData/demoData.js";
import styles from './Homepage.module.css';


const Homepage=()=>
{

    const[input,setuserinput]=useState({
        emailId:"",
        password :""   
        })

    const navigate = useNavigate();

    useEffect(()=>
        {
           const userdata=localStorage.getItem('logedin_info')
           if(userdata!==null){
            navigate('/product-page')
           }
        },[])


    

        const handleclick=()=>{
            if (input.emailId===""){
                alert("Kindly Fill email Field!")
                return;
            }
            if(input.password===""){
                alert("Kindly enter your password!")
                return;
            }

            let isFound=false
            for(const user of UserData){
                if(user.emailId===input.emailId){
                    if(user.password===input.password){
                        isFound=true
                        localStorage.setItem('logedin_info',input.emailId)
                        navigate('/product-page')
                        break
                    }
                }

            }
            if(!isFound){
                alert("Please Enter valid credentials")
            }
        }


    return(
        <div className={styles.login_form}>
            <h1>Login Form</h1>
            <input className={styles.inp}placeholder="Enter your email " value={input.emailId} onChange={events=>setuserinput({...input,emailId:events.target.value})}/>
            <input className={styles.inp} placeholder="Enter your password " value={input.password} onChange={events=>setuserinput({...input,password:events.target.value})}/>
            <button className={styles.loginbutton} onClick={handleclick}>Login</button>

               
        </div>
    )
}


export default Homepage