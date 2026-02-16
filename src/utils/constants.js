export const STORAGE_KEY = 'joblog_applications';
export const DARK_MODE_KEY = 'joblog_darkmode';

export const STATUS_OPTIONS = [
    { value: 'Planning', label: 'Planning', color: 'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300', dot: 'bg-slate-400' },
    { value: 'Applied', label: 'Applied', color: 'bg-sky-100 text-sky-700 dark:bg-sky-900/40 dark:text-sky-300', dot: 'bg-sky-500' },
    { value: 'Test Received', label: 'Test Received', color: 'bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-300', dot: 'bg-violet-500' },
    { value: 'Interview', label: 'Interview', color: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300', dot: 'bg-amber-500' },
    { value: 'Offer', label: 'Offer', color: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300', dot: 'bg-emerald-500' },
    { value: 'Rejected', label: 'Rejected', color: 'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300', dot: 'bg-rose-500' },
];

export const LOCATION_OPTIONS = ['Remote', 'Onsite', 'Hybrid'];

export const SORT_OPTIONS = [
    { value: 'newest', label: 'Newest Applied' },
    { value: 'oldest', label: 'Oldest Applied' },
    { value: 'company', label: 'Company Name' },
];

export const EMPTY_JOB = {
    company: '',
    role: '',
    dateApplied: new Date().toISOString().split('T')[0],
    jobLink: '',
    location: 'Remote',
    status: 'Applied',
    notes: '',
};
