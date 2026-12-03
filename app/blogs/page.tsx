import Link from "next/link";
import { getBlogs } from "../services/blogs";

const Blogs = async ({
  searchParams,
}: {
  searchParams: Promise<{ filter?: string }>;
}) => {
  const { filter } = await searchParams;
  const filterTerm = filter?.trim() ?? "";
  const blogs = await getBlogs(filterTerm || undefined);

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Blogs</h2>
      <form action="/blogs" method="get" className="flex gap-2 mb-6">
        <input
          type="text"
          name="filter"
          data-testid="filter-input"
          defaultValue={filterTerm}
          placeholder="Search by title"
          className="flex-1 border rounded px-3 py-2"
        />
        <button
          type="submit"
          data-testid="search-button"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 cursor-pointer"
        >
          search
        </button>
        {filterTerm && (
          <Link
            href="/blogs"
            className="border px-4 py-2 rounded hover:bg-gray-100"
          >
            clear
          </Link>
        )}
      </form>
      <ul data-testid="blogs-list" className="space-y-3">
        {blogs.map((blog) => (
          <li
            key={blog.id}
            className="border rounded p-4 hover:bg-gray-50 flex items-center justify-between"
          >
            <div>
              <Link
                href={`/blogs/${blog.id}`}
                className="text-blue-600 hover:underline font-medium"
              >
                {blog.title}
              </Link>{" "}
              <span className="text-gray-600">by {blog.author}</span>
            </div>
            <span className="text-sm text-gray-500">{blog.likes} likes</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Blogs;
