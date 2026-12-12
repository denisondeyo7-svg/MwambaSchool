
function Dashboard() {

    const stats = [
        


        {
            title: 'Updates',
            value: '0',
            icon: 'fa-solid fa-newspaper'
        }
    ];

    return (
        <section className="dashboard-content">
<br /><br /><br />
            <div className="dashboard-heading">
                <div>
                    <h2>Dashboard Overview</h2>
                    <p>Here's what's happening in your school.</p>
                </div>
            </div>

            <div className="stats-grid">

                {stats.map((stat) => (
                    <div className="stat-card" key={stat.title}>

                        <div className="stat-icon">
                            <i className={stat.icon}></i>
                        </div>

                        <div>
                            <p className="stat-title">{stat.title}</p>
                            <h2>{stat.value}</h2>
                        </div>

                    </div>
                ))}

            </div>

            <div className="dashboard-welcome">
                <h2>Welcome to RCEA Mwamba Senior School</h2>
                <p>
                    Mark Registers, Upload Exam results /academic records,
                 from one place.
                </p>
            </div>

        </section>
    );
}

export default Dashboard;
