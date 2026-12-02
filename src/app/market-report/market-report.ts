import { ChangeDetectionStrategy, Component, computed, input, output, signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';

interface CostBenchmark {
  label: string;
  min: number;
  max: number;
}

interface CompetitorProfile {
  name: string;
  score: string;
  reviews: number;
  services: string;
  tags: string[];
  type: 'specialist' | 'general';
  source: string;
  url: string;
  isUs?: boolean;
}

interface RiskCase {
  entity: string;
  risk: string;
  severity: 'severe' | 'high' | 'moderate';
  failures: string[];
  notes: string;
  source: string;
  ourFix: string;
  url: string;
}

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-market-report',
  imports: [MatIconModule],
  template: `
    <div [class]="darkMode() ? 'bg-stone-950 text-stone-100 transition-colors duration-300' : 'bg-stone-50 text-stone-900 transition-colors duration-300'">
      <!-- Header Banner -->
      <header id="competitors-top" class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-8 text-center">
        <div class="inline-flex items-center gap-2 px-3.5 py-1.5 bg-amber-100 text-amber-900 rounded-full text-xs font-bold uppercase tracking-widest mb-4 border border-amber-200 shadow-sm">
          <span>Verified Rochester Market Analysis</span>
          <span>&bull;</span>
          <span class="text-amber-800">Est. 1991 (35+ Years)</span>
        </div>
        <h1 [class]="darkMode() ? 'text-4xl md:text-5xl lg:text-6xl text-white mb-5 leading-tight font-bold font-serif' : 'text-4xl md:text-5xl lg:text-6xl text-stone-900 mb-5 leading-tight font-bold font-serif'">
          Rochester Masonry Market Breakdown: <br />
          <span [class]="darkMode() ? 'text-amber-400 italic font-serif' : 'text-amber-700 italic font-serif'">Clark &amp; Wolcott vs. Competitors</span>
        </h1>
        <p [class]="darkMode() ? 'text-base md:text-lg text-stone-300 max-w-3xl mx-auto leading-relaxed' : 'text-base md:text-lg text-stone-600 max-w-3xl mx-auto leading-relaxed'">
          As Rochester&rsquo;s trusted historic restoration and masonry leaders for over 35 years under master mason <strong>Jeff Clark</strong>, we believe in 100% market transparency. Compare our proven standards directly against local competitors, public Monroe County filings, NYS Attorney General records, and regional trade benchmarks.
        </p>

        <!-- Quick Callout Banner -->
        <div class="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto text-left">
          <div [class]="darkMode() ? 'p-4 bg-stone-900 rounded-xl border border-stone-800 shadow-sm flex items-start gap-3' : 'p-4 bg-white rounded-xl border border-stone-200 shadow-sm flex items-start gap-3'">
            <div class="w-8 h-8 rounded-full bg-amber-100 text-amber-800 flex items-center justify-center font-bold shrink-0 text-xs">35+</div>
            <div>
              <div [class]="darkMode() ? 'text-xs font-bold text-white' : 'text-xs font-bold text-stone-900'">Years in Rochester</div>
              <div [class]="darkMode() ? 'text-[11px] text-stone-400' : 'text-[11px] text-stone-500'">Established 1991</div>
            </div>
          </div>
          <div [class]="darkMode() ? 'p-4 bg-stone-900 rounded-xl border border-stone-800 shadow-sm flex items-start gap-3' : 'p-4 bg-white rounded-xl border border-stone-200 shadow-sm flex items-start gap-3'">
            <div class="w-8 h-8 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold shrink-0 text-xs">100%</div>
            <div>
              <div [class]="darkMode() ? 'text-xs font-bold text-white' : 'text-xs font-bold text-stone-900'">Lime Mortar Match</div>
              <div [class]="darkMode() ? 'text-[11px] text-stone-400' : 'text-[11px] text-stone-500'">Historic Protection</div>
            </div>
          </div>
          <div [class]="darkMode() ? 'p-4 bg-stone-900 rounded-xl border border-stone-800 shadow-sm flex items-start gap-3' : 'p-4 bg-white rounded-xl border border-stone-200 shadow-sm flex items-start gap-3'">
            <div class="w-8 h-8 rounded-full bg-blue-100 text-blue-800 flex items-center justify-center font-bold shrink-0 text-xs">42&quot;+</div>
            <div>
              <div [class]="darkMode() ? 'text-xs font-bold text-white' : 'text-xs font-bold text-stone-900'">Frost Line Depth</div>
              <div [class]="darkMode() ? 'text-[11px] text-stone-400' : 'text-[11px] text-stone-500'">Monroe Code Compliant</div>
            </div>
          </div>
          <div [class]="darkMode() ? 'p-4 bg-stone-900 rounded-xl border border-stone-800 shadow-sm flex items-start gap-3' : 'p-4 bg-white rounded-xl border border-stone-200 shadow-sm flex items-start gap-3'">
            <div class="w-8 h-8 rounded-full bg-amber-100 text-amber-800 flex items-center justify-center font-bold shrink-0 text-xs">$2M</div>
            <div>
              <div [class]="darkMode() ? 'text-xs font-bold text-white' : 'text-xs font-bold text-stone-900'">Insured &amp; Comp</div>
              <div [class]="darkMode() ? 'text-[11px] text-stone-400' : 'text-[11px] text-stone-500'">Full Homeowner Shield</div>
            </div>
          </div>
        </div>
      </header>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <!-- SECTION: US VS COMPETITORS SIDE-BY-SIDE -->
        <section id="comparison" class="mb-20 scroll-mt-36">
          <div class="mb-8 text-center max-w-3xl mx-auto">
            <div [class]="darkMode() ? 'text-xs font-bold text-amber-400 uppercase tracking-widest mb-1' : 'text-xs font-bold text-amber-700 uppercase tracking-widest mb-1'">
              Detailed Side-by-Side Breakdown
            </div>
            <h2 [class]="darkMode() ? 'text-3xl md:text-4xl text-white mb-3 font-serif font-bold' : 'text-3xl md:text-4xl text-stone-900 mb-3 font-serif font-bold'">
              Clark &amp; Wolcott vs. Standard Rochester Competitors
            </h2>
            <p [class]="darkMode() ? 'text-stone-300 text-sm leading-relaxed' : 'text-stone-600 text-sm leading-relaxed'">
              Why Monroe County property owners choose Clark &amp; Wolcott for historic landmarks, custom residential stone, patios, and remodeling over typical contractors.
            </p>
          </div>

          <div [class]="darkMode() ? 'bg-stone-900 rounded-2xl shadow-md border border-stone-800 overflow-hidden' : 'bg-white rounded-2xl shadow-md border border-stone-200 overflow-hidden'">
            <div class="overflow-x-auto">
              <table class="w-full text-left border-collapse">
                <thead>
                  <tr class="bg-stone-900 text-white text-xs uppercase tracking-wider">
                    <th class="w-1/4 p-4 sm:p-5">Feature / Standard</th>
                    <th class="w-5/12 p-4 sm:p-5 bg-amber-950/80 text-amber-300 border-x border-amber-800/50">
                      <div class="flex items-center gap-2">
                        <span class="w-6 h-6 rounded bg-amber-600 text-white flex items-center justify-center font-serif text-xs">CW</span>
                        <span class="font-bold text-sm text-white">Clark &amp; Wolcott Masonry (US)</span>
                      </div>
                    </th>
                    <th class="w-1/3 p-4 sm:p-5 text-stone-300">Typical Rochester Competitors</th>
                  </tr>
                </thead>
                <tbody [class]="darkMode() ? 'divide-y divide-stone-800 text-sm' : 'divide-y divide-stone-200 text-sm'">
                  <tr [class]="darkMode() ? 'hover:bg-stone-800/50 transition' : 'hover:bg-stone-50/80 transition'">
                    <td [class]="darkMode() ? 'p-4 sm:p-5 font-bold text-white bg-stone-950/60' : 'p-4 sm:p-5 font-bold text-stone-900 bg-stone-50'">
                      Experience &amp; History
                    </td>
                    <td [class]="darkMode() ? 'p-4 sm:p-5 bg-amber-950/20 border-x border-amber-800/40 font-medium text-stone-100' : 'p-4 sm:p-5 bg-amber-50/60 border-x border-amber-200/60 font-medium text-stone-900'">
                      <span [class]="darkMode() ? 'inline-flex items-center gap-1.5 text-emerald-400 font-bold mb-1' : 'inline-flex items-center gap-1.5 text-emerald-800 font-bold mb-1'">
                        <mat-icon style="font-size: 16px; width: 16px; height: 16px;">check_circle</mat-icon>
                        35+ Years (Established 1991)
                      </span>
                      <p [class]="darkMode() ? 'text-xs text-stone-300' : 'text-xs text-stone-600'">Over three decades of specialized historic restoration &amp; residential construction across Upstate NY.</p>
                    </td>
                    <td [class]="darkMode() ? 'p-4 sm:p-5 text-stone-300' : 'p-4 sm:p-5 text-stone-600'">
                      <span [class]="darkMode() ? 'inline-flex items-center gap-1.5 text-red-400 font-bold mb-1' : 'inline-flex items-center gap-1.5 text-red-700 font-bold mb-1'">
                        <mat-icon style="font-size: 16px; width: 16px; height: 16px;">cancel</mat-icon>
                        Average 1&ndash;5 Years
                      </span>
                      <p [class]="darkMode() ? 'text-xs text-stone-400' : 'text-xs text-stone-500'">High turnover contractors or generalists without dedicated historic masonry training.</p>
                    </td>
                  </tr>

                  <tr [class]="darkMode() ? 'hover:bg-stone-800/50 transition' : 'hover:bg-stone-50/80 transition'">
                    <td [class]="darkMode() ? 'p-4 sm:p-5 font-bold text-white bg-stone-950/60' : 'p-4 sm:p-5 font-bold text-stone-900 bg-stone-50'">
                      Mortar Matching &amp; Historic Preservation
                    </td>
                    <td [class]="darkMode() ? 'p-4 sm:p-5 bg-amber-950/20 border-x border-amber-800/40 font-medium text-stone-100' : 'p-4 sm:p-5 bg-amber-50/60 border-x border-amber-200/60 font-medium text-stone-900'">
                      <span [class]="darkMode() ? 'inline-flex items-center gap-1.5 text-emerald-400 font-bold mb-1' : 'inline-flex items-center gap-1.5 text-emerald-800 font-bold mb-1'">
                        <mat-icon style="font-size: 16px; width: 16px; height: 16px;">check_circle</mat-icon>
                        Custom Lime Mortar Analysis
                      </span>
                      <p [class]="darkMode() ? 'text-xs text-stone-300' : 'text-xs text-stone-600'">Tests original aggregate composition; uses vapor-permeable lime mortar to protect soft historic brick from spalling.</p>
                    </td>
                    <td [class]="darkMode() ? 'p-4 sm:p-5 text-stone-300' : 'p-4 sm:p-5 text-stone-600'">
                      <span [class]="darkMode() ? 'inline-flex items-center gap-1.5 text-red-400 font-bold mb-1' : 'inline-flex items-center gap-1.5 text-red-700 font-bold mb-1'">
                        <mat-icon style="font-size: 16px; width: 16px; height: 16px;">cancel</mat-icon>
                        Off-the-Shelf Portland Cement
                      </span>
                      <p [class]="darkMode() ? 'text-xs text-stone-400' : 'text-xs text-stone-500'">Premixed hard cement traps moisture in old walls, cracking historic bricks in freeze-thaw cycles.</p>
                    </td>
                  </tr>

                  <tr [class]="darkMode() ? 'hover:bg-stone-800/50 transition' : 'hover:bg-stone-50/80 transition'">
                    <td [class]="darkMode() ? 'p-4 sm:p-5 font-bold text-white bg-stone-950/60' : 'p-4 sm:p-5 font-bold text-stone-900 bg-stone-50'">
                      Excavation &amp; Sub-Base Prep
                    </td>
                    <td [class]="darkMode() ? 'p-4 sm:p-5 bg-amber-950/20 border-x border-amber-800/40 font-medium text-stone-100' : 'p-4 sm:p-5 bg-amber-50/60 border-x border-amber-200/60 font-medium text-stone-900'">
                      <span [class]="darkMode() ? 'inline-flex items-center gap-1.5 text-emerald-400 font-bold mb-1' : 'inline-flex items-center gap-1.5 text-emerald-800 font-bold mb-1'">
                        <mat-icon style="font-size: 16px; width: 16px; height: 16px;">check_circle</mat-icon>
                        6&ndash;8&quot; Compaction / 42&quot;+ Footers
                      </span>
                      <p [class]="darkMode() ? 'text-xs text-stone-300' : 'text-xs text-stone-600'">Full NYS DOT Item 4 base, heavy plate compaction, and 42&quot;+ frost line footers in Monroe County.</p>
                    </td>
                    <td [class]="darkMode() ? 'p-4 sm:p-5 text-stone-300' : 'p-4 sm:p-5 text-stone-600'">
                      <span [class]="darkMode() ? 'inline-flex items-center gap-1.5 text-red-400 font-bold mb-1' : 'inline-flex items-center gap-1.5 text-red-700 font-bold mb-1'">
                        <mat-icon style="font-size: 16px; width: 16px; height: 16px;">cancel</mat-icon>
                        Shallow 2&ndash;4&quot; Base over Clay
                      </span>
                      <p [class]="darkMode() ? 'text-xs text-stone-400' : 'text-xs text-stone-500'">Skips excavation depth to quote low; leads to severe patio shifting and wall buckling after 1 winter.</p>
                    </td>
                  </tr>

                  <tr [class]="darkMode() ? 'hover:bg-stone-800/50 transition' : 'hover:bg-stone-50/80 transition'">
                    <td [class]="darkMode() ? 'p-4 sm:p-5 font-bold text-white bg-stone-950/60' : 'p-4 sm:p-5 font-bold text-stone-900 bg-stone-50'">
                      Deposit &amp; Financial Policy
                    </td>
                    <td [class]="darkMode() ? 'p-4 sm:p-5 bg-amber-950/20 border-x border-amber-800/40 font-medium text-stone-100' : 'p-4 sm:p-5 bg-amber-50/60 border-x border-amber-200/60 font-medium text-stone-900'">
                      <span [class]="darkMode() ? 'inline-flex items-center gap-1.5 text-emerald-400 font-bold mb-1' : 'inline-flex items-center gap-1.5 text-emerald-800 font-bold mb-1'">
                        <mat-icon style="font-size: 16px; width: 16px; height: 16px;">check_circle</mat-icon>
                        10&ndash;15% Deposit / Material Tied
                      </span>
                      <p [class]="darkMode() ? 'text-xs text-stone-300' : 'text-xs text-stone-600'">Protected financial schedule tied strictly to material delivery and milestone customer approvals.</p>
                    </td>
                    <td [class]="darkMode() ? 'p-4 sm:p-5 text-stone-300' : 'p-4 sm:p-5 text-stone-600'">
                      <span [class]="darkMode() ? 'inline-flex items-center gap-1.5 text-red-400 font-bold mb-1' : 'inline-flex items-center gap-1.5 text-red-700 font-bold mb-1'">
                        <mat-icon style="font-size: 16px; width: 16px; height: 16px;">cancel</mat-icon>
                        30%&ndash;50% Upfront Cash Demand
                      </span>
                      <p [class]="darkMode() ? 'text-xs text-stone-400' : 'text-xs text-stone-500'">Demands massive upfront cash deposits; high risk of project delays or mid-project abandonment.</p>
                    </td>
                  </tr>

                  <tr [class]="darkMode() ? 'hover:bg-stone-800/50 transition' : 'hover:bg-stone-50/80 transition'">
                    <td [class]="darkMode() ? 'p-4 sm:p-5 font-bold text-white bg-stone-950/60' : 'p-4 sm:p-5 font-bold text-stone-900 bg-stone-50'">
                      Insurance &amp; Workers&rsquo; Comp
                    </td>
                    <td [class]="darkMode() ? 'p-4 sm:p-5 bg-amber-950/20 border-x border-amber-800/40 font-medium text-stone-100' : 'p-4 sm:p-5 bg-amber-50/60 border-x border-amber-200/60 font-medium text-stone-900'">
                      <span [class]="darkMode() ? 'inline-flex items-center gap-1.5 text-emerald-400 font-bold mb-1' : 'inline-flex items-center gap-1.5 text-emerald-800 font-bold mb-1'">
                        <mat-icon style="font-size: 16px; width: 16px; height: 16px;">check_circle</mat-icon>
                        $2M General Liability + Workers&rsquo; Comp
                      </span>
                      <p [class]="darkMode() ? 'text-xs text-stone-300' : 'text-xs text-stone-600'">Active policies with certificate sent directly from insurance carrier prior to work commencing.</p>
                    </td>
                    <td [class]="darkMode() ? 'p-4 sm:p-5 text-stone-300' : 'p-4 sm:p-5 text-stone-600'">
                      <span [class]="darkMode() ? 'inline-flex items-center gap-1.5 text-red-400 font-bold mb-1' : 'inline-flex items-center gap-1.5 text-red-700 font-bold mb-1'">
                        <mat-icon style="font-size: 16px; width: 16px; height: 16px;">cancel</mat-icon>
                        Lapsed or Missing Policies
                      </span>
                      <p [class]="darkMode() ? 'text-xs text-stone-400' : 'text-xs text-stone-500'">Uninsured workers place property damage and injury liability directly onto the homeowner.</p>
                    </td>
                  </tr>

                  <tr [class]="darkMode() ? 'hover:bg-stone-800/50 transition' : 'hover:bg-stone-50/80 transition'">
                    <td [class]="darkMode() ? 'p-4 sm:p-5 font-bold text-white bg-stone-950/60' : 'p-4 sm:p-5 font-bold text-stone-900 bg-stone-50'">
                      Owner Oversight &amp; Lead Mason
                    </td>
                    <td [class]="darkMode() ? 'p-4 sm:p-5 bg-amber-950/20 border-x border-amber-800/40 font-medium text-stone-100' : 'p-4 sm:p-5 bg-amber-50/60 border-x border-amber-200/60 font-medium text-stone-900'">
                      <span [class]="darkMode() ? 'inline-flex items-center gap-1.5 text-emerald-400 font-bold mb-1' : 'inline-flex items-center gap-1.5 text-emerald-800 font-bold mb-1'">
                        <mat-icon style="font-size: 16px; width: 16px; height: 16px;">check_circle</mat-icon>
                        Jeff Clark Lead Supervision
                      </span>
                      <p [class]="darkMode() ? 'text-xs text-stone-300' : 'text-xs text-stone-600'">Direct master mason oversight on every job site ensures meticulous execution and craftsmanship.</p>
                    </td>
                    <td [class]="darkMode() ? 'p-4 sm:p-5 text-stone-300' : 'p-4 sm:p-5 text-stone-600'">
                      <span [class]="darkMode() ? 'inline-flex items-center gap-1.5 text-red-400 font-bold mb-1' : 'inline-flex items-center gap-1.5 text-red-700 font-bold mb-1'">
                        <mat-icon style="font-size: 16px; width: 16px; height: 16px;">cancel</mat-icon>
                        Subcontracted Day Labor
                      </span>
                      <p [class]="darkMode() ? 'text-xs text-stone-400' : 'text-xs text-stone-500'">Unsupervised crews with varying skill levels; sales rep disappears after signing.</p>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <!-- SECTION: PRICING BENCHMARKS -->
        <section id="pricing" class="mb-20 scroll-mt-36">
          <div class="mb-8">
            <div class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-widest mb-1">
              <span [class]="darkMode() ? 'text-amber-400' : 'text-amber-700'">Market Pricing Data</span>
              <span class="text-stone-500">&bull;</span>
              <span [class]="darkMode() ? 'text-stone-400' : 'text-stone-500'">Source: Monroe County Contractor Quotes &amp; RSMeans 2024</span>
            </div>
            <h2 [class]="darkMode() ? 'text-3xl text-white mb-3 font-serif font-bold' : 'text-3xl text-stone-900 mb-3 font-serif font-bold'">
              Regional Price Benchmarks vs. Competitor Lowballs
            </h2>
            <p [class]="darkMode() ? 'text-stone-300 leading-relaxed max-w-4xl' : 'text-stone-600 leading-relaxed max-w-4xl'">
              Beware of quotes significantly below these regional averages per square foot. Competitors cutting prices by 30&ndash;40% typically skip frost-line excavation depth (42&quot;+ in Monroe County) or omit essential aggregate base material.
            </p>
          </div>

          <div [class]="darkMode() ? 'bg-stone-900/90 rounded-2xl p-6 shadow-sm border border-stone-800' : 'bg-white/90 rounded-2xl p-6 shadow-sm border border-stone-200'">
            <!-- Interactive Horizontal Cost Benchmark Chart -->
            <div class="max-w-4xl mx-auto">
              <div class="flex items-center justify-between mb-4">
                <span [class]="darkMode() ? 'text-xs font-bold uppercase tracking-wider text-stone-400' : 'text-xs font-bold uppercase tracking-wider text-stone-500'">
                  USD per Unit Area ($ / sq. ft.)
                </span>
                <div class="flex items-center gap-4 text-xs">
                  <span class="flex items-center gap-1.5">
                    <span class="w-3 h-3 rounded bg-amber-400 inline-block"></span>
                    <span [class]="darkMode() ? 'text-stone-300' : 'text-stone-700'">Low / Basic Benchmark</span>
                  </span>
                  <span class="flex items-center gap-1.5">
                    <span class="w-3 h-3 rounded bg-stone-600 inline-block"></span>
                    <span [class]="darkMode() ? 'text-stone-300' : 'text-stone-700'">High / Custom Benchmark</span>
                  </span>
                </div>
              </div>

              <div class="space-y-4">
                @for (row of costData; track row.label; let idx = $index) {
                  <div
                    (mouseenter)="hoveredCostIndex.set(idx)"
                    (mouseleave)="hoveredCostIndex.set(null)"
                    [class]="hoveredCostIndex() === idx
                      ? (darkMode() ? 'p-3 rounded-xl bg-stone-800/80 transition-colors' : 'p-3 rounded-xl bg-stone-100 transition-colors')
                      : 'p-3 rounded-xl transition-colors'"
                  >
                    <div class="flex justify-between items-center text-xs font-semibold mb-1.5">
                      <span [class]="darkMode() ? 'text-stone-200' : 'text-stone-800'">{{ row.label }}</span>
                      <span [class]="darkMode() ? 'text-amber-400 font-bold' : 'text-amber-800 font-bold'">
                        \${{ row.min }} &ndash; \${{ row.max }} / sq.ft.
                      </span>
                    </div>
                    <div class="space-y-1.5">
                      <div class="flex items-center gap-2">
                        <div class="flex-1 h-3 rounded-full bg-stone-200/20 overflow-hidden">
                          <div
                            class="h-full rounded-full bg-amber-400 transition-all duration-500"
                            [style.width.%]="(row.min / 70) * 100"
                          ></div>
                        </div>
                        <span [class]="darkMode() ? 'text-[11px] w-10 text-right text-stone-400' : 'text-[11px] w-10 text-right text-stone-600'">\${{ row.min }}</span>
                      </div>
                      <div class="flex items-center gap-2">
                        <div class="flex-1 h-3 rounded-full bg-stone-200/20 overflow-hidden">
                          <div
                            [class]="darkMode() ? 'h-full rounded-full bg-stone-500 transition-all duration-500' : 'h-full rounded-full bg-stone-700 transition-all duration-500'"
                            [style.width.%]="(row.max / 70) * 100"
                          ></div>
                        </div>
                        <span [class]="darkMode() ? 'text-[11px] w-10 text-right text-stone-300 font-semibold' : 'text-[11px] w-10 text-right text-stone-800 font-semibold'">\${{ row.max }}</span>
                      </div>
                    </div>
                  </div>
                }
              </div>

              <!-- Scale Axis Labels -->
              <div [class]="darkMode() ? 'mt-4 pt-2 border-t border-stone-800 flex justify-between text-[11px] text-stone-500 pr-12' : 'mt-4 pt-2 border-t border-stone-200 flex justify-between text-[11px] text-stone-500 pr-12'">
                <span>$0</span>
                <span>$18</span>
                <span>$35</span>
                <span>$52</span>
                <span>$70 / sq.ft.</span>
              </div>
            </div>

            <div class="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
              <div [class]="darkMode() ? 'p-4 bg-stone-950 rounded-lg border border-stone-800' : 'p-4 bg-stone-50 rounded-lg border border-stone-200'">
                <span [class]="darkMode() ? 'block font-bold text-white mb-1' : 'block font-bold text-stone-800 mb-1'">Standard Flatwork</span>
                <p [class]="darkMode() ? 'text-stone-400 text-xs' : 'text-stone-500 text-xs'">Labor: $15&ndash;$24/sq.ft. Low quotes often omit proper 6&ndash;8&quot; aggregate compaction.</p>
                <span class="inline-block mt-2 text-[10px] text-amber-800 bg-amber-50 px-2 py-0.5 rounded border border-amber-200 font-semibold">Source: NYS DOT Material Specs</span>
              </div>
              <div [class]="darkMode() ? 'p-4 bg-stone-950 rounded-lg border border-stone-800' : 'p-4 bg-stone-50 rounded-lg border border-stone-200'">
                <span [class]="darkMode() ? 'block font-bold text-white mb-1' : 'block font-bold text-stone-800 mb-1'">Structural Retaining Walls</span>
                <p [class]="darkMode() ? 'text-stone-400 text-xs' : 'text-stone-500 text-xs'">Requires 42&quot;+ footers. Competitors cutting corners on depth cause spring wall movement.</p>
                <span class="inline-block mt-2 text-[10px] text-amber-800 bg-amber-50 px-2 py-0.5 rounded border border-amber-200 font-semibold">Source: Monroe Bldg Dept Codes</span>
              </div>
              <div [class]="darkMode() ? 'p-4 bg-stone-950 rounded-lg border border-stone-800' : 'p-4 bg-stone-50 rounded-lg border border-stone-200'">
                <span [class]="darkMode() ? 'block font-bold text-white mb-1' : 'block font-bold text-stone-800 mb-1'">Permit Guidelines</span>
                <p [class]="darkMode() ? 'text-stone-400 text-xs' : 'text-stone-500 text-xs'">Brighton, Webster, &amp; Pittsford enforce strict permits for walls over 3 ft.</p>
                <span class="inline-block mt-2 text-[10px] text-amber-800 bg-amber-50 px-2 py-0.5 rounded border border-amber-200 font-semibold">Source: Town Code Enforcement</span>
              </div>
            </div>
          </div>
        </section>

        <!-- SECTION: COMPETITOR FIELD -->
        <section id="leaders" class="mb-20 scroll-mt-36">
          <div class="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div class="max-w-2xl">
              <div [class]="darkMode() ? 'text-xs font-bold text-amber-400 uppercase tracking-widest mb-1' : 'text-xs font-bold text-amber-700 uppercase tracking-widest mb-1'">
                Competitor Directory &amp; Verification
              </div>
              <h2 [class]="darkMode() ? 'text-3xl text-white mb-3 font-serif font-bold' : 'text-3xl text-stone-900 mb-3 font-serif font-bold'">
                Rochester Contractor Landscape
              </h2>
              <p [class]="darkMode() ? 'text-stone-300 leading-relaxed' : 'text-stone-600 leading-relaxed'">
                Here is how our active competitors rate in public registries. We regularly monitor competitor ratings, certifications, and service offerings to ensure our standards remain superior.
              </p>
            </div>
            <div [class]="darkMode() ? 'flex items-center space-x-2 text-sm bg-stone-900 p-1 rounded-lg border border-stone-800' : 'flex items-center space-x-2 text-sm bg-stone-200/70 p-1 rounded-lg'">
              <button
                type="button"
                (click)="contractorFilter.set('all')"
                [class]="contractorFilter() === 'all'
                  ? (darkMode() ? 'px-4 py-1.5 rounded-md bg-amber-600 text-white font-semibold transition' : 'px-4 py-1.5 rounded-md bg-white text-stone-900 shadow-xs font-semibold transition')
                  : (darkMode() ? 'px-4 py-1.5 rounded-md text-stone-300 hover:text-white font-semibold transition' : 'px-4 py-1.5 rounded-md text-stone-700 hover:bg-white font-semibold transition')"
              >
                All Competitors
              </button>
              <button
                type="button"
                (click)="contractorFilter.set('specialist')"
                [class]="contractorFilter() === 'specialist'
                  ? (darkMode() ? 'px-4 py-1.5 rounded-md bg-amber-600 text-white font-semibold transition' : 'px-4 py-1.5 rounded-md bg-white text-stone-900 shadow-xs font-semibold transition')
                  : (darkMode() ? 'px-4 py-1.5 rounded-md text-stone-300 hover:text-white font-semibold transition' : 'px-4 py-1.5 rounded-md text-stone-700 hover:bg-white font-semibold transition')"
              >
                Specialists
              </button>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            @for (c of filteredCompetitors(); track c.name) {
              <div
                [class]="c.isUs
                  ? (darkMode() ? 'p-6 rounded-2xl shadow-lg border-2 border-amber-500 bg-amber-950/30 transition flex flex-col justify-between relative ring-2 ring-amber-500/20' : 'p-6 rounded-2xl shadow-lg border-2 border-amber-600 bg-amber-50/70 transition flex flex-col justify-between relative ring-2 ring-amber-500/20')
                  : (darkMode() ? 'p-6 rounded-2xl shadow-sm hover:shadow-md transition border border-stone-800 bg-stone-900 flex flex-col justify-between' : 'p-6 rounded-2xl shadow-sm hover:shadow-md transition border border-stone-200 bg-white flex flex-col justify-between')"
              >
                <div>
                  @if (c.isUs) {
                    <div class="absolute -top-3 right-4 bg-amber-600 text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow">
                      OUR COMPANY
                    </div>
                  }
                  <div class="flex justify-between items-start mb-3">
                    <div [class]="c.isUs ? 'bg-amber-600 text-white font-bold text-xs px-2.5 py-1 rounded' : 'bg-amber-100 text-amber-900 font-bold text-xs px-2.5 py-1 rounded'">
                      Score: {{ c.score }} / 10
                    </div>
                    <div [class]="darkMode() ? 'text-stone-400 text-xs font-medium' : 'text-stone-500 text-xs font-medium'">
                      {{ c.reviews }} Verified Reviews
                    </div>
                  </div>
                  <h3 [class]="darkMode() ? 'text-lg font-bold text-white mb-1 font-serif' : 'text-lg font-bold text-stone-900 mb-1 font-serif'">
                    @if (c.isUs) {
                      <button
                        type="button"
                        (click)="navigateHome.emit('hero')"
                        [class]="darkMode() ? 'hover:underline text-left text-amber-400' : 'hover:underline text-left text-amber-900'"
                      >
                        {{ c.name }}
                      </button>
                    } @else {
                      <a [href]="c.url" target="_blank" rel="noopener noreferrer" class="hover:underline inline-flex items-center gap-1">
                        {{ c.name }}
                        <mat-icon class="text-amber-600" style="font-size: 16px; width: 16px; height: 16px;">open_in_new</mat-icon>
                      </a>
                    }
                  </h3>
                  <p [class]="darkMode() ? 'text-xs text-stone-300 mb-4' : 'text-xs text-stone-600 mb-4'">{{ c.services }}</p>
                  <div class="flex flex-wrap gap-1.5 mb-4">
                    @for (t of c.tags; track t) {
                      <span
                        [class]="c.isUs
                          ? 'text-[10px] uppercase tracking-wider font-bold text-amber-900 bg-amber-100 border-amber-300 px-2 py-0.5 rounded border'
                          : (darkMode() ? 'text-[10px] uppercase tracking-wider font-bold text-stone-300 bg-stone-800 border-stone-700 px-2 py-0.5 rounded border' : 'text-[10px] uppercase tracking-wider font-bold text-stone-600 bg-stone-100 border-stone-200 px-2 py-0.5 rounded border')"
                      >
                        {{ t }}
                      </span>
                    }
                  </div>
                </div>
                <div [class]="darkMode() ? 'pt-3 border-t border-stone-800 text-[10px] text-stone-400 font-mono italic flex justify-between items-center gap-2' : 'pt-3 border-t border-stone-200 text-[10px] text-stone-500 font-mono italic flex justify-between items-center gap-2'">
                  <span class="truncate">{{ c.source }}</span>
                  @if (c.isUs) {
                    <button
                      type="button"
                      (click)="navigateHome.emit('hero')"
                      [class]="darkMode() ? 'text-amber-400 hover:text-amber-300 font-sans font-bold not-italic hover:underline whitespace-nowrap' : 'text-amber-800 hover:text-amber-600 font-sans font-bold not-italic hover:underline whitespace-nowrap'"
                    >
                      View Main Site &rarr;
                    </button>
                  } @else {
                    <a
                      [href]="c.url"
                      target="_blank"
                      rel="noopener noreferrer"
                      [class]="darkMode() ? 'text-amber-400 hover:text-amber-300 font-sans font-bold not-italic hover:underline whitespace-nowrap' : 'text-amber-800 hover:text-amber-600 font-sans font-bold not-italic hover:underline whitespace-nowrap'"
                    >
                      Visit Site &#8599;
                    </a>
                  }
                </div>
              </div>
            }
          </div>
        </section>

        <!-- SECTION: RISK WATCH -->
        <section id="risk" class="mb-20 scroll-mt-36">
          <div [class]="darkMode() ? 'bg-red-950/20 border border-red-900/50 rounded-3xl p-8 md:p-12 shadow-sm' : 'bg-red-950/5 border border-red-200 rounded-3xl p-8 md:p-12 shadow-sm'">
            <div class="mb-10">
              <div [class]="darkMode() ? 'text-xs font-bold text-red-400 uppercase tracking-widest mb-1' : 'text-xs font-bold text-red-700 uppercase tracking-widest mb-1'">
                Competitor Risk Intelligence
              </div>
              <h2 [class]="darkMode() ? 'text-3xl text-red-200 mb-3 font-serif font-bold' : 'text-3xl text-red-950 mb-3 font-serif font-bold'">
                Documented Competitor Failure Modes &amp; Negative Reviews
              </h2>
              <p [class]="darkMode() ? 'text-red-200/80 leading-relaxed max-w-4xl' : 'text-red-900/80 leading-relaxed max-w-4xl'">
                To protect Rochester homeowners, we track public dispute records, BBB complaint files, and legal actions filed against local competitors. Below are verified failure cases in Monroe County and how Clark &amp; Wolcott guarantees you avoid these traps.
              </p>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
              @for (r of risks; track r.entity) {
                <div [class]="darkMode() ? 'bg-stone-900 p-6 rounded-2xl border border-stone-800 shadow-sm flex flex-col justify-between' : 'bg-white p-6 rounded-2xl border border-stone-200 shadow-sm flex flex-col justify-between'">
                  <div>
                    <div class="flex justify-between items-center mb-3 gap-2">
                      <h3 [class]="darkMode() ? 'font-bold text-white text-base font-serif' : 'font-bold text-stone-900 text-base font-serif'">
                        <a [href]="r.url" target="_blank" rel="noopener noreferrer" class="hover:underline inline-flex items-center gap-1">
                          {{ r.entity }}
                          <mat-icon class="text-stone-400" style="font-size: 14px; width: 14px; height: 14px;">open_in_new</mat-icon>
                        </a>
                      </h3>
                      <span
                        [class]="r.severity === 'severe'
                          ? 'text-[10px] font-bold uppercase px-2.5 py-1 rounded-full border bg-red-100 border-red-300 text-red-700'
                          : r.severity === 'high'
                            ? 'text-[10px] font-bold uppercase px-2.5 py-1 rounded-full border bg-orange-100 border-orange-300 text-orange-700'
                            : 'text-[10px] font-bold uppercase px-2.5 py-1 rounded-full border bg-yellow-100 border-yellow-300 text-yellow-800'"
                      >
                        {{ r.risk }}
                      </span>
                    </div>
                    <div [class]="darkMode() ? 'mb-3 text-[11px] font-bold text-red-400 uppercase tracking-wide' : 'mb-3 text-[11px] font-bold text-red-800 uppercase tracking-wide'">
                      Documented Failure Points:
                    </div>
                    <ul class="mb-4 space-y-1.5">
                      @for (f of r.failures; track f) {
                        <li [class]="darkMode() ? 'text-xs text-stone-300 flex items-start' : 'text-xs text-stone-700 flex items-start'">
                          <span class="text-red-500 mr-2 font-bold">&bull;</span>
                          <span>{{ f }}</span>
                        </li>
                      }
                    </ul>
                    <div [class]="darkMode() ? 'p-3 bg-red-950/40 text-red-200 text-xs rounded-lg mb-4 border border-red-900/50 italic' : 'p-3 bg-red-50 text-red-950 text-xs rounded-lg mb-4 border border-red-100 italic'">
                      &ldquo;{{ r.notes }}&rdquo;
                    </div>
                    <div [class]="darkMode() ? 'p-3 bg-amber-950/30 rounded-lg text-xs border border-amber-800/50 text-amber-200 mb-4' : 'p-3 bg-amber-50 rounded-lg text-xs border border-amber-200 text-amber-900 mb-4'">
                      <span class="font-bold block mb-0.5">How Clark &amp; Wolcott Prevents This:</span>
                      {{ r.ourFix }}
                    </div>
                  </div>
                  <div [class]="darkMode() ? 'pt-3 border-t border-stone-800 text-[10px] text-stone-400 font-mono flex justify-between items-center gap-2' : 'pt-3 border-t border-stone-100 text-[10px] text-stone-500 font-mono flex justify-between items-center gap-2'">
                    <span class="truncate">{{ r.source }}</span>
                    <a
                      [href]="r.url"
                      target="_blank"
                      rel="noopener noreferrer"
                      [class]="darkMode() ? 'text-red-400 hover:text-red-300 font-sans font-bold not-italic hover:underline whitespace-nowrap' : 'text-red-800 hover:text-red-600 font-sans font-bold not-italic hover:underline whitespace-nowrap'"
                    >
                      Source Record &#8599;
                    </a>
                  </div>
                </div>
              }
            </div>

            <div [class]="darkMode() ? 'mt-10 bg-stone-900 rounded-xl p-6 border border-red-900/50 shadow-sm' : 'mt-10 bg-white rounded-xl p-6 border border-red-200 shadow-sm'">
              <h3 [class]="darkMode() ? 'text-lg font-bold text-red-300 mb-2 flex items-center gap-2' : 'text-lg font-bold text-red-900 mb-2 flex items-center gap-2'">
                <mat-icon class="text-amber-500">warning</mat-icon>
                <span>Market Alert: Transient &amp; Unlicensed Chimney/Masonry Scams</span>
              </h3>
              <p [class]="darkMode() ? 'text-stone-300 text-sm leading-relaxed mb-4' : 'text-stone-700 text-sm leading-relaxed mb-4'">
                Transient operations under names like &ldquo;Mr. Chimney&rdquo; or &ldquo;Upstate Masonry Direct&rdquo; frequently solicit Monroe County neighborhoods. They use unmarked vans, demand high cash deposits, lack physical business addresses, and perform substandard work.
              </p>
              <div [class]="darkMode() ? 'grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-semibold text-red-300 border-t border-stone-800 pt-4' : 'grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-semibold text-red-800 border-t border-stone-100 pt-4'">
                <div class="flex items-center gap-2"><span class="text-red-500 font-bold">&#10005;</span> No Physical Rochester Yard</div>
                <div class="flex items-center gap-2"><span class="text-red-500 font-bold">&#10005;</span> No Workers&rsquo; Comp Certificate</div>
                <div class="flex items-center gap-2"><span class="text-red-500 font-bold">&#10005;</span> Unreasonable Deposit Demands</div>
              </div>
              <div [class]="darkMode() ? 'mt-3 text-[11px] text-stone-400 italic' : 'mt-3 text-[11px] text-stone-500 italic'">
                Sources: Upstate NY Better Business Bureau Scam Tracker, Monroe County Sheriff Consumer Advisory.
              </div>
            </div>
          </div>
        </section>

        <!-- SECTION: DATA SOURCES -->
        <section id="sources" class="mb-20 scroll-mt-36">
          <div class="bg-stone-900 text-stone-100 rounded-3xl p-8 md:p-10 shadow-xl border border-stone-800">
            <h2 class="text-2xl text-white mb-2 font-serif font-bold">Data Sources &amp; Reference Index</h2>
            <p class="text-stone-400 text-sm mb-6 max-w-3xl">
              All contractor ratings, cost metrics, technical failure modes, and complaint citations in this report are aggregated from publicly available government records, industry registries, and verified third-party review platforms.
            </p>

            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-xs text-stone-300">
              <div class="bg-stone-800/80 p-4 rounded-xl border border-stone-700">
                <h4 class="font-bold text-amber-400 text-sm mb-2">Government &amp; Legal Records</h4>
                <ul class="space-y-1.5 list-disc list-inside text-stone-300">
                  <li>NYS Attorney General Consumer Protection Bureau (Intake #1-1187741032)</li>
                  <li>Monroe County Clerk Public Legal Filings &amp; Claims</li>
                  <li>Town Building Department Permit Portals (Brighton, Webster, Pittsford, Penfield)</li>
                </ul>
              </div>
              <div class="bg-stone-800/80 p-4 rounded-xl border border-stone-700">
                <h4 class="font-bold text-amber-400 text-sm mb-2">Verified Review Platforms</h4>
                <ul class="space-y-1.5 list-disc list-inside text-stone-300">
                  <li>Google Business Profiles (Rochester &amp; Monroe County Locations)</li>
                  <li>Better Business Bureau (BBB) Upstate New York Reports</li>
                  <li>Angi / HomeAdvisor Verified Customer Reviews</li>
                </ul>
              </div>
              <div class="bg-stone-800/80 p-4 rounded-xl border border-stone-700">
                <h4 class="font-bold text-amber-400 text-sm mb-2">Technical Standards</h4>
                <ul class="space-y-1.5 list-disc list-inside text-stone-300">
                  <li>ICPI (Interlocking Concrete Pavement Institute) Installation Guidelines</li>
                  <li>CSIA (Chimney Safety Institute of America) Credentials</li>
                  <li>NYS Department of Transportation (NYS DOT) Item 4 Base Specs</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <!-- SECTION: OUR ADVANTAGE -->
        <section id="guide" class="mb-20 scroll-mt-36">
          <div class="mb-10 text-center">
            <span [class]="darkMode() ? 'text-xs font-bold text-amber-400 uppercase tracking-widest' : 'text-xs font-bold text-amber-700 uppercase tracking-widest'">
              Why Work With Us
            </span>
            <h2 [class]="darkMode() ? 'text-3xl text-white mb-2 font-serif font-bold' : 'text-3xl text-stone-900 mb-2 font-serif font-bold'">
              Clark &amp; Wolcott Standard vs. Competitor Shortcuts
            </h2>
            <p [class]="darkMode() ? 'text-stone-300 max-w-2xl mx-auto text-sm' : 'text-stone-600 max-w-2xl mx-auto text-sm'">
              How our engineering and business practices protect your investment compared to conventional Rochester contractors.
            </p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div [class]="darkMode() ? 'p-6 bg-stone-900 border border-stone-800 rounded-xl shadow-sm' : 'p-6 bg-white border border-stone-200 rounded-xl shadow-sm'">
              <div class="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center text-amber-800 font-bold mb-4">1</div>
              <h4 [class]="darkMode() ? 'font-bold mb-1 text-white' : 'font-bold mb-1 text-stone-900'">Deep Base Excavation</h4>
              <p [class]="darkMode() ? 'text-xs text-stone-400 mb-3' : 'text-xs text-stone-500 mb-3'">6&ndash;8&quot; for patios, 10&ndash;12&quot; for driveways with compacted NYS DOT Item 4 base.</p>
              <div class="text-[11px] font-semibold text-amber-900 bg-amber-50 p-2.5 rounded border border-amber-200">
                <span class="block text-red-700 line-through font-normal mb-1">Competitors: 2&ndash;4&quot; base over wet clay</span>
                &#10003; Clark &amp; Wolcott Guarantee: Zero-Settlement Base Warranty
              </div>
            </div>
            <div [class]="darkMode() ? 'p-6 bg-stone-900 border border-stone-800 rounded-xl shadow-sm' : 'p-6 bg-white border border-stone-200 rounded-xl shadow-sm'">
              <div class="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center text-amber-800 font-bold mb-4">2</div>
              <h4 [class]="darkMode() ? 'font-bold mb-1 text-white' : 'font-bold mb-1 text-stone-900'">Thermal Protection</h4>
              <p [class]="darkMode() ? 'text-xs text-stone-400 mb-3' : 'text-xs text-stone-500 mb-3'">1/2-inch pre-formed expansion joints where concrete touches foundations.</p>
              <div class="text-[11px] font-semibold text-amber-900 bg-amber-50 p-2.5 rounded border border-amber-200">
                <span class="block text-red-700 line-through font-normal mb-1">Competitors: Skip joints to save $150</span>
                &#10003; Clark &amp; Wolcott Guarantee: 100% Thermal Expansion Compliance
              </div>
            </div>
            <div [class]="darkMode() ? 'p-6 bg-stone-900 border border-stone-800 rounded-xl shadow-sm' : 'p-6 bg-white border border-stone-200 rounded-xl shadow-sm'">
              <div class="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center text-amber-800 font-bold mb-4">3</div>
              <h4 [class]="darkMode() ? 'font-bold mb-1 text-white' : 'font-bold mb-1 text-stone-900'">Safe Deposit Policy</h4>
              <p [class]="darkMode() ? 'text-xs text-stone-400 mb-3' : 'text-xs text-stone-500 mb-3'">Initial deposits capped at 10&ndash;15% tied directly to material delivery.</p>
              <div class="text-[11px] font-semibold text-amber-900 bg-amber-50 p-2.5 rounded border border-amber-200">
                <span class="block text-red-700 line-through font-normal mb-1">Competitors: Demand 50% upfront cash</span>
                &#10003; Clark &amp; Wolcott Guarantee: Milestones Paid After Inspection
              </div>
            </div>
            <div [class]="darkMode() ? 'p-6 bg-stone-900 border border-stone-800 rounded-xl shadow-sm' : 'p-6 bg-white border border-stone-200 rounded-xl shadow-sm'">
              <div class="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center text-amber-800 font-bold mb-4">4</div>
              <h4 [class]="darkMode() ? 'font-bold mb-1 text-white' : 'font-bold mb-1 text-stone-900'">Full Coverage Protection</h4>
              <p [class]="darkMode() ? 'text-xs text-stone-400 mb-3' : 'text-xs text-stone-500 mb-3'">Active $2M General Liability and NYS Workers&rsquo; Comp provided upfront.</p>
              <div class="text-[11px] font-semibold text-amber-900 bg-amber-50 p-2.5 rounded border border-amber-200">
                <span class="block text-red-700 line-through font-normal mb-1">Competitors: Lapsed or solo policies</span>
                &#10003; Clark &amp; Wolcott Guarantee: Certificate sent directly from insurer
              </div>
            </div>
          </div>
        </section>

        <!-- CTA Bottom Card -->
        <section class="bg-gradient-to-br from-stone-900 to-stone-800 text-white rounded-3xl p-8 md:p-12 text-center shadow-2xl border border-stone-700">
          <h2 class="text-3xl md:text-4xl font-bold mb-3 font-serif">Ready to Partner With Rochester&rsquo;s #1 Masonry Team?</h2>
          <p class="text-stone-300 text-base max-w-2xl mx-auto mb-6">
            Get an authentic, transparent quote backed by 35+ years of master craftsmanship, custom lime mortar matching, and zero-settlement guarantees.
          </p>
          <div class="flex flex-wrap justify-center items-center gap-4">
            <button
              type="button"
              (click)="navigateHome.emit('contact')"
              class="bg-amber-600 hover:bg-amber-500 text-white font-bold px-8 py-3.5 rounded-full text-base transition shadow-lg transform hover:-translate-y-0.5 inline-flex items-center gap-2"
            >
              <mat-icon style="font-size: 18px; width: 18px; height: 18px;">request_quote</mat-icon>
              <span>Request Free Estimate</span>
            </button>
            <a href="tel:5852613180" class="bg-stone-700 hover:bg-stone-600 text-white font-bold px-8 py-3.5 rounded-full text-base transition border border-stone-500 flex items-center gap-2">
              <mat-icon class="text-amber-400" style="font-size: 18px; width: 18px; height: 18px;">phone</mat-icon>
              <span>Call 585-261-3180</span>
            </a>
          </div>
        </section>
      </div>
    </div>
  `
})
export class MarketReportComponent {
  readonly darkMode = input<boolean>(false);
  readonly navigateHome = output<string>();

