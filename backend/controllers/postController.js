const Post = require('../models/Post');

// @desc    Create a new post
// @route   POST /api/posts
// @access  Private
const createPost = async (req, res) => {
  try {
    const { text, image } = req.body;

    // Assignment requirement: either text or image is enough
    if (!text && !image) {
      return res.status(400).json({ message: 'Post must have text or an image' });
    }

    const post = await Post.create({
      userId: req.user._id,
      text,
      image,
    });

    // Populate user info for immediate display
    const populatedPost = await Post.findById(post._id).populate('userId', 'username');
    res.status(201).json(populatedPost);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc    Get all posts (Infinite Scroll)
// @route   GET /api/posts?cursor=timestamp
// @access  Public
const getPosts = async (req, res) => {
  const pageSize = 10;
  const cursor = req.query.cursor;
  
  const query = {};
  if (cursor) {
    query.createdAt = { $lt: new Date(cursor) };
  }

  const posts = await Post.find(query)
    .sort({ createdAt: -1 })
    .limit(pageSize)
    .populate('userId', 'username');

  const nextCursor = posts.length === pageSize ? posts[posts.length - 1].createdAt : null;

  res.json({ posts, nextCursor });
};

// @desc    Like / Unlike a post
// @route   POST /api/posts/:id/like
// @access  Private
const likePost = async (req, res) => {
  const post = await Post.findById(req.params.id);

  if (!post) {
    return res.status(404).json({ message: 'Post not found' });
  }

  const isLiked = post.likes.includes(req.user._id);

  if (isLiked) {
    // Unlike
    post.likes = post.likes.filter((id) => id.toString() !== req.user._id.toString());
  } else {
    // Like
    post.likes.push(req.user._id);
  }

  await post.save();
  res.json(post.likes);
};

// @desc    Add a comment
// @route   POST /api/posts/:id/comment
// @access  Private
const commentPost = async (req, res) => {
  const { text } = req.body;
  const post = await Post.findById(req.params.id);

  if (!post) {
    return res.status(404).json({ message: 'Post not found' });
  }

  const comment = {
    userId: req.user._id,
    username: req.user.username,
    text,
    createdAt: new Date(),
  };

  post.comments.push(comment);
  await post.save();

  res.status(201).json(post.comments);
};

module.exports = {
  createPost,
  getPosts,
  likePost,
  commentPost,
};
