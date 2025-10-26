import React from "react";
import { Link } from "react-router-dom";

const PostBlock = ({ post, username, userId }) => {
  const profileLink = userId
    ? `/profile/${userId}`
    : `/profile/${post?.user?._id}`;

  return (
    <article className="post-block">
      <div className="post-block-image-wrapper">
        <img src={post?.image.url} alt="" className="post-block-image" />
      </div>
      <div className="post-block-content">
        <div className="post-block-meta">
          <p className="post-block-author">
            <strong>Auteur: </strong>
            <Link className="post-block-username" to={profileLink}>
              {username ? username : post?.user.username}
            </Link>
          </p>
          <p className="post-block-date">
            {new Date(post?.createdAt).toDateString()}
          </p>
        </div>
        <div className="post-block-details">
          <h2 className="post-block-title">{post?.title}</h2>
          <Link
            className="post-block-category"
            to={`/posts/categories/${post?.category}`}
          >
            {post?.category}
          </Link>
        </div>
        <p className="post-block-description">
          {post?.description}
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Nemo hic
          assumenda necessitatibus in voluptatibus sapiente debitis.
          Perspiciatis, ipsam eos? Tempora dolorem itaque sed assumenda maiores
          iure animi et magnam quae! Lorem ipsum dolor sit amet consectetur
          adipisicing elit. Nemo hic assumenda necessitatibus in voluptatibus
          sapiente debitis. Perspiciatis, ipsam eos? Tempora dolorem itaque sed
          assumenda maiores iure animi et magnam quae!
        </p>
        <Link className="post-block-link" to={`/posts/details/${post?._id}`}>
          Lire Plus ...
        </Link>
      </div>
    </article>
  );
};

export default PostBlock;
