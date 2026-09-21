import { useEffect } from "react";

const Toast = ({ message, onClose }) => {

    useEffect(() => {

        const timer = setTimeout(() => {
            onClose();
        }, 3000);

        return () => {
            clearTimeout(timer);
        };

    }, [message, onClose]);

    return (
        <div className="fixed right-6 top-6 z-50 rounded-xl border border-green-200 bg-green-50 px-5 py-4 shadow-lg">
            <p className="text-sm font-medium text-green-700">
                ✓ {message}
            </p>
        </div>
    );
};

export default Toast;