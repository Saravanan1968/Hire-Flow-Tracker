import { STORAGE_KEY } from './constants';

export function generateId() {
    if (typeof crypto !== 'undefined' && crypto.randomUUID) {
        return crypto.randomUUID();
    }
    return Date.now().toString(36) + Math.random().toString(36).substring(2);
}

export function loadJobs() {
    try {
        const data = localStorage.getItem(STORAGE_KEY);
        return data ? JSON.parse(data) : null;
    } catch {
        return null;
    }
}

export function saveJobs(jobs) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(jobs));
    } catch (e) {
        console.error('Failed to save to LocalStorage:', e);
    }
}

export function isFollowUpNeeded(dateApplied, status) {
    if (status !== 'Applied') return false;
    const applied = new Date(dateApplied);
    const now = new Date();
    const diffMs = now - applied;
    const diffDays = diffMs / (1000 * 60 * 60 * 24);
    return diffDays >= 7;
}

export function formatDate(dateStr) {
    if (!dateStr) return '—';
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
    });
}

export function truncateText(text, maxLength = 40) {
    if (!text) return '—';
    return text.length > maxLength ? text.substring(0, maxLength) + '…' : text;
}
