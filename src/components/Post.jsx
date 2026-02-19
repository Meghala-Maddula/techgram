function Post({ post, likePost, deletePost }) {
  return (
    <div className="post">
      <h3>@{post.username}</h3>
      <p>{post.text}</p>

      {post.image && (
        <img
          src={post.image}
          alt="Post"
          style={{
            width: "100%",
            borderRadius: "10px",
            marginTop: "10px",
          }}
        />
      )}

      <div style={{ marginTop: "10px" }}>
        <button onClick={() => likePost(post.id)}>
          Like ({post.likes})
        </button>
        <button onClick={() => deletePost(post.id)}>
          Delete
        </button>
      </div>
    </div>
  );
}

export default Post;
