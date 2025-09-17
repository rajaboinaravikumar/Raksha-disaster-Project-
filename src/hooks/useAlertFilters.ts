/**
 * Project RAKSHA - Alert Filters Hook
 * 
 * Custom hook for managing alert filtering and sorting logic
 */

import { useState, useMemo } from 'react';
import { Alert } from '../services/apiService';

export interface FilterOptions {
  severity: 'all' | 'High' | 'Moderate' | 'Low';
  sortBy: 'date' | 'severity' | 'region';
  sortOrder: 'asc' | 'desc';
  searchTerm: string;
}

const defaultFilters: FilterOptions = {
  severity: 'all',
  sortBy: 'date',
  sortOrder: 'desc',
  searchTerm: ''
};

export const useAlertFilters = (alerts: Alert[]) => {
  const [filters, setFilters] = useState<FilterOptions>(defaultFilters);

  const filteredAndSortedAlerts = useMemo(() => {
    let filtered = [...alerts];

    // Apply severity filter
    if (filters.severity !== 'all') {
      filtered = filtered.filter(alert => alert.severity === filters.severity);
    }

    // Apply search filter
    if (filters.searchTerm) {
      const searchLower = filters.searchTerm.toLowerCase();
      filtered = filtered.filter(alert =>
        alert.title.toLowerCase().includes(searchLower) ||
        alert.description.toLowerCase().includes(searchLower) ||
        alert.region.toLowerCase().includes(searchLower)
      );
    }

    // Apply sorting
    filtered.sort((a, b) => {
      let comparison = 0;

      switch (filters.sortBy) {
        case 'date':
          comparison = new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
          break;
        case 'severity':
          const severityOrder = { 'High': 3, 'Moderate': 2, 'Low': 1 };
          comparison = severityOrder[a.severity] - severityOrder[b.severity];
          break;
        case 'region':
          comparison = a.region.localeCompare(b.region);
          break;
      }

      return filters.sortOrder === 'asc' ? comparison : -comparison;
    });

    return filtered;
  }, [alerts, filters]);

  const resetFilters = () => {
    setFilters(defaultFilters);
  };

  return {
    filters,
    setFilters,
    resetFilters,
    filteredAlerts: filteredAndSortedAlerts,
    totalCount: alerts.length,
    filteredCount: filteredAndSortedAlerts.length
  };
};