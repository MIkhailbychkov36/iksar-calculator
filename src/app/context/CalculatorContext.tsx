import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface CompanyProfile {
  industry: string;
  numberOfSites: number;
  employeesPerSite: number;
  costPerHour: number;
  workingDaysPerYear: number;
  shiftsPerDay: number;
}

export interface Scenarios {
  [key: string]: boolean;
}

export interface GeneralParameters {
  documentationTime: number; // мин
  errorRate: number; // %
  errorCorrectionTime: number; // мин
  documentSearchTime: number; // мин
  retryRate: number; // %
}

export interface ScenarioParameters {
  inspectionsPerDay: number;
  oilMeasurementsPerDay: number;
  tanksPerSite: number;
  sedimentMeasurementsPerYear: number;
  inventoriesPerYear: number;
}

interface CalculatorContextType {
  currentStep: number;
  setCurrentStep: (step: number) => void;
  companyProfile: CompanyProfile;
  setCompanyProfile: (profile: CompanyProfile) => void;
  scenarios: Scenarios;
  setScenarios: (scenarios: Scenarios) => void;
  generalParameters: GeneralParameters;
  setGeneralParameters: (params: GeneralParameters) => void;
  scenarioParameters: ScenarioParameters;
  setScenarioParameters: (params: ScenarioParameters) => void;
}

const defaultCompanyProfile: CompanyProfile = {
  industry: 'Нефть и газ',
  numberOfSites: 15,
  employeesPerSite: 12,
  costPerHour: 1000,
  workingDaysPerYear: 250,
  shiftsPerDay: 2,
};

const defaultScenarios: Scenarios = {};

const defaultGeneralParameters: GeneralParameters = {
  documentationTime: 30,
  errorRate: 10,
  errorCorrectionTime: 60,
  documentSearchTime: 20,
  retryRate: 5,
};

const defaultScenarioParameters: ScenarioParameters = {
  inspectionsPerDay: 2,
  oilMeasurementsPerDay: 2,
  tanksPerSite: 10,
  sedimentMeasurementsPerYear: 2,
  inventoriesPerYear: 4,
};

const CalculatorContext = createContext<CalculatorContextType | undefined>(undefined);

export const CalculatorProvider = ({ children }: { children: ReactNode }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [companyProfile, setCompanyProfile] = useState<CompanyProfile>(defaultCompanyProfile);
  const [scenarios, setScenarios] = useState<Scenarios>(defaultScenarios);
  const [generalParameters, setGeneralParameters] = useState<GeneralParameters>(defaultGeneralParameters);
  const [scenarioParameters, setScenarioParameters] = useState<ScenarioParameters>(defaultScenarioParameters);

  return (
    <CalculatorContext.Provider
      value={{
        currentStep,
        setCurrentStep,
        companyProfile,
        setCompanyProfile,
        scenarios,
        setScenarios,
        generalParameters,
        setGeneralParameters,
        scenarioParameters,
        setScenarioParameters,
      }}
    >
      {children}
    </CalculatorContext.Provider>
  );
};

export const useCalculator = () => {
  const context = useContext(CalculatorContext);
  if (!context) {
    throw new Error('useCalculator must be used within CalculatorProvider');
  }
  return context;
};
