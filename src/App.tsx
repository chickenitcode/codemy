import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { Navbar } from './components/Navbar';
import { Landing } from './pages/Landing';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { ForgotPassword } from './pages/ForgotPassword';
import { Courses } from './pages/Courses';
import { CourseDetail } from './pages/CourseDetail';
import { Checkout } from './pages/Checkout';
import { Dashboard } from './pages/Dashboard';
import { LearnCourse } from './pages/LearnCourse';
import { Assignments } from './pages/Assignments';
import { Profile } from './pages/Profile';
import { Payments } from './pages/Payments';
import { LiveClass } from './pages/LiveClass';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <>{children}</> : <Navigate to="/login" />;
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<><Navbar /><Landing /></>} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/courses" element={<><Navbar /><Courses /></>} />
      <Route path="/courses/:slug" element={<><Navbar /><CourseDetail /></>} />
      <Route path="/checkout/:courseId" element={<ProtectedRoute><><Navbar /><Checkout /></></ProtectedRoute>} />
      <Route path="/dashboard" element={<ProtectedRoute><><Navbar /><Dashboard /></></ProtectedRoute>} />
      <Route path="/learn/:slug" element={<ProtectedRoute><LearnCourse /></ProtectedRoute>} />
      <Route path="/assignments/:courseSlug" element={<ProtectedRoute><><Navbar /><Assignments /></></ProtectedRoute>} />
      <Route path="/profile" element={<ProtectedRoute><><Navbar /><Profile /></></ProtectedRoute>} />
      <Route path="/payments" element={<ProtectedRoute><><Navbar /><Payments /></></ProtectedRoute>} />
      <Route path="/live/:sessionId" element={<ProtectedRoute><LiveClass /></ProtectedRoute>} />
    </Routes>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
