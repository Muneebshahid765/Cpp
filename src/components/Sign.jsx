import React,{useState,useEffect} from 'react'
import { useDispatch,useSelector } from 'react-redux'
import { signupUser,resetSignupState } from '../state/reducer/sign'
import { useNavigate } from 'react-router-dom'
import "./Sign.css"
import {GoogleOAuthProvider} from "@react-oauth/google"
import Google from './Google'
const Sign = () => {

    const dispatch= useDispatch();
   const  nevigate= useNavigate();
   
const { isLoading, isSuccess, isError, error } = useSelector(state => state.auth);
    const [ formdata,setdata]=useState({ 
        name:"",
        email:"",
        password:"",
        role:""

        })

    const onchange=(e)=>{
        setdata({...formdata,[e.target.name] : e.target.value})
    }
   const handlesubmit=(e)=>{
    e.preventDefault();
          dispatch(signupUser(formdata));
   }

  useEffect(() => {
        if (isSuccess) {
           nevigate('/verify')
        }

        return () => {
            dispatch(resetSignupState());
        }
    }, [isSuccess, dispatch]);

  return (
    <div className="body-container">
     <div className="signin-container">
        <form method="post" className="signin-form" onSubmit={handlesubmit}>
            <h2>Create an Account</h2>
            <p className="subtitle">Join our community today!</p>
            
            
            <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input type="text" id="name" name="name" value={formdata.name} placeholder="Enter your full name" required onChange={onchange}/>
            </div>
            
            
            <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input type="email" id="email" name="email" value={formdata.email} placeholder="you@example.com" required onChange={onchange}/>
            </div>
            
        
            <div className="form-group">
                <label htmlFor="password">Password</label>
                <input type="password" id="password" name="password" value={formdata.password} placeholder="Minimum 8 characters" required minLength={8} onChange={onchange}/>
            </div>
             <div className="form-group">
                <label htmlFor="role">Role</label>
                <input type="text" id="password" name="role" value={formdata.role} placeholder="Minimum 8 characters" required maxLength={8} onChange={onchange}/>
            </div>
          
            <button type="submit" disabled={isLoading}>
    {isLoading ? 'Signing In...' : 'Sign In'}
</button>


{isError && <p className="error-message">{error}</p>}

{isSuccess && <p className="success-message">Account created successfully!</p>}
        </form>

      <GoogleOAuthProvider clientId='869265775684-afkfl253rrgfv0u9j22qj5ops1rcqs98.apps.googleusercontent.com'>
                     <Google/>
      </GoogleOAuthProvider>
    </div>
    </div>
  )
}

export default Sign
