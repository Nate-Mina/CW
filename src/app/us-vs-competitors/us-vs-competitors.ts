import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';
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
  type: 'all' | 'specialist';
  source: string;
  url: string;
  isUs?: boolean;
}

interface CompetitorRisk {
  entity: string;
  risk: string;
  severity: 'severe' | 'high' | 'moderate';
  failures: string[];
  notes: string;
  source: string;
  ourFix: string;
  url: string;
}

interface ComparisonRow {
  feature: string;
  usTitle: string;
  usDetail: string;
  competitorTitle: string;
  competitorDetail: string;
}

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-us-vs-competitors',
  imports: [MatIconModule],
  template: `
    <section
      id="us-vs-competitors"
      [class]="darkMode() ? 'py-24 bg-stone-950 text-stone-100 border-t border-stone-800 scroll-mt-20' : 'py-24 bg-stone-50 text-stone-900 border-t border-stone-200 scroll-mt-20'"
    >
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <!-- Report Header & Quick Callouts -->
        <div class="text-center max-w-4xl mx-auto mb-12">
          <div class="inline-flex items-center gap-2 px-3.5 py-1.5 bg-amber-100 text-amber-900 rounded-full text-xs font-bold uppercase tracking-widest mb-4 border border-amber-200 shadow-sm">
            <span>Verified Rochester Market Analysis</span>
            <span>&bull;</span>
            <span class="text-amber-800">Est. 1991 (35+ Years)</span>
          </div>
          <h2 [class]="darkMode() ? 'text-3xl md:text-5xl font-serif font-bold text-white mb-5 leading-tight' : 'text-3xl md:text-5xl font-serif font-bold text-stone-900 mb-5 leading-tight'">
            Rochester Masonry Market Breakdown:<br />
            <span [class]="darkMode() ? 'text-amber-400 italic font-serif' : 'text-amber-700 italic font-serif'">
              Clark &amp; Wolcott vs. Competitors
            </span>
          </h2>
          <p [class]="darkMode() ? 'text-base md:text-lg text-stone-300 max-w-3xl mx-auto leading-relaxed font-light' : 'text-base md:text-lg text-stone-600 max-w-3xl mx-auto leading-relaxed'">
            As Rochester&rsquo;s trusted historic restoration and masonry leaders for over 35 years under master mason <strong>Jeff Clark</strong>, we believe in 100% market transparency. Compare our proven standards directly against local competitors, public Monroe County filings, NYS Attorney General records, and regional trade benchmarks.
          </p>

          <!-- Quick Callout Banner -->
          <div class="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto text-left">
            <div [class]="darkMode() ? 'p-4 bg-stone-900 rounded-xl border border-stone-800 shadow-sm flex items-start gap-3' : 'p-4 bg-white rounded-xl border border-stone-200 shadow-sm flex items-start gap-3'">
              <div class="w-9 h-9 rounded-full bg-amber-100 text-amber-800 flex items-center justify-center font-bold text-xs shrink-0">35+</div>
              <div>
                <div [class]="darkMode() ? 'text-xs font-bold text-white' : 'text-xs font-bold text-stone-900'">Years in Rochester</div>
                <div [class]="darkMode() ? 'text-[11px] text-stone-400' : 'text-[11px] text-stone-500'">Established 1991</div>
              </div>
            </div>
            <div [class]="darkMode() ? 'p-4 bg-stone-900 rounded-xl border border-stone-800 shadow-sm flex items-start gap-3' : 'p-4 bg-white rounded-xl border border-stone-200 shadow-sm flex items-start gap-3'">
              <div class="w-9 h-9 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-xs shrink-0">100%</div>
              <div>
                <div [class]="darkMode() ? 'text-xs font-bold text-white' : 'text-xs font-bold text-stone-900'">Lime Mortar Match</div>
                <div [class]="darkMode() ? 'text-[11px] text-stone-400' : 'text-[11px] text-stone-500'">Historic Protection</div>
              </div>
            </div>
            <div [class]="darkMode() ? 'p-4 bg-stone-900 rounded-xl border border-stone-800 shadow-sm flex items-start gap-3' : 'p-4 bg-white rounded-xl border border-stone-200 shadow-sm flex items-start gap-3'">
              <div class="w-9 h-9 rounded-full bg-blue-100 text-blue-800 flex items-center justify-center font-bold text-xs shrink-0">42"+</div>
              <div>
                <div [class]="darkMode() ? 'text-xs font-bold text-white' : 'text-xs font-bold text-stone-900'">Frost Line Depth</div>
                <div [class]="darkMode() ? 'text-[11px] text-stone-400' : 'text-[11px] text-stone-500'">Monroe Code Compliant</div>
              </div>
            </div>
            <div [class]="darkMode() ? 'p-4 bg-stone-900 rounded-xl border border-stone-800 shadow-sm flex items-start gap-3' : 'p-4 bg-white rounded-xl border border-stone-200 shadow-sm flex items-start gap-3'">
              <div class="w-9 h-9 rounded-full bg-amber-100 text-amber-800 flex items-center justify-center font-bold text-xs shrink-0">$2M</div>
              <div>
                <div [class]="darkMode() ? 'text-xs font-bold text-white' : 'text-xs font-bold text-stone-900'">Insured &amp; Comp</div>
                <div [class]="darkMode() ? 'text-[11px] text-stone-400' : 'text-[11px] text-stone-500'">Full Homeowner Shield</div>
              </div>
            </div>
          </div>

          <!-- Internal Report Jump Navigation -->
          <div class="mt-8 flex flex-wrap justify-center gap-2">
            <a
              href="#market-comparison"
              (click)="scrollToSubSection($event, 'market-comparison')"
              [class]="darkMode() ? 'px-3.5 py-2 rounded-full text-xs font-semibold bg-stone-900 hover:bg-stone-800 text-amber-400 border border-stone-700 transition-colors' : 'px-3.5 py-2 rounded-full text-xs font-semibold bg-white hover:bg-amber-50 text-stone-800 border border-stone-300 transition-colors'"
            >
              Side-by-Side Comparison
            </a>
            <a
              href="#market-pricing"
              (click)="scrollToSubSection($event, 'market-pricing')"
              [class]="darkMode() ? 'px-3.5 py-2 rounded-full text-xs font-semibold bg-stone-900 hover:bg-stone-800 text-amber-400 border border-stone-700 transition-colors' : 'px-3.5 py-2 rounded-full text-xs font-semibold bg-white hover:bg-amber-50 text-stone-800 border border-stone-300 transition-colors'"
            >
              Pricing Benchmarks
            </a>
            <a
              href="#market-leaders"
              (click)="scrollToSubSection($event, 'market-leaders')"
              [class]="darkMode() ? 'px-3.5 py-2 rounded-full text-xs font-semibold bg-stone-900 hover:bg-stone-800 text-amber-400 border border-stone-700 transition-colors' : 'px-3.5 py-2 rounded-full text-xs font-semibold bg-white hover:bg-amber-50 text-stone-800 border border-stone-300 transition-colors'"
            >
              Competitor Field
            </a>
            <a
              href="#market-risk"
              (click)="scrollToSubSection($event, 'market-risk')"
              [class]="darkMode() ? 'px-3.5 py-2 rounded-full text-xs font-semibold bg-stone-900 hover:bg-stone-800 text-red-400 border border-red-900/60 transition-colors' : 'px-3.5 py-2 rounded-full text-xs font-semibold bg-white hover:bg-red-50 text-red-700 border border-red-200 transition-colors'"
            >
              Risk Watch
            </a>
            <a
              href="#market-guide"
              (click)="scrollToSubSection($event, 'market-guide')"
              [class]="darkMode() ? 'px-3.5 py-2 rounded-full text-xs font-semibold bg-stone-900 hover:bg-stone-800 text-amber-400 border border-stone-700 transition-colors' : 'px-3.5 py-2 rounded-full text-xs font-semibold bg-white hover:bg-amber-50 text-stone-800 border border-stone-300 transition-colors'"
            >
              Our Guarantees
            </a>
          </div>
        </div>

        <!-- 1. SIDE-BY-SIDE COMPARISON TABLE -->
        <div id="market-comparison" class="mb-20 scroll-mt-24">
          <div class="mb-8 text-center max-w-3xl mx-auto">
            <div [class]="darkMode() ? 'text-xs font-bold text-amber-400 uppercase tracking-widest mb-1' : 'text-xs font-bold text-amber-700 uppercase tracking-widest mb-1'">
              Detailed Side-by-Side Breakdown
            </div>
            <h3 [class]="darkMode() ? 'text-2xl md:text-4xl font-serif font-bold text-white mb-3' : 'text-2xl md:text-4xl font-serif font-bold text-stone-900 mb-3'">
              Clark &amp; Wolcott vs. Standard Rochester Competitors
            </h3>
            <p [class]="darkMode() ? 'text-stone-400 text-sm leading-relaxed' : 'text-stone-600 text-sm leading-relaxed'">
              Why Monroe County property owners choose Clark &amp; Wolcott for historic landmarks, custom residential stone, patios, and remodeling over typical contractors.
            </p>
          </div>

          <div [class]="darkMode() ? 'bg-stone-900 rounded-2xl shadow-md border border-stone-800 overflow-hidden' : 'bg-white rounded-2xl shadow-md border border-stone-200 overflow-hidden'">
            <div class="overflow-x-auto">
              <table class="w-full text-left border-collapse">
                <thead>
                  <tr class="bg-stone-900 text-white text-xs uppercase tracking-wider border-b border-stone-800">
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
                  @for (row of comparisonRows; track row.feature) {
                    <tr [class]="darkMode() ? 'hover:bg-stone-800/40 transition-colors' : 'hover:bg-stone-50/80 transition-colors'">
                      <td [class]="darkMode() ? 'p-4 sm:p-5 font-bold text-white bg-stone-900/60 align-top' : 'p-4 sm:p-5 font-bold text-stone-900 bg-stone-50 align-top'">
                        {{ row.feature }}
                      </td>
                      <td [class]="darkMode() ? 'p-4 sm:p-5 bg-amber-950/20 border-x border-amber-800/40 align-top' : 'p-4 sm:p-5 bg-amber-50/60 border-x border-amber-200/60 align-top'">
                        <span [class]="darkMode() ? 'inline-flex items-center gap-1.5 text-emerald-400 font-bold mb-1' : 'inline-flex items-center gap-1.5 text-emerald-800 font-bold mb-1'">
                          <mat-icon style="font-size: 16px; width: 16px; height: 16px;">check_circle</mat-icon>
                          {{ row.usTitle }}
                        </span>
                        <p [class]="darkMode() ? 'text-xs text-stone-300 leading-relaxed' : 'text-xs text-stone-600 leading-relaxed'">{{ row.usDetail }}</p>
                      </td>
                      <td class="p-4 sm:p-5 align-top">
                        <span [class]="darkMode() ? 'inline-flex items-center gap-1.5 text-red-400 font-bold mb-1' : 'inline-flex items-center gap-1.5 text-red-700 font-bold mb-1'">
                          <mat-icon style="font-size: 16px; width: 16px; height: 16px;">cancel</mat-icon>
                          {{ row.competitorTitle }}
                        </span>
                        <p [class]="darkMode() ? 'text-xs text-stone-400 leading-relaxed' : 'text-xs text-stone-500 leading-relaxed'">{{ row.competitorDetail }}</p>
                      </td>
                    </tr>
                  }
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <!-- 2. REGIONAL PRICING BENCHMARKS -->
        <div id="market-pricing" class="mb-20 scroll-mt-24">
          <div class="mb-8">
            <div [class]="darkMode() ? 'flex flex-wrap items-center gap-2 text-xs font-bold text-amber-400 uppercase tracking-widest mb-1' : 'flex flex-wrap items-center gap-2 text-xs font-bold text-amber-700 uppercase tracking-widest mb-1'">
              <span>Market Pricing Data</span>
              <span>&bull;</span>
              <span [class]="darkMode() ? 'text-stone-400' : 'text-stone-500'">Source: Monroe County Contractor Quotes &amp; RSMeans 2024</span>
            </div>
            <h3 [class]="darkMode() ? 'text-2xl md:text-3xl font-serif font-bold text-white mb-3' : 'text-2xl md:text-3xl font-serif font-bold text-stone-900 mb-3'">
              Regional Price Benchmarks vs. Competitor Lowballs
            </h3>
            <p [class]="darkMode() ? 'text-stone-300 leading-relaxed max-w-4xl text-sm' : 'text-stone-600 leading-relaxed max-w-4xl text-sm'">
              Beware of quotes significantly below these regional averages per square foot. Competitors cutting prices by 30–40% typically skip frost-line excavation depth (42&quot;+ in Monroe County) or omit essential aggregate base material.
            </p>
          </div>

          <div [class]="darkMode() ? 'bg-stone-900 rounded-2xl p-6 sm:p-8 shadow-sm border border-stone-800' : 'bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-stone-200'">
            <!-- Legend -->
            <div class="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-stone-700/30">
              <div class="text-xs font-semibold uppercase tracking-wider text-amber-500">
                USD per Square Foot ($ / sq. ft.)
              </div>
              <div class="flex items-center gap-5 text-xs">
                <span class="inline-flex items-center gap-2">
                  <span class="w-3 h-3 rounded-sm bg-amber-400 inline-block"></span>
                  <span [class]="darkMode() ? 'text-stone-300' : 'text-stone-700'">Low / Basic Benchmark</span>
                </span>
                <span class="inline-flex items-center gap-2">
                  <span class="w-3 h-3 rounded-sm bg-stone-500 inline-block"></span>
                  <span [class]="darkMode() ? 'text-stone-300' : 'text-stone-700'">High / Custom Benchmark</span>
                </span>
              </div>
            </div>

            <!-- Horizontal Comparative Benchmark Bars -->
            <div class="space-y-5">
              @for (item of costData; track item.label) {
                <div>
                  <div class="flex justify-between items-baseline mb-1.5 text-xs sm:text-sm">
                    <span [class]="darkMode() ? 'font-semibold text-stone-200' : 'font-semibold text-stone-800'">{{ item.label }}</span>
                    <span [class]="darkMode() ? 'font-bold text-amber-400 tabular-nums' : 'font-bold text-amber-800 tabular-nums'">
                      \${{ item.min }} &ndash; \${{ item.max }} / sq. ft.
                    </span>
                  </div>
                  <div class="space-y-1.5">
                    <div [class]="darkMode() ? 'w-full h-3 rounded-full bg-stone-800 overflow-hidden' : 'w-full h-3 rounded-full bg-stone-100 overflow-hidden'">
                      <div
                        class="h-full rounded-full bg-amber-400 transition-all duration-500"
                        [style.width.%]="(item.min / 70) * 100"
                      ></div>
                    </div>
                    <div [class]="darkMode() ? 'w-full h-3 rounded-full bg-stone-800 overflow-hidden' : 'w-full h-3 rounded-full bg-stone-100 overflow-hidden'">
                      <div
                        class="h-full rounded-full bg-stone-500 transition-all duration-500"
                        [style.width.%]="(item.max / 70) * 100"
                      ></div>
                    </div>
                  </div>
                </div>
              }
            </div>

            <div class="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
              <div [class]="darkMode() ? 'p-4 bg-stone-950 rounded-xl border border-stone-800' : 'p-4 bg-stone-50 rounded-xl border border-stone-200'">
                <span [class]="darkMode() ? 'block font-bold text-white mb-1' : 'block font-bold text-stone-800 mb-1'">Standard Flatwork</span>
                <p [class]="darkMode() ? 'text-stone-400 text-xs' : 'text-stone-500 text-xs'">Labor: $15&ndash;$24/sq.ft. Low quotes often omit proper 6-8&quot; aggregate compaction.</p>
                <span class="inline-block mt-2 text-[10px] text-amber-800 bg-amber-100 px-2 py-0.5 rounded border border-amber-200 font-semibold">Source: NYS DOT Material Specs</span>
              </div>
              <div [class]="darkMode() ? 'p-4 bg-stone-950 rounded-xl border border-stone-800' : 'p-4 bg-stone-50 rounded-xl border border-stone-200'">
                <span [class]="darkMode() ? 'block font-bold text-white mb-1' : 'block font-bold text-stone-800 mb-1'">Structural Retaining Walls</span>
                <p [class]="darkMode() ? 'text-stone-400 text-xs' : 'text-stone-500 text-xs'">Requires 42&quot;+ footers. Competitors cutting corners on depth cause spring wall movement.</p>
                <span class="inline-block mt-2 text-[10px] text-amber-800 bg-amber-100 px-2 py-0.5 rounded border border-amber-200 font-semibold">Source: Monroe Bldg Dept Codes</span>
              </div>
              <div [class]="darkMode() ? 'p-4 bg-stone-950 rounded-xl border border-stone-800' : 'p-4 bg-stone-50 rounded-xl border border-stone-200'">
                <span [class]="darkMode() ? 'block font-bold text-white mb-1' : 'block font-bold text-stone-800 mb-1'">Permit Guidelines</span>
                <p [class]="darkMode() ? 'text-stone-400 text-xs' : 'text-stone-500 text-xs'">Brighton, Webster, &amp; Pittsford enforce strict permits for walls over 3 ft.</p>
                <span class="inline-block mt-2 text-[10px] text-amber-800 bg-amber-100 px-2 py-0.5 rounded border border-amber-200 font-semibold">Source: Town Code Enforcement</span>
              </div>
            </div>
          </div>
        </div>

        <!-- 3. COMPETITOR DIRECTORY & VERIFICATION -->
        <div id="market-leaders" class="mb-20 scroll-mt-24">
          <div class="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div class="max-w-2xl">
              <div [class]="darkMode() ? 'text-xs font-bold text-amber-400 uppercase tracking-widest mb-1' : 'text-xs font-bold text-amber-700 uppercase tracking-widest mb-1'">
                Competitor Directory &amp; Verification
              </div>
              <h3 [class]="darkMode() ? 'text-2xl md:text-3xl font-serif font-bold text-white mb-3' : 'text-2xl md:text-3xl font-serif font-bold text-stone-900 mb-3'">
                Rochester Contractor Landscape
              </h3>
              <p [class]="darkMode() ? 'text-stone-300 leading-relaxed text-sm' : 'text-stone-600 leading-relaxed text-sm'">
                Here is how our active competitors rate in public registries. We regularly monitor competitor ratings, certifications, and service offerings to ensure our standards remain superior.
              </p>
            </div>
            <div [class]="darkMode() ? 'flex items-center space-x-2 text-sm bg-stone-900 p-1 rounded-lg border border-stone-800 self-start md:self-auto' : 'flex items-center space-x-2 text-sm bg-stone-200/70 p-1 rounded-lg self-start md:self-auto'">
              <button
                type="button"
                (click)="competitorFilter.set('all')"
                [class]="competitorFilter() === 'all' ? 'px-4 py-1.5 rounded-md bg-amber-500 text-stone-950 font-bold transition shadow-sm' : (darkMode() ? 'px-4 py-1.5 rounded-md text-stone-300 hover:bg-stone-800 font-semibold transition' : 'px-4 py-1.5 rounded-md text-stone-700 hover:bg-white font-semibold transition')"
              >
                All Competitors
              </button>
              <button
                type="button"
                (click)="competitorFilter.set('specialist')"
                [class]="competitorFilter() === 'specialist' ? 'px-4 py-1.5 rounded-md bg-amber-500 text-stone-950 font-bold transition shadow-sm' : (darkMode() ? 'px-4 py-1.5 rounded-md text-stone-300 hover:bg-stone-800 font-semibold transition' : 'px-4 py-1.5 rounded-md text-stone-700 hover:bg-white font-semibold transition')"
              >
                Specialists
              </button>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            @for (c of filteredCompetitors(); track c.name) {
              <div
                [class]="c.isUs
                  ? (darkMode() ? 'p-6 rounded-2xl shadow-lg border-2 border-amber-500 bg-amber-950/30 flex flex-col justify-between relative ring-2 ring-amber-500/20' : 'p-6 rounded-2xl shadow-lg border-2 border-amber-600 bg-amber-50 flex flex-col justify-between relative ring-2 ring-amber-500/20')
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
                  <h4 [class]="darkMode() ? 'text-lg font-serif font-bold text-white mb-1' : 'text-lg font-serif font-bold text-stone-900 mb-1'">
                    @if (c.isUs) {
                      <a href="#hero" [class]="darkMode() ? 'text-amber-400 hover:underline flex items-center gap-1' : 'text-amber-900 hover:underline flex items-center gap-1'">
                        {{ c.name }}
                      </a>
                    } @else {
                      <a [href]="c.url" target="_blank" rel="noopener noreferrer" class="hover:underline flex items-center gap-1">
                        <span>{{ c.name }}</span>
                        <mat-icon class="text-amber-600" style="font-size: 16px; width: 16px; height: 16px;">open_in_new</mat-icon>
                      </a>
                    }
                  </h4>
                  <p [class]="darkMode() ? 'text-xs text-stone-300 mb-4' : 'text-xs text-stone-600 mb-4'">{{ c.services }}</p>
                  <div class="flex flex-wrap gap-1.5 mb-4">
                    @for (tag of c.tags; track tag) {
                      <span
                        [class]="c.isUs
                          ? 'text-[10px] uppercase tracking-wider font-bold text-amber-900 bg-amber-100 border-amber-300 px-2 py-0.5 rounded border'
                          : (darkMode() ? 'text-[10px] uppercase tracking-wider font-bold text-stone-300 bg-stone-800 border-stone-700 px-2 py-0.5 rounded border' : 'text-[10px] uppercase tracking-wider font-bold text-stone-600 bg-stone-100 border-stone-200 px-2 py-0.5 rounded border')"
                      >
                        {{ tag }}
                      </span>
                    }
                  </div>
                </div>
                <div [class]="darkMode() ? 'pt-3 border-t border-stone-800 text-[10px] text-stone-400 font-mono italic flex justify-between items-center gap-2' : 'pt-3 border-t border-stone-200 text-[10px] text-stone-500 font-mono italic flex justify-between items-center gap-2'">
                  <span>{{ c.source }}</span>
                  @if (c.isUs) {
                    <a href="#contact" [class]="darkMode() ? 'text-amber-400 hover:text-amber-300 font-sans font-bold not-italic hover:underline whitespace-nowrap' : 'text-amber-800 hover:text-amber-600 font-sans font-bold not-italic hover:underline whitespace-nowrap'">
                      Request Quote &rarr;
                    </a>
                  } @else {
                    <a [href]="c.url" target="_blank" rel="noopener noreferrer" [class]="darkMode() ? 'text-amber-400 hover:text-amber-300 font-sans font-bold not-italic hover:underline whitespace-nowrap' : 'text-amber-800 hover:text-amber-600 font-sans font-bold not-italic hover:underline whitespace-nowrap'">
                      Visit Site &nearr;
                    </a>
                  }
                </div>
              </div>
            }
          </div>
        </div>

        <!-- 4. DOCUMENTED RISK WATCH -->
        <div id="market-risk" class="mb-20 scroll-mt-24">
          <div [class]="darkMode() ? 'bg-red-950/20 border border-red-900/50 rounded-3xl p-6 sm:p-10 shadow-sm' : 'bg-red-50/70 border border-red-200 rounded-3xl p-6 sm:p-10 shadow-sm'">
            <div class="mb-10">
              <div [class]="darkMode() ? 'text-xs font-bold text-red-400 uppercase tracking-widest mb-1' : 'text-xs font-bold text-red-700 uppercase tracking-widest mb-1'">
                Competitor Risk Intelligence
              </div>
              <h3 [class]="darkMode() ? 'text-2xl md:text-3xl font-serif font-bold text-white mb-3' : 'text-2xl md:text-3xl font-serif font-bold text-red-950 mb-3'">
                Documented Competitor Failure Modes &amp; Negative Reviews
              </h3>
              <p [class]="darkMode() ? 'text-red-200/80 leading-relaxed max-w-4xl text-sm' : 'text-red-900/80 leading-relaxed max-w-4xl text-sm'">
                To protect Rochester homeowners, we track public dispute records, BBB complaint files, and legal actions filed against local competitors. Below are verified failure cases in Monroe County and how Clark &amp; Wolcott guarantees you avoid these traps.
              </p>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
              @for (r of risks; track r.entity) {
                <div [class]="darkMode() ? 'bg-stone-900 p-6 rounded-2xl border border-stone-800 shadow-sm flex flex-col justify-between' : 'bg-white p-6 rounded-2xl border border-stone-200 shadow-sm flex flex-col justify-between'">
                  <div>
                    <div class="flex justify-between items-center mb-3 gap-2">
                      <h4 [class]="darkMode() ? 'font-serif font-bold text-white text-base flex items-center gap-1.5' : 'font-serif font-bold text-stone-900 text-base flex items-center gap-1.5'">
                        <a [href]="r.url" target="_blank" rel="noopener noreferrer" class="hover:underline flex items-center gap-1">
                          <span>{{ r.entity }}</span>
                          <mat-icon class="text-stone-400" style="font-size: 15px; width: 15px; height: 15px;">open_in_new</mat-icon>
                        </a>
                      </h4>
                      <span
                        [class]="r.severity === 'severe'
                          ? 'text-[10px] font-bold uppercase px-2.5 py-1 rounded-full border bg-red-100 border-red-300 text-red-700 whitespace-nowrap'
                          : (r.severity === 'high'
                            ? 'text-[10px] font-bold uppercase px-2.5 py-1 rounded-full border bg-orange-100 border-orange-300 text-orange-700 whitespace-nowrap'
                            : 'text-[10px] font-bold uppercase px-2.5 py-1 rounded-full border bg-yellow-100 border-yellow-300 text-yellow-800 whitespace-nowrap')"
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
                    <span>{{ r.source }}</span>
                    <a [href]="r.url" target="_blank" rel="noopener noreferrer" [class]="darkMode() ? 'text-red-400 hover:text-red-300 font-sans font-bold not-italic hover:underline whitespace-nowrap' : 'text-red-800 hover:text-red-600 font-sans font-bold not-italic hover:underline whitespace-nowrap'">
                      Source Record &nearr;
                    </a>
                  </div>
                </div>
              }
            </div>

            <!-- Market Alert -->
            <div [class]="darkMode() ? 'mt-10 bg-stone-900 rounded-xl p-6 border border-red-900/60 shadow-sm' : 'mt-10 bg-white rounded-xl p-6 border border-red-200 shadow-sm'">
              <h4 [class]="darkMode() ? 'text-lg font-serif font-bold text-red-400 mb-2 flex items-center gap-2' : 'text-lg font-serif font-bold text-red-900 mb-2 flex items-center gap-2'">
                <mat-icon class="text-red-500">warning</mat-icon>
                Market Alert: Transient &amp; Unlicensed Chimney/Masonry Scams
              </h4>
              <p [class]="darkMode() ? 'text-stone-300 text-sm leading-relaxed mb-4' : 'text-stone-700 text-sm leading-relaxed mb-4'">
                Transient operations under names like &ldquo;Mr. Chimney&rdquo; or &ldquo;Upstate Masonry Direct&rdquo; frequently solicit Monroe County neighborhoods. They use unmarked vans, demand high cash deposits, lack physical business addresses, and perform substandard work.
              </p>
              <div [class]="darkMode() ? 'grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-semibold text-red-300 border-t border-stone-800 pt-4' : 'grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-semibold text-red-800 border-t border-stone-100 pt-4'">
                <div class="flex items-center gap-2">
                  <mat-icon class="text-red-500" style="font-size: 16px; width: 16px; height: 16px;">close</mat-icon>
                  No Physical Rochester Yard
                </div>
                <div class="flex items-center gap-2">
                  <mat-icon class="text-red-500" style="font-size: 16px; width: 16px; height: 16px;">close</mat-icon>
                  No Workers&rsquo; Comp Certificate
                </div>
                <div class="flex items-center gap-2">
                  <mat-icon class="text-red-500" style="font-size: 16px; width: 16px; height: 16px;">close</mat-icon>
                  Unreasonable Deposit Demands
                </div>
              </div>
              <div [class]="darkMode() ? 'mt-3 text-[11px] text-stone-400 italic' : 'mt-3 text-[11px] text-stone-500 italic'">
                Sources: Upstate NY Better Business Bureau Scam Tracker, Monroe County Sheriff Consumer Advisory.
              </div>
            </div>
          </div>
        </div>

        <!-- 5. DATA SOURCES & REFERENCE INDEX -->
        <div id="market-sources" class="mb-20 scroll-mt-24">
          <div class="bg-stone-900 text-stone-100 rounded-3xl p-8 md:p-10 shadow-xl border border-stone-800">
            <h3 class="text-2xl text-white mb-2 font-serif font-bold">Data Sources &amp; Reference Index</h3>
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
        </div>

        <!-- 6. CLARK & WOLCOTT STANDARD VS COMPETITOR SHORTCUTS -->
        <div id="market-guide" class="scroll-mt-24">
          <div class="mb-10 text-center">
            <span [class]="darkMode() ? 'text-xs font-bold text-amber-400 uppercase tracking-widest' : 'text-xs font-bold text-amber-700 uppercase tracking-widest'">
              Why Work With Us
            </span>
            <h3 [class]="darkMode() ? 'text-2xl md:text-3xl font-serif font-bold text-white mb-2' : 'text-2xl md:text-3xl font-serif font-bold text-stone-900 mb-2'">
              Clark &amp; Wolcott Standard vs. Competitor Shortcuts
            </h3>
            <p [class]="darkMode() ? 'text-stone-400 max-w-2xl mx-auto text-sm' : 'text-stone-600 max-w-2xl mx-auto text-sm'">
              How our engineering and business practices protect your investment compared to conventional Rochester contractors.
            </p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div [class]="darkMode() ? 'p-6 bg-stone-900 border border-stone-800 rounded-xl shadow-sm hover:shadow-md transition flex flex-col justify-between' : 'p-6 bg-white border border-stone-200 rounded-xl shadow-sm hover:shadow-md transition flex flex-col justify-between'">
              <div>
                <div class="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center text-amber-800 font-bold mb-4">1</div>
                <h4 [class]="darkMode() ? 'font-serif font-bold mb-1 text-white' : 'font-serif font-bold mb-1 text-stone-900'">Deep Base Excavation</h4>
                <p [class]="darkMode() ? 'text-xs text-stone-400 mb-3' : 'text-xs text-stone-500 mb-3'">6-8&quot; for patios, 10-12&quot; for driveways with compacted NYS DOT Item 4 base.</p>
              </div>
              <div class="text-[11px] font-semibold text-amber-900 bg-amber-50 p-2.5 rounded border border-amber-200">
                <span class="block text-red-700 line-through font-normal mb-1">Competitors: 2-4&quot; base over wet clay</span>
                &check; Clark &amp; Wolcott Guarantee: Zero-Settlement Base Warranty
              </div>
            </div>

            <div [class]="darkMode() ? 'p-6 bg-stone-900 border border-stone-800 rounded-xl shadow-sm hover:shadow-md transition flex flex-col justify-between' : 'p-6 bg-white border border-stone-200 rounded-xl shadow-sm hover:shadow-md transition flex flex-col justify-between'">
              <div>
                <div class="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center text-amber-800 font-bold mb-4">2</div>
                <h4 [class]="darkMode() ? 'font-serif font-bold mb-1 text-white' : 'font-serif font-bold mb-1 text-stone-900'">Thermal Protection</h4>
                <p [class]="darkMode() ? 'text-xs text-stone-400 mb-3' : 'text-xs text-stone-500 mb-3'">1/2-inch pre-formed expansion joints where concrete touches foundations.</p>
              </div>
              <div class="text-[11px] font-semibold text-amber-900 bg-amber-50 p-2.5 rounded border border-amber-200">
                <span class="block text-red-700 line-through font-normal mb-1">Competitors: Skip joints to save $150</span>
                &check; Clark &amp; Wolcott Guarantee: 100% Thermal Expansion Compliance
              </div>
            </div>

            <div [class]="darkMode() ? 'p-6 bg-stone-900 border border-stone-800 rounded-xl shadow-sm hover:shadow-md transition flex flex-col justify-between' : 'p-6 bg-white border border-stone-200 rounded-xl shadow-sm hover:shadow-md transition flex flex-col justify-between'">
              <div>
                <div class="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center text-amber-800 font-bold mb-4">3</div>
                <h4 [class]="darkMode() ? 'font-serif font-bold mb-1 text-white' : 'font-serif font-bold mb-1 text-stone-900'">Safe Deposit Policy</h4>
                <p [class]="darkMode() ? 'text-xs text-stone-400 mb-3' : 'text-xs text-stone-500 mb-3'">Initial deposits capped at 10-15% tied directly to material delivery.</p>
              </div>
              <div class="text-[11px] font-semibold text-amber-900 bg-amber-50 p-2.5 rounded border border-amber-200">
                <span class="block text-red-700 line-through font-normal mb-1">Competitors: Demand 50% upfront cash</span>
                &check; Clark &amp; Wolcott Guarantee: Milestones Paid After Inspection
              </div>
            </div>

            <div [class]="darkMode() ? 'p-6 bg-stone-900 border border-stone-800 rounded-xl shadow-sm hover:shadow-md transition flex flex-col justify-between' : 'p-6 bg-white border border-stone-200 rounded-xl shadow-sm hover:shadow-md transition flex flex-col justify-between'">
              <div>
                <div class="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center text-amber-800 font-bold mb-4">4</div>
                <h4 [class]="darkMode() ? 'font-serif font-bold mb-1 text-white' : 'font-serif font-bold mb-1 text-stone-900'">Full Coverage Protection</h4>
                <p [class]="darkMode() ? 'text-xs text-stone-400 mb-3' : 'text-xs text-stone-500 mb-3'">Active $2M General Liability and NYS Workers&rsquo; Comp provided upfront.</p>
              </div>
              <div class="text-[11px] font-semibold text-amber-900 bg-amber-50 p-2.5 rounded border border-amber-200">
                <span class="block text-red-700 line-through font-normal mb-1">Competitors: Lapsed or solo policies</span>
                &check; Clark &amp; Wolcott Guarantee: Certificate sent directly from insurer
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  `
})
export class UsVsCompetitorsComponent {
  readonly darkMode = input<boolean>(true);
  readonly competitorFilter = signal<'all' | 'specialist'>('all');

