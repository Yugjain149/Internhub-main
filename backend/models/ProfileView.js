const mongoose = require('mongoose');

// Profile View Schema - Track who views candidate profiles
const profileViewSchema = new mongoose.Schema({
  candidateId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  viewerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  viewerRole: {
    type: String,
    enum: ['employer', 'admin', 'candidate'],
    required: true
  },
  viewerCompany: String,
  viewDate: {
    type: Date,
    default: Date.now,
    index: true
  },
  source: {
    type: String,
    enum: ['search', 'job_application', 'direct_link', 'recommendation'],
    default: 'direct_link'
  },
  ipAddress: String,
  userAgent: String
}, {
  timestamps: true
});

// Compound index for efficient queries
profileViewSchema.index({ candidateId: 1, viewDate: -1 });
profileViewSchema.index({ candidateId: 1, viewerId: 1 });

// Static method to record a profile view
profileViewSchema.statics.recordView = async function(candidateId, viewerId, viewerInfo = {}) {
  try {
    // Don't record if viewing own profile
    if (candidateId.toString() === viewerId.toString()) {
      return null;
    }
    
    // Check if this viewer has already viewed this profile in the last hour (prevent duplicate counts)
    const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000);
    const recentView = await this.findOne({
      candidateId,
      viewerId,
      viewDate: { $gte: oneHourAgo }
    });
    
    if (recentView) {
      return recentView; // Don't create duplicate
    }
    
    // Create new view record
    const view = await this.create({
      candidateId,
      viewerId,
      viewerRole: viewerInfo.role,
      viewerCompany: viewerInfo.companyName,
      source: viewerInfo.source || 'direct_link',
      ipAddress: viewerInfo.ipAddress,
      userAgent: viewerInfo.userAgent
    });
    
    return view;
  } catch (error) {
    console.error('Error recording profile view:', error);
    throw error;
  }
};

// Static method to get view statistics
profileViewSchema.statics.getViewStats = async function(candidateId, days = 30) {
  try {
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);
    
    // Get total views
    const totalViews = await this.countDocuments({
      candidateId,
      viewDate: { $gte: startDate }
    });
    
    // Get unique viewers
    const uniqueViewers = await this.distinct('viewerId', {
      candidateId,
      viewDate: { $gte: startDate }
    });
    
    // Get views by role
    const viewsByRole = await this.aggregate([
      {
        $match: {
          candidateId: new mongoose.Types.ObjectId(candidateId),
          viewDate: { $gte: startDate }
        }
      },
      {
        $group: {
          _id: '$viewerRole',
          count: { $sum: 1 }
        }
      }
    ]);
    
    // Get views by day (for timeline)
    const viewsTimeline = await this.aggregate([
      {
        $match: {
          candidateId: new mongoose.Types.ObjectId(candidateId),
          viewDate: { $gte: startDate }
        }
      },
      {
        $group: {
          _id: {
            $dateToString: { format: '%Y-%m-%d', date: '$viewDate' }
          },
          count: { $sum: 1 }
        }
      },
      {
        $sort: { _id: 1 }
      }
    ]);
    
    // Get top companies viewing profile
    const topCompanies = await this.aggregate([
      {
        $match: {
          candidateId: new mongoose.Types.ObjectId(candidateId),
          viewDate: { $gte: startDate },
          viewerCompany: { $ne: null, $ne: '' }
        }
      },
      {
        $group: {
          _id: '$viewerCompany',
          count: { $sum: 1 }
        }
      },
      {
        $sort: { count: -1 }
      },
      {
        $limit: 10
      }
    ]);
    
    return {
      totalViews,
      uniqueViewers: uniqueViewers.length,
      viewsByRole,
      viewsTimeline,
      topCompanies
    };
  } catch (error) {
    console.error('Error getting view stats:', error);
    throw error;
  }
};

const ProfileView = mongoose.model('ProfileView', profileViewSchema);

module.exports = ProfileView;
