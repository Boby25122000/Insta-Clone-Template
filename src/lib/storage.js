const USERS_KEY = "users";
const POSTS_KEY = "posts";
const SESSION_KEY = "sessionUser";

function read(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

function write(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function uid(prefix = "") {
  return prefix + Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
}

export const storage = {
  // Users
  getUsers() {
    return read(USERS_KEY, []);
  },
  setUsers(users) {
    write(USERS_KEY, users);
  },
  createUser({ username, password, name, avatar }) {
    const users = this.getUsers();
    if (users.some(u => u.username === username)) throw new Error("Username already exists");
    const newUser = { id: uid("u_"), username, password, name, avatar, createdAt: Date.now() };
    users.push(newUser);
    this.setUsers(users);
    this.setSessionUser(newUser);
    return newUser;
  },
  login(username, password) {
    const u = this.getUsers().find(u => u.username === username && u.password === password);
    if (!u) throw new Error("Invalid credentials");
    this.setSessionUser(u);
    return u;
  },
  getSessionUser() {
    return read(SESSION_KEY, null);
  },
  setSessionUser(u) {
    write(SESSION_KEY, u);
  },

  // Posts
  getPosts() {
    return read(POSTS_KEY, []);
  },
  setPosts(posts) {
    write(POSTS_KEY, posts);
  },
  createPost({ authorId, caption, mediaType, mediaSrc }) {
    const post = {
      id: uid("p_"),
      authorId,
      caption,
      mediaType,   // 'image' | 'video'
      mediaSrc,
      likes: [],
      saved: [],
      comments: [],
      createdAt: Date.now(),
    };
    const posts = this.getPosts();
    posts.unshift(post);
    this.setPosts(posts);
    return post;
  },

  // Like / Unlike
  toggleLike(postId, userId) {
    const posts = this.getPosts();
    const p = posts.find(p => p.id === postId);
    if (!p) return;
    const i = p.likes.indexOf(userId);
    if (i >= 0) p.likes.splice(i, 1); else p.likes.push(userId);
    this.setPosts(posts);
    return p;
  },

  // Save / Unsave
  toggleSave(postId, userId) {
    const posts = this.getPosts();
    const p = posts.find(p => p.id === postId);
    if (!p) return;
    if (!p.saved) p.saved = [];
    const i = p.saved.indexOf(userId);
    if (i >= 0) p.saved.splice(i, 1); else p.saved.push(userId);
    this.setPosts(posts);
    return p;
  },

  // Add comment
  addComment(postId, userId, text) {
    const posts = this.getPosts();
    const p = posts.find(p => p.id === postId);
    if (!p) return;
    p.comments.push({ id: uid("c_"), authorId: userId, text, createdAt: Date.now() });
    this.setPosts(posts);
    return p;
  },

  // Repost: creates a new post for current user
  repost(postId, userId) {
    const posts = this.getPosts();
    const original = posts.find(p => p.id === postId);
    if (!original) return;

    const newPost = {
      id: uid("p_"),
      authorId: userId,
      caption: original.caption,
      mediaType: original.mediaType,
      mediaSrc: original.mediaSrc,
      likes: [],
      comments: [],
      saved: [],
      createdAt: Date.now(),
    };
    posts.unshift(newPost);
    this.setPosts(posts);
    return newPost;
  },

  // Delete post
  deletePost(postId) {
    const posts = this.getPosts().filter(p => p.id !== postId);
    this.setPosts(posts);
    return posts;
  },
};
