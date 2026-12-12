
function Dashboard() {

    const stats = [
        {
            title: 'Total Students',
            value: '0',
            icon: 'fa-solid fa-users'
        },
        {
            title: 'Total Teachers',
            value: '0',
            icon: 'fa-solid fa-user-tie'
        },
        {
            title: 'Total Classes',
            value: '0',
            icon: 'fa-solid fa-building-columns'
        },
        {
            title: 'Total Subjects',
            value: '0',
            icon: 'fa-solid fa-book'
        },

        {
            title: 'Messages',
            value: '0',
            icon: 'fa-solid fa-comments'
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
                    Manage students, teachers, academic records,
                    examinations and school registers from one place.
                </p>
            </div>

        </section>
    );
}

export default Dashboard;
