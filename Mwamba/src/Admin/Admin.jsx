
import { useState } from 'react';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import Dashboard from './pages/Dashboard';
import Students from './pages/Students'
import Teachers from './pages/Teachers';
import Classes from './pages/Classes';
import Subjects from './pages/Subjects';
import Results from './pages/Results';
import AddGallery from './pages/AddGallery';
import PostUpdates from './pages/PostUpdates';
import Registers from './pages/Registers';
import Users from './pages/Users';


function Admin() {
    const [activePage, setActivePage] = useState('Dashboard');

    return (
        <div className="admin-layout">
            <Sidebar
                activePage={activePage}
                setActivePage={setActivePage}
            />

            <main className="admin-main">
                <Topbar />


                {activePage === 'Dashboard' && <Dashboard />}
                {activePage === 'Students' && <Students />}
                {activePage === 'Teachers' && <Teachers />}
                {activePage === 'Classes' && <Classes />}
                {activePage === 'Subjects' && <Subjects />}
                {activePage === 'Results' && <Results />}
                {activePage === 'Registers' && <Registers />}
                {activePage === 'AddGallery' && <AddGallery />}
                {activePage === 'PostUpdates' && <PostUpdates />}          
                {activePage === 'Users' && <Users />}
            </main>
        </div>
    );
}

export default Admin;
