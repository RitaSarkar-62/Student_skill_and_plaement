import mongoose from 'mongoose';

const skillSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Skill must belong to a user']
    },
    name: {
      type: String,
      required: [true, 'Please provide a skill name'],
      trim: true
    },
    level: {
      type: Number,
      required: [true, 'Please provide a skill level between 0 and 100'],
      min: [0, 'Skill level cannot be less than 0'],
      max: [100, 'Skill level cannot exceed 100']
    }
  },
  {
    timestamps: true
  }
);

const Skill = mongoose.model('Skill', skillSchema);

export default Skill;
