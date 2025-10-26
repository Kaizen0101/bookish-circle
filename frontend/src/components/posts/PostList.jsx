import React from "react";
import PostBlock from "./PostBlock";
import "./posts.scss";

const PostList = ({ posts }) => {
  return (
    <section className="post-list">
      {posts.map((block) => (
        <article className="post-list-item" key={block._id}>
          <PostBlock post={block} />
        </article>
      ))}
    </section>
  );
};

export default PostList;