  readonly comparisonRows: ComparisonRow[] = [
    {
      feature: 'Experience & History',
      usTitle: '35+ Years (Established 1991)',
      usDetail: 'Over three decades of specialized historic restoration & residential construction across Upstate NY.',
      competitorTitle: 'Average 1–5 Years',
      competitorDetail: 'High turnover contractors or generalists without dedicated historic masonry training.'
    },
    {
      feature: 'Mortar Matching & Historic Preservation',
      usTitle: 'Custom Lime Mortar Analysis',
      usDetail: 'Tests original aggregate composition; uses vapor-permeable lime mortar to protect soft historic brick from spalling.',
      competitorTitle: 'Off-the-Shelf Portland Cement',
      competitorDetail: 'Premixed hard cement traps moisture in old walls, cracking historic bricks in freeze-thaw cycles.'
    },
    {
      feature: 'Excavation & Sub-Base Prep',
      usTitle: '6-8" Compaction / 42"+ Footers',
      usDetail: 'Full NYS DOT Item 4 base, heavy plate compaction, and 42"+ frost line footers in Monroe County.',
      competitorTitle: 'Shallow 2-4" Base over Clay',
      competitorDetail: 'Skips excavation depth to quote low; leads to severe patio shifting and wall buckling after 1 winter.'
    },
    {
      feature: 'Deposit & Financial Policy',
      usTitle: '10–15% Deposit / Material Tied',
      usDetail: 'Protected financial schedule tied strictly to material delivery and milestone customer approvals.',
      competitorTitle: '30%–50% Upfront Cash Demand',
      competitorDetail: 'Demands massive upfront cash deposits; high risk of project delays or mid-project abandonment.'
    },
    {
      feature: "Insurance & Workers' Comp",
      usTitle: "$2M General Liability + Workers' Comp",
      usDetail: 'Active policies with certificate sent directly from insurance carrier prior to work commencing.',
      competitorTitle: 'Lapsed or Missing Policies',
      competitorDetail: 'Uninsured workers place property damage and injury liability directly onto the homeowner.'
    },
    {
      feature: 'Owner Oversight & Lead Mason',
      usTitle: 'Jeff Clark Lead Supervision',
      usDetail: 'Direct master mason oversight on every job site ensures meticulous execution and craftsmanship.',
      competitorTitle: 'Subcontracted Day Labor',
      competitorDetail: 'Unsupervised crews with varying skill levels; sales rep disappears after signing.'
    }
  ];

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
      url: '#hero',
      isUs: true
    },
    {
      name: 'WP Home Renovations',
      score: '9.8',
      reviews: 128,
      services: 'General Masonry, Remodeling',
      tags: ['High Volume', 'Competitor'],
      type: 'all',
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
      type: 'all',
      source: 'Source: Google Business Profile',
      url: 'http://bmbhardscapes.com/'
    },
    {
      name: 'Keystone Masonry',
      score: '10.0',
      reviews: 2,
      services: 'General Block & Stonework',
      tags: ['General Masonry'],
      type: 'all',
      source: 'Source: Regional Trade Registry',
      url: 'https://stonemasonryny.com/'
    }
  ];

  readonly filteredCompetitors = computed(() => {
    const filter = this.competitorFilter();
    if (filter === 'all') {
      return this.competitors;
    }
    return this.competitors.filter((c) => c.type === 'specialist');
  });

  readonly risks: CompetitorRisk[] = [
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

  scrollToSubSection(event: Event, id: string) {
    event.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }
}
