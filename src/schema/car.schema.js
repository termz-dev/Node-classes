const { z } = require("zod");

const createCarSchema = z.object({
  body: z.object({
    title: z
      .string()
      .min(2, "Title must be at least 2 characters")
      .trim(),

    price: z
      .number({ invalid_type_error: "Price must be a number" })
      .positive("Price must be greater than 0"),

    description: z
      .string()
      .min(10, "Description must be at least 10 characters")
      .trim(),

    image: z
      .string()
      .url("Image must be a valid URL"),

    category: z
      .string()
      .min(2, "Category is required")
      .trim(),
  }),
});

module.exports = {
  createCarSchema,
};
