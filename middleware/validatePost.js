// Middleware to validate blog post inputs on POST and PUT requests
const validateCreatePost = (req, res, next) => {
  const { title, content, author, category } = req.body;

  if (!title || typeof title !== 'string' || title.trim() === '') {
    return res.status(400).json({ success: false, message: 'Title is required and must be a non-empty string.' });
  }
  if (!content || typeof content !== 'string' || content.trim() === '') {
    return res.status(400).json({ success: false, message: 'Content is required and must be a non-empty string.' });
  }
  if (!author || typeof author !== 'string' || author.trim() === '') {
    return res.status(400).json({ success: false, message: 'Author name is required and must be a non-empty string.' });
  }
  if (!category || typeof category !== 'string' || category.trim() === '') {
    return res.status(400).json({ success: false, message: 'Category is required and must be a non-empty string.' });
  }

  next();
};

const validateUpdatePost = (req, res, next) => {
  const { title, content, author, category } = req.body;

  // Ensure at least one updatable field is provided
  if (!title && !content && !author && !category) {
    return res.status(400).json({
      success: false,
      message: 'Provide at least one field (title, content, author, or category) to update.'
    });
  }

  next();
};

module.exports = { validateCreatePost, validateUpdatePost };