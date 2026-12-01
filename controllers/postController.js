const fs = require('fs');
const path = require('path');

const dataFilePath = path.join(__dirname, '../data/posts.json');

// Helper function to read posts from JSON file
const readPosts = () => {
  const data = fs.readFileSync(dataFilePath, 'utf-8');
  return JSON.parse(data);
};

// Helper function to write posts to JSON file
const writePosts = (posts) => {
  fs.writeFileSync(dataFilePath, JSON.stringify(posts, null, 2), 'utf-8');
};

// 1. Create a new blog post (POST /posts)
const createPost = (req, res, next) => {
  try {
    const { title, content, author, category } = req.body;
    const posts = readPosts();

    const newPost = {
      id: Date.now().toString(),
      title: title.trim(),
      content: content.trim(),
      author: author.trim(),
      category: category.trim(),
      createdAt: new Date().toISOString()
    };

    posts.push(newPost);
    writePosts(posts);

    res.status(201).json({
      success: true,
      message: 'Blog post created successfully',
      data: newPost
    });
  } catch (error) {
    next(error);
  }
};

// 2. Get all blog posts (GET /posts) - includes optional ?category= search filter
const getAllPosts = (req, res, next) => {
  try {
    let posts = readPosts();

    // Bonus: Filter by category if query parameter is provided
    if (req.query.category) {
      posts = posts.filter(
        (post) => post.category.toLowerCase() === req.query.category.toLowerCase()
      );
    }

    res.status(200).json({
      success: true,
      count: posts.length,
      data: posts
    });
  } catch (error) {
    next(error);
  }
};

// 3. Get a single blog post by ID (GET /posts/:id)
const getPostById = (req, res, next) => {
  try {
    const posts = readPosts();
    const post = posts.find((p) => p.id === req.params.id);

    if (!post) {
      return res.status(404).json({
        success: false,
        message: `Blog post with ID ${req.params.id} not found`
      });
    }

    res.status(200).json({
      success: true,
      data: post
    });
  } catch (error) {
    next(error);
  }
};

// 4. Update an existing blog post (PUT /posts/:id)
const updatePost = (req, res, next) => {
  try {
    const posts = readPosts();
    const index = posts.findIndex((p) => p.id === req.params.id);

    if (index === -1) {
      return res.status(404).json({
        success: false,
        message: `Blog post with ID ${req.params.id} not found`
      });
    }

    const { title, content, author, category } = req.body;

    // Update only provided fields while keeping existing ones intact
    posts[index] = {
      ...posts[index],
      title: title ? title.trim() : posts[index].title,
      content: content ? content.trim() : posts[index].content,
      author: author ? author.trim() : posts[index].author,
      category: category ? category.trim() : posts[index].category,
      updatedAt: new Date().toISOString()
    };

    writePosts(posts);

    res.status(200).json({
      success: true,
      message: 'Blog post updated successfully',
      data: posts[index]
    });
  } catch (error) {
    next(error);
  }
};

// 5. Delete a blog post (DELETE /posts/:id)
const deletePost = (req, res, next) => {
  try {
    const posts = readPosts();
    const index = posts.findIndex((p) => p.id === req.params.id);

    if (index === -1) {
      return res.status(404).json({
        success: false,
        message: `Blog post with ID ${req.params.id} not found`
      });
    }

    const deletedPost = posts.splice(index, 1)[0];
    writePosts(posts);

    res.status(200).json({
      success: true,
      message: 'Blog post deleted successfully',
      data: deletedPost
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createPost,
  getAllPosts,
  getPostById,
  updatePost,
  deletePost
};