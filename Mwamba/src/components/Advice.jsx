
import principal from '../assets/principal_enhanced.webp'
function Advice() {
    return (
        <div className="advice">
            <h1>Warm <span className='dams'>Welcome</span></h1>
            <br /><br />
            <div className="advice-wrapper">
                <div className="advice-img">
                    <img src={principal} alt="Principal words" />
                </div>
                <div className="advice-card">

                    <div className="advice-content">
                        
                    
                        <h1>From Principal</h1><br />
                        <h2><strong>Mwamba</strong> is more than a school.<br /> <br />It is a home where discipline builds character, and hard work builds futures. <span className='den'>Arise and Shine!</span> "</h2>
                        
                        <br />
                        
                        
                        <div className="hoi">
                            <br />
                            <p className='names'>Madam Bilha Ludeki</p>
                            <small className='role'>Principal, Mwamba Senior Secondary School</small>
                        </div>
                    </div>
                </div>
            </div>
            <br />
        </div>
    );
}

export default Advice;