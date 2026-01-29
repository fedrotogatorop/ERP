const mongoose = require('mongoose');

const attendanceSchema = new mongoose.Schema({
  employee: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Employee',
    required: true
  },
  date: {
    type: Date,
    required: true
  },
  checkIn: {
    time: Date,
    location: {
      lat: Number,
      lng: Number
    },
    ipAddress: String
  },
  checkOut: {
    time: Date,
    location: {
      lat: Number,
      lng: Number
    },
    ipAddress: String
  },
  status: {
    type: String,
    enum: ['present', 'absent', 'late', 'half-day', 'on-leave', 'holiday'],
    default: 'present'
  },
  workHours: {
    type: Number,
    default: 0
  },
  overtime: {
    type: Number,
    default: 0
  },
  notes: String,
  approvedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
}, {
  timestamps: true
});

// Calculate work hours before saving
attendanceSchema.pre('save', function(next) {
  if (this.checkIn?.time && this.checkOut?.time) {
    const diff = this.checkOut.time - this.checkIn.time;
    this.workHours = Math.round((diff / (1000 * 60 * 60)) * 100) / 100;
    if (this.workHours > 8) {
      this.overtime = this.workHours - 8;
    }
  }
  next();
});

module.exports = mongoose.model('Attendance', attendanceSchema);
