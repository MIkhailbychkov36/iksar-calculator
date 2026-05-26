import {
  CompanyProfile,
  Scenarios,
  GeneralParameters,
  ScenarioParameters,
} from '../context/CalculatorContext';

export interface CalculationResults {
  totalHoursSaved: number;
  totalCostSaved: number;
  fteReleased: number;
  paybackMonths: number;
  breakdownTable: {
    documentationSavings: number;
    errorReductionSavings: number;
    searchTimeSavings: number;
    retrySavings: number;
  };
}

export const calculateROI = (
  profile: CompanyProfile,
  scenarios: Scenarios,
  general: GeneralParameters,
  scenarioParams: ScenarioParameters
): CalculationResults => {
  const { numberOfSites, costPerHour, workingDaysPerYear, shiftsPerDay } = profile;

  // Расчет экономии на оформлении документов
  // Предполагаем, что с ИКСАР время сокращается на 70%
  const operationsPerDay =
    (scenarios.inspections ? scenarioParams.inspectionsPerDay : 0) +
    (scenarios.oilMeasurements
      ? scenarioParams.oilMeasurementsPerDay * scenarioParams.tanksPerSite
      : 0);

  const operationsPerYear = operationsPerDay * workingDaysPerYear * numberOfSites;
  const inventoriesPerYear = scenarios.inventory
    ? scenarioParams.inventoriesPerYear * numberOfSites
    : 0;
  const sedimentOpsPerYear = scenarios.sediments
    ? scenarioParams.sedimentMeasurementsPerYear *
      scenarioParams.tanksPerSite *
      numberOfSites
    : 0;

  const totalOperations = operationsPerYear + inventoriesPerYear + sedimentOpsPerYear;

  // Экономия времени на документацию (70% сокращение)
  const documentationHoursSaved =
    (totalOperations * general.documentationTime * 0.7) / 60;
  const documentationSavings = documentationHoursSaved * costPerHour;

  // Экономия от снижения ошибок (снижение на 80%)
  const errorsWithoutIksar = totalOperations * (general.errorRate / 100);
  const errorsWithIksar = errorsWithoutIksar * 0.2; // 80% снижение
  const errorsSaved = errorsWithoutIksar - errorsWithIksar;
  const errorReductionHoursSaved = (errorsSaved * general.errorCorrectionTime) / 60;
  const errorReductionSavings = errorReductionHoursSaved * costPerHour;

  // Экономия времени на поиск информации (60% сокращение)
  const searchesPerYear = totalOperations * 0.3; // примерно 30% операций требуют поиска
  const searchTimeSavedHours = (searchesPerYear * general.documentSearchTime * 0.6) / 60;
  const searchTimeSavings = searchTimeSavedHours * costPerHour;

  // Экономия от снижения повторных операций (70% сокращение)
  const retriesWithoutIksar = totalOperations * (general.retryRate / 100);
  const retriesWithIksar = retriesWithoutIksar * 0.3;
  const retriesSaved = retriesWithoutIksar - retriesWithIksar;
  const retryHoursSaved = (retriesSaved * general.documentationTime) / 60;
  const retrySavings = retryHoursSaved * costPerHour;

  // Общие показатели
  const totalHoursSaved =
    documentationHoursSaved +
    errorReductionHoursSaved +
    searchTimeSavedHours +
    retryHoursSaved;
  const totalCostSaved =
    documentationSavings + errorReductionSavings + searchTimeSavings + retrySavings;

  // FTE = часы в год / (рабочие дни * 8 часов)
  const fteReleased = totalHoursSaved / (workingDaysPerYear * 8);

  // Срок окупаемости (предполагая, что проект стоит ~30% от годового эффекта)
  const projectCost = totalCostSaved * 0.3;
  const paybackMonths = Math.round((projectCost / totalCostSaved) * 12);

  return {
    totalHoursSaved: Math.round(totalHoursSaved),
    totalCostSaved: Math.round(totalCostSaved),
    fteReleased: Math.round(fteReleased * 10) / 10,
    paybackMonths,
    breakdownTable: {
      documentationSavings: Math.round(documentationSavings),
      errorReductionSavings: Math.round(errorReductionSavings),
      searchTimeSavings: Math.round(searchTimeSavings),
      retrySavings: Math.round(retrySavings),
    },
  };
};