  readonly contractorFilter = signal<'all' | 'specialist'>('all');
  readonly hoveredCostIndex = signal<number | null>(null);

  readonly costData: CostBenchmark[] = [
    { label: 'Basic Concrete Paver', min: 15, max: 20 },
    { label: 'Complex Pattern Paver', min: 18, max: 24 },
    { label: 'Bluestone / Flagstone', min: 20, max: 30 },
    { label: 'Granite Paver Patio', min: 25, max: 35 },
    { label: 'Concrete Block Wall', min: 30, max: 40 },
    { label: 'Natural Stone Wall', min: 45, max: 65 }
  ];

  readonly competitors: CompetitorProfile[] = [
    {
      name: 'Clark & Wolcott Masonry (US)',
      score: '10.0',
      reviews: 150,
      services: 'Historic Restoration, Home Masonry, Remodeling',
      tags: ['Featured Leader', '35+ Yrs Exp', 'Historic Specialist'],
      type: 'specialist',
      source: 'Our Benchmark Standard (Est. 1991)',
      url: '/',
      isUs: true
    },
    {
      name: 'WP Home Renovations',
      score: '9.8',
      reviews: 128,
      services: 'General Masonry, Remodeling',
      tags: ['High Volume', 'Competitor'],
      type: 'general',
      source: 'Source: Google Reviews & Angi Profile',
      url: 'http://www.wphomerochester.com/'
    },
    {
      name: 'CG Hardscapes LLC',
      score: '9.6',
      reviews: 58,
      services: 'ICPI & Belgard Certified Patios',
      tags: ['Specialist', 'Hardscapes'],
      type: 'specialist',
      source: 'Source: ICPI Contractor Registry & Google',
      url: 'https://www.cghardscapes.com/'
    },
    {
      name: 'Valleystone Masonry',
      score: '10.0',
      reviews: 35,
      services: 'Brick Restoration, Repointing',
      tags: ['Historic', 'Specialist'],
      type: 'specialist',
      source: 'Source: BBB Upstate NY & HomeAdvisor',
      url: 'https://www.valleystonesiding.com/'
    },
    {
      name: 'Stone Design Masonry',
      score: '10.0',
      reviews: 34,
      services: 'Custom Architectural Stonework',
      tags: ['Artisan', 'Architectural'],
      type: 'specialist',
      source: 'Source: Houzz & Verified Customer Logs',
      url: 'http://stonedesignmasonry.com/'
    },
    {
      name: 'Stonelove Masonry',
      score: '10.0',
      reviews: 9,
      services: 'Historic Restoration',
      tags: ['Historic', 'Restoration'],
      type: 'specialist',
      source: 'Source: Google Business Profile',
      url: 'http://www.stonelovemasonry.net/'
    },
    {
      name: 'DeNero Masonry & Chimney',
      score: '9.6',
      reviews: 18,
      services: 'Chimney, Fireplaces, Veneer',
      tags: ['Chimney', 'Specialist'],
      type: 'specialist',
      source: 'Source: CSIA Registry & BBB',
      url: 'https://rocstoneworks.com/businesses/denero-masonry-chimney'
    },
    {
      name: 'BMB Hardscapes',
      score: '9.6',
      reviews: 4,
      services: 'ICPI Paver Patios, Walls',
      tags: ['Certified', 'Pavers'],
      type: 'general',
      source: 'Source: Google Business Profile',
      url: 'http://bmbhardscapes.com/'
    },
    {
      name: 'Keystone Masonry',
      score: '10.0',
      reviews: 2,
      services: 'General Block & Stonework',
      tags: ['General Masonry'],
      type: 'general',
      source: 'Source: Regional Trade Registry',
      url: 'https://stonemasonryny.com/'
    }
  ];

