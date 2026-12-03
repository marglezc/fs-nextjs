import { getBlogs } from "../services/blogs";

const Blogs = () => {
  const blogs = getBlogs();

  return (
    <div>
      <h2>Blogs</h2>
      <ul>
        {blogs.map((blog) => (
          <li key={blog.id}>
            <strong>{blog.title}</strong> by {blog.author} —{" "}
            <a href={blog.url}>{blog.url}</a> ({blog.likes} likes)
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Blogs;
