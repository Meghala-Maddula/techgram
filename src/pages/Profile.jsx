import { useState } from "react";
import Post from "../components/Post";

function Profile({ posts, setPosts }) {
  const [searchUser, setSearchUser] = useState("");
  const filteredPosts =
  searchUser.trim() === ""
    ? []
    : posts.filter((post) =>
        post.username.toLowerCase().includes(searchUser.toLowerCase())
      );


  const likePost = (id) => {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === id ? { ...post, likes: post.likes + 1 } : post
      )
    );
  };

  const deletePost = (id) => {
    setPosts((prev) =>
      prev.filter((post) => post.id !== id)
    );
  };

  return (
    <div className="container">
      <h2>Search Profile</h2>

      <div className="create-post">
        <input
          type="text"
          placeholder="Type username..."
          value={searchUser}
          onChange={(e) => setSearchUser(e.target.value)}
        />
      </div>

      {searchUser && (
        <div style={{ marginTop: "20px" }}>
          <h3>@{searchUser}</h3>
          <p>Total Posts: {filteredPosts.length}</p>
        </div>
      )}

      {searchUser && filteredPosts.length === 0 && (
        <p style={{ marginTop: "20px" }}>
          No posts found.
        </p>
      )}

      {filteredPosts.map((post) => (
        <Post
          key={post.id}
          post={post}
          likePost={likePost}
          deletePost={deletePost}
        />
      ))}
    </div>
  );
}

export default Profile;
