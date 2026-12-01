import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { EnergyAgentService } from '../../core/services/energy-agent.service';

@Component({
  selector: 'app-control',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule],
  template: `
    <section class="panel">
      <div class="panel__header">
        <div>
          <p class="eyebrow">Control panel</p>
          <h2>Manual override and scenario simulation</h2>
        </div>
      </div>

      <div class="control-grid">
        <article class="card">
          <h3>Dispatch mode</h3>
          <p>Toggle between autonomous balancing and a conservative fallback state.</p>
          <div class="pill-row">
            <button class="btn btn--primary" (click)="setMode('autonomous')">Autonomous</button>
            <button class="btn btn--secondary" (click)="setMode('safe')">Safe mode</button>
          </div>
        </article>

        <article class="card">
          <h3>Scenario simulation</h3>
          <p>Test how the agent responds to changes in solar availability or peak demand.</p>
          <div class="pill-row">
            <button class="btn btn--secondary" (click)="setScenario('solar')">Solar spike</button>
            <button class="btn btn--secondary" (click)="setScenario('peak')">Peak demand</button>
            <button class="btn btn--secondary" (click)="setScenario('fault')">Sensor fault</button>
          </div>
        </article>
      </div>

      <div class="status-box">
        <div><strong>Active mode:</strong> {{ mode() }}</div>
        <div><strong>Scenario:</strong> {{ scenario() }}</div>
      </div>
    </section>
  `,
  styles: [
    `.panel { display:grid; gap:1rem; }`,
    `.panel__header { display:flex; justify-content:space-between; align-items:center; gap:1rem; flex-wrap:wrap; }`,
    `.control-grid { display:grid; grid-template-columns:repeat(2, minmax(0, 1fr)); gap:1rem; }`,
    `.card { background:rgba(15,23,42,0.8); border:1px solid rgba(148,163,184,0.16); border-radius:1rem; padding:1rem; }`,
    `.pill-row { display:flex; gap:.6rem; flex-wrap:wrap; margin-top:.8rem; }`,
    `.btn--secondary { background:rgba(255,255,255,0.08); color:#f8fafc; border:1px solid rgba(255,255,255,0.12); }`,
    `.status-box { background:rgba(2,6,23,0.6); border:1px solid rgba(148,163,184,0.16); border-radius:1rem; padding:1rem; color:#cbd5e1; display:grid; gap:.4rem; }`,
    `@media (max-width: 800px) { .control-grid { grid-template-columns:1fr; } }`,
  ],
})
export class ControlComponent {
  private readonly service = inject(EnergyAgentService);
  readonly mode = signal('autonomous');
  readonly scenario = signal('normal');

  setMode(mode: string): void {
    this.mode.set(mode);
    this.service.runDecision().subscribe();
  }

  setScenario(scenario: string): void {
    this.scenario.set(scenario);
    this.service.runDecision().subscribe();
  }
}
