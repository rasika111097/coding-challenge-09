//src /components/Notification.jsx
import React from 'react';


const typeStyle = {
    success: {
        bg: "#22c55e",
        title: 'Success',
        icon: '✓',
    },
    error: {
        bg: "#ef4444",
        title: 'Error',
        icon: '!',
    },
    warning: {
        bg: "#facc15",
        title: 'Warning',
        icon: '⚠',
    },

    info: {
        bg: "#3b82f6",
        title: 'Info',
        icon: 'ℹ',
    }
};

const Notification = ({ type = 'info', message }) => {
    const { bg, title, icon } = typeStyle[type];
    return (
        <div className="alert">
            <div className="icon" style={{ background: bg }}>
                {icon}

            </div>
            <div className="content">
                <h3 style={{ color: bg }}>{title}</h3>
                <p>{message}</p>

            </div>
        </div >




    );
};

export default Notification;