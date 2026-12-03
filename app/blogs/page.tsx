import Link from "next/link";
import { getBlogs } from "../services/blogs";

const Blogs = async ({
  searchParams,
}: {
  searchParams: Promise<{ filter?: string }>;
}) => {
  const { filter } = await searchParams;
  const filterTerm = filter?.trim() ?? "";

  const sortedBlogs = [...getBlogs()].sort((a, b) => b.likes - a.likes);
  const blogs = filterTerm
    ? sortedBlogs.filter((blog) =>
        blog.title.toLowerCase().includes(filterTerm.toLowerCase())
      )
    : sortedBlogs;

  return (
    <div>
      <h2>Blogs</h2>
      <form action="/blogs" method="get">
        <input
          type="text"
          name="filter"
          defaultValue={filterTerm}
          placeholder="Search by title"
        />
        <button type="submit">search</button>
        {filterTerm && (
          <>
            {" "}
            <Link href="/blogs">clear</Link>
          </>
        )}
      </form>
      <ul>
        {blogs.map((blog) => (
          <li key={blog.id}>
            <Link href={`/blogs/${blog.id}`}>{blog.title}</Link> by {blog.author}{" "}
            ({blog.likes} likes)
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Blogs;
