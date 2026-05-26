import React, { useState, useEffect, useContext } from "react";
import { AuthContext } from "../../../context/AuthContext";
import { apiRequest } from "../../../services/api";
import PostItem from "./PostItem";

const Posts = () => {
  const { user } = useContext(AuthContext);
  const [posts, setPosts] = useState([]);
  const [newTitle, setNewTitle] = useState("");
  const [newBody, setNewBody] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  // 1. שליפת כל הפוסטים מה-MySQL דרך השרת
  const fetchPosts = async () => {
    setIsLoading(true);
    setError("");
    try {
      const data = await apiRequest("/posts");
      setPosts(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  // 2. הוספת פוסט חדש
  const addPostHandler = async (e) => {
    e.preventDefault();
    if (!newTitle.trim() || !newBody.trim()) return;
    setError("");

    try {
      const createdPost = await apiRequest("/posts", {
        method: "POST",
        body: {
          user_id: user.id,
          title: newTitle,
          body: newBody,
        },
      });
      
      // הוספת הפוסט החדש לראש הרשימה המוצגת במסך
      setPosts((prev) => [createdPost, ...prev]);
      setNewTitle("");
      setNewBody("");
    } catch (err) {
      setError(err.message);
    }
  };

  // 3. מחיקת פוסט (רק אם הוא שלנו - נבדק בשרת)
  const deletePostHandler = async (id) => {
    if (!window.confirm("האם אתה בטוח שברצונך למחוק פוסט זה ואת כל תגובותיו?")) return;
    setError("");
    try {
      await apiRequest(`/posts/${id}`, {
        method: "DELETE",
        body: { userId: user.id }, // שליחת ה-userId בגוף הבקשה לאימות מאובטח ב-Model
      });
      
      // הסרת הפוסט מהתצוגה ב-React
      setPosts((prev) => prev.filter((p) => p.id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  // 4. עדכון כותרת ותוכן של פוסט קיים
  const updatePostHandler = async (id, updatedTitle, updatedBody) => {
    setError("");
    try {
      await apiRequest(`/posts/${id}`, {
        method: "PUT",
        body: { title: updatedTitle, body: updatedBody }, // שליחה במבנה שה-Model מצפה לו
      });

      // עדכון הסטייט ב-React כדי שהשינוי ייראה מיידית על המסך
      setPosts((prev) =>
        prev.map((p) => (p.id === id ? { ...p, title: updatedTitle, body: updatedBody } : p))
      );
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div style={{ maxWidth: "800px", margin: "0 auto", direction: "rtl", fontFamily: "Arial" }}>
      <h2>📋 לוח פוסטים ושיתופים</h2>

      {error && <p style={{ color: "red", fontWeight: "bold" }}>⚠️ שגיאה: {error}</p>}

      {/* טופס הוספת פוסט חדש */}
      <form onSubmit={addPostHandler} style={{ border: "1px solid #ccc", padding: "15px", borderRadius: "8px", marginBottom: "30px", backgroundColor: "#fdfdfd" }}>
        <h3>✍️ פרסם פוסט חדש</h3>
        <div style={{ marginBottom: "10px" }}>
          <label style={{ display: "block", marginBottom: "5px" }}>כותרת הפוסט:</label>
          <input
            type="text"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            style={{ width: "100%", padding: "8px", borderRadius: "4px", border: "1px solid #ccc" }}
            required
          />
        </div>
        <div style={{ marginBottom: "10px" }}>
          <label style={{ display: "block", marginBottom: "5px" }}>תוכן הפוסט:</label>
          <textarea
            value={newBody}
            onChange={(e) => setNewBody(e.target.value)}
            rows={4}
            style={{ width: "100%", padding: "8px", borderRadius: "4px", border: "1px solid #ccc" }}
            required
          />
        </div>
        <button type="submit" style={{ backgroundColor: "#28a745", color: "white", border: "none", padding: "8px 16px", borderRadius: "4px", cursor: "pointer" }}>
          פרסם פוסט 🚀
        </button>
      </form>

      {/* רשימת הפוסטים */}
      {isLoading ? (
        <p>🔄 טוען פוסטים בלייב מתוך מסד הנתונים MySQL...</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {posts.map((post) => (
            <PostItem
              key={post.id}
              post={post}
              currentUserId={user.id}
              onDelete={deletePostHandler}
              onUpdate={updatePostHandler}
            />
          ))}
        </ul>
      )}

      {posts.length === 0 && !isLoading && <p>אין פוסטים זמינים במערכת כרגע.</p>}
    </div>
  );
};

export default Posts;












// import React, { useEffect, useState, useContext } from "react";
// import { AuthContext } from "../../../context/AuthContext";
// import { apiRequest } from "../../../services/api";
// import PostItem from "./PostItem";

// const Posts = () => {
//   const { user } = useContext(AuthContext); // שימוש ב-Context הקיים שלך
  
//   const [posts, setPosts] = useState([]);
//   const [isLoading, setIsLoading] = useState(false);
//   const [error, setError] = useState("");
  
//   const [creatingPost, setCreatingPost] = useState(false);
//   const [newPostTitle, setNewPostTitle] = useState("");
//   const [newPostBody, setNewPostBody] = useState("");
  
//   const [searchType, setSearchType] = useState("title");
//   const [searchValue, setSearchValue] = useState("");
//   const [showAllPosts, setShowAllPosts] = useState(false);

//   // טעינת הפוסטים מ- postController.getAllPosts
//   const fetchPosts = async () => {
//     setIsLoading(true);
//     setError("");
//     try {
//       const data = await apiRequest("/posts");
//       setPosts(data);
//     } catch (err) {
//       setError(err.message);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchPosts();
//   }, []);

//   // יצירת פוסט חדש - שולח user_id לשרת
//   const saveNewPostHandler = async () => {
//     if (!newPostTitle.trim() || !newPostBody.trim()) return;
//     setError("");
//     try {
//       const created = await apiRequest("/posts", {
//         method: "POST",
//         body: { 
//           title: newPostTitle, 
//           body: newPostBody, 
//           user_id: user.id // התאמה לשם השדה ב-postController
//         },
//       });
      
//       // השרת מחזיר { id: newPostId, ...req.body }
//       setPosts((prev) => [created, ...prev]);
//       setNewPostTitle("");
//       setNewPostBody("");
//       setCreatingPost(false);
//     } catch (err) {
//       setError(err.message);
//     }
//   };

//   // מחיקת פוסט - מעביר את userId בתוך ה-body לאבטחה בשרת!
//   const deletePostHandler = async (id) => {
//     setError("");
//     try {
//       await apiRequest(`/posts/${id}`, {
//         method: "DELETE",
//         body: { userId: user.id } // נדרש ב-postController.deletePost
//       });
//       setPosts((prev) => prev.filter((p) => p.id !== id));
//     } catch (err) {
//       setError(err.message);
//     }
//   };

//   // עדכון פוסט - שולח את שני השדות כדי למנוע דריסת נתונים ב-MySQL
//   const updatePostHandler = async (id, updatedTitle, updatedBody) => {
//     setError("");
//     try {
//       await apiRequest(`/posts/${id}`, {
//         method: "PUT", 
//         body: { title: updatedTitle, body: updatedBody }, // שליחת האובייקט המלא ל-Model
//       });
//       setPosts((prev) =>
//         prev.map((p) => (p.id === id ? { ...p, title: updatedTitle, body: updatedBody } : p))
//       );
//     } catch (err) {
//       setError(err.message);
//     }
//   };

//   // סינון פוסטים (שלי בלבד או של כולם) + חיפוש
//   const filteredPosts = posts.filter((p) => {
//     if (!showAllPosts && String(p.user_id) !== String(user.id)) {
//       return false;
//     }
    
//     const val = searchValue.toLowerCase();
//     if (!val) return true;
//     if (searchType === "id") return String(p.id) === val;
//     return p.title.toLowerCase().includes(val);
//   });

//   return (
//     <section className="posts-page" style={{ padding: "20px", direction: "rtl", maxWidth: "800px", margin: "0 auto" }}>
//       <h2>הפוסטים באפליקציה (מחובר: {user?.username})</h2>
      
//       {error && <p style={{ color: "red", backgroundColor: "#ffebee", padding: "10px", borderRadius: "4px" }}>{error}</p>}
//       {isLoading && <p>טוען פוסטים משרת ה-NodeJS...</p>}

//       <div className="controls" style={{ marginBottom: "20px", display: "flex", gap: "10px" }}>
//         <select value={searchType} onChange={(e) => setSearchType(e.target.value)} style={{ padding: "5px" }}>
//           <option value="title">חיפוש לפי כותרת</option>
//           <option value="id">חיפוש לפי ID</option>
//         </select>

//         <input
//           value={searchValue}
//           onChange={(e) => setSearchValue(e.target.value)}
//           placeholder="הקלד לחיפוש..."
//           style={{ padding: "5px", flex: 1 }}
//         />

//         <button onClick={() => setShowAllPosts((prev) => !prev)} style={{ padding: "5px 12px" }}>
//           {showAllPosts ? "הצג רק את הפוסטים שלי" : "הצג את כל הפוסטים במערכת"}
//         </button>
//       </div>

//       <div className="add-post" style={{ marginBottom: "20px" }}>
//         {!creatingPost ? (
//           <button onClick={() => setCreatingPost(true)} style={{ padding: "8px 16px", fontWeight: "bold" }}>+ הוסף פוסט חדש</button>
//         ) : (
//           <div className="new-post-editor" style={{ border: "1px solid #ccc", padding: "15px", borderRadius: "5px", backgroundColor: "#fff" }}>
//             <h3>יצירת פוסט חדש ב-MySQL</h3>
//             <input
//               type="text"
//               value={newPostTitle}
//               onChange={(e) => setNewPostTitle(e.target.value)}
//               placeholder="כותרת הפוסט"
//               style={{ width: "100%", marginBottom: "10px", padding: "8px", boxSizing: "border-box" }}
//             />
//             <textarea
//               value={newPostBody}
//               onChange={(e) => setNewPostBody(e.target.value)}
//               placeholder="תוכן הפוסט..."
//               rows={4}
//               style={{ width: "100%", marginBottom: "10px", padding: "8px", boxSizing: "border-box" }}
//             />
//             <button onClick={saveNewPostHandler} style={{ marginLeft: "10px", padding: "6px 12px" }}>שמור פוסט</button>
//             <button onClick={() => { setCreatingPost(false); setNewPostTitle(""); setNewPostBody(""); }} style={{ padding: "6px 12px" }}>ביטול</button>
//           </div>
//         )}
//       </div>

//       <ul className="posts-list" style={{ listStyle: "none", padding: 0 }}>
//         {filteredPosts.map((post) => (
//           <PostItem
//             key={post.id}
//             post={post}
//             currentUserId={user?.id}
//             onDelete={deletePostHandler}
//             onUpdate={updatePostHandler}
//           />
//         ))}
//         {filteredPosts.length === 0 && !isLoading && <p style={{ color: "#666" }}>לא נמצאו פוסטים מתאימים.</p>}
//       </ul>
//     </section>
//   );
// };

// export default Posts;