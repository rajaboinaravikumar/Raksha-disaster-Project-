 
import express from 'express';
import {
  createAlert,
  getAlertsByRegion,
  getHighSeverityAlerts,
  getAllAlerts,
  getAlertStats
} from '../controllers/alertController';

const router = express.Router();
router.get('/', getAllAlerts);
router.get('/stats', getAlertStats);
router.get('/high-severity', getHighSeverityAlerts);
router.get('/region/:region', getAlertsByRegion);
router.post('/', createAlert);

export default router;