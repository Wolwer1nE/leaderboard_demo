import {useEffect, useState} from "react";

const DEFAULT_API_BASE = "http://localhost:4567"

function useStudents() {
    const [rawStudents, setRawStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const controller = new AbortController();
        async function fetchStudents() {
            try {
                setLoading(true);
                setError(null);
                const api_base = import.meta.env.VITE_API_BASE ?? DEFAULT_API_BASE;
                const response = await fetch(`${api_base}/students`, {signal: controller.signal});
                if (!response.ok) {
                    throw new Error(`Failed to fetch students. Status: ${response.status}`);
                }
                const payload = await response.json();
                setRawStudents(payload);
            }
            catch (error) {
                if (error.name !== "AbortError") {
                    setError(error);
                }
            }
            finally {
                setLoading(false);
            }
        }
        fetchStudents();
        return () => controller.abort();
        },
        []);

    return { rawStudents, loading, error };
}

export { useStudents };