
import { Link } from "react-router";
import { useUser } from "../context/UserContext";

function HomePage() {
  const { user, isAuthenticated } = useUser();

  return (
    <div className="journal-home">
      <section className="journal-hero">
        <span className="hero-tag">
          LIFESTYLE • STORIES • REFLECTIONS
        </span>

        <h1>Welcome to Majiri's Journal</h1>

        <p>
          A little corner of the internet where thoughts,
          experiences, creativity, and everyday moments
          come together.
        </p>

        {isAuthenticated && (
          <p>Welcome back, {user.username}!</p>
        )}

        <div className="hero-buttons">
          {!isAuthenticated && (
            <Link to="/login" className="primary-btn">
              Login
            </Link>
          )}

          <Link to="/posts" className="secondary-btn">
            Explore Blog
          </Link>
        </div>
      </section>

      <section className="journal-features">
        <div className="journal-feature">
          <span>✦</span>
          <h2>Personal Stories</h2>
          <p>
            Discover experiences, memories, and everyday
            reflections.
          </p>
        </div>

        <div className="journal-feature">
          <span>♡</span>
          <h2>Life & Inspiration</h2>
          <p>
            Find inspiration in life's little moments
            and new perspectives.
          </p>
        </div>

        <div className="journal-feature">
          <span>✎</span>
          <h2>Join the Conversation</h2>
          <p>
            Log in, share your thoughts, and connect
            through comments.
          </p>
        </div>
      </section>
    </div>
  );
}

export default HomePage;
