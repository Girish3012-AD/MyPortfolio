import { useMemo, useState } from "react";
import {
  Bar,
  CartesianGrid,
  ComposedChart,
  Legend,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { CHART_SEGMENTS, SYNTHETIC_CHURN_SERIES } from "../data/portfolio";
import { getThemeById, type ThemeId } from "../data/themes";

type MetricMode = "rates" | "risk";

interface AnalyticsChartProps {
  themeId: ThemeId;
}

export function AnalyticsChart({ themeId }: AnalyticsChartProps) {
  const [segment, setSegment] = useState<(typeof CHART_SEGMENTS)[number]>("All Segments");
  const [metricMode, setMetricMode] = useState<MetricMode>("rates");
  const palette = getThemeById(themeId).chart;

  const chartData = useMemo(() => {
    const months = ["Oct", "Nov", "Dec", "Jan", "Feb", "Mar"];
    if (segment !== "All Segments") {
      return SYNTHETIC_CHURN_SERIES.filter((row) => row.segment === segment);
    }
    return months.map((month) => {
      const rows = SYNTHETIC_CHURN_SERIES.filter((row) => row.month === month);
      const avgRetention =
        rows.reduce((sum, row) => sum + row.retentionRate, 0) / Math.max(rows.length, 1);
      const avgChurn =
        rows.reduce((sum, row) => sum + row.churnRate, 0) / Math.max(rows.length, 1);
      const totalFlagged = rows.reduce((sum, row) => sum + row.flaggedAccounts, 0);
      const avgRisk =
        rows.reduce((sum, row) => sum + row.riskIndex, 0) / Math.max(rows.length, 1);
      return {
        month,
        segment: "All Segments",
        retentionRate: Number(avgRetention.toFixed(1)),
        churnRate: Number(avgChurn.toFixed(1)),
        flaggedAccounts: totalFlagged,
        riskIndex: Number(avgRisk.toFixed(1)),
      };
    });
  }, [segment]);

  const summary = useMemo(() => {
    const latest = chartData[chartData.length - 1];
    const earliest = chartData[0];
    if (!latest || !earliest) {
      return { retention: 0, delta: 0, flagged: 0 };
    }
    return {
      retention: latest.retentionRate,
      delta: Number((latest.retentionRate - earliest.retentionRate).toFixed(1)),
      flagged: latest.flaggedAccounts,
    };
  }, [chartData]);

  return (
    <div className="panel-box" style={{ background: "var(--white)" }}>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "12px",
          alignItems: "flex-end",
          justifyContent: "space-between",
          marginBottom: "16px",
        }}
      >
        <div style={{ minWidth: "220px", flex: "1 1 220px", maxWidth: "300px" }}>
          <label htmlFor="chart-segment-select" className="form-label">
            Customer Segment
          </label>
          <select
            id="chart-segment-select"
            className="select-input"
            value={segment}
            onChange={(e) => {
              const match = CHART_SEGMENTS.find((s) => s === e.target.value);
              if (match) setSegment(match);
            }}
          >
            {CHART_SEGMENTS.map((seg) => (
              <option key={seg} value={seg}>
                {seg}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group" role="group" aria-label="Chart view">
          <button
            type="button"
            className={`btn btn--sm ${metricMode === "rates" ? "btn--active" : ""}`}
            onClick={() => setMetricMode("rates")}
          >
            Retention vs. Churn
          </button>
          <button
            type="button"
            className={`btn btn--sm ${metricMode === "risk" ? "btn--active" : ""}`}
            onClick={() => setMetricMode("risk")}
          >
            Flagged Accounts
          </button>
        </div>
      </div>

      <div className="kpi-strip">
        <div className="kpi-cell">
          <div className="small-meta">Mar Retention</div>
          <div className="kpi-value">{summary.retention}%</div>
        </div>
        <div className="kpi-cell">
          <div className="small-meta">6-Month Trend</div>
          <div
            className="kpi-value"
            style={{ color: summary.delta >= 0 ? "var(--fern-ink)" : "var(--rose-deep)" }}
          >
            {summary.delta >= 0 ? `+${summary.delta}` : summary.delta} pp
          </div>
        </div>
        <div className="kpi-cell">
          <div className="small-meta">Flagged Accounts</div>
          <div className="kpi-value">{summary.flagged}</div>
        </div>
      </div>

      <div className="chart-wrap" aria-label={`Retention cohort chart for ${segment}`}>
        <ResponsiveContainer width="100%" height="100%">
          {metricMode === "rates" ? (
            <ComposedChart data={chartData} margin={{ top: 10, right: 14, left: -10, bottom: 4 }}>
              <CartesianGrid stroke={palette.grid} strokeDasharray="3 3" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: palette.axis }} />
              <YAxis unit="%" tick={{ fontSize: 11, fill: palette.axis }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: palette.tooltipBg,
                  border: `1px solid ${palette.tooltipBorder}`,
                  borderRadius: 0,
                  fontSize: "12px",
                  color: palette.tooltipText,
                }}
              />
              <Legend wrapperStyle={{ fontSize: "12px", color: palette.axis }} />
              <Bar dataKey="retentionRate" name="Retention %" fill={palette.retentionBar} barSize={28} />
              <Line
                type="monotone"
                dataKey="churnRate"
                name="Churn %"
                stroke={palette.churnLine}
                strokeWidth={2.5}
                dot={{ r: 3.5, fill: palette.churnLine }}
              />
            </ComposedChart>
          ) : (
            <ComposedChart data={chartData} margin={{ top: 10, right: 14, left: -10, bottom: 4 }}>
              <CartesianGrid stroke={palette.grid} strokeDasharray="3 3" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: palette.axis }} />
              <YAxis yAxisId="left" tick={{ fontSize: 11, fill: palette.axis }} />
              <YAxis yAxisId="right" orientation="right" domain={[0, 100]} tick={{ fontSize: 11, fill: palette.axisAlt }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: palette.tooltipBg,
                  border: `1px solid ${palette.tooltipBorder}`,
                  borderRadius: 0,
                  fontSize: "12px",
                  color: palette.tooltipText,
                }}
              />
              <Legend wrapperStyle={{ fontSize: "12px", color: palette.axis }} />
              <Bar
                yAxisId="left"
                dataKey="flaggedAccounts"
                name="Flagged Accounts"
                fill={palette.flaggedBar}
                barSize={28}
              />
              <Line
                yAxisId="right"
                type="monotone"
                dataKey="riskIndex"
                name="Risk Index (0–100)"
                stroke={palette.riskLine}
                strokeWidth={2.5}
                dot={{ r: 3.5, fill: palette.riskLine }}
              />
            </ComposedChart>
          )}
        </ResponsiveContainer>
      </div>

      <p className="chart-caption">
        <em>Note: Illustrative sample data for demo purposes.</em>
      </p>
    </div>
  );
}
