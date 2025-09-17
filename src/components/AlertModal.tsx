import React from 'react';
import { X, MapPin, Clock, User, AlertTriangle, ExternalLink } from 'lucide-react';
import { Alert } from '../services/apiService';

interface AlertModalProps {
  alert: Alert | null;
  isOpen: boolean;
  onClose: () => void;
}

const AlertModal: React.FC<AlertModalProps> = ({ alert, isOpen, onClose }) => {
  if (!isOpen || !alert) return null;

  const getSeverityColor = (severity: string): string => {
    switch (severity) {
      case 'High':
        return 'text-red-600 bg-red-100 border-red-300';
      case 'Moderate':
        return 'text-orange-600 bg-orange-100 border-orange-300';
      case 'Low':
        return 'text-yellow-600 bg-yellow-100 border-yellow-300';
      default:
        return 'text-gray-600 bg-gray-100 border-gray-300';
    }
  };

  const formatDate = (dateString: string): string => {
    return new Date(dateString).toLocaleString('en-IN', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getMapUrl = (coordinates: [number, number]): string => {
    const [longitude, latitude] = coordinates;
    return `https://www.google.com/maps?q=${latitude},${longitude}`;
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="flex items-center justify-between p-6 border-b">
          <div className="flex items-center gap-3">
            <AlertTriangle className={`h-6 w-6 ${alert.severity === 'High' ? 'text-red-600' : alert.severity === 'Moderate' ? 'text-orange-600' : 'text-yellow-600'}`} />
            <h2 className="text-xl font-bold text-gray-900">Alert Details</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="p-6 space-y-6">
          <div className="flex justify-center">
            <span className={`px-4 py-2 rounded-full text-sm font-semibold border ${getSeverityColor(alert.severity)}`}>
              {alert.severity} Severity Alert
            </span>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              {alert.title}
            </h3>
          </div>

          <div className="bg-gray-50 rounded-lg p-4">
            <h4 className="font-semibold text-gray-900 mb-2">Description</h4>
            <p className="text-gray-700 leading-relaxed">
              {alert.description}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
    
            <div className="bg-blue-50 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <MapPin className="h-5 w-5 text-blue-600" />
                <h4 className="font-semibold text-blue-900">Location</h4>
              </div>
              <p className="text-blue-800 font-medium mb-1">{alert.region}</p>
              <p className="text-blue-700 text-sm">
                {alert.location.coordinates[1].toFixed(4)}°N, {alert.location.coordinates[0].toFixed(4)}°E
              </p>
              <a
                href={getMapUrl(alert.location.coordinates)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-800 text-sm mt-2 transition-colors"
              >
                <ExternalLink className="h-3 w-3" />
                View on Map
              </a>
            </div>

            {/* Timing */}
            <div className="bg-green-50 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <Clock className="h-5 w-5 text-green-600" />
                <h4 className="font-semibold text-green-900">Timing</h4>
              </div>
              <p className="text-green-800 text-sm">
                <span className="font-medium">Issued:</span><br />
                {formatDate(alert.createdAt)}
              </p>
              {alert.updatedAt !== alert.createdAt && (
                <p className="text-green-800 text-sm mt-2">
                  <span className="font-medium">Updated:</span><br />
                  {formatDate(alert.updatedAt)}
                </p>
              )}
            </div>
          </div>

          {/* Issuer */}
          <div className="bg-purple-50 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <User className="h-5 w-5 text-purple-600" />
              <h4 className="font-semibold text-purple-900">Issued By</h4>
            </div>
            <p className="text-purple-800">{alert.issuedBy}</p>
          </div>

          {/* Safety Tips */}
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <h4 className="font-semibold text-yellow-900 mb-2">⚠️ Safety Recommendations</h4>
            <ul className="text-yellow-800 text-sm space-y-1">
              <li>• Stay informed through official channels</li>
              <li>• Follow local authority instructions</li>
              <li>• Keep emergency supplies ready</li>
              <li>• Share this information with family and neighbors</li>
            </ul>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-3 p-6 border-t bg-gray-50">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
          >
            Close
          </button>
          <button
            onClick={() => {
              navigator.share?.({
                title: alert.title,
                text: alert.description,
                url: window.location.href
              }).catch(() => {
                // Fallback for browsers without Web Share API
                navigator.clipboard.writeText(`${alert.title}\n\n${alert.description}\n\nLocation: ${alert.region}`);
              });
            }}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Share Alert
          </button>
        </div>
      </div>
    </div>
  );
};

export default AlertModal;