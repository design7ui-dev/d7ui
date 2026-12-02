import { useState } from 'react';
import '@design7/themes/light.css';
import '@design7/themes/dark.css';
import {
  Grid,
  useGrid,
  Button,
  Badge,
  Card,
  Alert,
  ToastProvider,
  useToast,
  Stack,
} from '@design7/react';
import type { ColumnDef } from '@design7/core';

interface Employee {
  id: number;
  name: string;
  department: string;
  role: string;
  salary: number;
  startDate: string;
  active: boolean;
}

const EMPLOYEES: Employee[] = [
  { id: 1,  name: 'Alice Johnson',   department: 'Engineering', role: 'Senior Engineer',   salary: 145000, startDate: '2019-03-12', active: true  },
  { id: 2,  name: 'Bob Martinez',    department: 'Engineering', role: 'Staff Engineer',    salary: 165000, startDate: '2017-07-01', active: true  },
  { id: 3,  name: 'Carol White',     department: 'Product',     role: 'Product Manager',   salary: 130000, startDate: '2020-01-15', active: true  },
  { id: 4,  name: 'David Kim',       department: 'Design',      role: 'UX Lead',           salary: 120000, startDate: '2021-06-08', active: true  },
  { id: 5,  name: 'Eva Patel',       department: 'Engineering', role: 'Engineer',          salary: 115000, startDate: '2022-02-14', active: true  },
  { id: 6,  name: 'Frank Lee',       department: 'Sales',       role: 'Account Executive', salary: 95000,  startDate: '2020-09-23', active: false },
  { id: 7,  name: 'Grace Chen',      department: 'Marketing',   role: 'Marketing Manager', salary: 110000, startDate: '2019-11-04', active: true  },
  { id: 8,  name: 'Henry Brown',     department: 'Engineering', role: 'Engineer',          salary: 118000, startDate: '2021-04-19', active: true  },
  { id: 9,  name: 'Irene Davis',     department: 'HR',          role: 'HR Manager',        salary: 100000, startDate: '2018-08-30', active: true  },
  { id: 10, name: 'James Wilson',    department: 'Sales',       role: 'Sales Director',    salary: 140000, startDate: '2016-12-05', active: true  },
  { id: 11, name: 'Karen Taylor',    department: 'Design',      role: 'Designer',          salary: 98000,  startDate: '2022-07-11', active: true  },
  { id: 12, name: 'Liam Anderson',   department: 'Engineering', role: 'Senior Engineer',   salary: 148000, startDate: '2018-03-22', active: false },
  { id: 13, name: 'Mia Thompson',    department: 'Product',     role: 'Product Designer',  salary: 115000, startDate: '2021-09-16', active: true  },
  { id: 14, name: 'Noah Garcia',     department: 'Marketing',   role: 'Content Strategist',salary: 88000,  startDate: '2023-01-09', active: true  },
  { id: 15, name: 'Olivia Harris',   department: 'Engineering', role: 'Staff Engineer',    salary: 170000, startDate: '2015-05-27', active: true  },
  { id: 16, name: 'Paul Roberts',    department: 'HR',          role: 'Recruiter',         salary: 82000,  startDate: '2022-11-03', active: true  },
  { id: 17, name: 'Quinn Lewis',     department: 'Sales',       role: 'Account Executive', salary: 92000,  startDate: '2021-02-18', active: true  },
  { id: 18, name: 'Rachel Walker',   department: 'Design',      role: 'UX Researcher',     salary: 105000, startDate: '2020-07-29', active: false },
  { id: 19, name: 'Sam Young',       department: 'Engineering', role: 'Engineer',          salary: 112000, startDate: '2023-04-10', active: true  },
  { id: 20, name: 'Tina Scott',      department: 'Product',     role: 'Product Manager',   salary: 135000, startDate: '2019-10-14', active: true  },
];

const DEPT_COLOR: Record<string, 'default' | 'info' | 'success' | 'warning' | 'danger'> = {
  Engineering: 'info',
  Product:     'success',
  Design:      'warning',
  Sales:       'danger',
  Marketing:   'default',
  HR:          'default',
};

