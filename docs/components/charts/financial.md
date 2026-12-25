# FinancialChart, Candlestick & OHLC

Financial market visualizations featuring the dedicated **`FinancialChart`** workbench (`@design7/react` `<FinancialChart>` and `@design7/angular` `<d7-financial-chart>`) alongside `<Chart>` for **`candlestick`**, **`hollow-candlestick`**, **`ohlc`**, **`hlc`**, **`high-low`**, and **`heikin-ashi`** series, HiDPI **Canvas 2D** rendering, **Volume** & technical indicators (**SMA**, **EMA**, **Bollinger Bands**, **VWAP**, **Parabolic SAR**, **Keltner channels**, **Ichimoku Cloud**, and the **RSI**, **MACD**, **Stochastic**, **ATR**, **OBV**, **volume moving average**, **Williams %R** and **ADX** sub-panes), the price styles **Renko**, **line break**, **Kagi** and **point and figure**, and logarithmic price scaling.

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
| `keltnerPeriod` / `keltnerMultiplier` | `number` | Keltner channels: an exponential average of the closes with bands `keltnerMultiplier` (default `2`) average true ranges away |
| `showIchimoku` | `boolean` | Ichimoku Cloud: conversion and base lines, the cloud between the two leading spans (drawn 26 candles ahead) and the lagging span |
| `showVwap` | `boolean` | Session Volume-Weighted Average Price overlay |
| `showVolume` | `boolean` | Splits the plot area to show proportional bull/bear volume bars along the bottom |
| `yAxisType` | `'linear' \| 'log'` | Linear or logarithmic price axis |
| `annotations` | `ChartAnnotation[]` | Price resistance/support lines and zone highlight bands |

## Price styles without a time axis

`FinancialChart` can draw the candles as price steps. Choose **Renko**, **Line break**, **Kagi** or **Point and figure** in the price style row, or start with `defaultChartType`:

```tsx
<FinancialChart symbol="D7UI" data={ohlcData} defaultChartType="kagi" />
```

| Style | What one mark is |
| --- | --- |
| `renko` | A brick that is added only when the close moves by a full brick |
| `line-break` | A block that is added only when the close breaks the last three blocks |
| `kagi` | A vertical line that turns when the price reverses by 4% of the first close. Thick (drawn green) above the last peak, thin (drawn red) below the last trough |
| `point-and-figure` | A column of boxes, rising (green) or falling (red), that turns after three boxes of reverse movement |

Time is not shown on these styles, so volume, overlays and drawings are off. The same four styles are available on a React Native candlestick with `priceSteps`.

## Indicator sub-panes

`defaultIndicators` takes `'sma'`, `'ema'`, `'bollinger'`, `'vwap'`, `'sar'`, `'keltner'`, `'ichimoku'` (drawn on the price pane) and `'rsi'`, `'macd'`, `'stochastic'`, `'atr'`, `'obv'`, `'volume-ma'`, `'williams-r'`, `'adx'` (drawn in a pane under it). The React chart can show several panes at once; the Angular chart shows one pane at a time.

## Equi-volume

`type="equi-volume"` draws each period as a box whose **width follows the volume**: a busy day is wide and a quiet day is narrow, side by side with no gaps. The body runs from open to close and the line from low to high. It takes the same `ohlcData` as a candlestick; a candle without a volume counts as `1`.

```tsx
<Chart type="equi-volume" ohlcData={bars} valueFormatter={(v) => `$${v.toFixed(2)}`} />
```

```html
<d7-chart type="equi-volume" [ohlcData]="bars" />
```

## Volume profile

`type="volume-profile"` shows **how much traded at each price level** as horizontal bars, green for volume on rising periods and red on falling ones. The dashed line marks the busiest level (the point of control) and the shaded band holds 70% of the volume (the value area). Each candle's volume is spread evenly from its low to its high.

| Prop / Input | Type | Default | Description |
| --- | --- | --- | --- |
| `ohlcData` | `ChartOhlcDatum[]` | none | Candles with a `volume` |
| `profileBins` | `number` | `24` | How many price levels to group the volume into |

```tsx
<Chart type="volume-profile" ohlcData={bars} profileBins={24} />
```

```html
<d7-chart type="volume-profile" [ohlcData]="bars" [profileBins]="24" />
```

`@design7/react-native` draws both types too, from the same `ohlcData`.

## Compare symbols

Pass other symbols as `compare` and `FinancialChart` shows a **Compare** button. Switched on, the price pane becomes one line per symbol, each as the percent change from the first close in the chosen range, so symbols with very different prices can be read together. Each symbol is lined up on the main symbol's labels; a day a comparison lacks keeps its last value. It works in React, Angular and React Native.

| Prop / Input | Type | Description |
| --- | --- | --- |
| `compare` | `{ name: string; data: { label: string; close: number }[] }[]` | Symbols to compare with the main one. The button shows only when this is not empty |

```tsx
<FinancialChart
  symbol="D7UI"
  data={bars}
  compare={[{ name: 'NORTH', data: northBars }]}
/>
```

```html
<d7-financial-chart symbol="D7UI" [data]="bars" [compare]="[{ name: 'NORTH', data: northBars }]" />
```

`buildCompareSeries(mainName, mainBars, others)` in `@design7/core` does the maths without a chart and returns `{ categories, series }` ready for a line `Chart`.

## Live data

Feed a chart without rebuilding the array by hand. Each helper in `@design7/core` returns a **new** array, so it drops straight into state or a signal.

| Helper | Use |
| --- | --- |
| `updateLastOhlcTick(bars, price, volumeDelta?)` | A quote arrives: move the open bar's close, widen its high or low, add volume |
| `appendOhlcTick(bars, bar, maxPoints?)` | A bar closes: start the next one, keeping only the newest `maxPoints` |
| `updateLastDatumPoint(data, value)` | Replace the latest value of a line, bar or area |
| `appendDatumPoint(data, point, maxPoints?)` | Add a point and keep a sliding window |

```tsx
import { appendOhlcTick, updateLastOhlcTick } from '@design7/core';

setBars((b) => updateLastOhlcTick(b, price, volume)); // each quote
setBars((b) => appendOhlcTick(b, nextBar, 60)); // each new bar

<Chart type="candlestick" ohlcData={bars} liveTick />
```

`liveTick` marks the latest point with a pulse. The React live example on the Candlestick page runs a simulated feed with these helpers.

## Calculation functions in `@design7/core`

The maths is available without a chart: `computeWilliamsR`, `computeADX`, `computeKeltnerChannels`, `computeIchimoku`, `computeKagi`, `computePointAndFigure` and `computeErrorBars`, next to the existing `computeRSI`, `computeMACD`, `computeOBV`, `computeRenkoBricks` and others. Each returns plain arrays with `null` while an average is still filling.

Live demos: [React Candlestick & OHLC](https://d7ui.com/playground?doc=chart-financial) · [Angular Candlestick & OHLC](https://d7ui.com/angular/playground/chart-financial)
