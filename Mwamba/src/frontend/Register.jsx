import bg from '../assets/WhatsApp Image 2026-11-29 at 22.28.39.jpeg'
import { Link } from 'react-router-dom';
import { useState } from 'react';

function Register() {
    const [showPassword, setShowPassword] = useState(false);
    return (
        <div className="login-form">
            <div className="form-image">
                <img src={bg} alt="Form image" />
            </div>
            <form action="">
                
                <h2>Create account</h2>

                <div className="input">
                    <input type="email"name="email" id="email"required/>
                    <label htmlFor="email">Email </label>
                </div>

                <div className="input">
                    <input type={showPassword ? "text":"password"}name="password1" id="password"required/>
                    <label htmlFor="password">Password</label>
                    <button id='toggle'onClick={()=>setShowPassword(!showPassword)}>{showPassword ? "Hide" :"Show"}</button>
                </div>

                <div className="input">
                    <input type={showPassword ? "text":"password"}name="password2" id="password"required/>
                    <label htmlFor="password">Confirm password</label>
                    
                </div>

                <div className="forgot-links">
                    <Link to="/Login">Already have an account ?</Link>
                    
                </div>

                <button id='loginbtn'>Open account</button>
            </form>
            
        </div>
    );
}

export default Register;