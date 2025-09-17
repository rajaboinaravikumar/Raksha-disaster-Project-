/**
 * Project RAKSHA - Notification Center Component
 * 
 * Manages user notifications and alert preferences
 */

import React, { useState } from 'react';
import { Bell, Settings, Check, X, Volume2, VolumeX, Smartphone, Mail } from 'lucide-react';

interface NotificationSettings {
  email: boolean;
  sms: boolean;
  push: boolean;
  sound: boolean;
  highSeverityOnly: boolean;
  regionAlerts: boolean;
}

interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'alert' | 'info' | 'warning';
  timestamp: string;
  read: boolean;
}

const mockNotifications: Notification[] = [
  {
    id: '1',
    title: 'High Severity Alert',
    message: 'Cyclone warning issued for Mumbai region',
    type: 'alert',
    timestamp: '2 minutes ago',
    read: false
  },
  {
    id: '2',
    title: 'Weather Update',
    message: 'Heavy rainfall expected in the next 6 hours',
    type: 'warning',
    timestamp: '15 minutes ago',
    read: false
  },
  {
    id: '3',
    title: 'System Update',
    message: 'Your resilience score has been updated',
    type: 'info',
    timestamp: '1 hour ago',
    read: true
  }
];

const NotificationCenter: React.FC = () => {
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications);
  const [settings, setSettings] = useState<NotificationSettings>({
    email: true,
    sms: true,
    push: true,
    sound: true,
    highSeverityOnly: false,
    regionAlerts: true
  });
  const [showSettings, setShowSettings] = useState(false);

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAsRead = (id: string) => {
    setNotifications(prev => 
      prev.map(n => n.id === id ? { ...n, read: true } : n)
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const deleteNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const updateSetting = (key: keyof NotificationSettings, value: boolean) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'alert':
        return '🚨';
      case 'warning':
        return '⚠️';
      case 'info':
        return 'ℹ️';
      default:
        return '📢';
    }
  };

  const getNotificationColor = (type: string) => {
    switch (type) {
      case 'alert':
        return 'border-red-200 bg-red-50';
      case 'warning':
        return 'border-orange-200 bg-orange-50';
      case 'info':
        return 'border-blue-200 bg-blue-50';
      default:
        return 'border-gray-200 bg-gray-50';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="relative">
            <Bell className="h-6 w-6 text-blue-600" />
            {unreadCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </div>
          <h3 className="text-xl font-bold text-gray-900">Notifications</h3>
        </div>
        
        <div className="flex gap-2">
          {unreadCount > 0 && (
            <button
              onClick={markAllAsRead}
              className="text-sm text-blue-600 hover:text-blue-800 transition-colors"
            >
              Mark all read
            </button>
          )}
          <button
            onClick={() => setShowSettings(!showSettings)}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <Settings className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Settings Panel */}
      {showSettings && (
        <div className="mb-6 p-4 bg-gray-50 rounded-lg border">
          <h4 className="font-semibold text-gray-900 mb-4">Notification Settings</h4>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <h5 className="font-medium text-gray-700">Delivery Methods</h5>
              
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.email}
                  onChange={(e) => updateSetting('email', e.target.checked)}
                  className="rounded"
                />
                <Mail className="h-4 w-4 text-gray-600" />
                <span className="text-sm">Email notifications</span>
              </label>

              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.sms}
                  onChange={(e) => updateSetting('sms', e.target.checked)}
                  className="rounded"
                />
                <Smartphone className="h-4 w-4 text-gray-600" />
                <span className="text-sm">SMS alerts</span>
              </label>

              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.push}
                  onChange={(e) => updateSetting('push', e.target.checked)}
                  className="rounded"
                />
                <Bell className="h-4 w-4 text-gray-600" />
                <span className="text-sm">Push notifications</span>
              </label>
            </div>

            <div className="space-y-3">
              <h5 className="font-medium text-gray-700">Preferences</h5>
              
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.sound}
                  onChange={(e) => updateSetting('sound', e.target.checked)}
                  className="rounded"
                />
                {settings.sound ? (
                  <Volume2 className="h-4 w-4 text-gray-600" />
                ) : (
                  <VolumeX className="h-4 w-4 text-gray-600" />
                )}
                <span className="text-sm">Sound alerts</span>
              </label>

              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.highSeverityOnly}
                  onChange={(e) => updateSetting('highSeverityOnly', e.target.checked)}
                  className="rounded"
                />
                <span className="text-sm">High severity alerts only</span>
              </label>

              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.regionAlerts}
                  onChange={(e) => updateSetting('regionAlerts', e.target.checked)}
                  className="rounded"
                />
                <span className="text-sm">Regional alerts</span>
              </label>
            </div>
          </div>
        </div>
      )}

      {/* Notifications List */}
      <div className="space-y-3">
        {notifications.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <Bell className="h-12 w-12 mx-auto mb-3 opacity-50" />
            <p>No notifications</p>
          </div>
        ) : (
          notifications.map((notification) => (
            <div
              key={notification.id}
              className={`
                rounded-lg border p-4 transition-all duration-200
                ${notification.read ? 'opacity-60' : ''}
                ${getNotificationColor(notification.type)}
              `}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-3 flex-1">
                  <span className="text-xl">{getNotificationIcon(notification.type)}</span>
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900 mb-1">
                      {notification.title}
                      {!notification.read && (
                        <span className="ml-2 w-2 h-2 bg-blue-500 rounded-full inline-block"></span>
                      )}
                    </h4>
                    <p className="text-gray-700 text-sm mb-2">{notification.message}</p>
                    <p className="text-gray-500 text-xs">{notification.timestamp}</p>
                  </div>
                </div>
                
                <div className="flex gap-1">
                  {!notification.read && (
                    <button
                      onClick={() => markAsRead(notification.id)}
                      className="p-1 hover:bg-white hover:bg-opacity-50 rounded transition-colors"
                      title="Mark as read"
                    >
                      <Check className="h-4 w-4 text-green-600" />
                    </button>
                  )}
                  <button
                    onClick={() => deleteNotification(notification.id)}
                    className="p-1 hover:bg-white hover:bg-opacity-50 rounded transition-colors"
                    title="Delete"
                  >
                    <X className="h-4 w-4 text-red-600" />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default NotificationCenter;