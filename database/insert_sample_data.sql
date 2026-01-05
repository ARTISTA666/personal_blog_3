-- Insert sample blog posts
INSERT INTO posts (title, slug, excerpt, content, published)
VALUES
  ('Welcome to My Blog', 'welcome-to-my-blog', 'First blog post', 'This is my first blog post using FastAPI and React!', true),
  ('Getting Started with FastAPI', 'getting-started-fastapi', 'Learn FastAPI basics', 'FastAPI is a modern, fast web framework for building APIs with Python 3.7+ based on standard Python type hints.', true),
  ('React Best Practices', 'react-best-practices', 'Modern React development', 'Learn about React hooks, context, and other best practices for building scalable React applications.', true)
ON CONFLICT (slug) DO NOTHING;

