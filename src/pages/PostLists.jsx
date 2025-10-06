import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { deletePost, fetchPosts } from "../api/posts";
import AddPost from "../components/AddPost";

const PostLists = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const {
    isLoading,
    isError,
    data: posts,
    error,
  } = useQuery({ queryKey: ["posts"], queryFn: fetchPosts });
  console.log(posts);
  const deletePostMutation = useMutation({
    mutationFn: deletePost,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
    },
  });

  const handleDelete = (id) => {
    deletePostMutation.mutate(id);
  };

  if (isLoading) return "loading data...";
  if (isError) return `Error: ${error.message}`;

  return (
    <div>
      <AddPost ></AddPost>
      {posts.map((post) => (
        <div key={post.id} className="border m-3 rounded-xl p-3 bg-slate-200">
          <h4 onClick={() => navigate(`/post/${post.id}`)}>{post.title}</h4>
          <h4 onClick={() => navigate(`/post/${post.id}`)}>{post.body}</h4>
          <button
            className="bg-blue-300 rounded-xl p-2 m-3"
            onClick={() => navigate(`/post/${post.id}/edit`)}
          >
            Edit Post
          </button>
          <button
            className="bg-blue-300 rounded-xl p-2"
            onClick={() => handleDelete(post.id)}
          >
            Delete Post
          </button>
        </div>
      ))}
    </div>
  );
};

export default PostLists;
