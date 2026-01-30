import './App.css'
import React, { useState, useContext } from 'react';
import Navbar from "./components/layout/Navbar.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import BoardDetail from "./pages/BoardDetail.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import AuthProvider, {AuthContext} from "./context/AuthContext.jsx";


const AppContent = () => {
    const { user } = useContext(AuthContext);
    const [view, setView] = useState('dashboard');
    const [activeBoardId, setActiveBoardId] = useState(null);

    if (!user) return <LoginPage />;

    return (
        <div className="min-h-screen bg-slate-50">
            <Navbar
                showBack={view === 'detail'}
                onBack={() => setView('dashboard')}
            />
            <main className="max-w-6xl mx-auto px-6 py-10">
                {view === 'dashboard' ? (
                    <Dashboard onSelectBoard={(id) => { setActiveBoardId(id); setView('detail'); }} />
                ) : (
                    <BoardDetail boardId={activeBoardId} onBack={() => setView('dashboard')} />
                )}
            </main>
        </div>
    );
};

function App() {
  return (
      <AuthProvider>
          <AppContent />
      </AuthProvider>
  )
}

export default App
