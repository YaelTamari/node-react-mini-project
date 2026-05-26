import React, { useState } from "react";
import Comments from "./Comments/Comments";
import { useNavigate, useParams } from 'react-router-dom';

const PostItem = ({ post, currentUserId, onDelete, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(post.title);
  const [editBody, setEditBody] = useState(post.body);
  const [showComments, setShowComments] = useState(false);
  const navigate = useNavigate();
  const { username } = useParams();

  const handleSave = () => {
    if (!editTitle.trim() || !editBody.trim()) return;
    onUpdate(post.id, editTitle, editBody);
    setIsEditing(false);
  };

  const handleShowPost = () => {
    navigate(`/users/${username}/posts/${post.id}`);
  };

  // בדיקה מקצועית ומאובטחת: האם המשתמש הנוכחי הוא בעל הפוסט?
  const isMyPost = String(post.user_id) === String(currentUserId);

  return (
    <li className="post-item" style={{ border: "1px solid #ddd", padding: "15px", marginBottom: "15px", borderRadius: "5px", backgroundColor: "#f9f9f9" }}>
      <div style={{ display: "flex", justifyContent: "space-between", color: "#666", fontSize: "0.85em" }}>
        <span><strong>מזהה פוסט: {post.id}</strong></span>
        <span>פורסם ע"י משתמש מספר: {post.user_id} {isMyPost && "📊 (שלי)"}</span>
      </div>

      {isEditing ? (
        <div style={{ marginTop: "10px" }}>
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            style={{ width: "100%", marginBottom: "5px", padding: "5px" }}
          />
          <textarea
            value={editBody}
            onChange={(e) => setEditBody(e.target.value)}
            rows={3}
            style={{ width: "100%", marginBottom: "5px", padding: "5px" }}
          />
          <button onClick={handleSave} style={{ marginLeft: "5px", padding: "4px 8px" }}>שמור</button>
          <button onClick={() => { setIsEditing(false); setEditTitle(post.title); setEditBody(post.body); }} style={{ padding: "4px 8px" }}>ביטול</button>
        </div>
      ) : (
        <div style={{ marginTop: "10px" }}>
          {/* מציגים אך ורק את הכותרת של הפוסט ברשימה הכללית */}
          <h3 style={{ margin: "0 0 10px 0", color: "#333" }}>{post.title}</h3>
        </div>
      )}

      <div style={{ marginTop: "15px", display: "flex", gap: "10px" }}>
        {/* הכפתור שמעביר לעמוד המלא, שבו המשתמש יראה גם את ה-body וגם את התגובות */}
        <button onClick={handleShowPost} style={{ padding: "4px 10px", backgroundColor: "#007bff", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}>
          📖 הצג פוסט מלא ותגובות
        </button>

        {isMyPost && !isEditing && (
          <>
            <button onClick={() => setIsEditing(true)} style={{ padding: "4px 10px" }}>✏️ ערוך פוסט</button>
            <button onClick={() => onDelete(post.id)} style={{ color: "red", padding: "4px 10px" }}>🗑️ מחק פוסט</button>
          </>
        )}
      </div>

      {showComments && (
        <div style={{ marginTop: "15px", borderTop: "1px dashed #ccc", paddingTop: "10px" }}>
          <Comments postId={post.id} />
        </div>
      )}
    </li>
  );
};

export default PostItem;
