import mongoose from 'mongoose';

const jobSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please provide a job title'],
      trim: true
    },
    company: {
      type: String,
      required: [true, 'Please provide a company name'],
      trim: true
    },
    location: {
      type: String,
      required: [true, 'Please provide a job location'],
      trim: true
    },
    jobType: {
      type: String,
      required: [true, 'Please provide a job type'],
      trim: true,
      default: 'Full-time'
    },
    description: {
      type: String,
      required: [true, 'Please provide a job description'],
      trim: true
    },
    requiredSkills: {
      type: [String],
      default: []
    },
    salary: {
      type: String,
      default: '',
      trim: true
    },
    applicationDeadline: {
      type: Date,
      default: null
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Job must have a creator']
    }
  },
  {
    timestamps: true
  }
);

const Job = mongoose.model('Job', jobSchema);

export default Job;
