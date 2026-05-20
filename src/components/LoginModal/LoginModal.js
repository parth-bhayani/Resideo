import React from "react";
import "./LoginModal.css";

const LoginModal = ({ isOpen , onClose}) => {
    if(!isOpen) return null;

    return(
        <div className="modal-overlay">
            <div className="modal">
                <span className="close-btn" onClick={onClose}>x</span>

                <h2>Welcome back!</h2>

                <label>Email</label>
                <input type="email" />

                <label>Password</label>
                <input type="password" />

                <button className="login-btn">SIGN IN</button>

                <p className="forgot">Forgot password</p>

                <p className="signup">
                    New to resideo? <span>Create an account</span>
                </p>
            </div>
        </div>
    );
};

export default LoginModal;