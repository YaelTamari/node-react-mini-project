import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Authentication/Login.jsx';
import PrivateRoute from './components/PrivateRoute.jsx';
import Home from './components/Home/Home.jsx';
import UserInfo from './components/UserInfo.jsx'; 
import Posts from './components/Home/Posts/Posts.jsx'; // היבוא החדש של הפוסטים האמיתיים
import { AuthProvider } from './context/AuthContext.jsx';

const TodosPlaceholder = () => <h2>רשימת מטלות (Todos)</h2>;

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          
          <Route element={<PrivateRoute />}>
            <Route element={<Home />}>
              <Route path="/users/:username/info" element={<UserInfo />} />
              {/* החלפת ה-Placeholder ברכיב ה-Posts האמיתי המחובר לשרת */}
              <Route path="/users/:username/posts" element={<Posts />} />
            </Route>
          </Route>

          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;














// import React from 'react';
// import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
// import Login from './components/Authentication/Login.jsx';
// import PrivateRoute from './components/PrivateRoute.jsx';
// import Home from './components/Home/Home.jsx';
// import UserInfo from './components/UserInfo.jsx'; // היבוא החדש
// import { AuthProvider } from './context/AuthContext.jsx';

// // פלייסהולדרים זמניים שעוד מעט נחליף אותם
// const TodosPlaceholder = () => <h2>רשימת מטלות (Todos)</h2>;
// const PostsPlaceholder = () => <h2>רשימת פוסטים (Posts)</h2>;

// function App() {
//   return (
//     <AuthProvider>
//       <Router>
//         <Routes>
//           <Route path="/login" element={<Login />} />
          
//           <Route element={<PrivateRoute />}>
//             <Route element={<Home />}>
//               {/* החלפת ה-Placeholder ברכיב ה-UserInfo האמיתי */}
//               <Route path="/users/:username/info" element={<UserInfo />} />
//               <Route path="/users/:username/posts" element={<PostsPlaceholder />} />
//             </Route>
//           </Route>

//           <Route path="*" element={<Navigate to="/login" replace />} />
//         </Routes>
//       </Router>
//     </AuthProvider>
//   );
// }

// export default App;