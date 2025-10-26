import React, { useEffect } from "react";
import "./home.scss";
import mainImg from "../../images/readers-homepage.svg";
import contentImg from "../../images/writing.svg";
import PostList from "../../components/posts/PostList";
import Sidemenu from "../../components/sidemenu/Sidemenu";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchPosts } from "../../redux/apiCalls/postApiCall";

const Home = () => {
  const dispatch = useDispatch();
  const { posts } = useSelector((state) => state.post);

  useEffect(() => {
    dispatch(fetchPosts(1));
  }, [dispatch]);

  return (
    <main className="home-container">
      <section className="main-section">
        <h1 className="hp-title">
          Un monde de livres, une communauté de lecteurs.
        </h1>
        <img src={mainImg} alt="hand writing" className="main-img" />
      </section>

      <section className="content-breaker">
        <img src={contentImg} alt="" />
      </section>

      <section className="blog-feed">
        <h2 className="latest-blog-post">Derniers articles</h2>

        <div className="main-content">
          <PostList posts={posts} />
          <Sidemenu />
        </div>

        <div className="home-see-posts-link">
          <Link to="/posts" className="home-link">
            Voir tous les articles
          </Link>
        </div>
      </section>
    </main>
  );
};

export default Home;
