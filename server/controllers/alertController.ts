 
import { Request, Response } from 'express';
import Alert, { IAlert, AlertSeverity } from '../models/alertModel';
 
interface CreateAlertRequest {
  title: string;
  description: string;
  severity: AlertSeverity;
  region: string;
  location: {
    coordinates: [number, number];
  };
  issuedBy?: string;
}
 
export const createAlert = async (
  req: Request<{}, {}, CreateAlertRequest>,
  res: Response
): Promise<void> => {
  try {
    const {
      title,
      description,
      severity,
      region,
      location,
      issuedBy
    } = req.body;

 
    if (!title || !description || !severity || !region || !location) {
      res.status(400).json({
        success: false,
        error: 'Missing required fields',
        required: ['title', 'description', 'severity', 'region', 'location']
      });
      return;
    }
 
    if (!Object.values(AlertSeverity).includes(severity)) {
      res.status(400).json({
        success: false,
        error: 'Invalid severity level',
        validValues: Object.values(AlertSeverity)
      });
      return;
    }
  
    const [longitude, latitude] = location.coordinates;
    if (!longitude || !latitude || 
        longitude < -180 || longitude > 180 || 
        latitude < -90 || latitude > 90) {
      res.status(400).json({
        success: false,
        error: 'Invalid coordinates',
        message: 'Coordinates must be [longitude, latitude] within valid ranges'
      });
      return;
    }
 
    const newAlert = new Alert({
      title: title.trim(),
      description: description.trim(),
      severity,
      region: region.trim(),
      location: {
        type: 'Point',
        coordinates: [longitude, latitude]
      },
      issuedBy: issuedBy?.trim()
    });

   
    const savedAlert = await newAlert.save();

    res.status(201).json({
      success: true,
      message: 'Alert created successfully',
      data: savedAlert
    });

  } catch (error: any) {
    console.error('Error creating alert:', error);
    
   
    if (error.name === 'ValidationError') {
      const validationErrors = Object.values(error.errors).map((err: any) => err.message);
      res.status(400).json({
        success: false,
        error: 'Validation failed',
        details: validationErrors
      });
      return;
    }

    
    res.status(500).json({
      success: false,
      error: 'Failed to create alert',
      message: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error'
    });
  }
};
 
export const getAlertsByRegion = async (
  req: Request<{ region: string }>,
  res: Response
): Promise<void> => {
  try {
    const { region } = req.params;

    // Validate region parameter
    if (!region || region.trim().length === 0) {
      res.status(400).json({
        success: false,
        error: 'Region parameter is required'
      });
      return;
    }

     
    const alerts = await Alert.find({
      region: { $regex: new RegExp(region.trim(), 'i') }
    })
    .sort({ createdAt: -1 }) // Most recent first
    .limit(100);  

    
    if (alerts.length === 0) {
      res.status(404).json({
        success: false,
        message: `No alerts found for region: ${region}`,
        data: []
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: `Found ${alerts.length} alert(s) for region: ${region}`,
      count: alerts.length,
      data: alerts
    });

  } catch (error: any) {
    console.error('Error fetching alerts by region:', error);
    
    res.status(500).json({
      success: false,
      error: 'Failed to fetch alerts',
      message: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error'
    });
  }
};

 
export const getHighSeverityAlerts = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    // Query for high severity alerts
    const highSeverityAlerts = await Alert.find({
      severity: AlertSeverity.HIGH
    })
    .sort({ createdAt: -1 })  
    .limit(50);  

    res.status(200).json({
      success: true,
      message: `Found ${highSeverityAlerts.length} high severity alert(s)`,
      count: highSeverityAlerts.length,
      data: highSeverityAlerts
    });

  } catch (error: any) {
    console.error('Error fetching high severity alerts:', error);
    
    res.status(500).json({
      success: false,
      error: 'Failed to fetch high severity alerts',
      message: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error'
    });
  }
};

 
export const getAllAlerts = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 20;
    const skip = (page - 1) * limit;
 
    const total = await Alert.countDocuments();
 
    const alerts = await Alert.find()
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const totalPages = Math.ceil(total / limit);

    res.status(200).json({
      success: true,
      message: 'Alerts retrieved successfully',
      data: alerts,
      pagination: {
        currentPage: page,
        totalPages,
        totalItems: total,
        itemsPerPage: limit,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1
      }
    });

  } catch (error: any) {
    console.error('Error fetching all alerts:', error);
    
    res.status(500).json({
      success: false,
      error: 'Failed to fetch alerts',
      message: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error'
    });
  }
};

 
export const getAlertStats = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const stats = await Alert.aggregate([
      {
        $group: {
          _id: '$severity',
          count: { $sum: 1 }
        }
      },
      {
        $project: {
          severity: '$_id',
          count: 1,
          _id: 0
        }
      }
    ]);

    const totalAlerts = await Alert.countDocuments();
    const recentAlerts = await Alert.countDocuments({
      createdAt: { $gte: new Date(Date.now() - 24 * 60 * 60 * 1000) } // Last 24 hours
    });

    res.status(200).json({
      success: true,
      data: {
        total: totalAlerts,
        recentAlerts,
        bySeverity: stats,
        lastUpdated: new Date().toISOString()
      }
    });

  } catch (error: any) {
    console.error('Error fetching alert statistics:', error);
    
    res.status(500).json({
      success: false,
      error: 'Failed to fetch statistics',
      message: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error'
    });
  }
};