/**
 * Project RAKSHA - Safety Tips Component
 * 
 * Displays disaster preparedness tips and safety guidelines
 */

import React, { useState } from 'react';
import { Lightbulb, ChevronDown, ChevronUp, CheckCircle } from 'lucide-react';

interface SafetyTip {
  category: string;
  icon: string;
  tips: string[];
  color: string;
}

const safetyTips: SafetyTip[] = [
  {
    category: 'Earthquake Preparedness',
    icon: '🏠',
    color: 'bg-red-50 border-red-200 text-red-900',
    tips: [
      'Secure heavy furniture and appliances to walls',
      'Keep emergency supplies in accessible locations',
      'Practice "Drop, Cover, and Hold On" regularly',
      'Identify safe spots in each room (under sturdy tables)',
      'Keep flashlights and batteries readily available'
    ]
  },
  {
    category: 'Flood Safety',
    icon: '🌊',
    color: 'bg-blue-50 border-blue-200 text-blue-900',
    tips: [
      'Never walk or drive through flooded areas',
      'Move to higher ground immediately when advised',
      'Keep important documents in waterproof containers',
      'Have a battery-powered radio for updates',
      'Turn off utilities if instructed by authorities'
    ]
  },
  {
    category: 'Fire Prevention',
    icon: '🔥',
    color: 'bg-orange-50 border-orange-200 text-orange-900',
    tips: [
      'Install smoke detectors and check batteries monthly',
      'Plan and practice escape routes from your home',
      'Keep fire extinguishers in key locations',
      'Store flammable materials safely',
      'Never leave cooking unattended'
    ]
  },
  {
    category: 'Cyclone Preparedness',
    icon: '🌪️',
    color: 'bg-purple-50 border-purple-200 text-purple-900',
    tips: [
      'Board up windows with plywood or shutters',
      'Trim trees and secure outdoor furniture',
      'Stock up on non-perishable food and water',
      'Charge all electronic devices',
      'Stay indoors during the storm'
    ]
  },
  {
    category: 'General Emergency Kit',
    icon: '🎒',
    color: 'bg-green-50 border-green-200 text-green-900',
    tips: [
      'Water: 1 gallon per person per day for 3 days',
      'Non-perishable food for 3 days',
      'First aid kit and medications',
      'Flashlight and extra batteries',
      'Copies of important documents'
    ]
  }
];

const SafetyTips: React.FC = () => {
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(new Set());

  const toggleCategory = (category: string) => {
    const newExpanded = new Set(expandedCategories);
    if (newExpanded.has(category)) {
      newExpanded.delete(category);
    } else {
      newExpanded.add(category);
    }
    setExpandedCategories(newExpanded);
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border p-6">
      <div className="flex items-center gap-3 mb-6">
        <Lightbulb className="h-6 w-6 text-yellow-600" />
        <h3 className="text-xl font-bold text-gray-900">Safety Tips & Preparedness</h3>
      </div>

      <div className="space-y-4">
        {safetyTips.map((tipCategory, index) => {
          const isExpanded = expandedCategories.has(tipCategory.category);
          
          return (
            <div
              key={index}
              className={`rounded-lg border transition-all duration-200 ${tipCategory.color}`}
            >
              <button
                onClick={() => toggleCategory(tipCategory.category)}
                className="w-full p-4 flex items-center justify-between hover:bg-opacity-80 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{tipCategory.icon}</span>
                  <h4 className="font-semibold text-lg">{tipCategory.category}</h4>
                </div>
                {isExpanded ? (
                  <ChevronUp className="h-5 w-5" />
                ) : (
                  <ChevronDown className="h-5 w-5" />
                )}
              </button>

              {isExpanded && (
                <div className="px-4 pb-4">
                  <ul className="space-y-2">
                    {tipCategory.tips.map((tip, tipIndex) => (
                      <li key={tipIndex} className="flex items-start gap-2">
                        <CheckCircle className="h-4 w-4 mt-0.5 text-green-600 flex-shrink-0" />
                        <span className="text-sm">{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Emergency Kit Checklist */}
      <div className="mt-6 pt-6 border-t">
        <h4 className="font-semibold text-gray-900 mb-3">📋 Emergency Kit Checklist</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
          {[
            'Water (1 gallon/person/day)',
            'Non-perishable food',
            'First aid kit',
            'Flashlight & batteries',
            'Battery-powered radio',
            'Cell phone chargers',
            'Cash in small bills',
            'Important documents',
            'Medications',
            'Blankets & clothing',
            'Personal hygiene items',
            'Tools & supplies'
          ].map((item, index) => (
            <label key={index} className="flex items-center gap-2 p-2 hover:bg-gray-50 rounded cursor-pointer">
              <input type="checkbox" className="rounded" />
              <span>{item}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SafetyTips;