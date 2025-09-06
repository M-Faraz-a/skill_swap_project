const mongoose = require('mongoose');

const SkillSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please add a skill name'],
    trim: true,
    maxlength: [50, 'Name cannot be more than 50 characters']
  },
  description: {
    type: String,
    required: [true, 'Please add a description'],
    maxlength: [500, 'Description cannot be more than 500 characters']
  },
  category: {
    type: String,
    required: [true, 'Please add a category'],
    enum: [
      'Programming',
      'Design',
      'Business',
      'Marketing',
      'Music',
      'Language',
      'Academic',
      'Other'
    ]
  },
  proficiencyLevel: {
    type: String,
    required: [true, 'Please add a proficiency level'],
    enum: ['Beginner', 'Intermediate', 'Advanced', 'Expert']
  },
  user: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true
  },
  available: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
}, {
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Cascade delete projects when a skill is deleted
SkillSchema.pre('remove', async function(next) {
  await this.model('Project').deleteMany({ skill: this._id });
  next();
});

module.exports = mongoose.model('Skill', SkillSchema);