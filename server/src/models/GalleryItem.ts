import mongoose, { Schema } from 'mongoose';
import { IGalleryItem } from '../types';

const galleryItemSchema = new Schema<IGalleryItem>(
  {
    title: {
      type: String,
      required: true,
    },
    description: String,
    type: {
      type: String,
      enum: ['image', 'video'],
      required: true,
    },
    url: {
      type: String,
      required: true,
    },
    thumbnail: String,
    event: String,
    uploadedBy: {
      type: String,
      required: true,
      ref: 'User',
    },
  },
  { timestamps: true }
);

export const GalleryItem = mongoose.model<IGalleryItem>('GalleryItem', galleryItemSchema);
