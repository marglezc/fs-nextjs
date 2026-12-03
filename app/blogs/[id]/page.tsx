import { notFound } from "next/navigation";
import { getBlogById, isInReadingList } from "../../services/blogs";
import { getCurrentUser } from "../../services/session";
import { addToReadingList, likeBlog } from "../../actions/blogs";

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

  const currentUser = await getCurrentUser();
  const canAddToReadingList =
    currentUser &&
    blog.userId !== currentUser.id &&
    !(await isInReadingList(currentUser.id, blog.id));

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
        {canAddToReadingList && (
          <form action={addToReadingList}>
            <input type="hidden" name="blogId" value={blog.id} />
            <button
              type="submit"
              data-testid="add-to-reading-list-button"
              className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700 cursor-pointer"
            >
              add to reading list
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default BlogPage;
