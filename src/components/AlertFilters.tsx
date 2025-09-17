import React from 'react';
import { Filter, SortAsc, SortDesc } from 'lucide-react';

export interface FilterOptions {
  severity: 'all' | 'High' | 'Moderate' | 'Low';
  sortBy: 'date' | 'severity' | 'region';
  sortOrder: 'asc' | 'desc';
  searchTerm: string;
}

interface AlertFiltersProps {
  filters: FilterOptions;
  onFiltersChange: (filters: FilterOptions) => void;
  alertCount: number;
}

const AlertFilters: React.FC<AlertFiltersProps> = ({ 
  filters, 
  onFiltersChange, 
  alertCount 
}) => {
  const handleFilterChange = (key: keyof FilterOptions, value: any) => {
    onFiltersChange({ ...filters, [key]: value });
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border p-4 mb-6">
      <div className="flex items-center gap-2 mb-4">
        <Filter className="h-5 w-5 text-gray-600" />
        <h3 className="font-semibold text-gray-900">Filter & Sort Alerts</h3>
        <span className="text-sm text-gray-500">({alertCount} alerts)</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Search
          </label>
          <input
            type="text"
            placeholder="Search alerts..."
            value={filters.searchTerm}
            onChange={(e) => handleFilterChange('searchTerm', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Severity
          </label>
          <select
            value={filters.severity}
            onChange={(e) => handleFilterChange('severity', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="all">All Severities</option>
            <option value="High">High</option>
            <option value="Moderate">Moderate</option>
            <option value="Low">Low</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Sort By
          </label>
          <select
            value={filters.sortBy}
            onChange={(e) => handleFilterChange('sortBy', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="date">Date</option>
            <option value="severity">Severity</option>
            <option value="region">Region</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Order
          </label>
          <button
            onClick={() => handleFilterChange('sortOrder', filters.sortOrder === 'asc' ? 'desc' : 'asc')}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
          >
            {filters.sortOrder === 'asc' ? (
              <>
                <SortAsc className="h-4 w-4" />
                Ascending
              </>
            ) : (
              <>
                <SortDesc className="h-4 w-4" />
                Descending
              </>
            )}
          </button>
        </div>
      </div>
      {(filters.severity !== 'all' || filters.searchTerm) && (
        <div className="mt-4 pt-4 border-t">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-sm text-gray-600">Active filters:</span>
            {filters.severity !== 'all' && (
              <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                Severity: {filters.severity}
              </span>
            )}
            {filters.searchTerm && (
              <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                Search: "{filters.searchTerm}"
              </span>
            )}
            <button
              onClick={() => onFiltersChange({
                severity: 'all',
                sortBy: 'date',
                sortOrder: 'desc',
                searchTerm: ''
              })}
              className="text-xs text-red-600 hover:text-red-800 underline"
            >
              Clear all
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AlertFilters;