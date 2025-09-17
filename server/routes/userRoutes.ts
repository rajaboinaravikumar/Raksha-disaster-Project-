import express, { Request, Response } from 'express';

const router = express.Router();
 
const mockUserProfile = {
  id: 'user_12345',
  name: 'RAKSHA ',
  email: 'raksha@example.com',
  resilienceScore: 85,
  location: {
    region: 'Mumbai',
    coordinates: [72.8777, 19.0760]
  },
  notifications: {
    email: true,
    sms: true,
    push: true
  },
  preferences: {
    language: 'en',
    severityFilter: 'all'
  },
  lastActive: new Date().toISOString()
};

router.get('/profile', (req: Request, res: Response) => {
  try {
    res.status(200).json({
      success: true,
      message: 'User profile retrieved successfully',
      data: mockUserProfile
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch user profile',
      message: error.message
    });
  }
});

router.put('/profile', (req: Request, res: Response) => {
  try {
    const updatedProfile = { ...mockUserProfile, ...req.body };
    
    res.status(200).json({
      success: true,
      message: 'User profile updated successfully',
      data: updatedProfile
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: 'Failed to update user profile',
      message: error.message
    });
  }
});

export default router;