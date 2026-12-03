import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "../services/session";
import { getReadingList } from "../services/blogs";
import { generateToken } from "../actions/users";
import { markAsRead } from "../actions/blogs";

export default async function MePage() {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login");
  }

  const items = await getReadingList(user.id);
  const unreadItems = items.filter((item) => !item.read);
  const readItems = items.filter((item) => item.read);

  return (
    <div className="space-y-6">
      <div data-testid="user-profile" className="border rounded p-6 space-y-2">
        <h2 className="text-2xl font-bold">My Page</h2>
        <p data-testid="user-name">Name: {user.name}</p>
        <p data-testid="user-username">Username: {user.username}</p>
      </div>

      <div
        data-testid="api-token-section"
        className="border rounded p-6 space-y-4"
      >
        <h3 className="text-xl font-semibold">API Token</h3>
        {user.token ? (
          <p data-testid="token-display">
            Current token:{" "}
            <code
              data-testid="api-token"
              className="bg-gray-100 text-gray-900 px-2 py-1 rounded text-sm"
            >
              {user.token}
            </code>
          </p>
        ) : (
          <p data-testid="no-token-message" className="text-gray-600">
            No token has been generated yet.
          </p>
        )}
        <form action={generateToken}>
          <button
            type="submit"
            data-testid="generate-token-button"
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 cursor-pointer"
          >
            Generate new token
          </button>
        </form>
      </div>

      <div
        data-testid="reading-list-section"
        className="border rounded p-6 space-y-4"
      >
        <h3 className="text-xl font-semibold">Reading List</h3>
        {items.length === 0 ? (
          <p data-testid="empty-reading-list" className="text-gray-600">
            Your reading list is empty.
          </p>
        ) : (
          <div className="space-y-6">
            <div data-testid="unread-section" className="space-y-2">
              <h4 className="font-semibold text-lg">Unread</h4>
              {unreadItems.length === 0 ? (
                <p data-testid="no-unread-blogs" className="text-gray-600">
                  No unread blogs.
                </p>
              ) : (
                <ul className="space-y-2">
                  {unreadItems.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-center justify-between border rounded p-3"
                    >
                      <div>
                        <Link
                          href={`/blogs/${item.blog.id}`}
                          className="text-blue-600 hover:underline"
                        >
                          {item.blog.title}
                        </Link>{" "}
                        by {item.blog.author}
                      </div>
                      <form action={markAsRead}>
                        <input type="hidden" name="id" value={item.id} />
                        <button
                          type="submit"
                          data-testid={`mark-read-${item.id}`}
                          className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700 cursor-pointer"
                        >
                          mark as read
                        </button>
                      </form>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div data-testid="read-section" className="space-y-2">
              <h4 className="font-semibold text-lg">Read</h4>
              {readItems.length === 0 ? (
                <p className="text-gray-600">No read blogs.</p>
              ) : (
                <ul className="space-y-2">
                  {readItems.map((item) => (
                    <li key={item.id} className="border rounded p-3">
                      <Link
                        href={`/blogs/${item.blog.id}`}
                        className="text-blue-600 hover:underline"
                      >
                        {item.blog.title}
                      </Link>{" "}
                      by {item.blog.author}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
