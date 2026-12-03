"use client";

import { useActionState } from "react";
import { createBlog, type CreateBlogState } from "../../actions/blogs";

const initialState: CreateBlogState = { errors: {} };

const NewBlog = () => {
  const [state, formAction] = useActionState(createBlog, initialState);

  return (
    <div>
      <h2>Create a new blog</h2>
      <form action={formAction}>
        <div>
          <label htmlFor="title">Title</label>{" "}
          <input
            id="title"
            type="text"
            name="title"
            defaultValue={state.values?.title}
          />
          {state.errors.title && (
            <p style={{ color: "red" }}>{state.errors.title}</p>
          )}
        </div>
        <div>
          <label htmlFor="author">Author</label>{" "}
          <input
            id="author"
            type="text"
            name="author"
            defaultValue={state.values?.author}
          />
          {state.errors.author && (
            <p style={{ color: "red" }}>{state.errors.author}</p>
          )}
        </div>
        <div>
          <label htmlFor="url">URL</label>{" "}
          <input
            id="url"
            type="text"
            name="url"
            defaultValue={state.values?.url}
          />
          {state.errors.url && (
            <p style={{ color: "red" }}>{state.errors.url}</p>
          )}
        </div>
        <button type="submit" data-testid="create-blog-button">
          Create
        </button>
      </form>
    </div>
  );
};

export default NewBlog;
