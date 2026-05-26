import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { apiRequest } from "../../../services/api"; // ודאי שהנתיב ל-api.js שלך נכון
import Comments from "./Comments/Comments"; // ודאי שהנתיב לרכיב התגובות נכון

const PostDetail = () => {
  const { username, postId } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchSinglePost = async () => {
      setIsLoading(true);
      setError("");
      try {
        // פנייה לנתיב ה-GET /posts/:id בשרת ה-Node שלך
        const data = await apiRequest(`/posts/${postId}`);
        setPost(data);
      } catch (err) {
        setError("לא ניתן היה לטעון את הפוסט המבוקש.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchSinglePost();
  }, [postId]);

  if (isLoading) return <p style={{ textAlign: "center", marginTop: "20px" }}>🔄 טוען את פרטי הפוסט מהשרת...</p>;
  if (error) return <p style={{ color: "red", textAlign: "center", marginTop: "20px" }}>⚠️ {error}</p>;
  if (!post) return null;

  return (
    <div style={{ maxWidth: "700px", margin: "20px auto", direction: "rtl", fontFamily: "Arial" }}>
      <button 
        onClick={() => navigate(`/users/${username}/posts`)} 
        style={{ marginBottom: "15px", padding: "6px 12px", cursor: "pointer", borderRadius: "4px", border: "1px solid #ccc" }}
      >
        🔙 חזרה לכל הפוסטים
      </button>

      {/* תצוגת הפוסט המלא */}
      <div style={{ border: "1px solid #ddd", padding: "20px", borderRadius: "8px", backgroundColor: "#fff", boxShadow: "0 2px 4px rgba(0,0,0,0.05)" }}>
        <div style={{ color: "#666", fontSize: "0.85em", marginBottom: "10px" }}>
          <span><strong>מזהה פוסט: {post.id}</strong></span> | <span>פורסם ע"י משתמש מספר: {post.user_id}</span>
        </div>
        <h2 style={{ margin: "0 0 15px 0", color: "#333" }}>{post.title}</h2>
        <p style={{ whiteSpace: "pre-wrap", color: "#444", lineHeight: "1.6", fontSize: "1.05em" }}>{post.body}</p>
      </div>

      {/* חיבור קומפוננטת התגובות הקיימת שלך ישירות לפוסט הזה */}
      <div style={{ marginTop: "25px", borderTop: "2px solid #eee", paddingTop: "15px" }}>
        <Comments postId={post.id} />
      </div>
    </div>
  );
};

export default PostDetail;