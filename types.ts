
import React from 'react';

export interface Service {
  id: string;
  title: string;
  description: string;
  detailedDescription: string;
  bgGradient: string;
  icon: React.ReactNode;
  deliverables: string[];
}

export interface PortfolioItem {
  id: number;
  title: string;
  image: string;
  category: string;
}

export interface ProcessStep {
  title: string;
  description: string;
}
