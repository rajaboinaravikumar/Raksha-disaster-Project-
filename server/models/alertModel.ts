 

import mongoose, { Schema, Document } from 'mongoose';

export enum AlertSeverity {
  HIGH = 'High',
  MODERATE = 'Moderate',
  LOW = 'Low'
}
 
interface GeoJSONPoint {
  type: 'Point';
  coordinates: [number, number]; // [longitude, latitude]
}

 
export interface IAlert extends Document {
  title: string;
  description: string;
  severity: AlertSeverity;
  region: string;
  location: GeoJSONPoint;
  issuedBy: string;
  createdAt: Date;
}

 
const alertSchema = new Schema<IAlert>({
 
  title: {
    type: String,
    required: [true, 'Alert title is required'],
    trim: true,
    maxlength: [200, 'Title cannot exceed 200 characters']
  },

 
  description: {
    type: String,
    required: [true, 'Alert description is required'],
    trim: true,
    maxlength: [1000, 'Description cannot exceed 1000 characters']
  },

  severity: {
    type: String,
    required: [true, 'Alert severity is required'],
    enum: {
      values: Object.values(AlertSeverity),
      message: 'Severity must be High, Moderate, or Low'
    }
  },
 
  region: {
    type: String,
    required: [true, 'Region is required'],
    trim: true,
    index: true // Create index for faster queries
  },

   
  location: {
    type: {
      type: String,
      enum: ['Point'],
      required: true,
      default: 'Point'
    },
    coordinates: {
      type: [Number],
      required: [true, 'Location coordinates are required'],
      validate: {
        validator: function(coordinates: number[]) {
          return coordinates.length === 2 &&
                 coordinates[0] >= -180 && coordinates[0] <= 180 && // longitude
                 coordinates[1] >= -90 && coordinates[1] <= 90;     // latitude
        },
        message: 'Invalid coordinates. Format: [longitude, latitude]'
      }
    }
  },

   
  issuedBy: {
    type: String,
    default: 'National Disaster Management Authority (NDMA)',
    trim: true
  },

  
  createdAt: {
    type: Date,
    default: Date.now,
    index: true // Index for time-based queries
  }
}, {
 
  timestamps: true, // Adds updatedAt field automatically
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});
 
alertSchema.index({ location: '2dsphere' });

 
alertSchema.index({ region: 1, severity: 1 });

 
alertSchema.virtual('severityLevel').get(function() {
  const severityLevels = {
    [AlertSeverity.HIGH]: 3,
    [AlertSeverity.MODERATE]: 2,
    [AlertSeverity.LOW]: 1
  };
  return severityLevels[this.severity];
});
 
alertSchema.methods.isHighSeverity = function(): boolean {
  return this.severity === AlertSeverity.HIGH;
};

alertSchema.methods.getFormattedLocation = function(): string {
  const [longitude, latitude] = this.location.coordinates;
  return `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`;
};

 
alertSchema.statics.findHighSeverityAlerts = function() {
  return this.find({ severity: AlertSeverity.HIGH })
             .sort({ createdAt: -1 });
};

alertSchema.statics.findByRegion = function(region: string) {
  return this.find({ 
    region: { $regex: new RegExp(region, 'i') } 
  }).sort({ createdAt: -1 });
};

 
const Alert = mongoose.model<IAlert>('Alert', alertSchema);

export default Alert;