"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { and, eq } from "drizzle-orm";
import { auth } from "@/auth";
import { db } from "@/db";
import { readingList } from "@/db/schema";
import { addBlog, incrementLikes } from "../services/blogs";
import { getCurrentUser } from "../services/session";

export type CreateBlogState = {
  errors: {
    title?: string;
    author?: string;
    url?: string;
  };
  values?: {
    title: string;
    author: string;
    url: string;
  };
  success?: boolean;
};

export const createBlog = async (
  _prevState: CreateBlogState,
  formData: FormData
): Promise<CreateBlogState> => {
  const session = await auth();
  if (!session) {
    redirect("/login");
  }

  const title = (formData.get("title") as string)?.trim() ?? "";
  const author = (formData.get("author") as string)?.trim() ?? "";
  const url = (formData.get("url") as string)?.trim() ?? "";

  const errors: CreateBlogState["errors"] = {};
  if (title.length < 5) {
    errors.title = "Title must be at least 5 characters long";
  }
  if (author.length < 5) {
    errors.author = "Author must be at least 5 characters long";
  }
  if (url.length < 5) {
    errors.url = "URL must be at least 5 characters long";
  }

  if (Object.keys(errors).length > 0) {
    return { errors, values: { title, author, url }, success: false };
  }

  await addBlog(title, author, url);
  revalidatePath("/blogs");
  return { errors: {}, success: true };
};

export const likeBlog = async (formData: FormData) => {
  const id = Number(formData.get("id"));
  await incrementLikes(id);
  revalidatePath(`/blogs/${id}`);
  revalidatePath("/blogs");
};

export const addToReadingList = async (formData: FormData) => {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login");
  }

  const blogId = Number(formData.get("blogId"));
  const existing = await db.query.readingList.findFirst({
    where: and(
      eq(readingList.userId, user.id),
      eq(readingList.blogId, blogId)
    ),
  });

  if (!existing) {
    await db.insert(readingList).values({
      userId: user.id,
      blogId,
      read: false,
    });
  }

  revalidatePath(`/blogs/${blogId}`);
  revalidatePath("/me");
};

export const markAsRead = async (formData: FormData) => {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login");
  }

  const id = Number(formData.get("id"));
  await db
    .update(readingList)
    .set({ read: true })
    .where(and(eq(readingList.id, id), eq(readingList.userId, user.id)));

  revalidatePath("/me");
};
