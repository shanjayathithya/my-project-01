import { Schema, model, models } from "mongoose";

const requestSchema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    serviceType: { type: String, required: true },
    options: { type: [String], default: [] },
    description: { type: String, required: true },
    referenceLinks: { type: [String], default: [] },
    files: {
      type: [
        {
          name: String,
          type: String,
          size: Number,
          url: String,
          isImage: Boolean,
          storage: String,
        },
      ],
      default: [],
    },
    budget: { type: Number, required: true },
    deadline: { type: String, required: true },
    status: {
      type: String,
      enum: ["pending", "in progress", "completed"],
      default: "pending",
    },
  },
  {
    timestamps: true,
  },
);

export const RequestModel = models.Request || model("Request", requestSchema);
