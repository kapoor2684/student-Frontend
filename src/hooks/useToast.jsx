import { useState, useRef } from "react";


export function useToast(durationMs = 3000) {
    const [toast, setToast] = useState(null);
    const timerRef = useRef(null);

    const showToast = (msg, type = "success") => {
        setToast({ msg, type });
        clearTimeout(timerRef.current);
        timerRef.current = setTimeout(() => setToast(null), durationMs);
    };

    const hideToast = () => {
        clearTimeout(timerRef.current);
        setToast(null);
    };

    return { toast, showToast, hideToast };
}