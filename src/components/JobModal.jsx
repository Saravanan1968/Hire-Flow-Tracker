import { useState, useEffect } from 'react';
import { STATUS_OPTIONS, LOCATION_OPTIONS, EMPTY_JOB } from '../utils/constants';

export default function JobModal({ isOpen, job, onSave, onClose }) {
    const [form, setForm] = useState(EMPTY_JOB);
    const isEditing = !!job;

    useEffect(() => {
        if (job) {
            setForm({ ...job });
        } else {
            setForm({ ...EMPTY_JOB, dateApplied: new Date().toISOString().split('T')[0] });
        }
    }, [job, isOpen]);

    if (!isOpen) return null;

    function handleChange(e) {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    }

    function handleSubmit(e) {
        e.preventDefault();
        if (!form.company.trim() || !form.role.trim()) return;
        onSave(form);
    }

    const inputClass =
        'w-full px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-sm text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-teal-500/40 focus:border-teal-400 transition-all';

    const labelClass = 'block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5';

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <div className="absolute inset-0 bg-black/50 modal-backdrop" onClick={onClose} />

            {/* Modal */}
            <div className="relative bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 w-full max-w-lg max-h-[90vh] overflow-y-auto">
                {/* Header */}
                <div className="sticky top-0 bg-white dark:bg-gray-800 border-b border-gray-100 dark:border-gray-700 px-6 py-4 rounded-t-2xl flex items-center justify-between">
                    <div>
                        <h2 className="text-lg font-bold text-gray-900 dark:text-white">
                            {isEditing ? 'Edit Application' : 'Add New Application'}
                        </h2>
                        <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">
                            {isEditing ? 'Update the details below' : 'Fill in the details of your application'}
                        </p>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 rounded-xl text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
                    >
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="px-6 py-5 space-y-4">
                    {/* Company & Role */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className={labelClass}>
                                Company Name <span className="text-rose-400">*</span>
                            </label>
                            <input
                                type="text"
                                name="company"
                                value={form.company}
                                onChange={handleChange}
                                placeholder="e.g. Google"
                                required
                                className={inputClass}
                            />
                        </div>
                        <div>
                            <label className={labelClass}>
                                Role <span className="text-rose-400">*</span>
                            </label>
                            <input
                                type="text"
                                name="role"
                                value={form.role}
                                onChange={handleChange}
                                placeholder="e.g. Frontend Engineer"
                                required
                                className={inputClass}
                            />
                        </div>
                    </div>

                    {/* Date & Location */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className={labelClass}>Date Applied</label>
                            <input
                                type="date"
                                name="dateApplied"
                                value={form.dateApplied}
                                onChange={handleChange}
                                className={inputClass}
                            />
                        </div>
                        <div>
                            <label className={labelClass}>Location</label>
                            <select name="location" value={form.location} onChange={handleChange} className={inputClass}>
                                {LOCATION_OPTIONS.map((loc) => (
                                    <option key={loc} value={loc}>
                                        {loc}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* Job Link */}
                    <div>
                        <label className={labelClass}>Job Link</label>
                        <input
                            type="url"
                            name="jobLink"
                            value={form.jobLink}
                            onChange={handleChange}
                            placeholder="https://careers.company.com/..."
                            className={inputClass}
                        />
                    </div>

                    {/* Status */}
                    <div>
                        <label className={labelClass}>Status</label>
                        <select name="status" value={form.status} onChange={handleChange} className={inputClass}>
                            {STATUS_OPTIONS.map((s) => (
                                <option key={s.value} value={s.value}>
                                    {s.label}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Notes */}
                    <div>
                        <label className={labelClass}>Notes</label>
                        <textarea
                            name="notes"
                            value={form.notes}
                            onChange={handleChange}
                            placeholder="Any additional notes or reminders…"
                            rows={3}
                            className={inputClass + ' resize-none'}
                        />
                    </div>

                    {/* Buttons */}
                    <div className="flex gap-3 pt-2">
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-600 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="flex-1 px-4 py-2.5 rounded-xl bg-gradient-to-r from-teal-600 to-cyan-500 hover:from-teal-700 hover:to-cyan-600 text-white text-sm font-semibold shadow-lg shadow-teal-500/20 hover:shadow-teal-500/30 transition-all"
                        >
                            {isEditing ? 'Update Job' : 'Save Job'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
