import { CommonModule, isPlatformBrowser } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { ChangeDetectionStrategy, Component, inject, OnInit, PLATFORM_ID, signal } from '@angular/core';
import { EnergyAgentService } from '../../core/services/energy-agent.service';
import { EnergyAgentResponse } from '../../core/models/agent-state.model';

@Component({
  selector: 'app-dashboard',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, HttpClientModule],
  template: `
    <section class="panel">
      <div class="panel__header">
        <div>
          <p class="eyebrow">Operations center</p>
          <h2>Neighborhood energy dashboard</h2>
        </div>
        <button class="btn btn--primary" (click)="runDecision()">Run agent decision</button>
      </div>

      @if (state(); as current) {
        <div class="hero-grid">
          <article class="card card--highlight">
            <div class="card__label">System status</div>
            <div class="card__value">{{ current.systemStatus }}</div>
            <div class="card__meta">{{ current.confidence }}% confidence · {{ current.activeSafeguards }} safeguards</div>
            <div class="progress-row">
              <div class="progress-bar"><span [style.width.%]="current.confidence"></span></div>
            </div>
          </article>

          <article class="card">
            <div class="card__label">Demand</div>
            <div class="card__value">{{ current.demandMw }} MW</div>
            <div class="card__meta">Peak balancing active</div>
          </article>

          <article class="card">
            <div class="card__label">Solar share</div>
            <div class="card__value">{{ current.solarSharePercent }}%</div>
            <div class="card__meta">Renewables prioritized</div>
          </article>

          <article class="card">
            <div class="card__label">Battery reserve</div>
            <div class="card__value">{{ current.batteryReservePercent }}%</div>
            <div class="card__meta">Reserve threshold: 60%</div>
          </article>
        </div>

        <div class="telemetry-grid">
          @for (item of current.telemetry; track item.title) {
            <article class="card telemetry-card">
              <div class="card__label">{{ item.title }}</div>
              <div class="card__value">{{ item.value }}</div>
              <div class="card__meta">{{ item.delta }}</div>
            </article>
          }
        </div>
      }
    </section>
  `,
  styles: [
    `.panel { display:grid; gap:1.2rem; }`,
    `.panel__header { display:flex; justify-content:space-between; align-items:center; gap:1rem; flex-wrap:wrap; }`,
    `.hero-grid { display:grid; grid-template-columns:repeat(4, minmax(0, 1fr)); gap:1rem; }`,
    `.telemetry-grid { display:grid; grid-template-columns:repeat(2, minmax(0, 1fr)); gap:1rem; margin-top:0.5rem; }`,
    `.card { background:rgba(15,23,42,0.8); border:1px solid rgba(148,163,184,0.16); border-radius:1rem; padding:1rem; }`,
    `.card--highlight { background:linear-gradient(135deg, rgba(52,211,153,0.16), rgba(14,165,233,0.12)); }`,
    `.card__label { color:#94a3b8; font-size:0.85rem; text-transform:uppercase; letter-spacing:0.16em; }`,
    `.card__value { font-size:1.5rem; font-weight:700; margin-top:.35rem; color:white; }`,
    `.card__meta { margin-top:.35rem; color:#cbd5e1; font-size:0.93rem; }`,
    `.progress-row { margin-top:.8rem; }`,
    `.progress-bar { width:100%; height:0.5rem; border-radius:999px; background:rgba(148,163,184,0.2); overflow:hidden; }`,
    `.progress-bar span { display:block; height:100%; border-radius:999px; background:linear-gradient(135deg, #34d399, #0ea5e9); }`,
    `@media (max-width: 900px) { .hero-grid, .telemetry-grid { grid-template-columns:1fr; } }`,
  ],
})
export class DashboardComponent implements OnInit {
  readonly state = signal<EnergyAgentResponse | null>(null);
  private readonly service = inject(EnergyAgentService);
  private readonly platformId = inject(PLATFORM_ID);

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.service.getState().subscribe((response) => this.state.set(response));
    } else {
      this.state.set(this.service.getFallbackState());
    }
  }

  runDecision(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.service.runDecision().subscribe((response) => this.state.set(response));
    }
  }
}
