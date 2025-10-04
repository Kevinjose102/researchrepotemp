const express = require('express');
const router = express.Router();
const Paper = require('../models/Paper');

// GET /api/papers?query=topic
router.get('/', async (req, res) => {
    const query = req.query.query;
    try {
        const papers = await Paper.find({
            $or: [
                { title: { $regex: query, $options: "i" } },
                { abstract: { $regex: query, $options: "i" } },
                { tags: { $regex: query, $options: "i" } }
            ]
        });
        res.json(papers);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// POST /api/papers
router.post('/', async (req, res) => {
    const { title, authors, abstract, link, tags } = req.body;
    const paper = new Paper({ title, authors, abstract, link, tags });
    try {
        const savedPaper = await paper.save();
        res.status(201).json(savedPaper);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

module.exports = router;


// GET /api/papers/view
router.get('/view', async (req, res) => {
    try {
        const papers = await Paper.find();
        // Simple HTML page
        let html = `<html>
        <head>
            <title>All Papers</title>
            <style>
                body { font-family: Arial, sans-serif; padding: 20px; background: #f5f5f5; }
                .paper { border-bottom: 1px solid #ddd; padding: 10px 0; }
                .paper:last-child { border-bottom: none; }
            </style>
        </head>
        <body>
            <h1>All Papers</h1>`;
        
        papers.forEach(p => {
            html += `
            <div class="paper">
                <h3>${p.title}</h3>
                <p><strong>Authors:</strong> ${p.authors.join(', ')}</p>
                <p>${p.abstract}</p>
                <a href="${p.link}" target="_blank">View Paper</a>
                <p><strong>Tags:</strong> ${p.tags.join(', ')}</p>
            </div>`;
        });

        html += `</body></html>`;
        res.send(html);
    } catch (err) {
        res.status(500).send("Error fetching papers");
    }
});