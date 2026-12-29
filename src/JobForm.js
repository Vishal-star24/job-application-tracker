import React, { useState } from 'react';

function JobForm({ onAddJob }) {
    const [title, setTitle] = useState('');
    const [company, setCompany] = useState('');
    const [location, setLocation] = useState('');
    const [jobType, setJobType] = useState('Full-time');
    const [status, setStatus] = useState('Applied');

    const [date, setDate] = useState(() =>
        new Date().toISOString().split('T')[0]
    );

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!title.trim() || !company.trim()) {
            return;
        }

        const newJob = {
            title: title.trim(),
            company: company.trim(),
            location: location.trim(),
            jobType,
            status,
            date,
        };

        onAddJob(newJob);

        // Reset form after adding a job
        setTitle('');
        setCompany('');
        setLocation('');
        setJobType('Full-time');
        setStatus('Applied');
        setDate(new Date().toISOString().split('T')[0]);
    };

    return (
        <form onSubmit={handleSubmit} className="job-form">
            <input
                type="text"
                placeholder="Job Title *"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                maxLength={100}
            />

            <input
                type="text"
                placeholder="Company Name *"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                required
                maxLength={100}
            />

            <input
                type="text"
                placeholder="Location (e.g. Delhi)"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                maxLength={100}
            />

            <select
                value={jobType}
                onChange={(e) => setJobType(e.target.value)}
                aria-label="Job type"
            >
                <option value="Full-time">Full-time</option>
                <option value="Part-time">Part-time</option>
                <option value="Internship">Internship</option>
                <option value="Remote">Remote</option>
                <option value="Hybrid">Hybrid</option>
            </select>

            <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                aria-label="Application status"
            >
                <option value="Applied">Applied</option>
                <option value="Interviewing">Interviewing</option>
                <option value="Offered">Offered</option>
                <option value="Rejected">Rejected</option>
            </select>

            <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
                aria-label="Date applied"
            />

            <button type="submit">+ Add Application</button>
        </form>
    );
}

export default JobForm;