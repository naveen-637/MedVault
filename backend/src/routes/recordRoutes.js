const express = require('express');
const router = express.Router();
const recordsController = require('../controllers/recordsController');
const { protect, restrictTo } = require('../middleware/auth');
const { singleUpload } = require('../middleware/upload');

router.use(protect);

router.post('/upload', singleUpload, recordsController.upload);
router.get('/:patientId', recordsController.getByPatient);
router.post('/share/:recordId', restrictTo('patient', 'admin'), recordsController.share);
router.get('/view/:recordId', recordsController.viewOne);
router.get('/download/:recordId', recordsController.download);
router.delete('/:recordId', recordsController.delete);

module.exports = router;
