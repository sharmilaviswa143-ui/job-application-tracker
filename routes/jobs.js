const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Job = require('../models/Job');
// Create job
router.post('/', auth, async (req, res) => {
try {
const { company, position, status, dateApplied, notes } = req.body;
if (!company) return res.status(400).json({ msg: 'Company is required' });


const job = new Job({
owner: req.user.id,
company,
position,
status,
dateApplied,
notes,
});
await job.save();
res.json(job);
} catch (err) {
console.error(err.message);
res.status(500).send('Server error');
}
});
// Get jobs (with filtering, sorting, pagination)
// Query params: status, company, fromDate, toDate, page, limit, sortBy (dateApplied, createdAt), order (asc|desc)
router.get('/', auth, async (req, res) => {
try {
const { status, company, fromDate, toDate, page = 1, limit = 20, sortBy = 'dateApplied', order = 'desc' } = req.query;


const query = { owner: req.user.id };
if (status) query.status = status;
if (company) query.company = new RegExp(company, 'i');
if (fromDate || toDate) {
query.dateApplied = {};
if (fromDate) query.dateApplied.$gte = new Date(fromDate);
if (toDate) query.dateApplied.$lte = new Date(toDate);
}


const skip = (Math.max(1, parseInt(page)) - 1) * parseInt(limit);
const sortObj = { [sortBy]: order === 'asc' ? 1 : -1 };


const jobs = await Job.find(query).sort(sortObj).skip(skip).limit(parseInt(limit));
const total = await Job.countDocuments(query);


res.json({ total, page: parseInt(page), limit: parseInt(limit), jobs });
} catch (err) {
console.error(err.message);
res.status(500).send('Server error');
}
});
// Get single job
router.get('/:id', auth, async (req, res) => {
try {
const job = await Job.findById(req.params.id);
if (!job) return res.status(404).json({ msg: 'Job not found' });
if (job.owner.toString() !== req.user.id) return res.status(403).json({ msg: 'Not authorized' });
res.json(job);
} catch (err) {
console.error(err.message);
if (err.kind === 'ObjectId') return res.status(404).json({ msg: 'Job not found' });
res.status(500).send('Server error');
}
});
// Update job
router.put('/:id', auth, async (req, res) => {
try {
const job = await Job.findById(req.params.id);
if (!job) return res.status(404).json({ msg: 'Job not found' });
if (job.owner.toString() !== req.user.id) return res.status(403).json({ msg: 'Not authorized' });


const { company, position, status, dateApplied, notes } = req.body;
if (company !== undefined) job.company = company;
if (position !== undefined) job.position = position;
if (status !== undefined) job.status = status;
if (dateApplied !== undefined) job.dateApplied = dateApplied;
if (notes !== undefined) job.notes = notes;


await job.save();
res.json(job);
} catch (err) {
console.error(err.message);
if (err.kind === 'ObjectId') return res.status(404).json({ msg: 'Job not found' });
res.status(500).send('Server error');
}
});
// Delete job
router.delete('/:id', auth, async (req, res) => {
try {
const job = await Job.findById(req.params.id);
if (!job) return res.status(404).json({ msg: 'Job not found' });
if (job.owner.toString() !== req.user.id) return res.status(403).json({ msg: 'Not authorized' });


await job.remove();
res.json({ msg: 'Job removed' });
} catch (err) {
console.error(err.message);
if (err.kind === 'ObjectId') return res.status(404).json({ msg: 'Job not found' });
res.status(500).send('Server error');
}
});


module.exports = router;