
import React, { useEffect, useState } from 'react';
import './index.css';
import JobForm from './JobForm';

const demoJobs = [
    { id: 'demo-1', title: 'Software Developer', company: 'ABC Technologies', location: 'Delhi', jobType: 'Full-time', status: 'Interviewing', date: '2026-10-26' },
    { id: 'demo-2', title: 'Frontend Developer', company: 'TechNova', location: 'Gurugram', jobType: 'Full-time', status: 'Applied', date: '2026-10-24' },
    { id: 'demo-3', title: 'React Developer Intern', company: 'PixelCraft', location: 'Remote', jobType: 'Internship', status: 'Applied', date: '2026-10-23' },
    { id: 'demo-4', title: 'Data Analyst', company: 'Insight Labs', location: 'Noida', jobType: 'Full-time', status: 'Rejected', date: '2026-10-21' },
    { id: 'demo-5', title: 'Backend Developer', company: 'CloudBridge', location: 'Bengaluru', jobType: 'Full-time', status: 'Interviewing', date: '2026-10-20' },
    { id: 'demo-6', title: 'Junior JavaScript Developer', company: 'WebNest', location: 'Remote', jobType: 'Internship', status: 'Applied', date: '2026-10-19' },
    { id: 'demo-7', title: 'Python Developer', company: 'CodeSphere', location: 'Delhi', jobType: 'Full-time', status: 'Offered', date: '2026-10-18' },
    { id: 'demo-8', title: 'MERN Stack Intern', company: 'AppForge', location: 'Gurugram', jobType: 'Internship', status: 'Applied', date: '2026-10-17' },
    { id: 'demo-9', title: 'UI Developer', company: 'BrightPixel', location: 'Noida', jobType: 'Contract', status: 'Rejected', date: '2026-10-15' },
    { id: 'demo-10', title: 'QA Engineer', company: 'QualityWorks', location: 'Pune', jobType: 'Full-time', status: 'Applied', date: '2026-10-14' },
    { id: 'demo-11', title: 'Machine Learning Intern', company: 'FutureAI', location: 'Remote', jobType: 'Internship', status: 'Interviewing', date: '2026-10-12' },
    { id: 'demo-12', title: 'Full Stack Developer', company: 'DevOrbit', location: 'Bengaluru', jobType: 'Full-time', status: 'Applied', date: '2026-10-10' },
    { id: 'demo-13', title: 'Data Science Intern', company: 'DataPeak', location: 'Delhi', jobType: 'Internship', status: 'Offered', date: '2026-10-08' },
    { id: 'demo-14', title: 'Web Developer', company: 'NextGen Web', location: 'Remote', jobType: 'Contract', status: 'Applied', date: '2026-10-05' },
    { id: 'demo-15', title: 'Software Engineer Intern', company: 'LaunchPad', location: 'Hyderabad', jobType: 'Internship', status: 'Rejected', date: '2026-10-02' },
];

const statuses = ['Applied', 'Interviewing', 'Offered', 'Rejected'];
const jobTypes = ['Full-time', 'Internship', 'Part-time', 'Contract'];

