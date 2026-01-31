const mongoose = require('mongoose');

const WorksheetSchema = new mongoose.Schema({
  title: String,
  status: {
    type: String,
    enum: ['pending', 'checked'],
    default: 'pending'
  },
  notes: String
});

const SubjectSchema = new mongoose.Schema({
  name: String,
  worksheets: [WorksheetSchema]
});

const UserSchema = new mongoose.Schema({
  name: String,
  email: String,
  subjects: [SubjectSchema]
});

module.exports = mongoose.model('User', UserSchema);
