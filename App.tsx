
import React, { useState, useEffect } from 'react';
import { Screen, User } from './types';
import { LoginScreen } from './screens/LoginScreen';
import { DashboardScreen } from './screens/DashboardScreen';
import { RegisterScreen } from './screens/RegisterScreen';
import { authService } from './services/authService';

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>(Screen.LOGIN);
  const [user, setUser] = useState<User | null>(null);
  const [isInitializing, setIsInitializing] = useState(true);

  useEffect(() => {
    const session = authService.getSession();
    if (session) {
      setUser(session);
      setCurrentScreen(Screen.DASHBOARD);
    }
    setIsInitializing(false);
  }, []);

  const handleLogin = (authenticatedUser: User) => {
    setUser(authenticatedUser);
    setCurrentScreen(Screen.DASHBOARD);
  };

  const handleRegister = (username: string) => {
    setUser({ username });
    setCurrentScreen(Screen.DASHBOARD);
  };

  const handleLogout = () => {
    authService.logout();
    setUser(null);
    setCurrentScreen(Screen.LOGIN);
  };

  if (isInitializing) {
    return <div className="h-screen w-full flex items-center justify-center bg-[#f8f9fc] text-[#4c669a]">Loading...</div>;
  }

  const renderScreen = () => {
    switch (currentScreen) {
      case Screen.LOGIN:
        return <LoginScreen onNavigate={setCurrentScreen} onLogin={handleLogin} />;
      case Screen.REGISTER:
        return <RegisterScreen onNavigate={setCurrentScreen} onRegister={handleRegister} />;
      case Screen.DASHBOARD:
        if (!user) return <LoginScreen onNavigate={setCurrentScreen} onLogin={handleLogin} />;
        return <DashboardScreen user={user} onLogout={handleLogout} />;
      default:
        return <LoginScreen onNavigate={setCurrentScreen} onLogin={handleLogin} />;
    }
  };

  return (
    <div className="min-h-screen">
      {renderScreen()}
    </div>
  );
};

export default App;
