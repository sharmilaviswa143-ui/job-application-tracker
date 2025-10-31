const mongoose = require('mongoose');
const JobSchema = new mongoose.Schema({
owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
company: { type: String, required: true },
position: { type: String },
status: {
type: String,
enum: ['Applied', 'Interview', 'Offered', 'Rejected', 'Withdrawn', 'Other'],
default: 'Applied'
},
dateApplied: { type: Date, default: Date.now },
notes: { type: String },
}, { timestamps: true });
module.exports = mongoose.model('Job', JobSchema);