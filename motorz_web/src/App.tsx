import React from 'react';
import AppRouter from './routes';
import './styles/globals.css';

// Global App Component
const App: React.FC = () => {
  return (
    <div className="App">
      <AppRouter />
    </div>
  );
};

export default App;