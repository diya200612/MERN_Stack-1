import mongoose from 'mongoose';

const studyTaskSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User',
    },
    title: {
      type: String,
      required: [true, 'Please add a title for the study task'],
    },
    subject: {
      type: String,
      required: [true, 'Please specify the subject'],
    },
    description: {
      type: String,
    },
    date: {
      type: Date,
      required: [true, 'Please set a date for this study task'],
    },
    duration: {
      type: Number, // duration in minutes
      default: 60,
    },
    isCompleted: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

const StudyTask = mongoose.model('StudyTask', studyTaskSchema);
export default StudyTask;
