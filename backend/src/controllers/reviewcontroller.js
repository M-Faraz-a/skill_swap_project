const Review = require('../models/Review');
const Project = require('../models/Project');

/**
 * @desc    Get all reviews
 * @route   GET /api/reviews
 * @access  Public
 */
exports.getReviews = async (req, res) => {
  try {
    let query;

    if (req.params.userId) {
      query = Review.find({ reviewee: req.params.userId });
    } else {
      query = Review.find();
    }

    query = query
      .populate({
        path: 'reviewer',
        select: 'firstName lastName avatar'
      })
      .populate({
        path: 'reviewee',
        select: 'firstName lastName avatar'
      })
      .populate({
        path: 'project',
        select: 'title'
      });

    const reviews = await query;

    res.status(200).json({
      success: true,
      count: reviews.length,
      data: reviews
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message || 'Server Error'
    });
  }
};

/**
 * @desc    Get single review
 * @route   GET /api/reviews/:id
 * @access  Public
 */
exports.getReview = async (req, res) => {
  try {
    const review = await Review.findById(req.params.id)
      .populate({
        path: 'reviewer',
        select: 'firstName lastName avatar'
      })
      .populate({
        path: 'reviewee',
        select: 'firstName lastName avatar'
      })
      .populate({
        path: 'project',
        select: 'title'
      });

    if (!review) {
      return res.status(404).json({
        success: false,
        error: 'Review not found'
      });
    }

    res.status(200).json({
      success: true,
      data: review
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message || 'Server Error'
    });
  }
};

/**
 * @desc    Add review
 * @route   POST /api/projects/:projectId/reviews
 * @access  Private
 */
exports.addReview = async (req, res) => {
  try {
    req.body.project = req.params.projectId;
    req.body.reviewer = req.user.id;

    const project = await Project.findById(req.params.projectId);

    if (!project) {
      return res.status(404).json({
        success: false,
        error: 'Project not found'
      });
    }

    // Check if project is completed
    if (project.status !== 'Completed') {
      return res.status(400).json({
        success: false,
        error: 'Project must be completed before adding a review'
      });
    }

    // Check if user is part of the project
    if (project.creator.toString() !== req.user.id && 
        (!project.partner || project.partner.toString() !== req.user.id)) {
      return res.status(401).json({
        success: false,
        error: 'Not authorized to review this project'
      });
    }

    // Set reviewee to the other user in the project
    if (project.creator.toString() === req.user.id) {
      req.body.reviewee = project.partner;
    } else {
      req.body.reviewee = project.creator;
    }

    const review = await Review.create(req.body);

    res.status(201).json({
      success: true,
      data: review
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message || 'Server Error'
    });
  }
};

/**
 * @desc    Update review
 * @route   PUT /api/reviews/:id
 * @access  Private
 */
exports.updateReview = async (req, res) => {
  try {
    let review = await Review.findById(req.params.id);

    if (!review) {
      return res.status(404).json({
        success: false,
        error: 'Review not found'
      });
    }

    // Make sure review belongs to user
    if (review.reviewer.toString() !== req.user.id) {
      return res.status(401).json({
        success: false,
        error: 'Not authorized to update this review'
      });
    }

    review = await Review.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    res.status(200).json({
      success: true,
      data: review
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message || 'Server Error'
    });
  }
};

/**
 * @desc    Delete review
 * @route   DELETE /api/reviews/:id
 * @access  Private
 */
exports.deleteReview = async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);

    if (!review) {
      return res.status(404).json({
        success: false,
        error: 'Review not found'
      });
    }

    // Make sure review belongs to user
    if (review.reviewer.toString() !== req.user.id) {
      return res.status(401).json({
        success: false,
        error: 'Not authorized to delete this review'
      });
    }

    await review.remove();

    res.status(200).json({
      success: true,
      data: {}
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message || 'Server Error'
    });
  }
};