
import { useState } from 'react';

function Users() {

    const [users, setUsers] = useState([]);
    const [showForm, setShowForm] = useState(false);

    const [form, setForm] = useState({
        fullname: '',
        username: '',
        email: '',
        role: 'Teacher'
    });

    function handleChange(e) {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    }

    function createUser(e) {
        e.preventDefault();

        setUsers([
            ...users,
            {
                ...form,
                id: Date.now(),
                status: 'Active'
            }
        ]);

        setForm({
            fullname: '',
            username: '',
            email: '',
            role: 'Teacher'
        });

        setShowForm(false);
    }

    return (
        <section className="students-page">
<br /><br /><br />
            <div className="page-heading">
                <div>
                    <h2>User Accounts</h2>
                    <p>Manage system users and access permissions.</p>
                </div>

                <button
                    className="primary-btn"
                    onClick={() => setShowForm(!showForm)}
                >
                    <i className="fa-solid fa-user-plus"></i>
                    Create Account
                </button>
            </div>

            {showForm && (
                <form className="student-form" onSubmit={createUser}>

                    <h3>Create New Account</h3>

                    <div className="student-form-grid">

                        <input
                            name="fullname"
                            placeholder="Full Name"
                            value={form.fullname}
                            onChange={handleChange}
                            required
                        />

                        <input
                            name="username"
                            placeholder="Username"
                            value={form.username}
                            onChange={handleChange}
                            required
                        />

                        <input
                            type="email"
                            name="email"
                            placeholder="Email Address"
                            value={form.email}
                            onChange={handleChange}
                            required
                        />

                        <select
                            name="role"
                            value={form.role}
                            onChange={handleChange}
                        >
                            <option>Teacher</option>
                            <option>Principal</option>
                            <option>Administrator</option>
                        </select>

                    </div>

                    <button type="submit" className="primary-btn">
                        Create Account
                    </button>

                </form>
            )}

            <div className="student-table-wrapper">

                <table className="student-table">

                    <thead>
                        <tr>
                            <th>Full Name</th>
                            <th>Username</th>
                            <th>Email</th>
                            <th>Role</th>
                            <th>Status</th>
                        </tr>
                    </thead>

                    <tbody>

                        {users.map(user => (
                            <tr key={user.id}>
                                <td>{user.fullname}</td>
                                <td>{user.username}</td>
                                <td>{user.email}</td>
                                <td>{user.role}</td>
                                <td>{user.status}</td>
                            </tr>
                        ))}

                        {users.length === 0 && (
                            <tr>
                                <td colSpan="5" className="empty-students">
                                    No user accounts created yet.
                                </td>
                            </tr>
                        )}

                    </tbody>

                </table>

            </div>

            <div className="dashboard-welcome">
                <h3>Role Permissions</h3>

                <p><strong>Administrator:</strong> Full system management.</p>
                <p><strong>Principal:</strong> Full academic and administrative oversight.</p>
                <p><strong>Teacher:</strong> Upload marks and manage assigned class registers.</p>
            </div>

        </section>
    );
}

export default Users;
