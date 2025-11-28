import { Navigate, Route, Routes } from "react-router";
import "./App.css";
import LoginPage from "./pages/LoginPage";
import ChatPage from "./pages/ChatPage";
import SignUpPage from "./pages/SignUpPage";
import ProtectedRoute from "./components/ProtectedRoute";
import { SocketProvider } from "./context/SocketContext";
import { useAuth } from "./context/AuthContext";

function ChatPageWithSocket() {
  const auth = useAuth();
  if (!auth) {
    return null; // AuthProvider should always provide context
  }
  return (
    <SocketProvider user={auth.currentUser}>
      <ChatPage />
    </SocketProvider>
  );
}

function App() {
  return (
    <Routes>
      <Route path={"/"} element={<Navigate to={"/chat"} />} />
      <Route path={"auth"}>
        <Route path={"login"} element={<LoginPage />} />
        <Route path={"signup"} element={<SignUpPage />} />
      </Route>
      <Route
        path={"chat"}
        element={
          <ProtectedRoute>
            <ChatPageWithSocket />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default App;
