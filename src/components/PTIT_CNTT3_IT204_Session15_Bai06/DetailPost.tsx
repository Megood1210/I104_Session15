type Post = {
  id: number;
  title: string;
  content: string;
  author: string;
};

type Props = {
  post: Post;
};

function DetailPost({ post }: Props) {
  return (
    <div style={{padding: "10px",  fontFamily: 'sans-serif', fontWeight: "bold", marginLeft: "500px" }}>
      <p>Id: {post.id}</p>  
      <p>Title: {post.title}</p>
      <p>Content: {post.content}</p>
      <p>Author: {post.author}</p>
      <hr />
    </div>
  );
}

export default DetailPost;
