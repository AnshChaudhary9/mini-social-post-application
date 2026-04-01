import React, { useState, useEffect, useCallback, useRef } from 'react';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { getPosts } from '../services/postService';
import PostCard from '../components/PostCard';
import CreatePost from '../components/CreatePost';
import SkeletonLoader from '../components/SkeletonLoader';
import Alert from '@mui/material/Alert';

const Feed = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [nextCursor, setNextCursor] = useState(null);
  const [error, setError] = useState(null);
  const [hasMore, setHasMore] = useState(true);

  // For infinite scroll
  const observer = useRef();
  const lastPostElementRef = useCallback((node) => {
    if (loading) return;
    if (observer.current) observer.current.disconnect();
    observer.current = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && hasMore) {
        fetchPosts(nextCursor);
      }
    });
    if (node) observer.current.observe(node);
  }, [loading, hasMore, nextCursor]);

  const fetchPosts = async (cursor = '') => {
    setLoading(true);
    try {
      const data = await getPosts(cursor);
      if (cursor === '') {
        setPosts(data.posts);
      } else {
        // Prevent duplicates
        setPosts(prev => {
            const existingIds = new Set(prev.map(p => p._id));
            const newPosts = data.posts.filter(p => !existingIds.has(p._id));
            return [...prev, ...newPosts];
        });
      }
      setNextCursor(data.nextCursor);
      setHasMore(!!data.nextCursor);
      setInitialLoading(false);
    } catch (err) {
      setError('Failed to load posts');
      setInitialLoading(false);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handlePostCreated = (newPost) => {
    setPosts([newPost, ...posts]);
  };

  if (initialLoading) {
    return (
      <Container maxWidth="sm" sx={{ mt: 4 }}>
        {[1, 2, 3].map(i => <SkeletonLoader key={i} />)}
      </Container>
    );
  }

  return (
    <Container maxWidth="sm" sx={{ mt: 4, pb: 4 }}>
      <CreatePost onPostCreated={handlePostCreated} />

      {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}

      {posts.length === 0 && !loading && (
        <Box sx={{ textAlign: 'center', mt: 10 }}>
          <Typography variant="h5" color="text.secondary" fontWeight={600}>
            No posts yet. Be the first to share!
          </Typography>
        </Box>
      )}

      {posts.map((post, index) => {
        if (posts.length === index + 1) {
          return (
            <div ref={lastPostElementRef} key={post._id}>
              <PostCard post={post} />
            </div>
          );
        } else {
          return <PostCard key={post._id} post={post} />;
        }
      })}

      {loading && (
        <Box sx={{ mt: 2 }}>
          <SkeletonLoader />
        </Box>
      )}

      {!hasMore && posts.length > 0 && (
        <Typography variant="body2" color="text.secondary" align="center" sx={{ mt: 4 }}>
          You've reached the end of the orbit.
        </Typography>
      )}
    </Container>
  );
};

export default Feed;
