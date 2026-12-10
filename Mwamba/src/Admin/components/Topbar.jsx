


function Topbar() {
    return (
        <header className="admin-topbar">

            <div className="topbar-title">
                <h2>School Administration</h2>
                <p>Welcome to RCEA Mwamba Senior School</p>
            </div>

            <div className="topbar-actions">

                <button className="notification-btn">
                    <i className="fa-solid fa-bell"></i>
                </button>

                <div className="admin-profile">
                    <div className="profile-avatar">
                        AD
                    </div>

                    <div className="profile-info">
                        <h4>Administrator</h4>
                        <span>System Admin</span>
                    </div>

                    <i className="fa-solid fa-chevron-down"></i>
                </div>

            </div>

        </header>
    );
}

export default Topbar;
