import { useState, useRef, useEffect } from 'react';
import { STATUS_OPTIONS } from '../utils/constants';

export default function StatusBadge({ status, onStatusChange }) {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);

    const current = STATUS_OPTIONS.find((s) => s.value === status) || STATUS_OPTIONS[0];

    useEffect(() => {
        function handleClickOutside(e) {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
                setIsOpen(false);
            }
        }
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <div className="relative inline-block" ref={dropdownRef}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold ${current.color} hover:ring-2 hover:ring-offset-1 hover:ring-gray-300 dark:hover:ring-gray-600 dark:hover:ring-offset-gray-800 transition-all duration-200 cursor-pointer`}
            >
                <span className={`w-1.5 h-1.5 rounded-full ${current.dot}`} />
                {current.label}
                <svg className={`w-3 h-3 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                </svg>
            </button>

            {isOpen && (
                <div className="absolute z-50 mt-1.5 left-0 w-44 bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-200 dark:border-gray-700 py-1.5 animate-in fade-in slide-in-from-top-1">
                    {STATUS_OPTIONS.map((option) => (
                        <button
                            key={option.value}
                            onClick={() => {
                                onStatusChange(option.value);
                                setIsOpen(false);
                            }}
                            className={`w-full px-3 py-2 text-left text-sm flex items-center gap-2 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors ${option.value === status ? 'bg-gray-50 dark:bg-gray-700/30' : ''
                                }`}
                        >
                            <span className={`w-2 h-2 rounded-full ${option.dot}`} />
                            <span className="text-gray-700 dark:text-gray-300 font-medium">{option.label}</span>
                            {option.value === status && (
                                <svg className="w-4 h-4 text-teal-500 ml-auto" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                                </svg>
                            )}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