function App() {
    const [jobs, setJobs] = useState(() => {
        try {
            const saved = JSON.parse(localStorage.getItem('jobs') || '[]');
            const seeded = localStorage.getItem('jobsDemoSeeded_v1');

            if (!Array.isArray(saved)) return demoJobs;

            if (!seeded) {
                const merged = [
                    ...saved,
                    ...demoJobs.filter(
                        demo => !saved.some(job => job.id === demo.id)
                    ).map(job => ({ ...job, isDemo: true })),
                ];

                localStorage.setItem('jobsDemoSeeded_v1', 'true');
                return merged;
            }

            return saved;
        } catch {
            return demoJobs.map(job => ({ ...job, isDemo: true }));
        }
    });

    const [page, setPage] = useState('Dashboard');
    const [filter, setFilter] = useState('All');
    const [search, setSearch] = useState('');
    const [sortField, setSortField] = useState('date');
    const [sortDirection, setSortDirection] = useState('desc');
    const [editingId, setEditingId] = useState(null);
    const [editedJob, setEditedJob] = useState({});

    // Profile name: load from localStorage
    const [userName, setUserName] = useState(
        () => localStorage.getItem('jobTrackerUserName') || 'Vishal'
    );

    useEffect(() => {
        localStorage.setItem('jobs', JSON.stringify(jobs));
    }, [jobs]);

    useEffect(() => {
        localStorage.setItem('jobTrackerUserName', userName);
    }, [userName]);

    const handleEditName = () => {
        const newName = window.prompt('Enter your name:', userName);

        if (newName !== null && newName.trim()) {
            setUserName(newName.trim());
        }
    };

    const countStatus = status =>
        jobs.filter(job => job.status === status).length;

    const cards = [
        { title: 'Total Applications', count: jobs.length, icon: '📁' },
        { title: 'Applied', count: countStatus('Applied'), icon: '📨' },
        { title: 'Interviews', count: countStatus('Interviewing'), icon: '📅' },
        { title: 'Offers', count: countStatus('Offered'), icon: '🎉' },
        { title: 'Rejected', count: countStatus('Rejected'), icon: '↩️' },
    ];

    const filteredJobs = jobs
        .filter(job => {
            const matchesStatus =
                filter === 'All' || job.status === filter;

            const query = search.trim().toLowerCase();

            const matchesSearch =
                (job.title || '').toLowerCase().includes(query) ||
                (job.company || '').toLowerCase().includes(query) ||
                (job.location || '').toLowerCase().includes(query);

            return matchesStatus && matchesSearch;
        })
        .sort((a, b) => {
            const first = a[sortField] || '';
            const second = b[sortField] || '';

            const comparison = sortField === 'date'
                ? String(first).localeCompare(String(second))
                : String(first).localeCompare(String(second));

            return sortDirection === 'asc' ? comparison : -comparison;
        });

    const addJob = job => {
        setJobs(previous => [
            ...previous,
            {
                ...job,
                id: `job-${Date.now()}`,
                isDemo: false,
            },
        ]);
    };

    const deleteJob = id => {
        if (window.confirm('Delete this application?')) {
            setJobs(previous => previous.filter(job => job.id !== id));
        }
    };

    const startEdit = job => {
        setEditingId(job.id);
        setEditedJob({ ...job });
    };

    const saveEdit = () => {
        setJobs(previous =>
            previous.map(job =>
                job.id === editingId ? { ...editedJob } : job
            )
        );
        setEditingId(null);
        setEditedJob({});
    };

    const changeEditedJob = (field, value) => {
        setEditedJob(previous => ({
            ...previous,
            [field]: value,
        }));
    };

    const openApplication = job => {
        // Reset filters so the selected application can be found
        setPage('My Applications');
        setFilter('All');
        setSearch(job.company || '');
        setSortField('date');
        setSortDirection('desc');
        setEditingId(null);
    };

    const resetFilters = () => {
        setFilter('All');
        setSearch('');
        setSortField('date');
        setSortDirection('desc');
    };

    const navItems = [
        { name: 'Dashboard', icon: '▦' },
        { name: 'My Applications', icon: '▤' },
        { name: 'Interviews', icon: '▣' },
        { name: 'Analytics', icon: '▥' },
    ];

    const StatusBadge = ({ status }) => {
        const safeStatus = statuses.includes(status) ? status : 'Applied';

        return (
            <span className={`status-badge status-${safeStatus.toLowerCase()}`}>
                {safeStatus}
            </span>
        );
    };

    const renderApplicationsTable = list => (
        <div className="table-wrapper">
            <table>
                <thead>
                    <tr>
                        <th>Job title</th>
                        <th>Company</th>
                        <th>Location</th>
                        <th>Job type</th>
                        <th>Status</th>
                        <th>Date applied</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {list.map((job, rowIndex) => (
                        <tr key={job.id ?? `${job.title}-${job.company}-${rowIndex}`}>
                            <td>
                                {editingId === job.id ? (
                                    <input
                                        value={editedJob.title || ''}
                                        onChange={e =>
                                            changeEditedJob('title', e.target.value)
                                        }
                                    />
                                ) : (
                                    <>
                                        {job.title}
                                        {job.isDemo && (
                                            <small className="demo-label">Sample</small>
                                        )}
                                    </>
                                )}
                            </td>

                            <td>
                                {editingId === job.id ? (
                                    <input
                                        value={editedJob.company || ''}
                                        onChange={e =>
                                            changeEditedJob('company', e.target.value)
                                        }
                                    />
                                ) : job.company}
                            </td>

                            <td>
                                {editingId === job.id ? (
                                    <input
                                        value={editedJob.location || ''}
                                        onChange={e =>
                                            changeEditedJob('location', e.target.value)
                                        }
                                    />
                                ) : job.location || '—'}
                            </td>

                            <td>
                                {editingId === job.id ? (
                                    <select
                                        value={editedJob.jobType || 'Full-time'}
                                        onChange={e =>
                                            changeEditedJob('jobType', e.target.value)
                                        }
                                    >
                                        {jobTypes.map(type => (
                                            <option key={type} value={type}>{type}</option>
                                        ))}
                                    </select>
                                ) : job.jobType || '—'}
                            </td>

                            <td>
                                {editingId === job.id ? (
                                    <select
                                        value={editedJob.status || 'Applied'}
                                        onChange={e =>
                                            changeEditedJob('status', e.target.value)
                                        }
                                    >
                                        {statuses.map(status => (
                                            <option key={status} value={status}>
                                                {status}
                                            </option>
                                        ))}
                                    </select>
                                ) : (
                                    <StatusBadge status={job.status} />
                                )}
                            </td>

                            <td>
                                {editingId === job.id ? (
                                    <input
                                        type="date"
                                        value={editedJob.date || ''}
                                        onChange={e =>
                                            changeEditedJob('date', e.target.value)
                                        }
                                    />
                                ) : job.date || '—'}
                            </td>

                            <td>
                                <div className="action-buttons">
                                    {editingId === job.id ? (
                                        <>
                                            <button
                                                className="btn btn-primary"
                                                onClick={saveEdit}
                                            >
                                                Save
                                            </button>
                                            <button
                                                className="btn btn-secondary"
                                                onClick={() => {
                                                    setEditingId(null);
                                                    setEditedJob({});
                                                }}
                                            >
                                                Cancel
                                            </button>
                                        </>
                                    ) : (
                                        <>
                                            <button
                                                className="btn btn-secondary"
                                                onClick={() => startEdit(job)}
                                            >
                                                Edit
                                            </button>
                                            <button
                                                className="btn btn-danger"
                                                onClick={() => deleteJob(job.id)}
                                            >
                                                Delete
                                            </button>
                                        </>
                                    )}
                                </div>
                            </td>
                        </tr>
                    ))}

                    {list.length === 0 && (
                        <tr>
                            <td colSpan="7" className="empty-state">
                                No applications found. Try changing the filters.
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );

    const renderDashboard = () => (
        <>
            <div className="welcome-panel">
                <h2>Welcome to your job dashboard!</h2>
                <p>
                    Track applications, monitor progress and keep your job
                    search organized.
                </p>
            </div>

            <div className="stats-grid">
                {cards.map(card => (
                    <div className="stat-card" key={card.title}>
                        <span className="stat-icon">{card.icon}</span>
                        <p>{card.title}</p>
                        <h2>{card.count}</h2>
                    </div>
                ))}
            </div>

            <section className="panel">
                <div className="section-heading">
                    <div>
                        <h2>Recent applications</h2>
                        <p>Your latest job search activity.</p>
                    </div>
                    <button
                        className="btn btn-primary"
                        onClick={() => {
                            setPage('My Applications');
                            resetFilters();
                        }}
                    >
                        View all
                    </button>
                </div>

                {renderApplicationsTable(
                    [...jobs]
                        .sort((a, b) =>
                            String(b.date || '').localeCompare(String(a.date || ''))
                        )
                        .slice(0, 5)
                )}
            </section>
        </>
    );

    const renderMyApplications = () => (
        <>
            <section className="panel">
                <div className="section-heading">
                    <div>
                        <h2>Add a job application</h2>
                        <p>Keep every opportunity in one place.</p>
                    </div>
                </div>
                <JobForm onAddJob={addJob} />
            </section>

            <section className="panel">
                <div className="section-heading">
                    <div>
                        <h2>My applications</h2>
                        <p>
                            Showing {filteredJobs.length} of {jobs.length} applications.
                        </p>
                    </div>
                </div>

                <div className="toolbar">
                    <input
                        className="search-input"
                        type="search"
                        placeholder="Search title, company or location..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                    />

                    <select
                        value={filter}
                        onChange={e => setFilter(e.target.value)}
                    >
                        <option value="All">All statuses</option>
                        {statuses.map(status => (
                            <option key={status} value={status}>{status}</option>
                        ))}
                    </select>

                    <select
                        value={sortField}
                        onChange={e => setSortField(e.target.value)}
                    >
                        <option value="date">Date applied</option>
                        <option value="title">Job title</option>
                        <option value="company">Company</option>
                        <option value="status">Status</option>
                    </select>

                    <select
                        value={sortDirection}
                        onChange={e => setSortDirection(e.target.value)}
                    >
                        <option value="desc">Descending</option>
                        <option value="asc">Ascending</option>
                    </select>

                    <button
                        className="btn btn-secondary"
                        onClick={resetFilters}
                    >
                        Reset filters
                    </button>
                </div>

                {renderApplicationsTable(filteredJobs)}
            </section>
        </>
    );

    const renderInterviews = () => {
        const interviews = jobs
            .filter(job => job.status === 'Interviewing')
            .sort((a, b) =>
                String(b.interviewDate || b.date || '').localeCompare(
                    String(a.interviewDate || a.date || '')
                )
            );

        return (
            <section className="panel">
                <div className="section-heading">
                    <div>
                        <h2>Interview tracker</h2>
                        <p>
                            Applications currently in the interview stage,
                            sorted by date.
                        </p>
                    </div>
                    <span className="count-pill">
                        {interviews.length} interviews
                    </span>
                </div>

                {interviews.length === 0 ? (
                    <p className="empty-state">
                        No interviews yet. Update an application's status
                        to Interviewing to see it here.
                    </p>
                ) : (
                    <div className="interview-grid">
                        {interviews.map(job => (
                            <article className="interview-card" key={job.id}>
                                <span className="interview-symbol">📅</span>
                                <h3>{job.title}</h3>
                                <p>{job.company}</p>
                                <p>📍 {job.location || 'Location not added'}</p>
                                <p>
                                    Applied: {job.date || 'Date not added'}
                                </p>
                                {job.interviewDate && (
                                    <p>
                                        Interview date: {job.interviewDate}
                                    </p>
                                )}
                                <StatusBadge status={job.status} />
                                <button
                                    className="btn btn-secondary"
                                    onClick={() => openApplication(job)}
                                >
                                    View application
                                </button>
                            </article>
                        ))}
                    </div>
                )}
            </section>
        );
    };

    const renderAnalytics = () => {
        const total = jobs.length;
        const interviewRate = total
            ? Math.round((countStatus('Interviewing') / total) * 100)
            : 0;
        const offerRate = total
            ? Math.round((countStatus('Offered') / total) * 100)
            : 0;

        return (
            <>
                <div className="stats-grid">
                    {cards.map(card => (
                        <div className="stat-card" key={card.title}>
                            <span className="stat-icon">{card.icon}</span>
                            <p>{card.title}</p>
                            <h2>{card.count}</h2>
                        </div>
                    ))}
                </div>

                <section className="panel">
                    <div className="section-heading">
                        <div>
                            <h2>Application insights</h2>
                            <p>A quick view of your job hunt progress.</p>
                        </div>
                    </div>

                    {statuses.map(status => {
                        const count = countStatus(status);
                        const percent = total
                            ? Math.round((count / total) * 100)
                            : 0;

                        return (
                            <div className="analytics-row" key={status}>
                                <div className="analytics-label">
                                    <span>{status}</span>
                                    <strong>{count} ({percent}%)</strong>
                                </div>
                                <div className="progress-track">
                                    <div
                                        className={`progress-fill status-${status.toLowerCase()}`}
                                        style={{ width: `${percent}%` }}
                                    />
                                </div>
                            </div>
                        );
                    })}

                    <div className="insight-grid">
                        <div className="insight-card">
                            <p>Interview rate</p>
                            <h2>{interviewRate}%</h2>
                            <small>Applications currently interviewing</small>
                        </div>
                        <div className="insight-card">
                            <p>Offer rate</p>
                            <h2>{offerRate}%</h2>
                            <small>Applications resulting in offers</small>
                        </div>
                    </div>
                </section>
            </>
        );
    };

    const today = new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
    });

    return (
        <div className="tracker-layout">
            <aside className="sidebar">
                <div className="brand">
                    <span className="brand-mark">J</span>
                    <div>
                        <strong>JobTracker</strong>
                        <small>CAREER ORGANIZER</small>
                    </div>
                </div>

                <p className="nav-caption">WORKSPACE</p>

                <nav>
                    {navItems.map(item => (
                        <button
                            key={item.name}
                            className={`nav-item ${
                                page === item.name ? 'active' : ''
                            }`}
                            onClick={() => setPage(item.name)}
                        >
                            <span className="nav-icon">{item.icon}</span>
                            {item.name}
                            {item.name === 'Interviews' && (
                                <span className="nav-count">
                                    {countStatus('Interviewing')}
                                </span>
                            )}
                        </button>
                    ))}
                </nav>

                <div className="sidebar-bottom">
                    <span className="profile-avatar">
                        {(userName.trim().charAt(0) || 'V').toUpperCase()}
                    </span>

                    <div className="profile-details">
                        <div className="profile-name-row">
                            <strong>{userName}</strong>
                            <span>Job seeker</span>
                        </div>

                        <button
                            className="btn btn-secondary"
                            onClick={handleEditName}
                        >
                            Edit name
                        </button>
                    </div>
                </div>
            </aside>

            <main className="main-content">
                <header className="topbar">
                    <div>
                        <p className="eyebrow">YOUR CAREER WORKSPACE</p>
                        <h1>{page}</h1>
                    </div>
                    <span className="topbar-date">{today}</span>
                </header>

                {page === 'Dashboard' && renderDashboard()}
                {page === 'My Applications' && renderMyApplications()}
                {page === 'Interviews' && renderInterviews()}
                {page === 'Analytics' && renderAnalytics()}

                <footer className="footer">
                    © {new Date().getFullYear()} Job Application Tracker
                    {' · '}Built by {userName}
                </footer>
            </main>
        </div>
    );
}

export default App;
