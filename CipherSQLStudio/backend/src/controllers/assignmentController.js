const Assignment = require('../models/Assignment');

exports.getAssignments = async (req, res) => {
  const assignments = await Assignment.find({}, 'title description question');
  res.json(assignments);
};

exports.getAssignmentById = async (req, res) => {
  const assignment = await Assignment.findById(req.params.id);
  res.json(assignment);
};
