import React,{useState,useEffect} from 'react'
import { useDispatch,useSelector } from 'react-redux'
import { LoginUser,resetSignupState } from '../state/reducer/login'
import{useNavigate,Link} from 'react-router-dom'
import {GoogleOAuthProvider} from "@react-oauth/google"
import "./Login.css"
import Google from './Google'
const Login = () => {
      
    

     const dispatch=useDispatch();
     const navigate=useNavigate();
     const{isLoading,isSuccess,isError,error}=useSelector(state => state.login)
    const[loginData,setData] = useState({email:"", password:""})
     
    const onchange=(e)=>{

        setData({...loginData, [e.target.name] : e.target.value})
    }

    const handleSubmit=(e)=>{
      e.preventDefault();
      dispatch(LoginUser(loginData))
    }

 useEffect(()=>{
    if(isSuccess){
        navigate('/')
    }
     return () => {
     dispatch(resetSignupState());
            }
 },[dispatch,isSuccess,navigate])
  return (
    <div className="login-body">
      <div className="login-container">
        <div className="login-header">
            <h1>Welcome Back</h1>
            <p>Please enter your credentials to login</p>
        </div>

        <form onSubmit={handleSubmit}>
            <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input type="email" id="email" name="email" value={loginData.email} placeholder="Enter your email" required onChange={onchange}/>
            </div>

            <div className="form-group">
                <label htmlFor="password">Password</label>
                <input type="password" id="password"  name="password" value={loginData.password} placeholder="Enter your password" required onChange={onchange}/>
            </div>

            <div className="forgot-password">
                <Link to="/forgot-password">Forgot Password?</Link>
            </div>

            <button type="submit" disabled={isLoading}>
    {isLoading ? 'LogIn....' : 'Login'}
</button>


{isError && <p className="error-message">{error}</p>}

{isSuccess && <p className="success-message">Account created successfully!</p>}
        </form>
   <div>     
  <GoogleOAuthProvider clientId='869265775684-afkfl253rrgfv0u9j22qj5ops1rcqs98.apps.googleusercontent.com'>
                <Google/>
 </GoogleOAuthProvider>
  </div>
    </div>
    </div>
  )
}

export default Login
