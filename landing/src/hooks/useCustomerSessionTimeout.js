import { useEffect, useRef, useCallback } from 'react';

const EVENTS = ['mousemove', 'click', 'keydown', 'scroll'];

const useCustomerSessionTimeout = (userRole, onLogout) => {
    const timerRef = useRef(null);

    const logoutUser = useCallback(() => {
        // Clear local storage and state
        localStorage.removeItem('token');
        localStorage.removeItem('role');
        localStorage.removeItem('lastActivity');

        // Trigger logout in parent
        onLogout();

        // Show alert (using simple alert as requested, can be replaced with modal if needed)
        alert("Session expired due to inactivity. Please login again.");

        // Redirect happens via state change in App.js usually
        // But we can force reload if needed, though state change is better
    }, [onLogout]);

    const resetTimer = useCallback(() => {
        if (userRole !== 'customer') return;

        // Clear existing timer
        if (timerRef.current) clearTimeout(timerRef.current);

        // Set new timer for 15 minutes (15 * 60 * 1000)
        timerRef.current = setTimeout(logoutUser, 1 * 60 * 1000);

        // Update last activity time
        localStorage.setItem('lastActivity', Date.now().toString());
    }, [userRole, logoutUser]);

    useEffect(() => {
        if (userRole !== 'customer') return;

        // Check for existing session validity on mount
        const lastActivity = localStorage.getItem('lastActivity');
        if (lastActivity) {
            const elapsed = Date.now() - parseInt(lastActivity, 10);
            if (elapsed > 15 * 60 * 1000) {
                logoutUser();
                return;
            }
        }

        // Initialize timer
        resetTimer();

        // Add event listeners
        EVENTS.forEach(event => {
            window.addEventListener(event, resetTimer);
        });

        // Cleanup
        return () => {
            if (timerRef.current) clearTimeout(timerRef.current);
            EVENTS.forEach(event => {
                window.removeEventListener(event, resetTimer);
            });
        };
    }, [userRole, resetTimer, logoutUser]);

    return; // No return value needed
};

export default useCustomerSessionTimeout;
