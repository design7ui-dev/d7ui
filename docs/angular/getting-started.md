# Angular Getting Started (Alpha)

`@design7/angular` provides zero-dependency Angular (`17.1+`) components powered by `@design7/core` and styled with `@design7/themes`.

> **Alpha status:** Introduced in `0.5.0`. Core inputs, dropdowns, pickers, dialog, and `<d7-grid>` are available; APIs may evolve before `1.0.0`.

## Installation

```sh
npm install @design7/angular @design7/core @design7/themes
```

Import the Light and Dark theme stylesheets in your global `styles.css` (or `angular.json` `styles` array):

```css
@import '@design7/themes/light.css';
@import '@design7/themes/dark.css';
```

Toggle themes by setting `data-d7-theme="light"` or `data-d7-theme="dark"` on a root wrapper element.

## Standalone Component Usage

Every component in `@design7/angular` is standalone and uses Angular signal inputs:

```ts
import { Component, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import {
  D7ButtonComponent,
  D7TextBoxComponent,
  D7DropdownListComponent,
  D7GridComponent,
  type DropdownOption,
} from '@design7/angular';
import type { ColumnDef } from '@design7/core';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    D7ButtonComponent,
    D7TextBoxComponent,
    D7DropdownListComponent,
    D7GridComponent,
  ],
  template: `
    <d7-text-box label="Name" [formControl]="nameCtrl" [showClearButton]="true" />
    <d7-dropdown-list label="Role" [options]="roles" [formControl]="roleCtrl" />
    <d7-button variant="primary" (click)="count.set(count() + 1)">Save</d7-button>
    <d7-grid [data]="rows" [columns]="columns" [pageSize]="10" [showSearch]="true" />
  `,
})
export class ExampleComponent {
  readonly count = signal(0);
  readonly nameCtrl = new FormControl('Ada', { nonNullable: true });
  readonly roleCtrl = new FormControl<string | null>('eng');
  readonly roles: DropdownOption[] = [
    { label: 'Engineering', value: 'eng' },
    { label: 'Design', value: 'design' },
  ];
  readonly rows = [{ id: 1, name: 'Ada Lovelace', role: 'Engineering' }];
  readonly columns: ColumnDef<{ id: number; name: string; role: string }>[] = [
    { field: 'id', header: 'ID', type: 'number', width: 80 },
    { field: 'name', header: 'Name', type: 'text' },
    { field: 'role', header: 'Role', type: 'text' },
  ];
}
```

## NgModule Usage

Standalone components can also be imported directly into an `NgModule` alongside `FormsModule` or `ReactiveFormsModule`:

```ts
import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { D7ButtonComponent, D7TextBoxComponent, D7GridComponent } from '@design7/angular';

@NgModule({
  imports: [FormsModule, ReactiveFormsModule, D7ButtonComponent, D7TextBoxComponent, D7GridComponent],
})
export class LegacyFeatureModule {}
```
