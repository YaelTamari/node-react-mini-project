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

  // ... כל ה-Imports והלוגיקה של הפונקציות נשארים בדיוק אותו דבר ...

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

      {/* רשימת הפוסטים המעודכנת - מעבירה את הפונקציות ל-PostItem כרגיל */}
      {isLoading ? (
        <p>🔄 טוען פוסטים בלייב מתוך מסד הנתונים MySQL...</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {posts.map((post) => (
            <PostItem
              key={post.id}
              post={post}
              currentUserId={user ? user.id : null}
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




