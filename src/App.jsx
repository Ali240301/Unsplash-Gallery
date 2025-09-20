import { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Button,
  TextField,
  Modal,
  AppBar,
  Toolbar,
  IconButton,
  CircularProgress,
  Alert,
  Chip,
  Container,
  Card,
  CardMedia,
  CardContent,
  CardActions
} from '@mui/material';
import {
  AccountCircle,
  Search,
  Close,
  Favorite,
  Download,
  Brightness4,
  Brightness7,
  TrendingUp
} from '@mui/icons-material';
import Masonry from '@mui/lab/Masonry';
import axios from 'axios';

const App = () => {
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [error, setError] = useState(null);
  const [darkMode, setDarkMode] = useState(false);
  const [activeTag, setActiveTag] = useState('');

  // Fetch photos from Unsplash API
  const fetchPhotos = async (url) => {
    try {
      setLoading(true);
      setError(null);
      const response = await axios.get(url);
      return response.data;
    } catch (err) {
      setError('Failed to load images. Please try again later.');
      console.error('API Error:', err);
      return [];
    } finally {
      setLoading(false);
    }
  };

  // Get initial photos when component mounts
  const getInitialPhotos = async () => {
    const data = await fetchPhotos(
      `https://api.unsplash.com/photos?page=1&per_page=30&client_id=LGb5pAoJkPl2KArxL0dimdalqE_84mySDGpIY1eqNOA`
    );
    setPhotos(data);
    setActiveTag('');
    setSearchQuery('');
  };

  // Get popular photos
  const getPopularPhotos = async () => {
    const data = await fetchPhotos(
      `https://api.unsplash.com/photos?page=1&per_page=30&order_by=popular&client_id=LGb5pAoJkPl2KArxL0dimdalqE_84mySDGpIY1eqNOA`
    );
    setPhotos(data);
    setActiveTag('');
    setSearchQuery('');
  };

  // Search for photos based on query
  const searchPhotos = async () => {
    if (!searchQuery.trim()) {
      getPopularPhotos();
      return;
    }

    const data = await fetchPhotos(
      `https://api.unsplash.com/search/photos?page=1&per_page=30&query=${searchQuery}&client_id=LGb5pAoJkPl2KArxL0dimdalqE_84mySDGpIY1eqNOA`
    );
    setPhotos(data.results || []);
    setActiveTag(searchQuery);
  };

  // Handle search form submission
  const handleSearch = (e) => {
    e.preventDefault();
    searchPhotos();
  };

  // Handle tag click
  const handleTagClick = async (tag) => {
    setSearchQuery(tag);
    setActiveTag(tag);

    const data = await fetchPhotos(
      `https://api.unsplash.com/search/photos?page=1&per_page=30&query=${tag}&client_id=LGb5pAoJkPl2KArxL0dimdalqE_84mySDGpIY1eqNOA`
    );
    setPhotos(data.results || []);
  };

  // Open modal with selected image
  const openImageModal = (image) => {
    setSelectedImage(image);
    setModalOpen(true);
  };

  // Close modal
  const closeImageModal = () => {
    setModalOpen(false);
    setSelectedImage(null);
  };

  // Toggle dark mode
  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  // Load initial photos on component mount
  useEffect(() => {
    getPopularPhotos();
  }, []);

  return (
    <Box sx={{
      flexGrow: 1,
      minHeight: '100vh',
      backgroundColor: darkMode ? '#121212' : '#f8fafc',
      transition: 'background-color 0.3s ease'
    }}>
      {/* App Bar
      <AppBar 
        position="sticky" 
        color="inherit"
        sx={{ 
          backgroundColor: darkMode ? '#1e1e1e' : 'white',
          color: darkMode ? 'white' : 'text.primary',
          boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
          borderBottom: darkMode ? '1px solid #333' : '1px solid #e2e8f0'
        }}
      >
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ 
            flexGrow: 1, 
            fontWeight: 'bold',
            background: 'linear-gradient(45deg, #FF6B6B 0%, #4ECDC4 100%)',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            color: 'transparent'
          }}>
            📸 PixelFlow
          </Typography>
          <IconButton color="inherit" onClick={toggleDarkMode} sx={{ mr: 1 }}>
            {darkMode ? <Brightness7 /> : <Brightness4 />}
          </IconButton>
          <IconButton color="inherit">
            <AccountCircle />
          </IconButton>
        </Toolbar>
      </AppBar> */}

      {/* App Bar */}
      <AppBar
        position="sticky"
        sx={{
          background: 'linear-gradient(45deg, #FF6B6B 0%, #4ECDC4 100%)',
          boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
        }}
      >
        <Toolbar>
          <Typography
            variant="h6"
            sx={{
              flexGrow: 1,
              fontWeight: 'bold',
              color: 'white',
              display: 'flex',
              alignItems: 'center',
              gap: 1
            }}
          >
            📸 PixelFlow
          </Typography>
          <IconButton color="inherit" onClick={toggleDarkMode} sx={{ mr: 1, color: 'white' }}>
            {darkMode ? <Brightness7 /> : <Brightness4 />}
          </IconButton>
          <IconButton color="inherit" sx={{ color: 'white' }}>
            <AccountCircle />
          </IconButton>
        </Toolbar>
      </AppBar>
      
      {/* Hero Section */}
      <Box sx={{
        background: darkMode
          ? 'linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)'
          : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        py: 8,
        textAlign: 'center'
      }}>
        <Container maxWidth="md">
          <Typography variant="h2" component="h1" sx={{
            fontWeight: 'bold',
            mb: 2,
            fontSize: { xs: '2.5rem', md: '3.5rem' }
          }}>
            Discover Amazing Photography
          </Typography>
          <Typography variant="h6" sx={{
            mb: 4,
            opacity: 0.9,
            fontSize: { xs: '1rem', md: '1.2rem' }
          }}>
            Explore millions of high-quality images from talented photographers around the world
          </Typography>
        </Container>
      </Box>

      {/* Search Section */}
      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Box sx={{
          p: 4,
          backgroundColor: darkMode ? '#1e1e1e' : 'white',
          borderRadius: 3,
          boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
          border: darkMode ? '1px solid #333' : '1px solid #e2e8f0'
        }}>
          <Box component="form" onSubmit={handleSearch} sx={{
            display: 'flex',
            gap: 2,
            alignItems: 'center',
            flexDirection: { xs: 'column', sm: 'row' }
          }}>
            <TextField
              fullWidth
              variant="outlined"
              placeholder="Search for nature, technology, people..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              InputProps={{
                startAdornment: <Search sx={{ color: 'action.active', mr: 1 }} />,
                sx: {
                  borderRadius: 2,
                  backgroundColor: darkMode ? '#2d2d2d' : '#f8fafc'
                }
              }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  '&:hover fieldset': {
                    borderColor: '#667eea',
                  },
                }
              }}
            />
            <Button
              type="submit"
              variant="contained"
              size="large"
              sx={{
                px: 4,
                py: 1.8,
                borderRadius: 2,
                background: 'linear-gradient(45deg, #FF6B6B 0%, #4ECDC4 100%)',
                fontWeight: 'bold',
                minWidth: { xs: '100%', sm: 'auto' }
              }}
            >
              Search
            </Button>
          </Box>

          <Box sx={{ display: 'flex', gap: 2, mt: 3, flexWrap: 'wrap' }}>
            {['Nature', 'Technology', 'Animals', 'Travel', 'Food', 'Sports', 'Art', 'Music'].map((tag) => (
              <Chip
                key={tag}
                label={tag}
                onClick={() => handleTagClick(tag)}
                variant={activeTag === tag ? "filled" : "outlined"}
                sx={{
                  cursor: 'pointer',
                  background: activeTag === tag ? 'linear-gradient(45deg, #FF6B6B 0%, #4ECDC4 100%)' : 'transparent',
                  color: activeTag === tag ? 'white' : 'inherit',
                  '&:hover': {
                    transform: 'translateY(-2px)',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
                  }
                }}
              />
            ))}
          </Box>
        </Box>

        {/* Error Alert */}
        {error && (
          <Alert severity="error" sx={{ mt: 3, borderRadius: 2 }}>
            {error}
          </Alert>
        )}

        {/* Loading Indicator */}
        {loading && (
          <Box sx={{ display: 'flex', justifyContent: 'center', my: 8, flexDirection: 'column', alignItems: 'center' }}>
            <CircularProgress size={60} sx={{ color: '#667eea' }} />
            <Typography variant="body1" sx={{ mt: 2, color: darkMode ? 'white' : 'text.primary' }}>
              Loading amazing images...
            </Typography>
          </Box>
        )}

        {/* Results Count */}
        {!loading && photos.length > 0 && (
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 3, mt: 6 }}>
            <TrendingUp sx={{ mr: 1, color: '#4ECDC4' }} />
            <Typography variant="h6" sx={{ color: darkMode ? 'white' : 'text.primary' }}>
              {photos.length} stunning images
              {activeTag && ` for "${activeTag}"`}
            </Typography>
            <Button
              variant="outlined"
              onClick={getPopularPhotos}
              sx={{ ml: 2, borderRadius: 2 }}
              size="small"
            >
              Show All
            </Button>
          </Box>
        )}

        {/* No Results Message */}
        {!loading && photos.length === 0 && !error && (
          <Box sx={{ textAlign: 'center', my: 8 }}>
            <Typography variant="h4" gutterBottom sx={{ color: darkMode ? 'white' : 'text.primary' }}>
              🎨 No images found
            </Typography>
            <Typography variant="body1" sx={{ color: darkMode ? 'grey.400' : 'text.secondary', mb: 3 }}>
              Try a different search term or explore trending images
            </Typography>
            <Button
              variant="outlined"
              onClick={getPopularPhotos}
              sx={{ borderRadius: 2 }}
            >
              Show Trending
            </Button>
          </Box>
        )}

        {/* Image Gallery using Masonry */}
        {!loading && photos.length > 0 && (
          <Masonry columns={{ xs: 1, sm: 2, md: 3, lg: 4 }} spacing={3} sx={{ mt: 4 }}>
            {photos.map((photo) => (
              <Card
                key={photo.id}
                sx={{
                  cursor: 'pointer',
                  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-8px)',
                    boxShadow: '0 20px 40px rgba(0,0,0,0.2)'
                  },
                  borderRadius: 3,
                  overflow: 'hidden',
                  backgroundColor: darkMode ? '#1e1e1e' : 'white'
                }}
                onClick={() => openImageModal(photo)}
              >
                <CardMedia
                  component="img"
                  image={photo.urls.small}
                  alt={photo.alt_description || 'Unsplash image'}
                  sx={{
                    height: 280,
                    objectFit: 'cover'
                  }}
                />
                <CardContent sx={{ p: 2 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                    <img
                      src={photo.user.profile_image.small}
                      alt={photo.user.name}
                      style={{
                        width: 32,
                        height: 32,
                        borderRadius: '50%',
                        marginRight: 8
                      }}
                    />
                    <Typography variant="body2" sx={{
                      fontWeight: 'medium',
                      color: darkMode ? 'white' : 'text.primary'
                    }}>
                      {photo.user.name}
                    </Typography>
                  </Box>
                  {photo.description && (
                    <Typography variant="body2" sx={{
                      color: darkMode ? 'grey.400' : 'text.secondary',
                      fontSize: '0.875rem',
                      lineHeight: 1.4
                    }}>
                      {photo.description.length > 100
                        ? `${photo.description.substring(0, 100)}...`
                        : photo.description
                      }
                    </Typography>
                  )}
                </CardContent>
                <CardActions sx={{ p: 2, pt: 0 }}>
                  <Chip
                    icon={<Favorite />}
                    label={photo.likes}
                    size="small"
                    variant="outlined"
                    sx={{
                      color: darkMode ? 'white' : 'text.primary',
                      borderColor: darkMode ? '#444' : '#e2e8f0'
                    }}
                  />
                </CardActions>
              </Card>
            ))}
          </Masonry>
        )}
      </Container>

      {/* Image Detail Modal */}
      <Modal
        open={modalOpen}
        onClose={closeImageModal}
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          p: 2
        }}
      >
        <Box sx={{
          bgcolor: darkMode ? '#1e1e1e' : 'white',
          borderRadius: 3,
          boxShadow: 24,
          maxWidth: 900,
          maxHeight: '90vh',
          overflow: 'auto',
          position: 'relative',
          border: darkMode ? '1px solid #333' : '1px solid #e2e8f0'
        }}>
          {selectedImage && (
            <>
              <IconButton
                onClick={closeImageModal}
                sx={{
                  position: 'absolute',
                  right: 16,
                  top: 16,
                  bgcolor: darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)',
                  color: darkMode ? 'white' : 'text.primary',
                  '&:hover': {
                    bgcolor: darkMode ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.2)'
                  },
                  zIndex: 1
                }}
              >
                <Close />
              </IconButton>

              <img
                src={selectedImage.urls.regular}
                alt={selectedImage.alt_description || 'Unsplash image'}
                style={{
                  width: '100%',
                  display: 'block'
                }}
              />

              <Box sx={{ p: 4 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                  <img
                    src={selectedImage.user.profile_image.medium}
                    alt={selectedImage.user.name}
                    style={{
                      width: 56,
                      height: 56,
                      borderRadius: '50%',
                      marginRight: 16
                    }}
                  />
                  <Box>
                    <Typography variant="h6" sx={{ color: darkMode ? 'white' : 'text.primary' }}>
                      {selectedImage.user.name}
                    </Typography>
                    <Typography variant="body2" sx={{ color: darkMode ? 'grey.400' : 'text.secondary' }}>
                      @{selectedImage.user.username}
                    </Typography>
                  </Box>
                </Box>

                {selectedImage.description && (
                  <Typography variant="body1" sx={{
                    mb: 3,
                    color: darkMode ? 'white' : 'text.primary',
                    lineHeight: 1.6
                  }}>
                    {selectedImage.description}
                  </Typography>
                )}

                <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 3 }}>
                  {selectedImage.tags?.slice(0, 8).map(tag => (
                    <Chip
                      key={tag.title}
                      label={tag.title}
                      size="small"
                      variant="outlined"
                      sx={{
                        color: darkMode ? 'white' : 'text.primary',
                        borderColor: darkMode ? '#444' : '#e2e8f0'
                      }}
                    />
                  ))}
                </Box>

                <Box sx={{ display: 'flex', gap: 2 }}>
                  <Chip
                    icon={<Favorite />}
                    label={`${selectedImage.likes} likes`}
                    variant="outlined"
                    sx={{
                      color: darkMode ? 'white' : 'text.primary',
                      borderColor: darkMode ? '#444' : '#e2e8f0'
                    }}
                  />
                  <Chip
                    icon={<Download />}
                    label="Download"
                    variant="outlined"
                    component="a"
                    href={selectedImage.links.download}
                    target="_blank"
                    rel="noopener"
                    clickable
                    sx={{
                      color: darkMode ? 'white' : 'text.primary',
                      borderColor: darkMode ? '#444' : '#e2e8f0'
                    }}
                  />
                </Box>
              </Box>
            </>
          )}
        </Box>
      </Modal>

      {/* Footer */}
      <Box sx={{
        py: 6,
        backgroundColor: darkMode ? '#1a1a1a' : '#f8fafc',
        borderTop: darkMode ? '1px solid #333' : '1px solid #e2e8f0',
        mt: 8
      }}>
        <Container maxWidth="lg">
          <Typography variant="body2" align="center" sx={{
            color: darkMode ? 'grey.400' : 'text.secondary'
          }}>
            Powered by Unsplash API • Made with ❤️ using Material-UI
          </Typography>
        </Container>
      </Box>
    </Box>
  );
};

export default App;