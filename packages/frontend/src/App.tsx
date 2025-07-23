import { Navigate, Route, Routes } from 'react-router-dom';
import { LoginForm } from './component/auth/LoginForm';
import { RegisterForm } from './component/auth/RegisterForm';
import { ChatPage } from './component/chat/ChatPage';
import { AuthProvider } from './context/auth/AuthProvider';
import { useContext } from 'react';
import { AuthContext } from './context/auth/AuthContext';

const ProtectedRoute = ({ children }: { children: JSX.Element }) => {
  const { isAuthenticated, loading } = useContext(AuthContext);
  if(loading) return <div>Loading...</div>;
  return isAuthenticated ? children : <Navigate to="/login" />;
};

const HomeRedirect = () => {
  const { isAuthenticated } = useContext(AuthContext);
  return isAuthenticated ? <Navigate to="/chat" /> : <Navigate to="/login" />;
};

function App() {
  return (
    <>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<HomeRedirect />} />
          <Route path="/login" element={<LoginForm />} />
          <Route path="/register" element={<RegisterForm />} />
          <Route
            path="/chat"
            element={
              <ProtectedRoute>
                <ChatPage />
              </ProtectedRoute>
            }
          />
        </Routes>
      </AuthProvider>
    </>
  );
}

export default App;
