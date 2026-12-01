import { CommonModule, isPlatformBrowser } from '@angular/common';
import { ChangeDetectionStrategy, Component, OnInit, inject, PLATFORM_ID, signal } from '@angular/core';
import { EnergyAgentService } from '../../core/services/energy-agent.service';
import { EnergyAgentResponse } from '../../core/models/agent-state.model';

@Component({
  selector: 'app-telemetry',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule],
  template: `
    <section class="panel">
      <div class="panel__header">
        <div>
          <p class="eyebrow">Live telemetry</p>
          <h2>Streaming resource indicators</h2>
        </div>
        <button class="btn btn--primary" (click)="refresh()">Refresh state</button>
      </div>

      @if (state(); as current) {
        <div class="telemetry-grid">
          @for (item of current.telemetry; track item.title) {
            <article class="metric-card">
              <div class="metric-card__title">{{ item.title }}</div>
              <div class="metric-card__value">{{ item.value }}</div>
              <div class="metric-card__delta">{{ item.delta }}</div>
            </article>
          }
        </div>
      }
    </section>
  `,
  styles: [
    `.panel { display:grid; gap:1rem; }`,
    `.panel__header { display:flex; justify-content:space-between; align-items:center; gap:1rem; flex-wrap:wrap; }`,
    `.telemetry-grid { display:grid; grid-template-columns:repeat(2, minmax(0, 1fr)); gap:1rem; }`,
    `.metric-card { background:rgba(15,23,42,0.8); border:1px solid rgba(148,163,184,0.16); border-radius:1rem; padding:1rem; }`,
    `.metric-card__title { color:#94a3b8; font-size:0.85rem; text-transform:uppercase; letter-spacing:0.16em; }`,
    `.metric-card__value { font-size:1.45rem; font-weight:700; margin-top:.35rem; color:white; }`,
    `.metric-card__delta { margin-top:.3rem; color:#cbd5e1; }`,
    `@media (max-width: 800px) { .telemetry-grid { grid-template-columns:1fr; } }`,
  ],
})
export class TelemetryComponent implements OnInit {
  private readonly service = inject(EnergyAgentService);
  private readonly platformId = inject(PLATFORM_ID);
  readonly state = signal<EnergyAgentResponse | null>(null);

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.service.getState().subscribe((response) => this.state.set(response));
    } else {
      this.state.set(this.service.getFallbackState());
    }
  }

  refresh(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.service.getState().subscribe((response) => this.state.set(response));
    }
  }
}
