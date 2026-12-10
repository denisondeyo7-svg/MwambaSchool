import { useState } from "react";

function Chat() {

    const [open,setopen]=useState(false);
    return (

    <div className="chat"onClick={()=>setopen(!open)}>
        <i className={open ?'fas fa-x':'fas fa-comments'}></i>
        
        {open &&(
        <div className="chat-box">
            <i className='fas fa-x'id='close'onClick={()=>setopen(false)}></i>
            <div className="channel">
                <i className="fab fa-whatsapp"></i>
                <a href="https://wa.me/254722438587?text=Hello%20RCEA%20Mwamba%20senior%20School%2C%20I%20would%20like%20to%20make%20an%20enquiry."target="_blank" rel="noopener noreferrer">Whatsapp</a>
            </div>

            <div className="channel">
                <i className="fas fa-phone"></i>
                <a href="tel:+254722438587">Call Us</a>
            </div>

            <div className="channel">
                <i className="fas fa-paper-plane"></i>
                <a href="sms:+254722438587">Send SMS</a>
            </div>

            <div className="channel">
                <i className="fa-regular fa-envelope"></i>
                <a href="mailto:mwambasecsch@gmail.com">Send Email</a>
            </div>
        </div>
        )}
    </div>
    );
}

export default Chat;