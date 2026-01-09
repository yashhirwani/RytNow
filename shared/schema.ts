import mongoose, { Schema, Document } from 'mongoose';

// User Interface
export interface IUser extends Document {
  _id: string;
  name: string;
  email: string;
  password: string;
  interests: string[];
  avatar?: string;
  createdAt: Date;
  updatedAt: Date;
}

// Intent Interface
export interface IIntent extends Document {
  _id: string;
  userId: mongoose.Types.ObjectId;
  title: string;
  category: 'sports' | 'study' | 'hangout' | 'food' | 'travel' | 'work' | 'help' | 'other';
  location: string;
  timeWindow: number; // in minutes
  createdAt: Date;
  expiresAt: Date;
  participants: mongoose.Types.ObjectId[];
  participantCount: number;
  isActive: boolean;
  user?: IUser; // populated field
}

// Group Interface
export interface IGroup extends Document {
  _id: string;
  name: string;
  description: string;
  category: 'sports' | 'study' | 'hangout' | 'food' | 'travel' | 'work' | 'help' | 'other';
  createdBy: mongoose.Types.ObjectId;
  members: mongoose.Types.ObjectId[];
  memberCount: number;
  location?: string;
  avatar?: string;
  isActive: boolean;
  lastActivity: Date;
  createdFrom?: mongoose.Types.ObjectId; // Intent that created this group
  createdAt: Date;
  updatedAt: Date;
  creator?: IUser; // populated field
}

// Message Interface
export interface IMessage extends Document {
  _id: string;
  groupId: mongoose.Types.ObjectId;
  userId: mongoose.Types.ObjectId;
  content: string;
  type: 'text' | 'system';
  createdAt: Date;
  user?: IUser; // populated field
  group?: IGroup; // populated field
}

// User Schema
const userSchema = new Schema<IUser>({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
    maxlength: [50, 'Name cannot exceed 50 characters']
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: [6, 'Password must be at least 6 characters']
  },
  interests: [{
    type: String,
    trim: true
  }],
  avatar: {
    type: String,
    default: function() {
      // Generate random avatar using pravatar
      const randomId = Math.floor(Math.random() * 70) + 1;
      return `https://i.pravatar.cc/150?img=${randomId}`;
    }
  }
}, {
  timestamps: true
});

// Intent Schema
const intentSchema = new Schema<IIntent>({
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  title: {
    type: String,
    required: [true, 'Intent title is required'],
    trim: true,
    maxlength: [200, 'Title cannot exceed 200 characters']
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    enum: ['sports', 'study', 'hangout', 'food', 'travel', 'work', 'help', 'other'],
    default: 'other'
  },
  location: {
    type: String,
    required: [true, 'Location is required'],
    trim: true
  },
  timeWindow: {
    type: Number,
    required: true,
    enum: [15, 30, 45, 60, 90, 120], // minutes
    default: 60
  },
  expiresAt: {
    type: Date,
    required: true
  },
  participants: [{
    type: Schema.Types.ObjectId,
    ref: 'User'
  }],
  participantCount: {
    type: Number,
    default: 0
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Pre-save middleware to set expiry time
intentSchema.pre('save', function(next) {
  if (this.isNew) {
    this.expiresAt = new Date(Date.now() + this.timeWindow * 60 * 1000);
  }
  next();
});

// Virtual to check if intent is expired
intentSchema.virtual('isExpired').get(function() {
  return new Date() > this.expiresAt;
});

// Update participant count when participants array changes
intentSchema.pre('save', function(next) {
  this.participantCount = this.participants.length;
  next();
});

// Group Schema
const groupSchema = new Schema<IGroup>({
  name: {
    type: String,
    required: [true, 'Group name is required'],
    trim: true,
    maxlength: [100, 'Group name cannot exceed 100 characters']
  },
  description: {
    type: String,
    required: [true, 'Group description is required'],
    trim: true,
    maxlength: [500, 'Description cannot exceed 500 characters']
  },
  category: {
    type: String,
    required: true,
    enum: ['sports', 'study', 'hangout', 'food', 'travel', 'work', 'help', 'other'],
    default: 'other'
  },
  createdBy: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  members: [{
    type: Schema.Types.ObjectId,
    ref: 'User'
  }],
  memberCount: {
    type: Number,
    default: 0
  },
  location: {
    type: String,
    trim: true
  },
  avatar: {
    type: String,
    default: function() {
      // Default emoji based on category
      const categoryEmojis = {
        sports: '🏸', study: '📚', hangout: '🎉', food: '🍕',
        travel: '✈️', work: '💼', help: '🤝', other: '👥'
      };
      return categoryEmojis[this.category as keyof typeof categoryEmojis] || '👥';
    }
  },
  isActive: {
    type: Boolean,
    default: true
  },
  lastActivity: {
    type: Date,
    default: Date.now
  },
  createdFrom: {
    type: Schema.Types.ObjectId,
    ref: 'Intent'
  }
}, {
  timestamps: true
});

// Update member count when members array changes
groupSchema.pre('save', function(next) {
  this.memberCount = this.members.length;
  next();
});

// Message Schema
const messageSchema = new Schema<IMessage>({
  groupId: {
    type: Schema.Types.ObjectId,
    ref: 'Group',
    required: true
  },
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  content: {
    type: String,
    required: [true, 'Message content is required'],
    trim: true,
    maxlength: [1000, 'Message cannot exceed 1000 characters']
  },
  type: {
    type: String,
    enum: ['text', 'system'],
    default: 'text'
  }
}, {
  timestamps: true
});

// Models
export const User = mongoose.model<IUser>('User', userSchema);
export const Intent = mongoose.model<IIntent>('Intent', intentSchema);
export const Group = mongoose.model<IGroup>('Group', groupSchema);
export const Message = mongoose.model<IMessage>('Message', messageSchema);

// Export schemas for validation
export { userSchema, intentSchema, groupSchema, messageSchema };

// Type definitions for API
export type CreateUserData = {
  name: string;
  email: string;
  password: string;
  interests?: string[];
};

export type CreateIntentData = {
  title: string;
  category: IIntent['category'];
  location: string;
  timeWindow: number;
};

export type LoginData = {
  email: string;
  password: string;
};

export type UserResponse = {
  _id: string;
  name: string;
  email: string;
  interests: string[];
  avatar?: string;
  createdAt: Date;
  updatedAt: Date;
};

export type IntentResponse = {
  _id: string;
  userId: string;
  title: string;
  category: IIntent['category'];
  location: string;
  timeWindow: number;
  createdAt: Date;
  expiresAt: Date;
  participants: string[];
  participantCount: number;
  isActive: boolean;
  user?: UserResponse;
};

export type CreateGroupData = {
  name: string;
  description: string;
  category: IGroup['category'];
  location?: string;
  createdFrom?: string; // Intent ID
};

export type GroupResponse = {
  _id: string;
  name: string;
  description: string;
  category: IGroup['category'];
  createdBy: string;
  members: string[];
  memberCount: number;
  location?: string;
  avatar?: string;
  isActive: boolean;
  lastActivity: Date;
  createdFrom?: string;
  createdAt: Date;
  updatedAt: Date;
  creator?: UserResponse;
};

export type CreateMessageData = {
  groupId: string;
  content: string;
  type?: IMessage['type'];
};

export type MessageResponse = {
  _id: string;
  groupId: string;
  userId: string;
  content: string;
  type: IMessage['type'];
  createdAt: Date;
  user?: UserResponse;
};
