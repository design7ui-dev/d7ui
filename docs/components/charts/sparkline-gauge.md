# Sparkline & Gauge

Compact inline trend micro-charts (**Sparkline**) and accessible threshold KPI meters (**Gauge**, `role="meter"`) shared across `@design7/react` and `@design7/angular`.

## Sparkline

Supports `variant="line" | "area" | "bar" | "winloss"`, smooth curves (`curve="smooth"`), optional hover crosshair, target `referenceValue` line, and `showMinMax` / `showEndpoint` highlights.

::: code-group

```tsx [React]
import { Sparkline } from '@design7/react';

<Sparkline
  values={[42, 46, 44, 51, 58, 63, 71]}
  variant="area"
  curve="smooth"
  showCrosshair
  showMinMax
  width={260}
  height={48}
  aria-label="MRR trend"
/>
```

```html [Angular]
<d7-sparkline
  [values]="[42, 46, 44, 51, 58, 63, 71]"
  variant="area"
  curve="smooth"
  [showCrosshair]="true"
  [showMinMax]="true"
  [width]="260"
  [height]="48"
  aria-label="MRR trend"
/>
```

:::

## Gauge (`radial`, `bullet`, `linear`)

Supports classic radial arc meters (`variant="radial"`), bullet KPI bars with target markers (`variant="bullet"` + `target` + `segments`), and horizontal linear bars (`variant="linear"`).

::: code-group

```tsx [React]
import { Gauge } from '@design7/react';

<Gauge
  value={78}
  label="API Availability"
  variant="bullet"
  target={90}
  segments={[
    { to: 60, color: 'var(--d7-color-success)' },
    { to: 85, color: 'var(--d7-color-warning)' },
    { to: 100, color: 'var(--d7-color-danger)' },
  ]}
/>
```

```html [Angular]
<d7-gauge
  [value]="78"
  label="API Availability"
  variant="bullet"
  [target]="90"
  [segments]="bulletSegments"
/>
```

:::

Live demos: [React Sparkline](https://d7ui.com/playground?doc=sparkline) · [Angular Sparkline](https://d7ui.com/angular/playground/sparkline) · [React Gauge](https://d7ui.com/playground?doc=gauge) · [Angular Gauge](https://d7ui.com/angular/playground/gauge)
