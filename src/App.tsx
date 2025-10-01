// App.tsx
import { Routes, Route, /*Link*/ } from 'react-router-dom';
import Homepage from './pages/homepage';
import Chat from './pages/chat';
import Dashboard from './pages/dashboard'
import Sages from './pages/sages'
import './App.css';

export default function App() {
  return (
    <div className="min-h-screen">
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/chandchat" element={<Chat />} />
        <Route path="/dashboard" element={<Dashboard   />} />
        <Route path="/sages" element={<Sages />} />
        <Route path="*" element={<div>404 Not Found</div>} />
      </Routes>
    </div>
  );
}
