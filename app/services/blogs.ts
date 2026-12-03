import { and, desc, eq, ilike } from "drizzle-orm";
import { db } from "../../db";
import { blogs, readingList } from "../../db/schema";
import { getCurrentUser } from "./session";

export const getBlogs = async (filter?: string) => {
  return db.query.blogs.findMany({
    where: filter ? ilike(blogs.title, `%${filter}%`) : undefined,
    orderBy: [desc(blogs.likes)],
  });
};

export const getBlogById = async (id: number) => {
  return db.query.blogs.findFirst({
    where: eq(blogs.id, id),
  });
};

export const addBlog = async (title: string, author: string, url: string) => {
  const user = await getCurrentUser();
  if (!user) {
    throw new Error("Not logged in");
  }
  const [inserted] = await db
    .insert(blogs)
    .values({ title, author, url, userId: user.id })
    .returning();

  await db.insert(readingList).values({
    userId: user.id,
    blogId: inserted.id,
    read: false,
  });
};

export const incrementLikes = async (id: number) => {
  const blog = await getBlogById(id);
  if (blog) {
    await db
      .update(blogs)
      .set({ likes: blog.likes + 1 })
      .where(eq(blogs.id, id));
  }
};

export const getReadingList = async (userId: number) => {
  return db.query.readingList.findMany({
    where: eq(readingList.userId, userId),
    with: { blog: true },
  });
};

export const isInReadingList = async (userId: number, blogId: number) => {
  const existing = await db.query.readingList.findFirst({
    where: and(
      eq(readingList.userId, userId),
      eq(readingList.blogId, blogId)
    ),
  });
  return Boolean(existing);
};
