import { notFound } from "next/navigation";
import { getBlogById } from "../../services/blogs";
import { likeBlog } from "../../actions/blogs";

const BlogPage = async ({
  params,
}: {
  params: Promise<{ id: string }>;
}) => {
  const { id } = await params;
  const blog = await getBlogById(Number(id));

  if (!blog) {
    notFound();
  }

  return (
    <div data-testid="blog-detail" className="border rounded p-6 space-y-4">
      <h2 data-testid="blog-title" className="text-2xl font-bold">
        {blog.title}
      </h2>
      <p data-testid="blog-author" className="text-gray-700">
        Author: {blog.author}
      </p>
      <p>
        URL:{" "}
        <a
          href={blog.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 hover:underline"
        >
          {blog.url}
        </a>
      </p>
      <div className="flex items-center gap-4">
        <span>{blog.likes} likes</span>
        <form action={likeBlog}>
          <input type="hidden" name="id" value={blog.id} />
          <button
            type="submit"
            className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 cursor-pointer"
          >
            like
          </button>
        </form>
      </div>
    </div>
  );
};

export default BlogPage;
