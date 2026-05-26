import React, { useState } from 'react';
import { useCalculator } from '../context/CalculatorContext';
import { calculateROI } from '../utils/calculations';
import { Clock, DollarSign, Users, Calendar } from 'lucide-react';

interface MetricCardProps {
  icon: React.ReactNode;
  title: string;
  value: string;
  subtitle: string;
}

const MetricCard = ({ icon, title, value, subtitle }: MetricCardProps) => {
  return (
    <div className="bg-[#1a1d2e] border-2 border-[#1A6FD4] rounded-xl p-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="text-[#1A6FD4]">{icon}</div>
        <h3 className="text-sm text-gray-400">{title}</h3>
      </div>
      <div className="text-3xl font-bold text-white mb-1">{value}</div>
      <p className="text-sm text-gray-500">{subtitle}</p>
    </div>
  );
};

const CTAForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    contact: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Спасибо! Мы свяжемся с вами в течение 1 рабочего дня.');
    setFormData({ name: '', company: '', contact: '' });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl p-6 space-y-4">
      <input
        type="text"
        placeholder="Ваше имя"
        value={formData.name}
        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        required
        className="w-full h-12 px-4 rounded-lg border border-gray-300 bg-white text-gray-900 focus:ring-2 focus:ring-[#1A6FD4] focus:border-transparent outline-none"
      />
      <input
        type="text"
        placeholder="Компания"
        value={formData.company}
        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
        required
        className="w-full h-12 px-4 rounded-lg border border-gray-300 bg-white text-gray-900 focus:ring-2 focus:ring-[#1A6FD4] focus:border-transparent outline-none"
      />
      <input
        type="text"
        placeholder="Email или телефон"
        value={formData.contact}
        onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
        required
        className="w-full h-12 px-4 rounded-lg border border-gray-300 bg-white text-gray-900 focus:ring-2 focus:ring-[#1A6FD4] focus:border-transparent outline-none"
      />
      <button
        type="submit"
        className="w-full h-12 bg-[#1A6FD4] text-white rounded-lg hover:bg-[#1558b0] transition-colors font-medium"
      >
        Получить детальный расчёт →
      </button>
      <p className="text-xs text-gray-500 text-center">
        Нажимая кнопку, вы соглашаетесь с политикой конфиденциальности
      </p>
    </form>
  );
};

export const Step4Results = () => {
  const { companyProfile, scenarios, generalParameters, scenarioParameters } =
    useCalculator();

  const results = calculateROI(
    companyProfile,
    scenarios,
    generalParameters,
    scenarioParameters
  );

  const formatNumber = (num: number) => {
    return num.toLocaleString('ru-RU');
  };

  return (
    <div className="space-y-12">
      {/* Результаты */}
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-white mb-8 text-center">
          Ваш расчёт готов
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <MetricCard
            icon={<Clock className="w-6 h-6" />}
            title="Экономия чел/часов в год"
            value={`${formatNumber(results.totalHoursSaved)} ч`}
            subtitle="по всем объектам"
          />
          <MetricCard
            icon={<DollarSign className="w-6 h-6" />}
            title="Прямая экономия ФОТ"
            value={`${formatNumber(results.totalCostSaved)} ₽`}
            subtitle="в год"
          />
          <MetricCard
            icon={<Users className="w-6 h-6" />}
            title="Высвобождение FTE"
            value={results.fteReleased.toString()}
            subtitle="штатных единиц"
          />
          <MetricCard
            icon={<Calendar className="w-6 h-6" />}
            title="Срок окупаемости"
            value={`${results.paybackMonths} мес`}
            subtitle="при стоимости проекта ~30% от эффекта"
          />
        </div>

        {/* Таблица эффектов */}
        <div className="bg-[#1a1d2e] rounded-xl overflow-hidden">
          <h3 className="text-xl font-bold text-white p-6 border-b border-gray-700">
            Детализация эффектов
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-[#14161f] text-gray-400 text-sm">
                  <th className="text-left p-4 font-medium">Эффект</th>
                  <th className="text-right p-4 font-medium">Без ИКСАР</th>
                  <th className="text-right p-4 font-medium">С ИКСАР</th>
                  <th className="text-right p-4 font-medium">Экономия</th>
                </tr>
              </thead>
              <tbody className="text-white">
                <tr className="border-t border-gray-800">
                  <td className="p-4">Экономия на оформлении документов</td>
                  <td className="p-4 text-right text-gray-400">—</td>
                  <td className="p-4 text-right text-gray-400">—</td>
                  <td className="p-4 text-right text-green-400">
                    {formatNumber(results.breakdownTable.documentationSavings)} ₽
                  </td>
                </tr>
                <tr className="border-t border-gray-800 bg-[#14161f]/50">
                  <td className="p-4">Снижение потерь от ошибок ввода</td>
                  <td className="p-4 text-right text-gray-400">—</td>
                  <td className="p-4 text-right text-gray-400">—</td>
                  <td className="p-4 text-right text-green-400">
                    {formatNumber(results.breakdownTable.errorReductionSavings)} ₽
                  </td>
                </tr>
                <tr className="border-t border-gray-800">
                  <td className="p-4">Сокращение времени поиска информации</td>
                  <td className="p-4 text-right text-gray-400">—</td>
                  <td className="p-4 text-right text-gray-400">—</td>
                  <td className="p-4 text-right text-green-400">
                    {formatNumber(results.breakdownTable.searchTimeSavings)} ₽
                  </td>
                </tr>
                <tr className="border-t border-gray-800 bg-[#14161f]/50">
                  <td className="p-4">Снижение числа повторных операций</td>
                  <td className="p-4 text-right text-gray-400">—</td>
                  <td className="p-4 text-right text-gray-400">—</td>
                  <td className="p-4 text-right text-green-400">
                    {formatNumber(results.breakdownTable.retrySavings)} ₽
                  </td>
                </tr>
                <tr className="border-t-2 border-[#1A6FD4] bg-[#1A6FD4]/10">
                  <td className="p-4 font-bold">Итого</td>
                  <td className="p-4 text-right">—</td>
                  <td className="p-4 text-right">—</td>
                  <td className="p-4 text-right font-bold text-green-400">
                    {formatNumber(results.totalCostSaved)} ₽
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* CTA блок */}
      <div className="bg-gradient-to-r from-[#1A6FD4] to-[#0D4A8F] rounded-2xl p-8 md:p-12 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Хотите детальный расчёт под ваш проект?
            </h2>
            <p className="text-gray-200 mb-6">
              Наши эксперты уточнят параметры и подготовят персональное коммерческое
              предложение
            </p>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-white">
                <span className="text-green-400">✓</span>
                <span>Бесплатно</span>
              </div>
              <div className="flex items-center gap-2 text-white">
                <span className="text-green-400">✓</span>
                <span>Ответим в течение 1 рабочего дня</span>
              </div>
            </div>
          </div>
          <div>
            <CTAForm />
          </div>
        </div>
      </div>
    </div>
  );
};
