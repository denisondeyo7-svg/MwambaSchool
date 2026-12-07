import bg from '../assets/WhatsApp Image 2026-11-29 at 22.28.39.jpeg'
import { Link } from 'react-router-dom';
import { useState } from 'react';

function Resetpassword() {
    const [showPassword, setShowPassword] = useState(false);
    return (
       <div className="login-form">
            <div className="form-image">
                <img src={bg} alt="Form image" />
            </div>
            <form action="">
                
                <h2>Password Reset</h2>

                <div className="input">
                    <input type="email"name="email" id="email"required/>
                    <label htmlFor="email">Registered Email </label>
                </div>

                <div className="input">
                    <input type={showPassword ? "text":"password"}name="password1" id="password1"required/>
                    <label htmlFor="password1">New Password</label>
                    <button id='toggle'onClick={()=>setShowPassword(!showPassword)}>
                        {showPassword ? "Hide":"Show"}
                    </button>
                </div>

                <div className="input">
                    <input type={showPassword ? "text":"password"}name="password2" id="password2"required/>
                    <label htmlFor="password2">Confirm Password</label>
                </div>

                <div className="forgot-links">
                    <Link to="/Login"><i className="fas fa-arrow-left"></i>Back to login</Link>
                    
                </div>

                <button id='loginbtn'>Reset password</button>
            </form>
            
        </div>
    );
}

export default Resetpassword;