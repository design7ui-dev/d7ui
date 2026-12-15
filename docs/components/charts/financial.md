# FinancialChart, Candlestick & OHLC

Financial market visualizations featuring the dedicated **`FinancialChart`** workbench (`@design7/react` `<FinancialChart>` and `@design7/angular` `<d7-financial-chart>`) alongside `<Chart>` for **`candlestick`**, **`hollow-candlestick`**, **`ohlc`**, **`hlc`**, **`high-low`**, and **`heikin-ashi`** series, HiDPI **Canvas 2D** rendering, **Volume** & technical indicator sub-panes (**SMA**, **EMA**, **Bollinger Bands**, **VWAP**, **RSI**, **MACD**, **Stochastic**, **ATR**), and logarithmic price scaling.

## Example Usage

::: code-group

```tsx [React]
import { Chart, type ChartOhlcDatum } from '@design7/react';

const ohlcData: ChartOhlcDatum[] = [
  { label: 'W1', open: 142, high: 151, low: 139, close: 148, volume: 12400 },
  { label: 'W2', open: 148, high: 156, low: 145, close: 154, volume: 15800 },
  { label: 'W3', open: 154, high: 158, low: 147, close: 149, volume: 11200 },
];

<Chart
  type="candlestick"
  title="Market Action + Volume & SMA/EMA"
  ohlcData={ohlcData}
  smaPeriod={3}
  emaPeriod={3}
  showVolume
  showToolbar
  annotations={[{ axis: 'y', value: 170, label: 'Resistance $170' }]}
  valueFormatter={(v) => `$${v}`}
/>;
```

```html [Angular]
<d7-chart
  type="candlestick"
  title="Market Action + Volume & SMA/EMA"
  [ohlcData]="ohlcChartData"
  [smaPeriod]="3"
  [emaPeriod]="3"
  [showVolume]="true"
  [showToolbar]="true"
  [annotations]="ohlcAnnotations"
  [valueFormatter]="dollarFormatter"
  [interactive]="true"
/>
```

:::

## Financial Props & Indicators

| Prop / Input | Type | Description |
| --- | --- | --- |
| `ohlcData` | `ChartOhlcDatum[]` | Price periods with `{ label, open, high, low, close, volume? }` |
| `type` / `defaultChartType` | `'candlestick' \| 'hollow-candlestick' \| 'ohlc' \| 'hlc' \| 'high-low' \| 'heikin-ashi' \| 'line' \| 'area'` | Financial bar style (`FinancialChart` provides live series-type switching and defaults to `renderer="canvas"`) |
| `smaPeriod` / `emaPeriod` | `number` | Trailing Simple and Exponential Moving Average overlays computed by `@design7/core` |
| `bollingerPeriod` / `bollingerStdDev` | `number` | Bollinger upper/middle/lower envelope bands |
| `showVwap` | `boolean` | Session Volume-Weighted Average Price overlay |
| `showVolume` | `boolean` | Splits the plot area to show proportional bull/bear volume bars along the bottom |
| `yAxisType` | `'linear' \| 'log'` | Linear or logarithmic price axis |
| `annotations` | `ChartAnnotation[]` | Price resistance/support lines and zone highlight bands |

Live demos: [React Candlestick & OHLC](https://d7ui.com/playground?doc=chart-financial) · [Angular Candlestick & OHLC](https://d7ui.com/angular/playground/chart-financial)
