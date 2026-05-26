import React, { useState } from "react";
import Comments from "./Comments/Comments";

const PostItem = ({ post, currentUserId, onDelete, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(post.title);
  const [editBody, setEditBody] = useState(post.body);
  const [showComments, setShowComments] = useState(false);

  const handleSave = () => {
    if (!editTitle.trim() || !editBody.trim()) return;
    onUpdate(post.id, editTitle, editBody);
    setIsEditing(false);
  };

  // בדיקה מקצועית ומאובטחת: האם המשתמש הנוכחי הוא בעל הפוסט?
  const isMyPost = String(post.user_id) === String(currentUserId);

  return (
    <li className="post-item" style={{ border: "1px solid #ddd", padding: "15px", marginBottom: "15px", borderRadius: "5px", backgroundColor: "#f9f9f9" }}>
      <div style={{ display: "flex", justifyContent: "space-between", color: "#666", fontSize: "0.85em" }}>
        <span><strong>מזהה פוסט: {post.id}</strong></span>
        <span>פורסם ע\"י משתמש מספר: {post.user_id} {isMyPost && "📊 (שלי)"}</span>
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
          <h3 style={{ margin: "0 0 10px 0", color: "#333" }}>{post.title}</h3>
          <p style={{ whiteSpace: "pre-wrap", color: "#444" }}>{post.body}</p>
        </div>
      )}

      <div style={{ marginTop: "15px", display: "flex", gap: "10px" }}>
        <button onClick={() => setShowComments((prev) => !prev)} style={{ padding: "4px 10px" }}>
          {showComments ? "⬇️ הסתר תגובות" : "💬 הצג תגובות"}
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











// import React, { useState } from "react";
// import Comments from "./Comments/Comments";

// const PostItem = ({ post, currentUserId, onDelete, onUpdate }) => {
//   const [isEditing, setIsEditing] = useState(false);
//   const [editTitle, setEditTitle] = useState(post.title);
//   const [editBody, setEditBody] = useState(post.body);
//   const [showComments, setShowComments] = useState(false);

//   const handleSave = () => {
//     if (!editTitle.trim() || !editBody.trim()) return;
//     onUpdate(post.id, { title: editTitle, body: editBody });
//     setIsEditing(false);
//   };

//   // בדיקת התאמה בין יוצר הפוסט (user_id ב-DB) למשתמש שמחובר כרגע
//   const isMyPost = String(post.user_id) === String(currentUserId);

//   return (
//     <li className="post-item" style={{ border: "1px solid #ddd", padding: "15px", marginBottom: "15px", borderRadius: "5px", backgroundColor: "#f9f9f9", textAlign: "right" }}>
//       <div>
//         <span><strong>מזהה פוסט: {post.id}</strong></span>
//       </div>

//       {isEditing ? (
//         <div style={{ marginTop: "10px" }}>
//           <input
//             type="text"
//             value={editTitle}
//             onChange={(e) => setEditTitle(e.target.value)}
//             style={{ width: "100%", marginBottom: "5px", padding: "5px" }}
//           />
//           <textarea
//             value={editBody}
//             onChange={(e) => setEditBody(e.target.value)}
//             rows={3}
//             style={{ width: "100%", marginBottom: "5px", padding: "5px" }}
//           />
//           <button onClick={handleSave} style={{ marginLeft: "5px" }}>שמור</button>
//           <button onClick={() => { setIsEditing(false); setEditTitle(post.title); setEditBody(post.body); }}>ביטול</button>
//         </div>
//       ) : (
//         <div style={{ marginTop: "10px" }}>
//           <h3 style={{ margin: "0 0 10px 0" }}>{post.title}</h3>
//           <p style={{ whiteSpace: "pre-wrap" }}>{post.body}</p>
//         </div>
//       )}

//       <div style={{ marginTop: "15px", display: "flex", gap: "10px" }}>
//         <button onClick={() => setShowComments((prev) => !prev)}>
//           {showComments ? "הסתר תגובות" : "הצג תגובות"}
//         </button>

//         {isMyPost && !isEditing && (
//           <>
//             <button onClick={() => setIsEditing(true)}>ערוך פוסט</button>
//             <button onClick={() => onDelete(post.id)} style={{ color: "red" }}>מחק פוסט</button>
//           </>
//         )}
//       </div>

//       {showComments && (
//         <div style={{ marginTop: "15px", borderTop: "1px dashed #ccc", paddingTop: "10px" }}>
//           <Comments postId={post.id} />
//         </div>
//       )}
//     </li>
//   );
// };

// export default PostItem;