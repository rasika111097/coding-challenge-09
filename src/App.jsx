//src/app.jsx
import React from 'react';
import Notification from './components/Notification';

const App = () => {
    return (
        <div className="container">
            <Notification
            type="success" 
            message="This is a success message!" />
            <Notification 
            type="error"
            message="This is an error message!" />
            <Notification 
            type="warning" 
            message="This is a warning message!" />
            <Notification 
            type="info" 
            message="This is an info message!" />
        </div>
    );
};

export default App;