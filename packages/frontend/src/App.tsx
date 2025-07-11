import { Navigate, Route, Routes } from 'react-router-dom';
import { LoginForm } from './component/auth/LoginForm';
import { RegisterForm } from './component/auth/RegisterForm';
import { ChatPage } from './component/chat/ChatPage';

const ProtectedRoute = ({ children }: { children: JSX.Element }) => {
  const isAuthenticated = false;
  return isAuthenticated ? children : <Navigate to="/login" />;
};

const HomeRedirect = () => {
  const isAuthenticated = false;
  return isAuthenticated ? <Navigate to="/chat" /> : <Navigate to="/login" />;
};

function App() {

  return (
    <>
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
    </>
  );
}

export default App;
