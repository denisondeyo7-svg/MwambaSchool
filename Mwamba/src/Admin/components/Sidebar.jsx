
import { useState } from 'react';
import '../components/Sidebar.css';

function Sidebar({ activePage, setActivePage }) {

    const [collapsed, setCollapsed] = useState(false);

    const menuItems = [
        { name: 'Dashboard', icon: 'fa-solid fa-house' },
        { name: 'Students', icon: 'fa-solid fa-users' },
        { name: 'Teachers', icon: 'fa-solid fa-user-tie' },
        { name: 'Classes', icon: 'fa-solid fa-building-columns' },
        { name: 'Subjects', icon: 'fa-solid fa-book' },
        { name: 'Results', icon: 'fa-solid fa-chart-column' },
        { name: 'Registers', icon: 'fas fa-layer-group' },
        { name: 'Add Gallery', icon: 'fas fa-camera' },
        { name: 'Post Updates', icon: 'fas fa-headset' },
        { name: 'Settings', icon: 'fa-solid fa-gear' },
        { name: 'Users', icon: 'fa-solid fa-user-shield' },
    ];

    return (
        <aside className={`admin-sidebar ${collapsed ? 'collapsed' : ''}`}>

            <div className="sidebar-brand">
                {!collapsed && <h2>RCEA Mwamba</h2>}

                <button onClick={() => setCollapsed(!collapsed)}>
                    <i className="fa-solid fa-bars"></i>
                </button>
            </div>

            <nav className="admin-menu">
                {menuItems.map((item) => (
                    <button
                        key={item.name}
                        className={`menu-item ${activePage === item.name ? 'active' : ''}`}
                        onClick={() => setActivePage(item.name)}
                        title={collapsed ? item.name : ''}
                    >
                        <i className={item.icon}></i>

                        {!collapsed && <span>{item.name}</span>}
                    </button>
                ))}
            </nav>

            <div className="sidebar-footer">
                <i className="fa-solid fa-right-from-bracket"></i>
                {!collapsed && <span>Logout</span>}
            </div>

        </aside>
    );
}

export default Sidebar;
