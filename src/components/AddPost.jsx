import { useMutation, useQueryClient } from "@tanstack/react-query"
import { createPost } from "../api/posts"
import PostForm from "./PostForm"
import { v4 as uuidv4 } from 'uuid';

const AddPost = () => {
  const queryClient = useQueryClient();

  const createPostMutation = useMutation({
    mutationFn: createPost,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['posts']});
     
    }
  });

  const handleAddPost = (post) => {
    createPostMutation.mutate({
      id: uuidv4(),
      ...post
    })
  }

  return (
    <div className="border m-2 rounded-xl p-3 bg-slate-200">
      <h2 className="text-xl font-semibold p-3">Add New POST</h2>
      <PostForm className="bg-blue-300 rounded-xl p-2" onSubmit={handleAddPost} initialValue={{}}></PostForm>
    </div>
  )
}

export default AddPost