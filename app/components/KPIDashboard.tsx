'use client';

import { KPIMetrics } from '../types';
import { TrendingUp, Users, MessageCircle, CheckCircle, Target, Flame } from 'lucide-react';

interface KPIDashboardProps {
  metrics: KPIMetrics;
}

export default function KPIDashboard({ metrics }: KPIDashboardProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
      <MetricCard
        title="Total Leads"
        value={metrics.totalLeads}
        icon={<Users className="text-blue-600" size={24} />}
        subtext={`${metrics.weeklyNewLeads} this week`}
      />
      <MetricCard
        title="Hot Leads"
        value={metrics.hotLeads}
        icon={<Flame className="text-red-600" size={24} />}
        percentage={metrics.totalLeads > 0 ? Math.round((metrics.hotLeads / metrics.totalLeads) * 100) : 0}
      />
      <MetricCard
        title="Contacted"
        value={metrics.contacted}
        icon={<MessageCircle className="text-purple-600" size={24} />}
        percentage={metrics.totalLeads > 0 ? Math.round((metrics.contacted / metrics.totalLeads) * 100) : 0}
      />
      <MetricCard
        title="Response Rate"
        value={`${metrics.responseRate}%`}
        icon={<TrendingUp className="text-green-600" size={24} />}
        subtext={`${metrics.responded} responses`}
      />
      <MetricCard
        title="Converted"
        value={metrics.converted}
        icon={<CheckCircle className="text-emerald-600" size={24} />}
        percentage={metrics.conversionRate}
        subtext="conversion rate"
      />
    </div>
  );
}

interface MetricCardProps {
  title: string;
  value: number | string;
  icon: React.ReactNode;
  percentage?: number;
  subtext?: string;
}

function MetricCard({ title, value, icon, percentage, subtext }: MetricCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-5 border border-gray-200">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-sm font-medium text-gray-600">{title}</h3>
        {icon}
      </div>
      <div className="text-2xl font-bold text-gray-900 mb-1">{value}</div>
      {percentage !== undefined && (
        <p className="text-sm text-gray-500">{percentage}% {subtext || 'of total'}</p>
      )}
      {subtext && percentage === undefined && (
        <p className="text-sm text-gray-500">{subtext}</p>
      )}
    </div>
  );
}
