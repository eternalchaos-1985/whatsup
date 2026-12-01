import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-energy-agent',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule],
  template: `
    <div class="min-h-screen bg-slate-950 text-slate-100">
      <header class="border-b border-slate-800 bg-slate-900/80 backdrop-blur">
        <div class="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p class="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-400">AI Grid Operations</p>
            <h1 class="mt-2 text-4xl font-semibold">Smart Grid Energy Management Agent</h1>
            <p class="mt-3 max-w-2xl text-lg text-slate-300">
              An autonomous energy orchestration layer for balancing neighborhood demand, optimizing renewables, and preventing outages.
            </p>
          </div>
          <div class="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200">
            <div class="font-semibold">System status</div>
            <div class="mt-1">Autonomous mode • 94% confidence • 3 active safeguards</div>
          </div>
        </div>
      </header>

      <main class="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-8">
        <section class="grid gap-4 lg:grid-cols-4">
          <article class="rounded-2xl border border-slate-800 bg-slate-900 p-5">
            <div class="text-sm text-slate-400">Peak demand</div>
            <div class="mt-2 text-3xl font-semibold">182 MW</div>
            <div class="mt-2 text-sm text-emerald-400">-8% vs forecast</div>
          </article>
          <article class="rounded-2xl border border-slate-800 bg-slate-900 p-5">
            <div class="text-sm text-slate-400">Solar contribution</div>
            <div class="mt-2 text-3xl font-semibold">64%</div>
            <div class="mt-2 text-sm text-cyan-400">High irradiance window</div>
          </article>
          <article class="rounded-2xl border border-slate-800 bg-slate-900 p-5">
            <div class="text-sm text-slate-400">Battery reserve</div>
            <div class="mt-2 text-3xl font-semibold">78%</div>
            <div class="mt-2 text-sm text-amber-400">Sufficient for evening peak</div>
          </article>
          <article class="rounded-2xl border border-slate-800 bg-slate-900 p-5">
            <div class="text-sm text-slate-400">Grid import</div>
            <div class="mt-2 text-3xl font-semibold">18 MW</div>
            <div class="mt-2 text-sm text-rose-400">Optimized tariff window</div>
          </article>
        </section>

        <section class="grid gap-6 xl:grid-cols-[1.3fr_0.9fr]">
          <article class="rounded-3xl border border-slate-800 bg-slate-900 p-6">
            <div class="flex items-center justify-between">
              <div>
                <h2 class="text-xl font-semibold">Autonomous decision flow</h2>
                <p class="mt-1 text-sm text-slate-400">The agent continuously evaluates forecast, demand, storage, and grid conditions.</p>
              </div>
              <span class="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-sm text-emerald-300">Live</span>
            </div>

            <div class="mt-6 space-y-4">
              <div class="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
                <div class="flex items-start justify-between gap-4">
                  <div>
                    <div class="font-medium">Trigger: evening peak demand</div>
                    <p class="mt-1 text-sm text-slate-400">Demand exceeds threshold while solar output declines.</p>
                  </div>
                  <span class="rounded-full bg-amber-500/15 px-3 py-1 text-xs font-medium text-amber-300">Battery dispatch</span>
                </div>
              </div>
              <div class="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
                <div class="flex items-start justify-between gap-4">
                  <div>
                    <div class="font-medium">Trigger: high irradiance forecast</div>
                    <p class="mt-1 text-sm text-slate-400">Forecast indicates surplus solar generation in the next 90 minutes.</p>
                  </div>
                  <span class="rounded-full bg-cyan-500/15 px-3 py-1 text-xs font-medium text-cyan-300">Solar prioritization</span>
                </div>
              </div>
              <div class="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
                <div class="flex items-start justify-between gap-4">
                  <div>
                    <div class="font-medium">Trigger: tariff peak window</div>
                    <p class="mt-1 text-sm text-slate-400">The billing agent recommends reducing grid imports during expensive hours.</p>
                  </div>
                  <span class="rounded-full bg-violet-500/15 px-3 py-1 text-xs font-medium text-violet-300">Cost-aware shift</span>
                </div>
              </div>
            </div>
          </article>

          <article class="rounded-3xl border border-slate-800 bg-slate-900 p-6">
            <h2 class="text-xl font-semibold">Architecture overview</h2>
            <p class="mt-2 text-sm text-slate-400">LangGraph coordinates forecasting, load balancing, and billing sub-agents across a resilient control plane.</p>

            <div class="mt-6 space-y-3">
              <div class="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
                <div class="font-medium">1. Data ingestion</div>
                <p class="mt-1 text-sm text-slate-400">IoT meters, weather feeds, utility tariffs, and device health signals.</p>
              </div>
              <div class="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
                <div class="font-medium">2. LangGraph orchestration</div>
                <p class="mt-1 text-sm text-slate-400">Forecasting, load balancing, billing, and safety sub-agents collaborate.</p>
              </div>
              <div class="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
                <div class="font-medium">3. Control & audit</div>
                <p class="mt-1 text-sm text-slate-400">Dispatch policies execute safely with human override and full logging.</p>
              </div>
            </div>
          </article>
        </section>

        <section class="grid gap-6 lg:grid-cols-2">
          <article class="rounded-3xl border border-slate-800 bg-slate-900 p-6">
            <h2 class="text-xl font-semibold">Error handling and self-correction</h2>
            <ul class="mt-4 space-y-3 text-sm text-slate-300">
              <li>• Faulty sensor readings are flagged and replaced with trend-based estimates.</li>
              <li>• Weather API failures trigger fallback forecasting from historical baselines.</li>
              <li>• Battery or inverter communication issues activate conservative safe mode.</li>
            </ul>
          </article>

          <article class="rounded-3xl border border-slate-800 bg-slate-900 p-6">
            <h2 class="text-xl font-semibold">Scoring rubric</h2>
            <div class="mt-4 space-y-3 text-sm text-slate-300">
              <div class="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/70 px-3 py-2">
                <span>Autonomy & agency</span>
                <span class="font-semibold text-emerald-400">30%</span>
              </div>
              <div class="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/70 px-3 py-2">
                <span>Tool & API utilisation</span>
                <span class="font-semibold text-emerald-400">25%</span>
              </div>
              <div class="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/70 px-3 py-2">
                <span>Error handling</span>
                <span class="font-semibold text-emerald-400">20%</span>
              </div>
            </div>
          </article>
        </section>
      </main>
    </div>
  `,
})
export class EnergyAgentComponent {}
