import bg from '../assets/WhatsApp Image 2026-11-29 at 22.28.39.jpeg'
import { Link } from 'react-router-dom';
import { useState } from 'react';

function Loginform() {
      const [showPassword, setShowPassword] = useState(false);
    return (
        <div className="login-form">
            <div className="form-image">
                <img src={bg} alt="Form image" />
            </div>
            <form action="">
                
                <h2>Welcome back</h2>

                <div className="input">
                    <input type="email"name="email" id="email"required/>
                    <label htmlFor="email">Email address</label>
                </div>

                <div className="input">
                    <input
                        type={showPassword ? 'text' : 'password'}
                        id='password'
                    required/>


                    <label htmlFor="password">Password</label>

                     <button 
                        type="button" 
                        id='toggle'
                        onClick={() => setShowPassword(!showPassword)}
                    >
                        {showPassword ? 'Hide' : 'Show'}
                    </button>
                </div>

                <div className="forgot-links">
                    <Link to="/Register">Don't have an account <i className="fas fa-arrow-right"></i></Link>
                    <Link to="/Resetpassword">Forgot password ?</Link>
                </div>

                <button id='loginbtn'>Login now</button>
            </form>
            
        </div>
    );
}

export default Loginform;