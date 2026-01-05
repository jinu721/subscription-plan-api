import mongoose, { Document, Schema } from 'mongoose';
import { PlanType, PlanStatus, PlanFeature } from '@/interfaces/dtos/PlanDTO';

export interface IPlan extends Document {
  name: string;
  description: string;
  type: PlanType;
  monthlyPrice: number;
  yearlyPrice: number;
  features: PlanFeature[];
  maxUsers?: number;
  maxProjects?: number;
  maxStorage?: number;
  supportLevel: string;
  isPopular: boolean;
  status: PlanStatus;
  createdAt: Date;
  updatedAt: Date;
}

const planFeatureSchema = new Schema<PlanFeature>({
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true,
    trim: true
  },
  limit: {
    type: Number,
    min: 0
  },
  unlimited: {
    type: Boolean,
    default: false
  }
}, { _id: false });

const planSchema = new Schema<IPlan>({
  name: {
    type: String,
    required: [true, 'Plan name is required'],
    trim: true,
    maxlength: [100, 'Plan name cannot exceed 100 characters']
  },
  description: {
    type: String,
    required: [true, 'Plan description is required'],
    trim: true,
    maxlength: [500, 'Plan description cannot exceed 500 characters']
  },
  type: {
    type: String,
    enum: Object.values(PlanType),
    required: [true, 'Plan type is required'],
    unique: true
  },
  monthlyPrice: {
    type: Number,
    required: [true, 'Monthly price is required'],
    min: [0, 'Monthly price cannot be negative']
  },
  yearlyPrice: {
    type: Number,
    required: [true, 'Yearly price is required'],
    min: [0, 'Yearly price cannot be negative']
  },
  features: {
    type: [planFeatureSchema],
    required: [true, 'Plan features are required'],
    validate: {
      validator: function(features: PlanFeature[]) {
        return features.length > 0;
      },
      message: 'Plan must have at least one feature'
    }
  },
  maxUsers: {
    type: Number,
    min: [1, 'Max users must be at least 1']
  },
  maxProjects: {
    type: Number,
    min: [1, 'Max projects must be at least 1']
  },
  maxStorage: {
    type: Number,
    min: [1, 'Max storage must be at least 1 GB']
  },
  supportLevel: {
    type: String,
    required: [true, 'Support level is required'],
    enum: ['none', 'email', 'priority', 'dedicated'],
    default: 'email'
  },
  isPopular: {
    type: Boolean,
    default: false
  },
  status: {
    type: String,
    enum: Object.values(PlanStatus),
    default: PlanStatus.ACTIVE
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

planSchema.virtual('yearlyDiscount').get(function() {
  if (this.monthlyPrice === 0) return 0;
  const yearlyEquivalent = this.monthlyPrice * 12;
  return Math.round(((yearlyEquivalent - this.yearlyPrice) / yearlyEquivalent) * 100);
});

planSchema.index({ type: 1 });
planSchema.index({ status: 1 });
planSchema.index({ isPopular: 1 });

export const Plan = mongoose.model<IPlan>('Plan', planSchema);