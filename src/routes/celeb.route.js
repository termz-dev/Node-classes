const express = require('express');

const {
    getAllCelebs,
    getCelebById,
    createCeleb,
    updateCeleb,
    deleteCeleb
} = require('../controller/celebs.controller');
const validate = require('../middleware/validate');
const { createCelebSchema } = require('../schema/celeb.schema');


const router = express.Router();

// Routes for celebs
router.get('/', getAllCelebs);
router.get('/:id', getCelebById);
router.post('/', validate(createCelebSchema), createCeleb);
router.patch('/:id', updateCeleb);
router.delete('/:id', deleteCeleb);

module.exports = router;