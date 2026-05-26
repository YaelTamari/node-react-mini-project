import React, { useState, useEffect, useContext } from "react";
import { AuthContext } from "../../../../context/AuthContext";
import { apiRequest } from "../../../../services/api";

const Comments = ({ postId }) => {
  const { user } = useContext(AuthContext);
  const [comments, setComments] = useState([]);
  const [newCommentBody, setNewCommentBody] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchComments = async () => {
    setIsLoading(true);
    setError("");
    try {
      const data = await apiRequest(`/comments/${postId}`);
      setComments(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchComments();
  }, [postId]);

  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!newCommentBody.trim()) return;
    setError("");

    try {
      const created = await apiRequest("/comments", {
        method: "POST",
        body: {
          post_id: postId,
          user_id: user.id, 
          body: newCommentBody,
          name: user.username, // הוספת השדה שהשרת דורש
          email: user.email || "no-email@test.com" // הוספת השדה שהשרת דורש
        },
      });

      // השרת מחזיר את האובייקט שנוצר, נוסיף אותו לרשימה במסך
      setComments((prev) => [...prev, created]);
      setNewCommentBody("");
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDeleteComment = async (commentId) => {
    setError("");
    try {
      await apiRequest(`/comments/${commentId}`, {
        method: "DELETE",
        body: { userId: user.id }, 
      });

      setComments((prev) => prev.filter((c) => c.id !== commentId));
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="comments-box" style={{ paddingRight: "15px", marginTop: "10px", direction: "rtl" }}>
      <h4 style={{ margin: "5px 0", color: "#555" }}>תגובות ({comments.length})</h4>
      
      {error && <p style={{ color: "red", fontSize: "0.85em" }}>{error}</p>}
      {isLoading && <p style={{ fontSize: "0.85em" }}>טוען תגובות מה-DB...</p>}

      <ul style={{ listStyle: "none", padding: 0 }}>
        {comments.map((comment) => {
          const isMyComment = String(comment.user_id) === String(user.id);
          return (
            <li key={comment.id} style={{ backgroundColor: "#f0f2f5", padding: "8px", marginBottom: "8px", borderRadius: "5px", fontSize: "0.9em" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span><strong>מגיב #{comment.user_id} {isMyComment && "(אני)"}:</strong></span>
                {isMyComment && (
                  <button 
                    onClick={() => handleDeleteComment(comment.id)} 
                    style={{ background: "none", border: "none", color: "red", cursor: "pointer", fontSize: "0.85em" }}
                  >
                    מחק תגובה 🗑️
                  </button>
                )}
              </div>
              <p style={{ margin: "5px 0 0 0", color: "#333" }}>{comment.body}</p>
            </li>
          );
        })}
        {comments.length === 0 && !isLoading && <p style={{ color: "#777", fontSize: "0.85em" }}>אין תגובות לפוסט זה.</p>}
      </ul>

      <form onSubmit={handleAddComment} style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
        <input
          type="text"
          value={newCommentBody}
          onChange={(e) => setNewCommentBody(e.target.value)}
          placeholder="כתוב תגובה לפוסט זה..."
          style={{ flex: 1, padding: "6px", fontSize: "0.9em", borderRadius: "4px", border: "1px solid #ccc" }}
          required
        />
        <button type="submit" style={{ padding: "6px 12px", fontSize: "0.9em", cursor: "pointer" }}>שלח</button>
      </form>
    </div>
  );
};

export default Comments;