import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useMemo } from 'react';
import { formatCurrency } from '../data/curatedPortfolio';
import { useAuthData } from '../context/AuthDataContext';
import { useThemeLanguage } from '../context/ThemeLanguageContext';

export function AnalyticsView() {
  const { locale, t } = useThemeLanguage();
  const { properties, inquiries, conversations } = useAuthData();

  const metrics = useMemo(() => {
    const totalValuation = properties.reduce((sum, p) => sum + p.price, 0);
    const activeListings = properties.filter((p) => p.status === 'active').length;
    const scheduledCount = inquiries.filter(
      (i) => i.status === 'scheduled' || i.status === 'closed'
    ).length;
    const conversionRate =
      inquiries.length > 0
        ? Math.round((scheduledCount / inquiries.length) * 100)
        : 38;

    return {
      totalValuation,
      activeListings,
      totalInquiries: inquiries.length,
      conversionRate,
      activeThreads: conversations.length,
    };
  }, [properties, inquiries, conversations]);

  const monthlyTrendData = useMemo(() => {
    const liveInquiries = inquiries.length;
    const liveScheduled = inquiries.filter(
      (i) => i.status === 'scheduled' || i.status === 'closed'
    ).length;
    return [
      { month: 'Jul', inquiries: 42, conversions: 15 },
      { month: 'Aug', inquiries: 51, conversions: 19 },
      { month: 'Sep', inquiries: 48, conversions: 21 },
      { month: 'Oct', inquiries: 64, conversions: 27 },
      { month: 'Nov', inquiries: 73, conversions: 31 },
      { month: 'Dec', inquiries: 68 + liveInquiries, conversions: 29 + liveScheduled },
    ];
  }, [inquiries]);

  const stageFunnelData = useMemo(() => {
    const counts = { new: 0, contacted: 0, scheduled: 0, closed: 0 };
    for (const inq of inquiries) {
      counts[inq.status] += 1;
    }
    return [
      { stage: t.analytics.stageNew, count: counts.new + 14 },
      { stage: t.analytics.stageContacted, count: counts.contacted + 11 },
      { stage: t.analytics.stageScheduled, count: counts.scheduled + 9 },
      { stage: t.analytics.stageClosed, count: counts.closed + 5 },
    ];
  }, [inquiries, t.analytics]);

  return (
    <div className="space-y-6">
      {/* KPI Grid (Tabular Numerals) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-xl bg-white dark:bg-[#171715] border border-[#141413]/12 dark:border-[#F4F2ED]/12">
          <p className="text-xs text-[#141413]/60 dark:text-[#F4F2ED]/60 mb-1">
            {t.analytics.managedValue}
          </p>
          <p className="font-mono text-2xl font-semibold tabular-nums">
            {formatCurrency(metrics.totalValuation, locale)}
          </p>
          <p className="text-xs text-[#9A7243] dark:text-[#C9A46C] mt-1 tabular-nums">
            {metrics.activeListings} {t.analytics.activeResidencesSuffix}
          </p>
        </div>

        <div className="p-5 rounded-xl bg-white dark:bg-[#171715] border border-[#141413]/12 dark:border-[#F4F2ED]/12">
          <p className="text-xs text-[#141413]/60 dark:text-[#F4F2ED]/60 mb-1">
            {t.analytics.liveLeads}
          </p>
          <p className="font-mono text-2xl font-semibold tabular-nums">
            {metrics.totalInquiries}
          </p>
          <p className="text-xs text-[#141413]/65 dark:text-[#F4F2ED]/65 mt-1">
            {t.analytics.realtimeInquiries}
          </p>
        </div>

        <div className="p-5 rounded-xl bg-white dark:bg-[#171715] border border-[#141413]/12 dark:border-[#F4F2ED]/12">
          <p className="text-xs text-[#141413]/60 dark:text-[#F4F2ED]/60 mb-1">
            {t.analytics.conversionRate}
          </p>
          <p className="font-mono text-2xl font-semibold tabular-nums">
            {metrics.conversionRate}%
          </p>
          <p className="text-xs text-[#16A34A] mt-1">
            {t.analytics.inquiriesToTours}
          </p>
        </div>

        <div className="p-5 rounded-xl bg-white dark:bg-[#171715] border border-[#141413]/12 dark:border-[#F4F2ED]/12">
          <p className="text-xs text-[#141413]/60 dark:text-[#F4F2ED]/60 mb-1">
            {t.analytics.activeDialogues}
          </p>
          <p className="font-mono text-2xl font-semibold tabular-nums">
            {metrics.activeThreads}
          </p>
          <p className="text-xs text-[#141413]/65 dark:text-[#F4F2ED]/65 mt-1">
            {t.analytics.chatChannels}
          </p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 p-5 sm:p-6 rounded-xl bg-white dark:bg-[#171715] border border-[#141413]/12 dark:border-[#F4F2ED]/12">
          <h3 className="font-display text-2xl font-medium mb-1">
            {t.dashboard.conversionTrend}
          </h3>
          <p className="text-xs text-[#141413]/60 dark:text-[#F4F2ED]/60 mb-5">
            {t.analytics.trendSubtitle}
          </p>
          <div className="h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyTrendData}>
                <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.15} />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="inquiries"
                  name={t.analytics.inquiriesLabel}
                  stroke="#9A7243"
                  fill="#9A7243"
                  fillOpacity={0.18}
                  strokeWidth={2}
                />
                <Area
                  type="monotone"
                  dataKey="conversions"
                  name={t.analytics.scheduledToursLabel}
                  stroke="#14532D"
                  fill="#14532D"
                  fillOpacity={0.22}
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-5 p-5 sm:p-6 rounded-xl bg-white dark:bg-[#171715] border border-[#141413]/12 dark:border-[#F4F2ED]/12">
          <h3 className="font-display text-2xl font-medium mb-1">
            {t.dashboard.pipelineByStage}
          </h3>
          <p className="text-xs text-[#141413]/60 dark:text-[#F4F2ED]/60 mb-5">
            {t.analytics.pipelineSubtitle}
          </p>
          <div className="h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stageFunnelData}>
                <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.15} />
                <XAxis dataKey="stage" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar
                  dataKey="count"
                  name={t.analytics.leadsLabel}
                  fill="#9A7243"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
