import { Route, Routes } from "react-router-dom";
import EditPost from "./pages/EditPost";
import Post from "./pages/Post";
import PostLists from "./pages/PostLists";

function App() {
  return (
    <div>
      <h1 className="text-center text-3xl p-3">Tan stack post practice</h1>
      <Routes>
        <Route path="/" element={<PostLists />}></Route>
        <Route path="/post/:id" element={<Post />}></Route>
        <Route path="/post/:id/edit" element={<EditPost />}></Route>
      </Routes>
    </div>
  );
}

export default App;
