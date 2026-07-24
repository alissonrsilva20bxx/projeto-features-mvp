-- USER LINKS
CREATE TABLE IF NOT EXISTS user_links (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  platform VARCHAR(50) NOT NULL,
  url TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT now()
);

-- USER WISHES
CREATE TABLE IF NOT EXISTS user_wishes (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  target_amount DECIMAL(10, 2) NOT NULL,
  current_amount DECIMAL(10, 2) DEFAULT 0,
  deadline DATE,
  icon VARCHAR(10),
  progress INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT now()
);

-- FRIENDSHIPS
CREATE TABLE IF NOT EXISTS friendships (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  from_user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  to_user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  status VARCHAR(20) DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT now()
);

-- PRIVATE MESSAGES
CREATE TABLE IF NOT EXISTS private_messages (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  from_user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  to_user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  read_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT now()
);

-- COMMUNITY POSTS
CREATE TABLE IF NOT EXISTS community_posts (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  username VARCHAR(255),
  content TEXT NOT NULL,
  is_anonymous BOOLEAN DEFAULT false,
  category VARCHAR(50),
  likes_count INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT now()
);

-- SHARED CLIENTS
CREATE TABLE IF NOT EXISTS shared_clients (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  phone VARCHAR(20),
  city VARCHAR(100),
  price_range VARCHAR(100),
  category VARCHAR(50) DEFAULT 'avaliar',
  rating DECIMAL(2,1),
  notes TEXT,
  created_at TIMESTAMP DEFAULT now()
);

CREATE INDEX idx_user_links_user_id ON user_links(user_id);
CREATE INDEX idx_user_wishes_user_id ON user_wishes(user_id);
CREATE INDEX idx_friendships_from ON friendships(from_user_id);
CREATE INDEX idx_messages_from ON private_messages(from_user_id);
CREATE INDEX idx_posts_user ON community_posts(user_id);

ALTER TABLE user_links ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_wishes ENABLE ROW LEVEL SECURITY;
ALTER TABLE friendships ENABLE ROW LEVEL SECURITY;
ALTER TABLE private_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE community_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE shared_clients ENABLE ROW LEVEL SECURITY;
