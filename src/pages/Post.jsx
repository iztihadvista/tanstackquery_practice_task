import { useQuery } from "@tanstack/react-query";
import { useNavigate, useParams } from "react-router-dom";
import { fetchPost } from "../api/posts";

const Post = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const {
    isLoading,
    isError,
    data: post,
    error,
  } = useQuery({
    queryKey: ["posts", id],
    queryFn: () => fetchPost(id),
  });

  if (isLoading) return "loading data...";
  if (isError) return `Error: ${error.message}`;

  return (
    <div> 
      <div className="border m-3 rounded-xl p-3 bg-slate-200">
        <h1 className="font-semibold">{post?.title}</h1>
        <p className="">{post?.body}</p>
      </div>
      <div className="flex justify-center">
         <button className="bg-blue-300 rounded-xl p-2"  onClick={() => navigate("/")}>Go Home</button>
      </div>
    </div>
  );
};

export default Post;
