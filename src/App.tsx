// App.tsx
import { Routes, Route, /*Link*/ } from 'react-router-dom';
import Chat from './pages/chat';
import Dashboard from './pages/dashboard'
import Sages from './pages/sages'
import './App.css';
import Homepage1 from './pages/homepage1';

export default function App() {
  return (
    <div className="min-h-screen">
      <Routes>
        <Route path="/" element={<Homepage1 />} />
        <Route path="/chandchat" element={<Chat />} />
        <Route path="/dashboard" element={<Dashboard   />} />
        <Route path="/sages" element={<Sages />} />
        <Route path="*" element={<div>404 Not Found</div>} />
      </Routes>
    </div>
  );
}
