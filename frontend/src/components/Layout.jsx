import { Link } from "react-router-dom";

function Layout({ children }) {
  return (
    <div className="layout">
      <header className="nav">
        <Link to="/" className="brand">
          Personal Blog
        </Link>
        <a
          className="button"
          href="https://github.com/"
          target="_blank"
          rel="noreferrer"
        >
          GitHub
        </a>
      </header>
      <main>{children}</main>
    </div>
  );
}

export default Layout;


