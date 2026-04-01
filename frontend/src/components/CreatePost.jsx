import React, { useState, useRef } from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import PhotoCamera from '@mui/icons-material/PhotoCamera';
import CloseIcon from '@mui/icons-material/Close';
import CircularProgress from '@mui/material/CircularProgress';
import Typography from '@mui/material/Typography';
import { createPost } from '../services/postService';

const CreatePost = ({ onPostCreated }) => {
  const [text, setText] = useState('');
  const [image, setImage] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef();

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async () => {
    if (!text.trim() && !image) return;

    setIsUploading(true);
    try {
      const data = await createPost({ text, image });
      onPostCreated(data);
      setText('');
      setImage(null);
    } catch (error) {
      console.error('Failed to create post', error);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <Card sx={{ mb: 4, borderRadius: 3, boxSizing: 'border-box' }}>
      <CardContent>
        <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
            What's on your mind?
        </Typography>
        <TextField
          fullWidth
          multiline
          rows={2}
          placeholder="Share your thoughts..."
          variant="outlined"
          value={text}
          onChange={(e) => setText(e.target.value)}
          sx={{ mb: 2 }}
        />
        
        {image && (
          <Box sx={{ position: 'relative', mb: 2, borderRadius: 2, overflow: 'hidden' }}>
            <img src={image} alt="Preview" style={{ width: '100%', maxHeight: '400px', objectFit: 'cover' }} />
            <IconButton 
              onClick={() => setImage(null)} 
              sx={{ position: 'absolute', top: 8, right: 8, bgcolor: 'rgba(0,0,0,0.5)', color: 'white', '&:hover': { bgcolor: 'rgba(0,0,0,0.7)' } }}
              size="small"
            >
              <CloseIcon fontSize="small" />
            </IconButton>
          </Box>
        )}

        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <IconButton color="primary" component="label">
            <input hidden accept="image/*" type="file" onChange={handleImageChange} />
            <PhotoCamera />
          </IconButton>
          
          <Button
            variant="contained"
            onClick={handleSubmit}
            disabled={(!text.trim() && !image) || isUploading}
            startIcon={isUploading ? <CircularProgress size={20} color="inherit" /> : null}
            sx={{ px: 4, borderRadius: 20 }}
          >
            {isUploading ? 'Posting...' : 'Post'}
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
};

export default CreatePost;
