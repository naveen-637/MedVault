const AccessRequest = require('../models/AccessRequest');
const MedicalRecord = require('../models/MedicalRecord');
const ApiError = require('../utils/ApiError');
const createAuditLog = require('../utils/createAuditLog');

const getClientIp = (req) =>
  req.headers['x-forwarded-for']?.split(',')[0]?.trim() || req.socket?.remoteAddress || null;

exports.getForPatient = async (req, res, next) => {
  try {
    const requests = await AccessRequest.find({ patientId: req.user.id })
      .populate('doctorId', 'name email specialization')
      .populate('recordId', 'originalName fileType createdAt')
      .sort({ createdAt: -1 })
      .lean();

    res.json({ success: true, requests });
  } catch (err) {
    next(err);
  }
};

exports.respond = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { action } = req.body;

    const accessRequest = await AccessRequest.findById(id).populate('recordId');
    if (!accessRequest || accessRequest.patientId.toString() !== req.user.id.toString()) {
      return next(new ApiError(404, 'Request not found'));
    }
    if (accessRequest.status !== 'pending') {
      return next(new ApiError(400, 'Request already responded'));
    }

    accessRequest.status = action === 'approve' ? 'approved' : 'rejected';
    accessRequest.respondedAt = new Date();
    accessRequest.respondedBy = req.user.id;
    await accessRequest.save();

    if (action === 'approve' && accessRequest.recordId) {
      const record = await MedicalRecord.findById(accessRequest.recordId);
      if (record) {
        const expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
        const exists = record.sharedWith.some(
          (s) => s.sharedWith.toString() === accessRequest.doctorId.toString()
        );
        if (!exists) {
          record.sharedWith.push({
            sharedWith: accessRequest.doctorId,
            expiresAt,
            accessGranted: true,
          });
          await record.save();
        }
      }
    }

    await createAuditLog(req.user.id, 'GRANT_ACCESS', {
      resource: 'AccessRequest',
      resourceId: accessRequest._id,
      details: { action: accessRequest.status },
      ip: getClientIp(req),
    });

    res.json({ success: true, request: accessRequest });
  } catch (err) {
    next(err);
  }
};
