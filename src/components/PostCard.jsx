function PostCard({ item, index, likePost, deletePost, comment, setComment, addComment }) {
  return (
    <div className="post">

      {item.photo && (
        <img
          src={item.photo}
          alt="Profile"
          width="60"
          height="60"
          style={{
            borderRadius: "50%",
            objectFit: "cover",
            marginBottom: "10px",
          }}
        />
      )}

      <h3>{item.name}</h3>

      <p>{item.text}</p>

      {item.image && (
        <img
          src={item.image}
          alt="post"
          width="300"
        />
      )}

      <p>❤️ {item.likes} Likes</p>

      <button onClick={() => likePost(index)}>
        ❤️ Like
      </button>

      <button onClick={() => deletePost(index)}>
        🗑 Delete
      </button>

      <br /><br />

      <input
        type="text"
        placeholder="Add a comment..."
        value={comment}
        onChange={(e) => setComment(e.target.value)}
      />

      <button onClick={() => addComment(index)}>
        💬 Add Comment
      </button>

      <div>
        {(item.comments || []).map((c, i) => (
          <p key={i}>
            <b>{c.name}:</b> {c.text}
          </p>
        ))}
      </div>

    </div>
  );
}

export default PostCard;