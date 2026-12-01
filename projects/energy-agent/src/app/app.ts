import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="page-shell">
      <header class="topbar">
        <div>
          <p class="eyebrow">AI-powered grid operations</p>
          <h1>Smart Grid Energy Management Agent</h1>
        </div>
        <nav class="nav-links">
          <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">Dashboard</a>
          <a routerLink="/telemetry" routerLinkActive="active">Telemetry</a>
          <a routerLink="/workflow" routerLinkActive="active">Workflow</a>
          <a routerLink="/control" routerLinkActive="active">Control</a>
        </nav>
      </header>

      <main class="content">
        <router-outlet />
      </main>
    </div>
  `,
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('energy-agent');
}
