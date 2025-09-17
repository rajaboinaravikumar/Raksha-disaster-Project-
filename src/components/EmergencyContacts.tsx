/**
 * Project RAKSHA - Emergency Contacts Component
 * 
 * Displays important emergency contact numbers and quick actions
 */

import React from 'react';
import { Phone, MessageSquare, ExternalLink, Shield } from 'lucide-react';

interface EmergencyContact {
  name: string;
  number: string;
  description: string;
  type: 'emergency' | 'disaster' | 'medical' | 'fire' | 'police';
}

const emergencyContacts: EmergencyContact[] = [
  {
    name: 'National Emergency',
    number: '112',
    description: 'All emergency services',
    type: 'emergency'
  },
  {
    name: 'NDRF Helpline',
    number: '011-26701728',
    description: 'National Disaster Response Force',
    type: 'disaster'
  },
  {
    name: 'Medical Emergency',
    number: '108',
    description: 'Ambulance services',
    type: 'medical'
  },
  {
    name: 'Fire Department',
    number: '101',
    description: 'Fire and rescue services',
    type: 'fire'
  },
  {
    name: 'Police',
    number: '100',
    description: 'Police emergency',
    type: 'police'
  },
  {
    name: 'Disaster Helpline',
    number: '1078',
    description: 'Disaster management helpline',
    type: 'disaster'
  }
];

const getContactColor = (type: string): string => {
  switch (type) {
    case 'emergency':
      return 'bg-red-50 border-red-200 text-red-900';
    case 'disaster':
      return 'bg-orange-50 border-orange-200 text-orange-900';
    case 'medical':
      return 'bg-blue-50 border-blue-200 text-blue-900';
    case 'fire':
      return 'bg-yellow-50 border-yellow-200 text-yellow-900';
    case 'police':
      return 'bg-purple-50 border-purple-200 text-purple-900';
    default:
      return 'bg-gray-50 border-gray-200 text-gray-900';
  }
};

const EmergencyContacts: React.FC = () => {
  const handleCall = (number: string) => {
    window.open(`tel:${number}`, '_self');
  };

  const handleSMS = (number: string) => {
    window.open(`sms:${number}`, '_self');
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border p-6">
      <div className="flex items-center gap-3 mb-6">
        <Shield className="h-6 w-6 text-red-600" />
        <h3 className="text-xl font-bold text-gray-900">Emergency Contacts</h3>
      </div>

      <div className="grid gap-3">
        {emergencyContacts.map((contact, index) => (
          <div
            key={index}
            className={`rounded-lg border p-4 transition-all duration-200 hover:shadow-md ${getContactColor(contact.type)}`}
          >
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <h4 className="font-semibold text-lg">{contact.name}</h4>
                <p className="text-sm opacity-75 mb-1">{contact.description}</p>
                <p className="font-mono text-xl font-bold">{contact.number}</p>
              </div>
              
              <div className="flex gap-2">
                <button
                  onClick={() => handleCall(contact.number)}
                  className="p-2 bg-green-600 text-white rounded-full hover:bg-green-700 transition-colors"
                  title="Call"
                >
                  <Phone className="h-4 w-4" />
                </button>
                <button
                  onClick={() => handleSMS(contact.number)}
                  className="p-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors"
                  title="SMS"
                >
                  <MessageSquare className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="mt-6 pt-6 border-t">
        <h4 className="font-semibold text-gray-900 mb-3">Quick Actions</h4>
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => window.open('https://ndma.gov.in/', '_blank')}
            className="flex items-center gap-2 p-3 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 transition-colors"
          >
            <ExternalLink className="h-4 w-4 text-blue-600" />
            <span className="text-blue-900 font-medium">NDMA Website</span>
          </button>
          <button
            onClick={() => window.open('https://www.weather.gov.in/', '_blank')}
            className="flex items-center gap-2 p-3 bg-green-50 border border-green-200 rounded-lg hover:bg-green-100 transition-colors"
          >
            <ExternalLink className="h-4 w-4 text-green-600" />
            <span className="text-green-900 font-medium">Weather Updates</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default EmergencyContacts;