import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/dashboard/dashboard.component').then((m) => m.DashboardComponent),
  },
  {
    path: 'telemetry',
    loadComponent: () => import('./features/telemetry/telemetry.component').then((m) => m.TelemetryComponent),
  },
  {
    path: 'workflow',
    loadComponent: () => import('./features/workflow/workflow.component').then((m) => m.WorkflowComponent),
  },
  {
    path: 'control',
    loadComponent: () => import('./features/control/control.component').then((m) => m.ControlComponent),
  },
  {
    path: '**',
    redirectTo: '',
  },
];
