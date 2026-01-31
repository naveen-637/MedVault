const User = require('../models/User');
const ApiError = require('../utils/ApiError');
const createAuditLog = require('../utils/createAuditLog');

const getClientIp = (req) =>
  req.headers['x-forwarded-for']?.split(',')[0]?.trim() || req.socket?.remoteAddress || null;

exports.updateProfile = async (req, res, next) => {
  try {
    const allowed = ['name', 'specialization', 'licenseNumber'];
    const updates = {};
    allowed.forEach((key) => {
      if (req.body[key] !== undefined) updates[key] = req.body[key];
    });

    const user = await User.findByIdAndUpdate(req.user.id, updates, {
      new: true,
      runValidators: true,
    }).select('-password -__v');

    await createAuditLog(req.user.id, 'PROFILE_UPDATE', {
      details: updates,
      ip: getClientIp(req),
    });

    res.json({ success: true, user });
  } catch (err) {
    next(err);
  }
};
