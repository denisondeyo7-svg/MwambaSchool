
import { useState } from 'react';

function Subjects() {

    const [subjects, setSubjects] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [search, setSearch] = useState('');
    const [gradeFilter, setGradeFilter] = useState('All');

    const [form, setForm] = useState({
        code: '',
        name: '',
        grade: 'Grade 10',
        category: 'Core'
    });

    function handleChange(e) {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    }

    function addSubject(e) {
        e.preventDefault();

        setSubjects([
            ...subjects,
            { ...form, id: Date.now() }
        ]);

        setForm({
            code: '',
            name: '',
            grade: 'Grade 10',
            category: 'Core'
        });

        setShowForm(false);
    }

    const filteredSubjects = subjects.filter(subject => {
        const matchesSearch =
            `${subject.name} ${subject.code}`
                .toLowerCase()
                .includes(search.toLowerCase());

        const matchesGrade =
            gradeFilter === 'All' || subject.grade === gradeFilter;

        return matchesSearch && matchesGrade;
    });

    return (
        <section className="students-page">
<br /><br /><br />
            <div className="page-heading">
                <div>
                    <h2>Subject Management</h2>
                    <p>Manage academic subjects offered by the school.</p>
                </div>

                <button
                    className="primary-btn"
                    onClick={() => setShowForm(!showForm)}
                >
                    <i className="fa-solid fa-plus"></i>
                    Add Subject
                </button>
            </div>

            {showForm && (
                <form className="student-form" onSubmit={addSubject}>

                    <h3>Add New Subject</h3>

                    <div className="student-form-grid">

                        <input
                            name="code"
                            placeholder="Subject Code"
                            value={form.code}
                            onChange={handleChange}
                            required
                        />

                        <input
                            name="name"
                            placeholder="Subject Name"
                            value={form.name}
                            onChange={handleChange}
                            required
                        />

                        <select
                            name="grade"
                            value={form.grade}
                            onChange={handleChange}
                        >
                            <option>Grade 10</option>
                            <option>Grade 11</option>
                            <option>Grade 12</option>
                        </select>

                        <select
                            name="category"
                            value={form.category}
                            onChange={handleChange}
                        >
                            <option>Core</option>
                            <option>Elective</option>
                        </select>

                    </div>

                    <button type="submit" className="primary-btn">
                        Save Subject
                    </button>

                </form>
            )}

            <div className="student-filters">

                <input
                    type="search"
                    placeholder="Search subject..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                />

                <select
                    value={gradeFilter}
                    onChange={e => setGradeFilter(e.target.value)}
                >
                    <option>All</option>
                    <option>Grade 10</option>
                    <option>Grade 11</option>
                    <option>Grade 12</option>
                </select>

            </div>

            <div className="student-table-wrapper">

                <table className="student-table">

                    <thead>
                        <tr>
                            <th>Subject Code</th>
                            <th>Subject Name</th>
                            <th>Grade</th>
                            <th>Category</th>
                        </tr>
                    </thead>

                    <tbody>

                        {filteredSubjects.map(subject => (
                            <tr key={subject.id}>
                                <td>{subject.code}</td>
                                <td>{subject.name}</td>
                                <td>{subject.grade}</td>
                                <td>{subject.category}</td>
                            </tr>
                        ))}

                        {filteredSubjects.length === 0 && (
                            <tr>
                                <td colSpan="4" className="empty-students">
                                    No subjects found.
                                </td>
                            </tr>
                        )}

                    </tbody>

                </table>

            </div>

        </section>
    );
}

export default Subjects;
