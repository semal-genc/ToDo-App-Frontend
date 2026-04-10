"use client";

import * as React from "react";
import * as Recharts from "recharts";

import { cn } from "./utils"; // cn fonksiyonunu Tailwind class merge için kullanıyoruz

const ChartContext = React.createContext(null);

export function useChart() {
  const context = React.useContext(ChartContext);
  if (!context) throw new Error("useChart must be used within a <ChartContainer />");
  return context;
}

export function ChartContainer({ id, className, children, config = {}, ...props }) {
  const uniqueId = React.useId();
  const chartId = `chart-${id || uniqueId.replace(/:/g, "")}`;

  return (
    <ChartContext.Provider value={{ config }}>
      <div
        data-slot="chart"
        data-chart={chartId}
        className={cn(
          // Kendi tema değişkenlerimizi kullanıyoruz
          "flex aspect-video justify-center text-xs",
          "[&_.recharts-cartesian-axis-tick_text]:fill-muted-foreground",
          "[&_.recharts-cartesian-grid_line]:stroke-border/50",
          "[&_.recharts-curve.recharts-tooltip-cursor]:stroke-border",
          "[&_.recharts-dot]:stroke-transparent",
          "[&_.recharts-sector]:outline-hidden",
          className
        )}
        {...props}
      >
        <ChartStyle id={chartId} config={config} />
        <Recharts.ResponsiveContainer>{children}</Recharts.ResponsiveContainer>
      </div>
    </ChartContext.Provider>
  );
}

function ChartStyle({ id, config }) {
  // config içindeki renkler bizim tema değişkenleri
  const colorConfig = Object.entries(config).filter(([_, item]) => item.color);
  if (!colorConfig.length) return null;

  return (
    <style
      dangerouslySetInnerHTML={{
        __html: `
[data-chart=${id}] {
${colorConfig
  .map(([key, item]) => `--color-${key}: ${item.color};`)
  .join("\n")}
}
        `,
      }}
    />
  );
}

// Tooltip artık kendi tema renklerimizi kullanacak
export function ChartTooltipContent({
  active,
  payload,
  className,
  indicator = "dot",
  hideLabel = false,
  labelClassName,
  formatter,
  color,
  nameKey,
  labelKey,
  ...props
}) {
  const { config } = useChart();
  if (!active || !payload?.length) return null;

  return (
    <div
      className={cn(
        "border border-border/50 bg-background text-foreground grid min-w-[8rem] gap-1.5 rounded-lg p-2.5 text-xs shadow",
        className
      )}
      {...props}
    >
      {payload.map((item, index) => {
        const key = nameKey || item.name || item.dataKey || "value";
        const itemConfig = config[key] || {};
        const indicatorColor = color || item.payload?.fill || item.color;

        return (
          <div
            key={index}
            className={cn(
              "flex w-full items-center gap-2",
              indicator === "dot" && "items-center"
            )}
          >
            {!itemConfig.icon && (
              <div
                className={cn("shrink-0 rounded-[2px]", {
                  "h-2.5 w-2.5": indicator === "dot",
                  "w-1": indicator === "line",
                })}
                style={{ backgroundColor: indicatorColor }}
              />
            )}
            <div className="flex flex-1 justify-between">
              <span className="text-muted-foreground">{itemConfig.label || item.name}</span>
              {item.value !== undefined && (
                <span className="text-foreground font-mono font-medium tabular-nums">{item.value}</span>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function ChartLegendContent({ className, hideIcon = false, payload, verticalAlign = "bottom", nameKey }) {
  const { config } = useChart();
  if (!payload?.length) return null;

  return (
    <div
      className={cn(
        "flex items-center justify-center gap-4",
        verticalAlign === "top" ? "pb-3" : "pt-3",
        className
      )}
    >
      {payload.map((item, index) => {
        const key = nameKey || item.dataKey || "value";
        const itemConfig = config[key] || {};
        return (
          <div key={index} className="flex items-center gap-1.5">
            {!hideIcon && !itemConfig.icon && (
              <div className="h-2 w-2 rounded-[2px]" style={{ backgroundColor: item.color }} />
            )}
            {itemConfig.label}
          </div>
        );
      })}
    </div>
  );
}