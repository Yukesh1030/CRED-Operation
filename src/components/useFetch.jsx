import { useState, useEffect } from 'react'; // FIXED: Added missing imports

// FIXED: Renamed function to camelCase 'useFetch' to follow React Hook rules
function useFetch(url) {
    const [data, setData] = useState(null); // FIXED: Initial state null is better for objects
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        setTimeout(() => {
            fetch(url)
                .then(res => res.json())
                .then(data => setData(data))
                .catch(error => setError(error.message))
                .finally(() => setLoading(false));
        }, 2000);
    }, [url]); // FIXED: Added dependency 'url' to avoid stale closures

    // FIXED: Removed JSX from hook. Hooks should return data, not render UI.
    return { data, loading, error };
}

export default useFetch; // FIXED: Added missing export
