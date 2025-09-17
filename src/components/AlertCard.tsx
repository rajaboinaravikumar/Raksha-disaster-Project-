import React from 'react';
import { AlertTriangle, MapPin, Clock, User } from 'lucide-react';
import { Alert } from '../services/apiService';

interface AlertCardProps {
  alert: Alert;
  onClick?: () => void;
}
const getSeverityStyle = (severity: string): string => {
  switch (severity) {
    case 'High':
      return 'border-red-300 bg-red-50 text-red-900 hover:bg-red-100';
    case 'Moderate':
      return 'border-orange-300 bg-orange-50 text-orange-900 hover:bg-orange-100';
    case 'Low':
      return 'border-yellow-300 bg-yellow-50 text-yellow-900 hover:bg-yellow-100';
    default:
      return 'border-gray-300 bg-gray-50 text-gray-900 hover:bg-gray-100';
  }
};
const getSeverityIconColor = (severity: string): string => {
  switch (severity) {
    case 'High':
      return 'text-red-600';
    case 'Moderate':
      return 'text-orange-600';
    case 'Low':
      return 'text-yellow-600';
    default:
      return 'text-gray-600';
  }
};

const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  const now = new Date();
  const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
  
  if (diffInHours < 1) {
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
    return `${diffInMinutes} minutes ago`;
  } else if (diffInHours < 24) {
    return `${diffInHours} hours ago`;
  } else {
    return date.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit'
    });
  }
};

const formatCoordinates = (coordinates: [number, number]): string => {
  const [longitude, latitude] = coordinates;
  return `${latitude.toFixed(3)}°N, ${longitude.toFixed(3)}°E`;
};

const AlertCard: React.FC<AlertCardProps> = ({ alert, onClick }) => {
  const severityStyle = getSeverityStyle(alert.severity);
  const iconColor = getSeverityIconColor(alert.severity);

  return (
    <div 
      className={`
        rounded-lg border-2 p-4 transition-all duration-200 cursor-pointer 
        transform hover:scale-[1.02] hover:shadow-md
        ${severityStyle}
      `}
      onClick={onClick}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <AlertTriangle className={`h-5 w-5 ${iconColor}`} />
          <span className={`
            px-2 py-1 text-xs font-semibold rounded-full
            ${alert.severity === 'High' ? 'bg-red-200 text-red-800' :
              alert.severity === 'Moderate' ? 'bg-orange-200 text-orange-800' :
              'bg-yellow-200 text-yellow-800'}
          `}>
            {alert.severity} Severity
          </span>
        </div>
        <div className="flex items-center gap-1 text-xs opacity-75">
          <Clock className="h-3 w-3" />
          <span>{formatDate(alert.createdAt)}</span>
        </div>
      </div>

      <h3 className="font-bold text-lg mb-2 line-clamp-2">
        {alert.title}
      </h3>
      <p className="text-sm mb-3 line-clamp-3 opacity-90">
        {alert.description}
      </p>
      <div className="space-y-2">
        <div className="flex items-center gap-2 text-sm">
          <MapPin className="h-4 w-4 opacity-60" />
          <span className="font-medium">{alert.region}</span>
          <span className="text-xs opacity-60">
            ({formatCoordinates(alert.location.coordinates)})
          </span>
        </div>

        <div className="flex items-center gap-2 text-sm">
          <User className="h-4 w-4 opacity-60" />
          <span className="opacity-75">{alert.issuedBy}</span>
        </div>
      </div>
      <div className="mt-3 pt-3 border-t border-current opacity-20">
        <div className="text-xs text-center opacity-60">
          Click for details
        </div>
      </div>
    </div>
  );
};

export default AlertCard;