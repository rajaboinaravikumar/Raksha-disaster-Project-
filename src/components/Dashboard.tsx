/**
 * Project RAKSHA - Dashboard Component
 * 
 * Main dashboard interface displaying user information, resilience score,
 * and disaster alerts with comprehensive state management and error handling.
 * 
 * @author Project RAKSHA Frontend Team
 */

import React, { useState, useEffect } from 'react';
import { RefreshCw, AlertTriangle, TrendingUp, MapPin, Bell, Settings, Phone } from 'lucide-react';
import { Alert, UserProfile, getAlertsByRegion, getUserProfile, getAlertStats, AlertStats } from '../services/apiService';
import ResilienceScore from './ResilienceScore';
import AlertCard from './AlertCard';
import LoadingSpinner from './LoadingSpinner';
import AlertModal from './AlertModal';
import AlertFilters, { FilterOptions } from './AlertFilters';
import EmergencyContacts from './EmergencyContacts';
import SafetyTips from './SafetyTips';
import WeatherWidget from './WeatherWidget';
import NotificationCenter from './NotificationCenter';
import { useAlertFilters } from '../hooks/useAlertFilters';

/**
 * Dashboard Component State Interface
 */
interface DashboardState {
  alerts: Alert[];
  userProfile: UserProfile | null;
  alertStats: AlertStats | null;
  loading: boolean;
  error: string | null;
  refreshing: boolean;
  selectedAlert: Alert | null;
  activeTab: 'dashboard' | 'alerts' | 'safety' | 'contacts' | 'notifications';
}

/**
 * Dashboard Component
 * 
 * Displays the main user interface with alerts, profile, and statistics
 */
