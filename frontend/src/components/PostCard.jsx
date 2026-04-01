import React, { useState } from 'react';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardMedia from '@mui/material/CardMedia';
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import Avatar from '@mui/material/Avatar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import ChatBubbleOutlineIcon from '@mui/icons-material/ChatBubbleOutline';
import Divider from '@mui/material/Divider';
import TextField from '@mui/material/TextField';
import Box from '@mui/material/Box';
import Collapse from '@mui/material/Collapse';
import { formatRelativeTime } from '../utils/formatDate';
import { useAuth } from '../context/AuthContext';
import { likePost, addComment } from '../services/postService';

const PostCard = ({ post }) => {
  const { user } = useAuth();
  const [likes, setLikes] = useState(post.likes || []);
  const [comments, setComments] = useState(post.comments || []);
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [isLiking, setIsLiking] = useState(false);

  const isLiked = likes.includes(user?._id);

  const handleLike = async () => {
    if (isLiking) return;
    setIsLiking(true);

    // Optimistic Update
    const newLikes = isLiked
      ? likes.filter((id) => id !== user._id)
      : [...likes, user._id];
    
    setLikes(newLikes);

    try {
      const updatedLikes = await likePost(post._id);
      setLikes(updatedLikes);
    } catch (error) {
      console.error('Like failed', error);
      setLikes(likes); // Rollback
    } finally {
      setIsLiking(false);
    }
  };

  const handleComment = async (e) => {
    if (e.key === 'Enter' && commentText.trim()) {
      const originalComments = [...comments];
      const newComment = {
        _id: Date.now().toString(), // Temp ID for optimistic update
        username: user.username,
        text: commentText,
        createdAt: new Date().toISOString()
      };

      setComments([...comments, newComment]);
      setCommentText('');

      try {
        const updatedComments = await addComment(post._id, commentText);
        setComments(updatedComments);
      } catch (error) {
        console.error('Comment failed', error);
        setComments(originalComments); // Rollback
      }
    }
  };

  return (
    <Card sx={{ mb: 3, borderRadius: 3 }}>
      <CardHeader
        avatar={
          <Avatar sx={{ bgcolor: 'primary.main' }}>
            {post.userId?.username?.charAt(0).toUpperCase()}
          </Avatar>
        }
        title={<Typography variant="subtitle1" fontWeight={700}>{post.userId?.username}</Typography>}
        subheader={formatRelativeTime(post.createdAt)}
      />
      
      {post.image && (
        <CardMedia
          component="img"
          image={post.image}
          alt="Post image"
          sx={{ maxHeight: 500, objectFit: 'contain', bgcolor: '#f0f0f0' }}
        />
      )}

      <CardContent sx={{ py: 1.5 }}>
        <Typography variant="body1" color="text.primary">
          {post.text}
        </Typography>
      </CardContent>

      <CardActions disableSpacing sx={{ px: 2, pb: 1.5 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mr: 2 }}>
          <IconButton onClick={handleLike} color={isLiked ? 'error' : 'default'} className={isLiked ? 'like-pop' : ''}>
            {isLiked ? <FavoriteIcon /> : <FavoriteBorderIcon />}
          </IconButton>
          <Typography variant="body2" fontWeight={600} color="text.secondary">
            {likes.length}
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <IconButton onClick={() => setShowComments(!showComments)}>
            <ChatBubbleOutlineIcon />
          </IconButton>
          <Typography variant="body2" fontWeight={600} color="text.secondary">
            {comments.length}
          </Typography>
        </Box>
      </CardActions>

      <Collapse in={showComments} timeout="auto" unmountOnExit>
        <Divider />
        <CardContent sx={{ bgcolor: 'rgba(0,0,0,0.02)' }}>
          <Box sx={{ mb: 2 }}>
            {comments.map((comment, index) => (
              <Box key={index} sx={{ mb: 1.5 }}>
                <Typography variant="body2">
                  <span style={{ fontWeight: 800, marginRight: '8px' }}>{comment.username}</span>
                  {comment.text}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {formatRelativeTime(comment.createdAt)}
                </Typography>
              </Box>
            ))}
          </Box>
          <TextField
            fullWidth
            size="small"
            placeholder="Add a comment..."
            variant="outlined"
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            onKeyDown={handleComment}
            sx={{ 
                '& .MuiOutlinedInput-root': {
                    borderRadius: 5,
                    bgcolor: 'background.paper'
                }
            }}
          />
        </CardContent>
      </Collapse>
    </Card>
  );
};

export default PostCard;
