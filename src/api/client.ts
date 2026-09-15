import { StationData, StationAlert } from '../types';
import { STATIONS, MOCK_ALERTS } from '../data/mockData';

const API_BASE_URL = (import.meta as any).env?.VITE_API_URL || 'http://localhost:8000/api';

export interface SimulationResponse {
  stationId: string;
  stationName: string;
  result: {
    scenario: string;
    batteryImpact: string;
    backupDuration: string;
    riskLevel: 'Low' | 'Medium' | 'High' | 'Critical';
    recommendedActions: string[];
    projectedBatteryIn24h?: number;
    projectedTempDrop?: string;
  };
}

export interface AIInsight {
  type: 'energy' | 'environment' | 'infrastructure' | 'logistics';
  severity: 'nominal' | 'medium' | 'high';
  title: string;
  message: string;
}

export interface StationDashboardData extends StationData {
  aiInsights?: AIInsight[];
  infrastructureItems?: Array<{
    id: number;
    name: string;
    category: string;
    status: string;
    healthPercent: number;
  }>;
  logisticsItems?: Array<{
    id: number;
    itemName: string;
    quantity: number;
    unit: string;
    reserveDays: number;
    status: 'NORMAL' | 'WARNING' | 'CRITICAL';
  }>;
  alerts?: StationAlert[];
}

export const api = {
  /**
   * Fetch list of all stations
   */
  async getStations(): Promise<StationData[]> {
    try {
      const res = await fetch(`${API_BASE_URL}/stations/`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      return data;
    } catch (err) {
      console.warn('API connection failed, using local station data:', err);
      return Object.values(STATIONS);
    }
  },

  /**
   * Fetch single station details & dashboard payload
   */
  async getStationDashboard(stationId: string): Promise<StationDashboardData> {
    const key = (stationId.toLowerCase() === 'bharati' ? 'bharati' : 'maitri') as 'maitri' | 'bharati';
    try {
      const res = await fetch(`${API_BASE_URL}/stations/${key}/dashboard/`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      return data;
    } catch (err) {
      console.warn(`API connection failed for ${key}, using fallback data:`, err);
      return STATIONS[key];
    }
  },

  /**
   * Fetch station alerts
   */
  async getAlerts(stationId?: string): Promise<StationAlert[]> {
    try {
      const url = stationId 
        ? `${API_BASE_URL}/stations/${stationId}/alerts/`
        : `${API_BASE_URL}/alerts/`;
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      return data;
    } catch (err) {
      console.warn('API alerts fetch failed, using fallback alerts:', err);
      return MOCK_ALERTS;
    }
  },

  /**
   * Run What-If simulation for a station
   */
  async runSimulation(stationId: string, scenario: string): Promise<SimulationResponse> {
    const key = (stationId.toLowerCase() === 'bharati' ? 'bharati' : 'maitri') as 'maitri' | 'bharati';
    try {
      const res = await fetch(`${API_BASE_URL}/stations/${key}/simulate/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ scenario }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      return data;
    } catch (err) {
      console.warn(`Simulation API failed, generating fallback response:`, err);
      return {
        stationId: key,
        stationName: key === 'bharati' ? 'Bharati Station' : 'Maitri Station',
        result: {
          scenario,
          batteryImpact: '-10% / hr',
          backupDuration: '48 hours reserve',
          riskLevel: 'Medium',
          recommendedActions: [
            'Enable auxiliary generator loop',
            'Reduce peak heating load',
            'Verify thermal pipeline trace status'
          ],
        },
      };
    }
  }
};