const COLUMNS: ColumnDef<Employee>[] = [
  { field: 'id',         header: 'ID',         type: 'number', width: 60,  frozen: 'left' },
  { field: 'name',       header: 'Name',        type: 'text',   width: 160, frozen: 'left' },
  {
    field: 'department',
    header: 'Department',
    type: 'text',
    width: 140,
    renderCell: (val) => (
      <Badge variant={DEPT_COLOR[String(val)] ?? 'default'}>{String(val)}</Badge>
    ),
  },
  { field: 'role',       header: 'Role',        type: 'text',   width: 170 },
  {
    field: 'salary',
    header: 'Salary',
    type: 'number',
    width: 110,
    aggregate: 'avg',
    renderCell: (val) => (
      <span style={{ fontVariantNumeric: 'tabular-nums' }}>
        {Number(val).toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })}
      </span>
    ),
  },
  { field: 'startDate',  header: 'Start Date',  type: 'text',   width: 110 },
  {
    field: 'active',
    header: 'Active',
    type: 'boolean',
    width: 80,
    renderCell: (val) => (
      <Badge variant={val ? 'success' : 'danger'}>{val ? 'Yes' : 'No'}</Badge>
    ),
  },
];

function DemoGrid() {
  const { showToast } = useToast();
  const { state, dispatch } = useGrid<Employee>({ data: EMPLOYEES, columns: COLUMNS, pageSize: 10 });

  return (
    <Grid
      data={EMPLOYEES}
      columns={COLUMNS}
      state={state}
      onStateChange={dispatch}
      showSearch
      showExport
      showFilterMenu
      showPager
      showFooter
      height={420}
      exportFileName="design7-employees.csv"
      onExportCsv={() => showToast({ message: 'CSV exported!', variant: 'success' })}
      contextMenuItems={[{ key: 'copy', label: 'Copy row' }]}
      onContextMenuAction={(row) =>
        showToast({ message: `Copied: ${row.name}`, variant: 'info' })
      }
    />
  );
}

export default function App() {
  const [dark, setDark] = useState(false);

  return (
    <ToastProvider>
      <div
        data-d7-theme={dark ? 'dark' : 'light'}
        style={{
          minHeight: '100dvh',
          background: 'var(--d7-color-surface)',
          color: 'var(--d7-color-text)',
          fontFamily: 'var(--d7-font-family)',
          padding: '24px',
          boxSizing: 'border-box',
        }}
      >
        {/* Header */}
        <Stack direction="row" align="center" justify="between" style={{ marginBottom: 24 }}>
          <div>
            <h1 style={{ margin: 0, fontSize: 22, fontWeight: 700 }}>Design7 UI — Live Demo</h1>
            <p style={{ margin: '4px 0 0', fontSize: 13, opacity: 0.65 }}>
              <code>@design7/react</code> · <code>@design7/core</code> · <code>@design7/themes</code> · v0.1.0
            </p>
          </div>
          <Button variant="ghost" size="sm" onClick={() => setDark((d) => !d)}>
            {dark ? '☀ Light' : '☾ Dark'}
          </Button>
        </Stack>

        <Alert variant="info" style={{ marginBottom: 20 }}>
          Click column headers to sort · Use the filter icons to filter · Search with the toolbar · Right-click a row for the context menu
        </Alert>

        {/* Grid card */}
        <Card style={{ marginBottom: 32 }}>
          <DemoGrid />
        </Card>

        {/* Component showcase */}
        <h2 style={{ fontSize: 15, fontWeight: 600, margin: '0 0 16px' }}>Component Sampler</h2>
        <Stack direction="row" wrap gap={12} style={{ marginBottom: 16 }}>
          <Button variant="primary" size="sm">Primary</Button>
          <Button variant="secondary" size="sm">Secondary</Button>
          <Button variant="ghost" size="sm">Ghost</Button>
          <Button variant="danger" size="sm">Danger</Button>
        </Stack>
        <Stack direction="row" wrap gap={8} style={{ marginBottom: 20 }}>
          <Badge variant="default">Default</Badge>
          <Badge variant="info">Info</Badge>
          <Badge variant="success">Success</Badge>
          <Badge variant="warning">Warning</Badge>
          <Badge variant="danger">Danger</Badge>
        </Stack>
        <Stack direction="row" wrap gap={12}>
          <Alert variant="success">Build succeeded with zero errors.</Alert>
          <Alert variant="warning">Review changes before merging.</Alert>
          <Alert variant="danger">Deployment failed — check logs.</Alert>
        </Stack>
      </div>
    </ToastProvider>
  );
}
