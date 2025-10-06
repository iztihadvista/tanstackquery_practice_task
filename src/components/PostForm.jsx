import { useState } from "react";

const PostForm = ({ onSubmit, initialValue }) => {
  const [post, setPost] = useState({
    title: initialValue.title || "",
    body: initialValue.body || "",
  });

  const handleChangeInput = (e) => {
    setPost({ ...post, [e.target.name]: e.target.value });
  };
  console.log(post);
  const renderField = (label) => (
    <div>
      <label className="p-2 font-semibold">{label}</label>
      <input
        onChange={handleChangeInput}
        className="p-2 border rounded-xl m-3"
        type="text"
        name={label.toLowerCase()}
        value={post[label.toLowerCase()]}
      />
    </div>
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(post);
    setPost({ title: "", body: "" });
  };

  return (
    <form onSubmit={handleSubmit}>
      {renderField("Title")}
      {renderField("Body")}
      <button type="submit" className="bg-blue-300 rounded-xl p-2">
        Submit Post
      </button>
    </form>
  );
};

export default PostForm;
