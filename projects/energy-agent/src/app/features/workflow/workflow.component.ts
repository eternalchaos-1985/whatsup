import { CommonModule, isPlatformBrowser } from '@angular/common';
import { ChangeDetectionStrategy, Component, OnInit, inject, PLATFORM_ID, signal } from '@angular/core';
import { EnergyAgentService } from '../../core/services/energy-agent.service';
import { EnergyAgentResponse } from '../../core/models/agent-state.model';

@Component({
  selector: 'app-workflow',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule],
  template: `
    <section class="panel">
      <div class="panel__header">
        <div>
          <p class="eyebrow">Workflow view</p>
          <h2>Agent reasoning and execution path</h2>
        </div>
      </div>

      @if (state(); as current) {
        <div class="workflow-card">
          <h3>{{ current.workflow.title }}</h3>
          <p>{{ current.workflow.description }}</p>
          <div class="workflow-diagram">
            @for (step of current.workflow.steps; track step.title; let i = $index) {
              <article class="step-item">
                <div class="step-index">0{{ i + 1 }}</div>
                <div>
                  <div class="step-item__title">{{ step.title }}</div>
                  <div class="step-item__detail">{{ step.detail }}</div>
                </div>
              </article>
            }
          </div>
        </div>

        <div class="decision-list">
          @for (decision of current.decisions; track decision.id) {
            <article class="decision-item">
              <div class="decision-item__row">
                <strong>{{ decision.step }}</strong>
                <span>{{ decision.confidence }}%</span>
              </div>
              <div class="decision-item__detail">{{ decision.detail }}</div>
              <div class="decision-item__meta">{{ decision.status }} · {{ decision.timestamp }}</div>
            </article>
          }
        </div>
      }
    </section>
  `,
  styles: [
    `.panel { display:grid; gap:1rem; }`,
    `.panel__header { display:flex; justify-content:space-between; align-items:center; gap:1rem; flex-wrap:wrap; }`,
    `.workflow-card, .decision-item { background:rgba(15,23,42,0.8); border:1px solid rgba(148,163,184,0.16); border-radius:1rem; padding:1rem; }`,
    `.workflow-card h3 { margin:0 0 .4rem; color:white; }`,
    `.workflow-card p { color:#cbd5e1; margin:0; }`,
    `.workflow-diagram { display:grid; gap:.7rem; margin-top:1rem; }`,
    `.step-item { display:flex; gap:.8rem; align-items:flex-start; background:rgba(2,6,23,0.58); padding:.8rem; border-radius:.9rem; }`,
    `.step-index { min-width:2.3rem; height:2.3rem; border-radius:999px; display:grid; place-items:center; background:linear-gradient(135deg, #34d399, #0ea5e9); color:white; font-weight:700; }`,
    `.step-item__title { color:#f8fafc; font-weight:600; }`,
    `.step-item__detail { color:#cbd5e1; margin-top:.2rem; }`,
    `.decision-list { display:grid; gap:.75rem; }`,
    `.decision-item__row { display:flex; justify-content:space-between; gap:1rem; color:#f8fafc; }`,
    `.decision-item__detail { margin-top:.35rem; color:#cbd5e1; }`,
    `.decision-item__meta { margin-top:.35rem; color:#94a3b8; font-size:.9rem; text-transform:capitalize; }`,
  ],
})
export class WorkflowComponent implements OnInit {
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
}
