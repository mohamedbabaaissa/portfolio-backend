import mongoose from 'mongoose';

const schema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, default: '' },
    link: { type: String, default: '' },
    tags: { type: [String], default: [] },
    image: { type: String, default: '' }, // name of a document in the images collection
    // Sent by the admin with a new project, so a repeated request cannot create a second one.
    clientKey: { type: String },
  },
  { timestamps: true }
);
schema.index({ createdAt: -1 });
schema.index({ clientKey: 1 }, { unique: true, sparse: true });

export const Project = mongoose.model('Project', schema);
