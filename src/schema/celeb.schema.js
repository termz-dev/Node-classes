const { z } = require("zod");

// Reusable MongoDB ObjectId validator
const objectId = z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid MongoDB ID");

// Create Celeb Schema
const createCelebSchema = z.object({
    body: z.object({
        name: z
            .string({
                required_error: "Name is required",
                invalid_type_error: "Name must be a string",
            })
            .min(2, "Name must be at least 2 characters"),

        profession: z
            .string({
                required_error: "Profession is required",
                invalid_type_error: "Profession must be a string",
            })
            .min(2, "Profession must be at least 2 characters"),

        image: z
            .string({
                required_error: "Image is required",
                invalid_type_error: "Image must be a string",
            })
            .url("Image must be a valid URL"),
    }),
});

// Update Celeb Schema
const updateCelebSchema = z.object({
    body: z.object({
        name: z.string().min(2).optional(),
        profession: z.string().min(2).optional(),
        image: z.string().url().optional(),
    }),
    params: z.object({
        id: objectId,
    }),
});

// Get/Delete by ID Schema
const idParamSchema = z.object({
    params: z.object({
        id: objectId,
    }),
});

module.exports = {
    createCelebSchema,
    updateCelebSchema,
    idParamSchema,
};
