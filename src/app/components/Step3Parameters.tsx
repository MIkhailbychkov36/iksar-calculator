import React from 'react';
import { useNavigate } from 'react-router';
import { useCalculator } from '../context/CalculatorContext';
import { ArrowLeft, BarChart3 } from 'lucide-react';
import * as Slider from '@radix-ui/react-slider';

interface SliderRowProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min: number;
  max: number;
  step?: number;
  unit: string;
}

const SliderRow = ({ label, value, onChange, min, max, step = 1, unit }: SliderRowProps) => {
  return (
    <div className="py-4">
      <div className="flex items-center justify-between mb-3">
        <label className="text-sm text-gray-700">{label}</label>
        <span className="text-lg font-bold text-[#1A6FD4]">
          {value} {unit}
        </span>
      </div>
      <Slider.Root
        className="relative flex items-center select-none touch-none w-full h-5"
        value={[value]}
        onValueChange={([val]) => onChange(val)}
        min={min}
        max={max}
        step={step}
      >
        <Slider.Track className="bg-gray-300 relative grow rounded-full h-2">
          <Slider.Range className="absolute bg-[#1A6FD4] rounded-full h-full" />
        </Slider.Track>
        <Slider.Thumb
          className="block w-5 h-5 bg-white border-2 border-[#1A6FD4] rounded-full hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#1A6FD4] focus:ring-offset-2"
          aria-label={label}
        />
      </Slider.Root>
    </div>
  );
};

export const Step3Parameters = () => {
  const navigate = useNavigate();
  const {
    generalParameters,
    setGeneralParameters,
    scenarioParameters,
    setScenarioParameters,
    setCurrentStep,
  } = useCalculator();

  const handleCalculate = () => {
    setCurrentStep(4);
    navigate('/results');
  };

  const handleBack = () => {
    setCurrentStep(2);
    navigate('/step2');
  };

  return (
    <div className="bg-white rounded-2xl p-8 shadow-lg max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold text-gray-900 mb-8">
        Шаг 3. Параметры процессов
      </h2>

      {/* Общие параметры */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Общие параметры</h3>
        <div className="bg-gray-50 rounded-xl p-6 space-y-2">
          <SliderRow
            label="Время оформления документа вручную"
            value={generalParameters.documentationTime}
            onChange={(val) =>
              setGeneralParameters({ ...generalParameters, documentationTime: val })
            }
            min={10}
            max={90}
            unit="мин"
          />

          <SliderRow
            label="% ошибок при ручном вводе данных"
            value={generalParameters.errorRate}
            onChange={(val) =>
              setGeneralParameters({ ...generalParameters, errorRate: val })
            }
            min={1}
            max={30}
            unit="%"
          />

          <SliderRow
            label="Время исправления одной ошибки"
            value={generalParameters.errorCorrectionTime}
            onChange={(val) =>
              setGeneralParameters({ ...generalParameters, errorCorrectionTime: val })
            }
            min={15}
            max={180}
            unit="мин"
          />

          <SliderRow
            label="Время поиска документа / информации"
            value={generalParameters.documentSearchTime}
            onChange={(val) =>
              setGeneralParameters({ ...generalParameters, documentSearchTime: val })
            }
            min={5}
            max={60}
            unit="мин"
          />

          <SliderRow
            label="% операций, требующих повтора из-за ошибки"
            value={generalParameters.retryRate}
            onChange={(val) =>
              setGeneralParameters({ ...generalParameters, retryRate: val })
            }
            min={1}
            max={20}
            unit="%"
          />
        </div>
      </div>

      {/* Параметры сценариев */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Параметры сценариев</h3>
        <div className="bg-gray-50 rounded-xl p-6 space-y-2">
          <SliderRow
            label="Обходов в сутки на объект"
            value={scenarioParameters.inspectionsPerDay}
            onChange={(val) =>
              setScenarioParameters({ ...scenarioParameters, inspectionsPerDay: val })
            }
            min={1}
            max={6}
            unit="шт"
          />

          <SliderRow
            label="Замеров уровня нефти в сутки на резервуар"
            value={scenarioParameters.oilMeasurementsPerDay}
            onChange={(val) =>
              setScenarioParameters({ ...scenarioParameters, oilMeasurementsPerDay: val })
            }
            min={1}
            max={8}
            unit="шт"
          />

          <SliderRow
            label="Резервуаров на объекте (среднее)"
            value={scenarioParameters.tanksPerSite}
            onChange={(val) =>
              setScenarioParameters({ ...scenarioParameters, tanksPerSite: val })
            }
            min={2}
            max={30}
            unit="шт"
          />

          <SliderRow
            label="Замеров донных отложений в год на резервуар"
            value={scenarioParameters.sedimentMeasurementsPerYear}
            onChange={(val) =>
              setScenarioParameters({
                ...scenarioParameters,
                sedimentMeasurementsPerYear: val,
              })
            }
            min={1}
            max={4}
            unit="шт"
          />

          <SliderRow
            label="Инвентаризаций в год на объект"
            value={scenarioParameters.inventoriesPerYear}
            onChange={(val) =>
              setScenarioParameters({ ...scenarioParameters, inventoriesPerYear: val })
            }
            min={1}
            max={12}
            unit="шт"
          />
        </div>
      </div>

      <div className="flex justify-between mt-8">
        <button
          onClick={handleBack}
          className="px-6 py-3 bg-transparent border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2"
        >
          <ArrowLeft className="w-5 h-5" />
          Назад
        </button>
        <button
          onClick={handleCalculate}
          className="px-8 py-3 bg-[#1A6FD4] text-white rounded-lg hover:bg-[#1558b0] transition-colors flex items-center gap-2 text-lg"
        >
          Рассчитать
          <BarChart3 className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
