import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Post from "../components/Post";

function Home({ posts, setPosts }) {
  const navigate = useNavigate();
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  const [postText, setPostText] = useState("");
  const [image, setImage] = useState(null);

  // 🔒 Redirect to login if not logged in
  useEffect(() => {
    if (!currentUser) {
      navigate("/login");
    }
  }, [currentUser, navigate]);

  // 💾 Save posts to localStorage
  useEffect(() => {
    localStorage.setItem("techgramPosts", JSON.stringify(posts));
  }, [posts]);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setImage(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const removeImage = () => {
    setImage(null);
  };

  const addPost = () => {
    if (!postText.trim()) {
      alert("Write something before posting!");
      return;
    }

    const newPost = {
      id: Date.now(),
      username: currentUser.username, // 👈 Auto attach logged-in user
      text: postText,
      image,
      likes: 0,
    };

    setPosts((prev) => [newPost, ...prev]);

    setPostText("");
    setImage(null);
  };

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

  if (!currentUser) return null;

  return (
    <div className="container">
      <h3 style={{ marginBottom: "15px" }}>
        Welcome, @{currentUser.username}
      </h3>

      <div className="create-post">
        <input
          type="text"
          placeholder="Share your tech idea..."
          value={postText}
          onChange={(e) => setPostText(e.target.value)}
        />

        {/* Hidden file input */}
        <input
          type="file"
          accept="image/*"
          id="imageUpload"
          style={{ display: "none" }}
          onChange={handleImageUpload}
        />

        <button
          type="button"
          onClick={() =>
            document.getElementById("imageUpload").click()
          }
        >
          {image ? "Image Added ✅" : "Add Image"}
        </button>

        <button onClick={addPost}>Post</button>

        {/* Image Preview */}
        {image && (
          <div className="image-preview">
            <img src={image} alt="Preview" />
            <button
              type="button"
              className="remove-image"
              onClick={removeImage}
            >
              ✖
            </button>
          </div>
        )}
      </div>

      <div className="feed">
        {posts.map((post) => (
          <Post
            key={post.id}
            post={post}
            likePost={likePost}
            deletePost={deletePost}
          />
        ))}
      </div>
    </div>
  );
}

export default Home;
