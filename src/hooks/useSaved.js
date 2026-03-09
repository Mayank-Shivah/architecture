import { useState, useEffect } from 'react';

export default function useSaved(initial = []) {
    const [savedIds, setSavedIds] = useState(() => {
        try {
            const stored = localStorage.getItem('savedIds');
            return stored ? JSON.parse(stored) : initial;
        } catch {
            return initial;
        }
    });

    useEffect(() => {
        try {
            localStorage.setItem('savedIds', JSON.stringify(savedIds));
        } catch (_) {
            // Silently fail if localStorage is unavailable
        }
    }, [savedIds]);

    const toggle = id => {
        setSavedIds(prev =>
            prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
        );
    };

    return { savedIds, toggle };
}