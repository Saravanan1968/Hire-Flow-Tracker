import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import DashboardStats from './components/DashboardStats';
import JobTable from './components/JobTable';
import JobModal from './components/JobModal';
import SearchBar from './components/SearchBar';
import FilterSortBar from './components/FilterSortBar';
import ConfirmDeleteDialog from './components/ConfirmDeleteDialog';
import { loadJobs, saveJobs, generateId } from './utils/helpers';
// import { mockJobs } from './utils/mockData';
import { DARK_MODE_KEY } from './utils/constants';

export default function App() {
    // Dark mode
    const [darkMode, setDarkMode] = useState(() => {
        const saved = localStorage.getItem(DARK_MODE_KEY);
        if (saved !== null) return saved === 'true';
        return window.matchMedia('(prefers-color-scheme: dark)').matches;
    });

    // Jobs
    const [jobs, setJobs] = useState(() => {
        const saved = loadJobs();
        return saved !== null ? saved : [];
    });

    // UI state
    const [searchQuery, setSearchQuery] = useState('');
    const [filterStatus, setFilterStatus] = useState('All');
    const [sortBy, setSortBy] = useState('newest');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingJob, setEditingJob] = useState(null);
    const [deleteTarget, setDeleteTarget] = useState(null);

    // Persist dark mode
    useEffect(() => {
        localStorage.setItem(DARK_MODE_KEY, String(darkMode));
        if (darkMode) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [darkMode]);

    // Persist jobs
    useEffect(() => {
        saveJobs(jobs);
    }, [jobs]);

    // Filter, search, sort
    const filteredJobs = jobs
        .filter((job) => {
            if (filterStatus !== 'All' && job.status !== filterStatus) return false;
            if (searchQuery.trim()) {
                const q = searchQuery.toLowerCase();
                return (
                    job.company.toLowerCase().includes(q) ||
                    job.role.toLowerCase().includes(q)
                );
            }
            return true;
        })
        .sort((a, b) => {
            if (sortBy === 'newest') return new Date(b.dateApplied) - new Date(a.dateApplied);
            if (sortBy === 'oldest') return new Date(a.dateApplied) - new Date(b.dateApplied);
            if (sortBy === 'company') return a.company.localeCompare(b.company);
            return 0;
        });

    // Handlers
    function handleSaveJob(formData) {
        if (editingJob) {
            setJobs((prev) => prev.map((j) => (j.id === editingJob.id ? { ...formData, id: editingJob.id } : j)));
        } else {
            setJobs((prev) => [{ ...formData, id: generateId() }, ...prev]);
        }
        setIsModalOpen(false);
        setEditingJob(null);
    }

    function handleEdit(job) {
        setEditingJob(job);
        setIsModalOpen(true);
    }

    function handleDeleteRequest(job) {
        setDeleteTarget(job);
    }

    function handleDeleteConfirm() {
        if (deleteTarget) {
            setJobs((prev) => prev.filter((j) => j.id !== deleteTarget.id));
            setDeleteTarget(null);
        }
    }

    function handleStatusChange(jobId, newStatus) {
        setJobs((prev) => prev.map((j) => (j.id === jobId ? { ...j, status: newStatus } : j)));
    }

    function handleAddNew() {
        setEditingJob(null);
        setIsModalOpen(true);
    }

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-theme">
            <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard</h2>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                            Track and manage your job applications
                        </p>
                    </div>
                    <button
                        onClick={handleAddNew}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-teal-600 to-cyan-500 hover:from-teal-700 hover:to-cyan-600 text-white text-sm font-semibold shadow-lg shadow-teal-500/20 hover:shadow-teal-500/30 transition-all duration-200 hover:-translate-y-0.5"
                    >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                        </svg>
                        Add Job
                    </button>
                </div>

                {/* Stats */}
                <DashboardStats jobs={jobs} />

                {/* Search & Filter Bar */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 mb-6">
                    <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
                    <FilterSortBar
                        filterStatus={filterStatus}
                        setFilterStatus={setFilterStatus}
                        sortBy={sortBy}
                        setSortBy={setSortBy}
                    />
                </div>

                {/* Results count */}
                <div className="flex items-center justify-between mb-4">
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                        Showing <span className="font-semibold text-gray-700 dark:text-gray-300">{filteredJobs.length}</span>{' '}
                        {filteredJobs.length === 1 ? 'application' : 'applications'}
                        {filterStatus !== 'All' && (
                            <span>
                                {' '}
                                · filtered by{' '}
                                <span className="font-medium text-teal-600 dark:text-teal-400">{filterStatus}</span>
                            </span>
                        )}
                    </p>
                </div>

                {/* Table */}
                <div className="bg-white dark:bg-gray-800/50 rounded-2xl border border-gray-200 dark:border-gray-700/50 shadow-sm overflow-hidden">
                    <JobTable
                        jobs={filteredJobs}
                        onEdit={handleEdit}
                        onDelete={handleDeleteRequest}
                        onStatusChange={handleStatusChange}
                    />
                </div>
            </main>

            {/* Footer */}
            <footer className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 mt-8">
                <p className="text-center text-xs text-gray-400 dark:text-gray-600">
                    HireFlow © {new Date().getFullYear()} · All data stored locally in your browser
                </p>
            </footer>

            {/* Modal */}
            <JobModal
                isOpen={isModalOpen}
                job={editingJob}
                onSave={handleSaveJob}
                onClose={() => {
                    setIsModalOpen(false);
                    setEditingJob(null);
                }}
            />

            {/* Delete Confirmation */}
            <ConfirmDeleteDialog
                isOpen={!!deleteTarget}
                jobName={deleteTarget ? `${deleteTarget.company} – ${deleteTarget.role}` : ''}
                onConfirm={handleDeleteConfirm}
                onCancel={() => setDeleteTarget(null)}
            />
        </div>
    );
}