const Dashboard: React.FC = () => {
  // Component State Management
  const [state, setState] = useState<DashboardState>({
    alerts: [],
    userProfile: null,
    alertStats: null,
    loading: true,
    error: null,
    refreshing: false,
    selectedAlert: null,
    activeTab: 'dashboard'
  });

  // Alert filtering hook
  const { filters, setFilters, filteredAlerts, filteredCount } = useAlertFilters(state.alerts);

  /**
   * Update state helper function
   */
  const updateState = (updates: Partial<DashboardState>) => {
    setState(prev => ({ ...prev, ...updates }));
  };

  /**
   * Handle alert click
   */
  const handleAlertClick = (alert: Alert) => {
    updateState({ selectedAlert: alert });
  };

  /**
   * Close alert modal
   */
  const closeAlertModal = () => {
    updateState({ selectedAlert: null });
  };

  /**
   * Fetch Dashboard Data
   * 
   * Loads user profile, alerts, and statistics from the API
   */
  const fetchDashboardData = async (isRefresh: boolean = false) => {
    try {
      if (isRefresh) {
        updateState({ refreshing: true, error: null });
      } else {
        updateState({ loading: true, error: null });
      }

      // Fetch user profile first to get the user's region
      const userProfile = await getUserProfile();
      
      // Fetch alerts for the user's region and stats in parallel
      const [alerts, alertStats] = await Promise.all([
        getAlertsByRegion(userProfile.location.region),
        getAlertStats()
      ]);

      updateState({
        userProfile,
        alerts,
        alertStats,
        loading: false,
        refreshing: false,
        error: null
      });

    } catch (error: any) {
      console.error('Error fetching dashboard data:', error);
      updateState({
        loading: false,
        refreshing: false,
        error: error.message || 'Failed to load dashboard data'
      });
    }
  };

  /**
   * Handle Manual Refresh
   */
  const handleRefresh = () => {
    fetchDashboardData(true);
  };

  /**
   * Initial Data Load
   */
  useEffect(() => {
    fetchDashboardData();
  }, []);

  /**
   * Loading State
   */
  if (state.loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
        <div className="container mx-auto px-4 py-8">
          <LoadingSpinner size="large" message="Loading Project RAKSHA Dashboard..." />
        </div>
      </div>
    );
  }

  /**
   * Error State
   */
  if (state.error && !state.userProfile) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
        <div className="container mx-auto px-4 py-8">
          <div className="bg-red-50 border border-red-300 rounded-lg p-6 text-center">
            <AlertTriangle className="h-12 w-12 text-red-500 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-red-800 mb-2">
              Error Loading Dashboard
            </h2>
            <p className="text-red-600 mb-4">{state.error}</p>
            <button
              onClick={() => fetchDashboardData()}
              className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition-colors"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  /**
   * Render Tab Content
   */
  const renderTabContent = () => {
    switch (state.activeTab) {
      case 'alerts':
        return (
          <div className="space-y-6">
            <AlertFilters
              filters={filters}
              onFiltersChange={setFilters}
              alertCount={filteredCount}
            />
            
            {filteredAlerts.length > 0 ? (
              <div className="grid gap-4">
                {filteredAlerts.map((alert) => (
                  <AlertCard 
                    key={alert._id} 
                    alert={alert}
                    onClick={() => handleAlertClick(alert)}
                  />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-lg p-8 text-center shadow-sm border">
                <AlertTriangle className="h-12 w-12 text-green-500 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  No Alerts Found
                </h3>
                <p className="text-gray-600">
                  No alerts match your current filters.
                </p>
              </div>
            )}
          </div>
        );
      
      case 'safety':
        return <SafetyTips />;
      
      case 'contacts':
        return <EmergencyContacts />;
      
      case 'notifications':
        return <NotificationCenter />;
      
      default:
        return renderDashboardContent();
    }
  };

  /**
   * Render Main Dashboard Content
   */
  const renderDashboardContent = () => (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Left Column - User Info & Weather */}
      <div className="lg:col-span-1 space-y-6">
        {state.userProfile && (
          <div className="sticky top-8 space-y-6">
            <ResilienceScore 
              score={state.userProfile.resilienceScore} 
              showDetails={true}
            />
            
            {/* User Info Card */}
            <div className="bg-white rounded-lg p-6 shadow-sm border">
              <h3 className="text-lg font-semibold mb-4">Profile Information</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Location:</span>
                  <span className="font-medium">{state.userProfile.location.region}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Email Alerts:</span>
                  <span className="font-medium">
                    {state.userProfile.notifications.email ? '✅ Enabled' : '❌ Disabled'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">SMS Alerts:</span>
                  <span className="font-medium">
                    {state.userProfile.notifications.sms ? '✅ Enabled' : '❌ Disabled'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Last Active:</span>
                  <span className="font-medium">
                    {new Date(state.userProfile.lastActive).toLocaleDateString()}
                  </span>
                </div>
              </div>
            </div>

            <WeatherWidget />
          </div>
        )}
      </div>

      {/* Right Column - Alerts */}
      <div className="lg:col-span-2">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">
            Recent Alerts in {state.userProfile?.location.region}
          </h2>
          {state.error && (
            <div className="text-red-600 text-sm bg-red-50 px-3 py-1 rounded-full">
              ⚠️ {state.error}
            </div>
          )}
        </div>

        {/* Quick Alert Summary */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          {['High', 'Moderate', 'Low'].map((severity) => {
            const count = state.alerts.filter(alert => alert.severity === severity).length;
            const colorClass = severity === 'High' ? 'bg-red-50 border-red-200 text-red-900' :
                              severity === 'Moderate' ? 'bg-orange-50 border-orange-200 text-orange-900' :
                              'bg-yellow-50 border-yellow-200 text-yellow-900';
            
            return (
              <div key={severity} className={`rounded-lg border p-4 text-center ${colorClass}`}>
                <div className="text-2xl font-bold">{count}</div>
                <div className="text-sm">{severity} Severity</div>
              </div>
            );
          })}
        </div>

        {/* Recent Alerts */}
        {state.alerts.length > 0 ? (
          <div className="space-y-4">
            {state.alerts.slice(0, 5).map((alert) => (
              <AlertCard 
                key={alert._id} 
                alert={alert}
                onClick={() => handleAlertClick(alert)}
              />
            ))}
            
            {state.alerts.length > 5 && (
              <div className="text-center pt-4">
                <button
                  onClick={() => updateState({ activeTab: 'alerts' })}
                  className="text-blue-600 hover:text-blue-800 font-medium"
                >
                  View all {state.alerts.length} alerts →
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="bg-white rounded-lg p-8 text-center shadow-sm border">
            <AlertTriangle className="h-12 w-12 text-green-500 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              All Clear! 🎉
            </h3>
            <p className="text-gray-600">
              No active alerts in {state.userProfile?.location.region} at the moment.
              Stay prepared and check back regularly.
            </p>
          </div>
        )}
      </div>
    </div>
  );

  /**
   * Main Dashboard Render
   */
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        
        {/* Header Section */}
        <header className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                Welcome back, {state.userProfile?.name || 'User'}! 👋
              </h1>
              <p className="text-gray-600 text-lg">
                Stay informed and prepared with Project RAKSHA
              </p>
            </div>
            
            <div className="flex gap-2">
              <button
                onClick={() => window.open('tel:112')}
                className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
              >
                <Phone className="h-4 w-4" />
                Emergency
              </button>
              <button
                onClick={handleRefresh}
                disabled={state.refreshing}
                className={`
                  flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg 
                  hover:bg-blue-700 transition-all duration-200 disabled:opacity-50
                  ${state.refreshing ? 'cursor-not-allowed' : 'hover:scale-105'}
                `}
              >
                <RefreshCw className={`h-4 w-4 ${state.refreshing ? 'animate-spin' : ''}`} />
                {state.refreshing ? 'Refreshing...' : 'Refresh'}
              </button>
            </div>
          </div>
        </header>

        {/* Navigation Tabs */}
        <nav className="mb-8">
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'dashboard', label: 'Dashboard', icon: TrendingUp },
              { id: 'alerts', label: 'All Alerts', icon: AlertTriangle },
              { id: 'safety', label: 'Safety Tips', icon: Settings },
              { id: 'contacts', label: 'Emergency Contacts', icon: Phone },
              { id: 'notifications', label: 'Notifications', icon: Bell }
            ].map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => updateState({ activeTab: id as any })}
                className={`
                  flex items-center gap-2 px-4 py-2 rounded-lg transition-colors
                  ${state.activeTab === id 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-white text-gray-700 hover:bg-gray-100 border'
                  }
                `}
              >
                <Icon className="h-4 w-4" />
                {label}
              </button>
            ))}
          </div>
        </nav>

        {/* Stats Overview */}
        {state.alertStats && state.activeTab === 'dashboard' && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-white rounded-lg p-6 shadow-sm border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Alerts</p>
                  <p className="text-2xl font-bold text-gray-900">{state.alertStats.total}</p>
                </div>
                <AlertTriangle className="h-8 w-8 text-blue-500" />
              </div>
            </div>
            
            <div className="bg-white rounded-lg p-6 shadow-sm border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Recent (24h)</p>
                  <p className="text-2xl font-bold text-gray-900">{state.alertStats.recentAlerts}</p>
                </div>
                <Bell className="h-8 w-8 text-orange-500" />
              </div>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-sm border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Your Region</p>
                  <p className="text-2xl font-bold text-gray-900">{state.alerts.length}</p>
                </div>
                <MapPin className="h-8 w-8 text-green-500" />
              </div>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-sm border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">High Priority</p>
                  <p className="text-2xl font-bold text-red-600">
                    {state.alertStats.bySeverity.find(s => s.severity === 'High')?.count || 0}
                  </p>
                </div>
                <TrendingUp className="h-8 w-8 text-red-500" />
              </div>
            </div>
          </div>
        )}

        {/* Main Content */}
        {renderTabContent()}

        {/* Alert Modal */}
        <AlertModal
          alert={state.selectedAlert}
          isOpen={!!state.selectedAlert}
          onClose={closeAlertModal}
        />

        {/* Footer */}
        <footer className="mt-12 pt-8 border-t border-gray-200 text-center text-gray-500">
          <p>
            Project RAKSHA - Keeping communities safe and prepared
          </p>
          <p className="text-sm mt-1">
            Last updated: {new Date().toLocaleString('en-IN')}
          </p>
        </footer>
      </div>
    </div>
  );
};

export default Dashboard;