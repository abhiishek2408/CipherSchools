const mongoose = require('mongoose');

const ColumnSchema = new mongoose.Schema({
  columnName: String,
  dataType: String,
});

const TableSchema = new mongoose.Schema({
  tableName: String,
  columns: [ColumnSchema],
  rows: [mongoose.Schema.Types.Mixed],
});

const AssignmentSchema = new mongoose.Schema({
  title: String,
  description: String,
  question: String,
  sampleTables: [TableSchema],
  expectedOutput: {
    type: { type: String },
    value: mongoose.Schema.Types.Mixed,
  },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Assignment', AssignmentSchema);
