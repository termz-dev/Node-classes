const Celebs = require('../model/celebs');

// Get all celebs
async function getAllCelebs(req, res) {
    try {
        const celebs = await Celebs.find();
        res.status(200).json({ celebs });
    } catch (error) {
        res.status(500).json({ message: "Internal server error", error });
    }
}

// Get a single celeb by ID
async function getCelebById(req, res) {
    try {
        const { id } = req.params;

        const celeb = await Celebs.findById(id);
        if (!celeb) {
            return res.status(404).json({ message: "Celeb not found" });
        }

        res.status(200).json({ celeb });
    } catch (error) {
        res.status(500).json({ message: "Internal server error", error });
    }
}
// Create a new celeb
async function createCeleb(req, res) {
    try {
        const celeb = await Celebs.create(req.body);
        res.status(201).json({ message: "Celeb created successfully", celeb });
    } catch (error) {
        res.status(400).json({ message: "Failed to create celeb", error });
    }
}

// Update a celeb
async function updateCeleb(req, res) {
    try {
        const { id } = req.params;

        const celeb = await Celebs.findByIdAndUpdate(
            id,
            req.body,
            { new: true }
        );

        if (!celeb) {
            return res.status(404).json({ message: "Celeb not found" });
        }

        res.status(200).json({ message: "Celeb updated successfully", celeb });
    } catch (error) {
        res.status(400).json({ message: "Failed to update celeb", error });
    }
}

// Delete a celeb
async function deleteCeleb(req, res) {
    try {
        const { id } = req.params;

        const celeb = await Celebs.findByIdAndDelete(id);
        if (!celeb) {
            return res.status(404).json({ message: "Celeb not found" });
        }

        res.status(200).json({ message: "Celeb deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Internal server error", error });
    }
}

module.exports = {
    getAllCelebs,
    getCelebById,
    createCeleb,
    updateCeleb,
    deleteCeleb
};
