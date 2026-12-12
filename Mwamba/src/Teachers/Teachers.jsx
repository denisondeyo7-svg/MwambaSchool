
import { useState } from 'react';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import Dashboard from './pages/Dashboard';
import Results from './pages/Results';
import Registers from './pages/Registers';


function TeachersDashboard() {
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
                {activePage === 'Results' && <Results />}
                {activePage === 'Registers' && <Registers />}
                
            </main>
        </div>
    );
}

export default TeachersDashboard;
