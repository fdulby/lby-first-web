import React from 'react';

export enum ViewState {
  DASHBOARD = 'DASHBOARD',
  ENVIRONMENT = 'ENVIRONMENT',
  ENERGY = 'ENERGY',
  WATER = 'WATER',
}

export interface NavItem {
  id: ViewState;
  label: string;
  icon: React.ReactNode;
}

export interface SimulationParams {
  ambientTempDay: number;
  ambientTempNight: number;
  solarIrradiance: number;
  waterSalinity: number;
}