import { useEffect, useState } from "react";

const Toast = ({ message }) => {

    const [visible, setVisible] = useState(true)

    useEffect(() => {

        const timer = setTimeout(() => {
            setVisible(false)
        }, 3000)

        return () => {
            clearTimeout(timer)
        }

    }, [])

if (!visible) {
    return null;
}

    return (
        <div className="fixed right-6 top-6 z-50 rounded-xl border border-green-200 bg-green-50 px-5 py-4 shadow-lg">
            <p className="text-sm font-medium text-green-700">
                ✓ {message}
            </p>
        </div>
    )
}

export default Toast