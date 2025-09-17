 /**
 * Project RAKSHA - Frontend API Service
 * 
 * Handles all communication with the backend API using axios.
 * Provides typed interfaces and error handling for reliable data fetching.
 * 
 * @author Project RAKSHA Frontend Team
 */

import axios, { AxiosResponse } from 'axios';

/**
 * API Configuration
 * FIXED: Changed default port from 3000 to 3001 to match backend
 */
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001';


/**
 * Create axios instance with base configuration
 */
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Request interceptor for authentication (if needed in the future)
 */
apiClient.interceptors.request.use(
  (config) => {
    // Add auth token here if needed
    // const token = localStorage.getItem('authToken');
    // if (token) {
    //   config.headers.Authorization = `Bearer ${token}`;
    // }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

/**
 * Response interceptor for error handling
 */
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

/**
 * Alert Interface
 * 
 * Matches the backend Alert model structure
 */
export interface Alert {
  _id: string;
  title: string;
  description: string;
  severity: 'High' | 'Moderate' | 'Low';
  region: string;
  location: {
    type: 'Point';
    coordinates: [number, number]; // [longitude, latitude]
  };
  issuedBy: string;
  createdAt: string;
  updatedAt: string;
  severityLevel?: number;
}

/**
 * User Profile Interface
 * 
 * Defines the structure of user profile data
 */
export interface UserProfile {
  id: string;
  name: string;
  email: string;
  resilienceScore: number;
  location: {
    region: string;
    coordinates: [number, number];
  };
  notifications: {
    email: boolean;
    sms: boolean;
    push: boolean;
  };
  preferences: {
    language: string;
    severityFilter: string;
  };
  lastActive: string;
}

/**
 * API Response Interface
 * 
 * Standard response format from the backend
 */
interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  count?: number;
  pagination?: {
    currentPage: number;
    totalPages: number;
    totalItems: number;
    itemsPerPage: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
  };
}

/**
 * Alert Statistics Interface
 */
export interface AlertStats {
  total: number;
  recentAlerts: number;
  bySeverity: Array<{
    severity: string;
    count: number;
  }>;
  lastUpdated: string;
}

/**
 * API Service Functions
 */

/**
 * Get Alerts by Region
 * 
 * Fetches all alerts for a specific region from the backend
 * 
 * @param region - The region to filter alerts by
 * @returns Promise resolving to an array of alerts
 */
export const getAlertsByRegion = async (region: string): Promise<Alert[]> => {
  try {
    const response: AxiosResponse<ApiResponse<Alert[]>> = await apiClient.get(
      `/api/alerts/region/${encodeURIComponent(region)}`
    );
    return response.data.data;
  } catch (error: any) {
    console.error('Error fetching alerts by region:', error);
    
    // Return empty array if no alerts found (404)
    if (error.response?.status === 404) {
      return [];
    }
    
    throw new Error(
      error.response?.data?.message || 'Failed to fetch alerts by region'
    );
  }
};

/**
 * Get All Alerts
 * 
 * Fetches all alerts with optional pagination
 * 
 * @param page - Page number (optional)
 * @param limit - Items per page (optional)
 * @returns Promise resolving to alerts with pagination info
 */
export const getAllAlerts = async (
  page: number = 1,
  limit: number = 20
): Promise<ApiResponse<Alert[]>> => {
  try {
    const response: AxiosResponse<ApiResponse<Alert[]>> = await apiClient.get(
      `/api/alerts?page=${page}&limit=${limit}`
    );
    return response.data;
  } catch (error: any) {
    console.error('Error fetching all alerts:', error);
    throw new Error(
      error.response?.data?.message || 'Failed to fetch alerts'
    );
  }
};

/**
 * Get High Severity Alerts
 * 
 * Fetches all alerts with 'High' severity level
 * 
 * @returns Promise resolving to an array of high severity alerts
 */
export const getHighSeverityAlerts = async (): Promise<Alert[]> => {
  try {
    const response: AxiosResponse<ApiResponse<Alert[]>> = await apiClient.get(
      '/api/alerts/high-severity'
    );
    return response.data.data;
  } catch (error: any) {
    console.error('Error fetching high severity alerts:', error);
    throw new Error(
      error.response?.data?.message || 'Failed to fetch high severity alerts'
    );
  }
};

/**
 * Get User Profile
 * 
 * Fetches the current user's profile information including resilience score
 * 
 * @returns Promise resolving to user profile data
 */
export const getUserProfile = async (): Promise<UserProfile> => {
  try {
    const response: AxiosResponse<ApiResponse<UserProfile>> = await apiClient.get(
      '/api/users/profile'
    );
    return response.data.data;
  } catch (error: any) {
    console.error('Error fetching user profile:', error);
    throw new Error(
      error.response?.data?.message || 'Failed to fetch user profile'
    );
  }
};

/**
 * Get Alert Statistics
 * 
 * Fetches summary statistics about alerts
 * 
 * @returns Promise resolving to alert statistics
 */
export const getAlertStats = async (): Promise<AlertStats> => {
  try {
    const response: AxiosResponse<ApiResponse<AlertStats>> = await apiClient.get(
      '/api/alerts/stats'
    );
    return response.data.data;
  } catch (error: any) {
    console.error('Error fetching alert statistics:', error);
    throw new Error(
      error.response?.data?.message || 'Failed to fetch alert statistics'
    );
  }
};

/**
 * Create New Alert
 * 
 * Creates a new disaster alert (admin function)
 * 
 * @param alertData - Alert data to create
 * @returns Promise resolving to created alert
 */
export const createAlert = async (alertData: Omit<Alert, '_id' | 'createdAt' | 'updatedAt'>): Promise<Alert> => {
  try {
    const response: AxiosResponse<ApiResponse<Alert>> = await apiClient.post(
      '/api/alerts',
      alertData
    );
    return response.data.data;
  } catch (error: any) {
    console.error('Error creating alert:', error);
    throw new Error(
      error.response?.data?.message || 'Failed to create alert'
    );
  }
};

/**
 * Update User Profile
 * 
 * Updates user profile information
 * 
 * @param profileData - Updated profile data
 * @returns Promise resolving to updated profile
 */
export const updateUserProfile = async (profileData: Partial<UserProfile>): Promise<UserProfile> => {
  try {
    const response: AxiosResponse<ApiResponse<UserProfile>> = await apiClient.put(
      '/api/users/profile',
      profileData
    );
    return response.data.data;
  } catch (error: any) {
    console.error('Error updating user profile:', error);
    throw new Error(
      error.response?.data?.message || 'Failed to update user profile'
    );
  }
};

export default apiClient;