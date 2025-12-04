import React, { useEffect, useState } from "react";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { getWeeklyAppointments } from "../../../services/statsService";
import { useColorModeValue } from "@chakra-ui/react";

const OverviewCharts = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  // Color tokens that adapt to light/dark mode
  const textColor = useColorModeValue("#0f172a", "#e6eef8"); // slate-900 / light
  const axisColor = useColorModeValue("#94a3b8", "#94a3b8");
  const gridColor = useColorModeValue("#eef2ff", "rgba(148,163,184,0.06)");
  const areaStroke = useColorModeValue("#2563eb", "#60a5fa");
  const areaFillStart = useColorModeValue("#dbeafe", "#0ea5e9");
  const areaFillEnd = useColorModeValue("#eff6ff", "#001e2f");
  const tooltipBg = useColorModeValue("#ffffff", "#0b1220");
  const tooltipColor = useColorModeValue("#0f172a", "#e6eef8");

  useEffect(() => {
    let mounted = true;
    (async () => {
      setLoading(true);
      try {
        const d = await getWeeklyAppointments();
        if (mounted) setData(d);
      } catch (err) {
        // ignore
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <div className="relative rounded-2xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 shadow-sm p-4 h-64">
      <p className="text-sm font-semibold mb-2 text-slate-900 dark:text-slate-100" style={{ color: textColor }}>
        Weekly Appointment Volume
      </p>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 8, right: 12, left: -8, bottom: 0 }}>
          <defs>
            <linearGradient id="gradAppointments" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={areaFillStart} stopOpacity={0.9} />
              <stop offset="100%" stopColor={areaFillEnd} stopOpacity={0.12} />
            </linearGradient>
          </defs>

          <CartesianGrid stroke={gridColor} strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="day" stroke={axisColor} tick={{ fill: axisColor, fontSize: 12 }} />
          <YAxis stroke={axisColor} tick={{ fill: axisColor, fontSize: 12 }} />
          <Tooltip
            contentStyle={{ background: tooltipBg, borderRadius: 8, border: 'none', color: tooltipColor, boxShadow: '0 4px 14px rgba(2,6,23,0.2)' }}
            itemStyle={{ color: tooltipColor }}
            labelStyle={{ color: axisColor }}
          />
          <Area
            type="monotone"
            dataKey="appointments"
            stroke={areaStroke}
            fill="url(#gradAppointments)"
            strokeWidth={2}
            dot={{ r: 3, strokeWidth: 0, fill: areaStroke }}
            activeDot={{ r: 5 }}
          />
        </AreaChart>
      </ResponsiveContainer>
      {loading && <div className="absolute inset-0 flex items-center justify-center text-sm text-slate-700 dark:text-slate-200" style={{ color: axisColor }}>Loading chart...</div>}
    </div>
  );
};

export default OverviewCharts;
