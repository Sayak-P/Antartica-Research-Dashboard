import { StationData, StationAlert } from '../types';
import { STATIONS, MOCK_ALERTS } from '../data/mockData';

const API_BASE_URL = (import.meta as any).env?.VITE_API_URL || 'http://localhost:8000/api';

export interface SimulationParams {
  scenario?: string;
  generatorOutputPercent?: number;
  solarArrayPercent?: number;
  hvacLoadPercent?: number;
  shedScientificLoad?: boolean;
  ambientTempC?: number;
  windSpeedKmh?: number;
  ecoSaverProtocol?: boolean;
}

export interface AlternativeOption {
  id: string;
  title: string;
  description: string;
  params: SimulationParams;
  predictedBatteryHours: string;
  predictedFuelDays: string;
  riskLevel: 'Low' | 'Medium' | 'High' | 'Critical';
  batteryGain: string;
}

export interface SimulationResponse {
  stationId: string;
  stationName: string;
  result: {
    scenario: string;
    inputParams?: SimulationParams;
    effectiveGenKw?: number;
    effectiveLoadKw?: number;
    netPowerKw?: number;
    batteryImpact: string;
    backupDuration: string;
    batteryHoursRemaining?: number;
    estFuelDays?: number;
    projectedTempDrop?: string;
    hoursToPipeFreeze?: number;
    riskLevel: 'Low' | 'Medium' | 'High' | 'Critical';
    subsystemStatus?: {
      lifeSupport: string;
      waterIntakeTrace: string;
      satcomTransponder: string;
      primaryHeating: string;
    };
    survivalCurve?: Array<{
      hour: number;
      batteryPercent: number;
      indoorTemp: number;
    }>;
    recommendedActions: string[];
    alternativeOptions?: AlternativeOption[];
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
  async runSimulation(stationId: string, payload: string | SimulationParams): Promise<SimulationResponse> {
    const key = (stationId.toLowerCase() === 'bharati' ? 'bharati' : 'maitri') as 'maitri' | 'bharati';
    const body = typeof payload === 'string' ? { scenario: payload } : payload;
    try {
      const res = await fetch(`${API_BASE_URL}/stations/${key}/simulate/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      return data;
    } catch (err) {
      console.warn(`Simulation API failed, generating fallback response:`, err);
      const scenarioName = typeof payload === 'string' ? payload : (payload.scenario || 'Custom Sandbox');
      return {
        stationId: key,
        stationName: key === 'bharati' ? 'Bharati Station' : 'Maitri Station',
        result: {
          scenario: scenarioName,
          batteryImpact: '-4.5% / hr',
          backupDuration: '48.0 hours until battery exhaustion',
          riskLevel: 'Medium',
          recommendedActions: [
            'Enable auxiliary generator loop',
            'Reduce peak heating load',
            'Verify thermal pipeline trace status'
          ],
        },
      };
    }
  },

  /**
   * Fetch 24-hour historical energy metrics
   */
  async getEnergyHistory(stationId: string): Promise<Array<{ timeLabel: string; powerGenerationKw: number; powerConsumptionKw: number; batteryLevelPercent: number }>> {
    const key = (stationId.toLowerCase() === 'bharati' ? 'bharati' : 'maitri') as 'maitri' | 'bharati';
    try {
      const res = await fetch(`${API_BASE_URL}/stations/${key}/energy/history/`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      return data;
    } catch (err) {
      console.warn(`Energy history API fallback for ${key}:`, err);
      const isBharati = key === 'bharati';
      return [
        { timeLabel: '00:00', powerGenerationKw: isBharati ? 230 : 180, powerConsumptionKw: isBharati ? 165 : 135, batteryLevelPercent: 96 },
        { timeLabel: '04:00', powerGenerationKw: isBharati ? 225 : 175, powerConsumptionKw: isBharati ? 160 : 130, batteryLevelPercent: 95 },
        { timeLabel: '08:00', powerGenerationKw: isBharati ? 245 : 190, powerConsumptionKw: isBharati ? 180 : 145, batteryLevelPercent: 97 },
        { timeLabel: '12:00', powerGenerationKw: isBharati ? 260 : 205, powerConsumptionKw: isBharati ? 185 : 150, batteryLevelPercent: 98 },
        { timeLabel: '16:00', powerGenerationKw: isBharati ? 250 : 195, powerConsumptionKw: isBharati ? 175 : 140, batteryLevelPercent: 98 },
        { timeLabel: '20:00', powerGenerationKw: isBharati ? 240 : 185, powerConsumptionKw: isBharati ? 175 : 142, batteryLevelPercent: 97 },
      ];
    }
  },

  /**
   * Fetch 24-hour historical environment weather metrics
   */
  async getEnvironmentHistory(stationId: string): Promise<Array<{ timeLabel: string; temperature: number; windSpeed: number; airPressureHpa: number }>> {
    const key = (stationId.toLowerCase() === 'bharati' ? 'bharati' : 'maitri') as 'maitri' | 'bharati';
    try {
      const res = await fetch(`${API_BASE_URL}/stations/${key}/environment/history/`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      return data;
    } catch (err) {
      console.warn(`Environment history API fallback for ${key}:`, err);
      const isBharati = key === 'bharati';
      const baseTemp = isBharati ? -25 : -28;
      return [
        { timeLabel: '00:00', temperature: baseTemp - 3, windSpeed: 42, airPressureHpa: 992 },
        { timeLabel: '04:00', temperature: baseTemp - 4, windSpeed: 48, airPressureHpa: 990 },
        { timeLabel: '08:00', temperature: baseTemp - 1, windSpeed: 38, airPressureHpa: 993 },
        { timeLabel: '12:00', temperature: baseTemp, windSpeed: 32, airPressureHpa: 995 },
        { timeLabel: '16:00', temperature: baseTemp - 1, windSpeed: 36, airPressureHpa: 994 },
        { timeLabel: '20:00', temperature: baseTemp - 2, windSpeed: 40, airPressureHpa: 993 },
      ];
    }
  }
};


