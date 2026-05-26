import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Authentication/Login.jsx';
import PrivateRoute from './components/PrivateRoute.jsx';
import Home from './components/Home/Home.jsx';
import UserInfo from './components/UserInfo.jsx'; 
import Posts from './components/Home/Posts/Posts.jsx'; 
// ==== שורת הייבוא החדשה שהייתה חסרה: ====
import PostDetail from './components/Home/Posts/PostDetail.jsx'; 
import { AuthProvider } from './context/AuthContext.jsx';
import SignUp from './components/Authentication/SignUp.jsx';

const TodosPlaceholder = () => <h2>רשימת מטלות (Todos)</h2>;

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
          <Route element={<PrivateRoute />}>
            <Route element={<Home />}>
              <Route path="/users/:username/info" element={<UserInfo />} />
              <Route path="/users/:username/posts" element={<Posts />} />
              {/* עכשיו הראוטר יזהה את הרכיב בצורה מושלמת */}
              <Route path="/users/:username/posts/:postId" element={<PostDetail />} />
            </Route>
          </Route>

          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;