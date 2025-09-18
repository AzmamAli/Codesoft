const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const ProjectSchema = new Schema({
  title: { type: String, required: true },
  description: String,
  startDate: Date,
  dueDate: Date,
  status: { type: String, enum: ['planned','active','completed','archived'], default: 'planned' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Project', ProjectSchema);