const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const upload = require('../middleware/upload');
const {
  getPrescriptions,
  createPrescription,
  updatePrescription,
  deletePrescription,
} = require('../controllers/prescriptionController');

router.use(auth);
router.get('/', getPrescriptions);
router.post('/', upload.single('prescriptionImage'), createPrescription);
router.put('/:id', upload.single('prescriptionImage'), updatePrescription);
router.delete('/:id', deletePrescription);

module.exports = router;