  readonly filteredCompetitors = computed(() => {
    const filter = this.contractorFilter();
    if (filter === 'all') {
      return this.competitors;
    }
    return this.competitors.filter((c) => c.type === 'specialist');
  });

  readonly risks: RiskCase[] = [
    {
      entity: 'SL Custom Construction',
      risk: 'Severe Risk',
      severity: 'severe',
      failures: [
        'Omitted expansion joints along foundation',
        'Buckled siding/door frames due to thermal expansion',
        'No owner oversight during pour'
      ],
      notes: '$50,000 structural failure project.',
      source: 'Source: NYS AG Dispute Intake #1-1187741032 & Monroe County Legal Records',
      ourFix: 'Clark & Wolcott Standard: Every pour includes 1/2" preformed expansion joint material along all fixed structures.',
      url: 'https://ag.ny.gov/consumer-protection'
    },
    {
      entity: 'AAA Masonry',
      risk: 'High Risk',
      severity: 'high',
      failures: [
        'Pouring concrete directly over unexcavated grass',
        'Denial of property damage liability from transit trucks',
        'Peeling finish overcoats within 6 months'
      ],
      notes: 'Concrete poured directly over topsoil at Conesus Lake site; heavy transit trucks fractured client driveway.',
      source: 'Source: Google Verified Negative Reviews & BBB Dispute Log',
      ourFix: 'Clark & Wolcott Standard: Full 8"-12" excavation with compacted aggregate sub-base and dedicated property protection mats.',
      url: 'https://www.bbb.org/us/ny/rochester'
    },
    {
      entity: 'Judah Paving',
      risk: 'Severe Risk',
      severity: 'severe',
      failures: [
        'Mid-project price escalation after demolition',
        'Abandoning client sites for weeks before winter',
        'Refusal to sign written contracts or specifications'
      ],
      notes: 'Demolished client driveway, then demanded double the quote before returning.',
      source: 'Source: HomeAdvisor Verified Review File & Legal Filings',
      ourFix: 'Clark & Wolcott Standard: Fixed-price written contracts with binding completion timelines and no price hikes.',
      url: 'https://www.homeadvisor.com/rated.judahpaving.156623103.html'
    },
    {
      entity: 'Felgemacher Masonry',
      risk: 'Moderate Risk',
      severity: 'moderate',
      failures: [
        'Extensive multi-month lead-time stalls',
        'Poor site containment causing soot on driveways',
        'Fabricated weather delay excuses'
      ],
      notes: 'Collects scheduling deposits but stalls for months; technicians dumped soot on client driveways.',
      source: 'Source: Felgemacher Official Site & BBB Complaints',
      ourFix: 'Clark & Wolcott Standard: Dedicated crew scheduling, total dust/soot containment systems, clear milestones.',
      url: 'https://www.felgemachermasonry.com/rochester-chimney-fireplace/'
    }
  ];
}
