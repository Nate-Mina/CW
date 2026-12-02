import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  effect,
  inject,
  input,
  signal,
  untracked,
  viewChild
} from '@angular/core';
import { MatIconModule } from '@angular/material/icon';

export interface BeforeAfterProject {
  id: string;
  title: string;
  location: string;
  year?: string;
  beforeImage: string;
  afterImage: string;
  beforeDesc: string;
  afterDesc: string;
  techniques: string[];
  summary: string;
}

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-before-after-slider',
  imports: [MatIconModule],
  template: `
    <div class="w-full bg-stone-900 rounded-3xl border border-stone-800 p-4 sm:p-8 text-white shadow-2xl overflow-hidden">
      <!-- Top Header & Project Selector -->
      <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8 border-b border-stone-800 pb-6">
        <div>
          <div class="flex items-center gap-2 mb-2">
            <span class="px-3 py-1 rounded-full text-xs font-bold text-amber-950 bg-amber-400 inline-flex items-center gap-1 uppercase tracking-wider">
              <mat-icon style="font-size: 14px; width: 14px; height: 14px;">compare</mat-icon>
              Historic Comparison
            </span>
            <span class="text-xs text-stone-400 uppercase tracking-wider font-semibold">Slide to Inspect Craftsmanship</span>
          </div>
          <h3 class="text-2xl sm:text-3xl font-serif font-bold text-white">
            {{ activeProject().title }}
          </h3>
          <p class="text-stone-300 text-xs sm:text-sm mt-1 font-light flex items-center gap-2">
            <span class="inline-flex items-center text-amber-400">
              <mat-icon class="text-sm" style="font-size: 16px; width: 16px; height: 16px;">location_on</mat-icon>
              {{ activeProject().location }}
            </span>
            <span class="text-stone-600">&bull;</span>
            <span class="text-stone-400">Rochester & Upstate NY Landmark Restoration</span>
          </p>
        </div>

        <!-- Project Selector Buttons -->
        <div class="flex flex-wrap gap-2">
          @for (proj of projects; track proj.id) {
            <button
              type="button"
              (click)="selectProject(proj)"
              [class]="activeProject().id === proj.id ? 'px-3.5 py-2 rounded-xl text-xs font-bold bg-amber-500 text-stone-950 shadow-md flex items-center gap-1.5 transition-all' : 'px-3.5 py-2 rounded-xl text-xs font-semibold bg-stone-800/90 text-stone-300 hover:bg-stone-700 border border-stone-700 transition-all flex items-center gap-1.5'"
            >
              <mat-icon style="font-size: 16px; width: 16px; height: 16px;">
                {{ activeProject().id === proj.id ? 'radio_button_checked' : 'radio_button_unchecked' }}
              </mat-icon>
              <span>{{ proj.title.split(' ')[0] }} {{ proj.title.split(' ')[1] || '' }}</span>
            </button>
          }
        </div>
      </div>

      <!-- Main Comparison View Container -->
      <div class="relative w-full rounded-2xl overflow-hidden border border-stone-700 shadow-2xl bg-black select-none">
        <!-- Mode: Interactive Split Slider -->
        @if (viewMode() === 'split') {
          <div
            #sliderStage
            tabindex="0"
            role="slider"
            aria-label="Before and after masonry restoration comparison slider"
            aria-valuemin="0"
            aria-valuemax="100"
            [attr.aria-valuenow]="sliderPosition()"
            class="relative aspect-[4/3] sm:aspect-[16/9] w-full cursor-ew-resize overflow-hidden touch-none select-none focus:outline-none focus:ring-2 focus:ring-amber-400"
            (pointerdown)="onPointerDown($event)"
            (pointermove)="onPointerMove($event)"
            (pointerup)="onPointerUp($event)"
            (pointercancel)="onPointerUp($event)"
            (lostpointercapture)="stopDragging()"
            (keydown)="handleKeyDown($event)"
            (dragstart)="$event.preventDefault()"
          >
            <!-- After Image (Base Layer - 100% width) -->
            <div class="absolute inset-0 w-full h-full pointer-events-none">
              <img
                [src]="activeProject().afterImage"
                [alt]="activeProject().title + ' - After Restoration'"
                referrerpolicy="no-referrer"
                draggable="false"
                class="w-full h-full object-cover select-none"
              />
              <!-- After Badge -->
              <div class="absolute top-4 right-4 z-10 px-3 py-1.5 rounded-lg bg-emerald-950/85 border border-emerald-500/50 text-emerald-300 text-xs font-bold uppercase tracking-wider backdrop-blur-md flex items-center gap-1.5 shadow-lg">
                <mat-icon class="text-sm text-emerald-400">check_circle</mat-icon>
                <span>RESTORED (After)</span>
              </div>
            </div>

            <!-- Before Image (Clipped Overlay Layer using clip-path for pixel-accurate alignment) -->
            <div
              class="absolute inset-0 w-full h-full pointer-events-none"
              [style.clip-path]="'inset(0 ' + (100 - sliderPosition()) + '% 0 0)'"
            >
              <img
                [src]="activeProject().beforeImage"
                [alt]="activeProject().title + ' - Before Restoration'"
                referrerpolicy="no-referrer"
                draggable="false"
                class="w-full h-full object-cover select-none"
              />
              <!-- Before Badge -->
              <div class="absolute top-4 left-4 z-10 px-3 py-1.5 rounded-lg bg-red-950/85 border border-red-500/50 text-red-300 text-xs font-bold uppercase tracking-wider backdrop-blur-md flex items-center gap-1.5 shadow-lg">
                <mat-icon class="text-sm text-red-400">warning</mat-icon>
                <span>DETERIORATED (Before)</span>
              </div>
            </div>

            <!-- Vertical Divider Bar -->
            <div
              class="absolute top-0 bottom-0 z-20 w-1 bg-amber-400 shadow-[0_0_15px_rgba(245,158,11,0.8)] -ml-0.5 pointer-events-none"
              [style.left.%]="sliderPosition()"
            >
              <!-- Draggable Slider Handle -->
              <div class="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-11 h-11 rounded-full bg-amber-500 text-stone-950 font-bold border-2 border-white shadow-2xl flex items-center justify-center transform transition-transform">
                <mat-icon class="rotate-90" style="font-size: 20px; width: 20px; height: 20px;">unfold_more</mat-icon>
              </div>
            </div>
          </div>
        } @else if (viewMode() === 'side') {
          <!-- Mode: Side-by-Side Dual Column -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-2 p-2 bg-stone-950">
            <!-- Before Card -->
            <div class="relative aspect-[4/3] rounded-xl overflow-hidden border border-red-900/60">
              <img
                [src]="activeProject().beforeImage"
                [alt]="activeProject().title + ' Before'"
                referrerpolicy="no-referrer"
                draggable="false"
                class="w-full h-full object-cover select-none"
              />
              <div class="absolute top-3 left-3 px-3 py-1 rounded bg-red-950/90 text-red-300 text-xs font-bold uppercase tracking-wider border border-red-500/40">
                Original Deteriorated State
              </div>
            </div>

            <!-- After Card -->
            <div class="relative aspect-[4/3] rounded-xl overflow-hidden border border-emerald-900/60">
              <img
                [src]="activeProject().afterImage"
                [alt]="activeProject().title + ' After'"
                referrerpolicy="no-referrer"
                draggable="false"
                class="w-full h-full object-cover select-none"
              />
              <div class="absolute top-3 right-3 px-3 py-1 rounded bg-emerald-950/90 text-emerald-300 text-xs font-bold uppercase tracking-wider border border-emerald-500/40">
                Restored Craftsmanship
              </div>
            </div>
          </div>
        }

        <!-- Interactive Control Bar below image -->
        <div class="bg-stone-950 p-4 sm:p-6 border-t border-stone-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <!-- Slider Position Quick Presets & Play Animation -->
          <div class="flex flex-wrap items-center gap-2 w-full md:w-auto justify-center md:justify-start">
            <span class="text-xs text-stone-400 font-semibold mr-1 hidden sm:inline">Presets:</span>
            
            <button
              type="button"
              (click)="setSliderPos(0)"
              [class]="sliderPosition() === 0 ? 'px-3 py-1.5 rounded-lg text-xs font-bold bg-emerald-900 text-white border border-emerald-500' : 'px-3 py-1.5 rounded-lg text-xs font-medium bg-stone-800 text-stone-300 hover:bg-stone-700'"
            >
              100% After
            </button>

            <button
              type="button"
              (click)="setSliderPos(50)"
              [class]="sliderPosition() === 50 ? 'px-3 py-1.5 rounded-lg text-xs font-bold bg-amber-500 text-stone-950' : 'px-3 py-1.5 rounded-lg text-xs font-medium bg-stone-800 text-stone-300 hover:bg-stone-700'"
            >
              50 / 50 Split
            </button>

            <button
              type="button"
              (click)="setSliderPos(100)"
              [class]="sliderPosition() === 100 ? 'px-3 py-1.5 rounded-lg text-xs font-bold bg-red-900 text-white border border-red-500' : 'px-3 py-1.5 rounded-lg text-xs font-medium bg-stone-800 text-stone-300 hover:bg-stone-700'"
            >
              100% Before
            </button>

            <button
              type="button"
              (click)="toggleAutoSlide()"
              [class]="isAutoSliding() ? 'px-3 py-1.5 rounded-lg text-xs font-bold bg-amber-400 text-stone-950 flex items-center gap-1 shadow-md' : 'px-3 py-1.5 rounded-lg text-xs font-medium bg-stone-800 text-amber-400 hover:bg-stone-700 flex items-center gap-1'"
            >
              <mat-icon style="font-size: 15px; width: 15px; height: 15px;">
                {{ isAutoSliding() ? 'pause' : 'play_arrow' }}
              </mat-icon>
              <span>{{ isAutoSliding() ? 'Pause Animation' : 'Auto Comparison' }}</span>
            </button>
          </div>

          <!-- View Mode Toggle (Split / Side-by-side) -->
          <div class="flex items-center gap-2 bg-stone-900 p-1 rounded-xl border border-stone-800">
            <button
              type="button"
              (click)="viewMode.set('split')"
              [class]="viewMode() === 'split' ? 'px-3 py-1.5 rounded-lg text-xs font-bold bg-amber-500 text-stone-950' : 'px-3 py-1.5 rounded-lg text-xs font-medium text-stone-400 hover:text-white'"
            >
              Interactive Slider
            </button>
            <button
              type="button"
              (click)="viewMode.set('side')"
              [class]="viewMode() === 'side' ? 'px-3 py-1.5 rounded-lg text-xs font-bold bg-amber-500 text-stone-950' : 'px-3 py-1.5 rounded-lg text-xs font-medium text-stone-400 hover:text-white'"
            >
              Side-by-Side
            </button>
          </div>
        </div>
      </div>

      <!-- Restoration Techniques & Case Details -->
      <div class="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-stone-800">
        <!-- Col 1: Before Condition -->
        <div class="bg-stone-950/80 p-5 rounded-2xl border border-red-950/80 space-y-2">
          <div class="flex items-center justify-between">
            <span class="text-xs font-bold text-red-400 uppercase tracking-wider flex items-center gap-1">
              <mat-icon class="text-sm">warning_amber</mat-icon>
              Original Issue
            </span>
            <span class="text-[10px] text-stone-500">Prior State</span>
          </div>
          <p class="text-xs text-stone-300 font-light leading-relaxed">
            {{ activeProject().beforeDesc }}
          </p>
        </div>

        <!-- Col 2: Restoration Techniques -->
        <div class="bg-stone-950/80 p-5 rounded-2xl border border-amber-900/60 space-y-2">
          <div class="flex items-center justify-between">
            <span class="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1">
              <mat-icon class="text-sm">construction</mat-icon>
              Techniques Applied
            </span>
            <span class="text-[10px] text-stone-500">35+ Yrs Expertise</span>
          </div>
          <ul class="space-y-1 text-xs text-stone-300 font-medium">
            @for (tech of activeProject().techniques; track tech) {
              <li class="flex items-center gap-1.5">
                <mat-icon class="text-amber-500 text-sm" style="font-size: 14px; width: 14px; height: 14px;">check</mat-icon>
                <span>{{ tech }}</span>
              </li>
            }
          </ul>
        </div>

        <!-- Col 3: Craftsmanship Outcome -->
        <div class="bg-stone-950/80 p-5 rounded-2xl border border-emerald-950/80 space-y-2">
          <div class="flex items-center justify-between">
            <span class="text-xs font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1">
              <mat-icon class="text-sm">verified</mat-icon>
              Preservation Result
            </span>
            <span class="text-[10px] text-emerald-500/80 font-bold">Landmark Grade</span>
          </div>
          <p class="text-xs text-stone-300 font-light leading-relaxed">
            {{ activeProject().afterDesc }}
          </p>
        </div>
      </div>
    </div>
  `
})
export class BeforeAfterSliderComponent {
  private readonly destroyRef = inject(DestroyRef);
  readonly sliderStage = viewChild<ElementRef<HTMLDivElement>>('sliderStage');

  readonly projectId = input<string | null>(null);

  readonly sliderPosition = signal<number>(50); // percentage 0 to 100 (width of Before layer)
  readonly isDragging = signal<boolean>(false);
  readonly isAutoSliding = signal<boolean>(false);
  readonly viewMode = signal<'split' | 'side'>('split');

  private autoSlideInterval: ReturnType<typeof setInterval> | null = null;

  projects: BeforeAfterProject[] = [
    {
      id: 'chimney-restoration',
      title: '19th-Century Historic Chimney Rebuild',
      location: 'Brighton Landmark Victorian District',
      beforeImage: '/images/before-after/historic_chimney_before_1786033351022.jpg',
      afterImage: '/images/before-after/historic_chimney_after_1786033364414.jpg',
      beforeDesc: 'Severely cracked and eroded mortar joints, spalling brick courses, and moss ingress causing interior water seepage.',
      afterDesc: 'Complete hand-tuckpointed rebuild using custom aggregate lime mortar matched to original 1890 color and a hand-poured concrete crown.',
      techniques: [
        'Custom Hydrated Lime Mortar Matching',
        'Spalled Brick Course Replacement',
        'Reinforced Poured Concrete Crown',
        'Historic Tuckpointing Tooling'
      ],
      summary: 'Restoring Victorian roofline chimney to historical landmark standards while eliminating water infiltration.'
    },
    {
      id: 'stone-foundation',
      title: '100-Year Fieldstone Foundation Stabilization',
      location: 'Canandaigua Historic Estate (Est. 1885)',
      beforeImage: '/images/before-after/stone_foundation_before_1786033378513.jpg',
      afterImage: '/images/before-after/stone_foundation_after_1786033391106.jpg',
      beforeDesc: 'Washed-out original lime mortar, loose fieldstones, deep gaps allowing moisture and earth pressure deformation.',
      afterDesc: 'Deep mortar joint raking, structural stone resetting, and breathable lime slurry repointing for long-term foundation wall strength.',
      techniques: [
        'Deep Mortar Raking & Cavity Cleanout',
        'Natural Fieldstone Resetting',
        'Breathable Aggregate Lime Slurry',
        'Exterior Moisture Ingress Protection'
      ],
      summary: 'Stabilizing 1880s fieldstone basement foundation wall without destroying original architectural stone aesthetics.'
    },
    {
      id: 'brick-facade',
      title: 'Landmark Red Brick Facade Tuckpointing',
      location: 'East Avenue Historic District, Rochester NY',
      beforeImage: '/images/before-after/brick_facade_before_1786033440911.jpg',
      afterImage: '/images/before-after/brick_facade_after_1786033500900.jpg',
      beforeDesc: 'Dark soot staining, failing Portland cement repointing causing brick face cracking and thermal expansion damage.',
      afterDesc: 'Careful removal of hard cement mortar, installation of flexible soft lime mortar, and grapevine joint tooling.',
      techniques: [
        'Soft Lime Mortar Formulation',
        'Grapevine Joint Tooling',
        'Soot & Efflorescence Washing',
        'Preservation Board Compliance'
      ],
      summary: 'Historic red brick facade restoration engineered to let soft historic bricks breathe without spalling.'
    },
    {
      id: 'heritage-pier',
      title: 'Heritage Fieldstone Pier & Wall Restoration',
      location: 'Pittsford Village Historic Home',
      beforeImage: '/images/before-after/heritage_pier_before_1796181716567.jpg',
      afterImage: '/images/before-after/heritage_pier_after_1796181717101.jpg',
      beforeDesc: 'Deteriorated mortar between historic fieldstones on porch pier, structural settling and vegetation growth.',
      afterDesc: 'Fully repointed stone pier with structural tie-ins and stone face restoration matching surrounding wall architecture.',
      techniques: [
        'Structural Stone Pier Reinforcement',
        'Historical Aggregate Blending',
        'Custom Joint Profiling'
      ],
      summary: 'Preserving rustic fieldstone entry piers with modern structural tie-ins and historic mortar matching.'
    }
  ];

  readonly activeProject = signal<BeforeAfterProject>(this.projects[0]);

  constructor() {
    this.destroyRef.onDestroy(() => this.stopAutoSlide());
    effect(() => {
      const targetId = this.projectId();
      if (!targetId) return;
      const match = this.projects.find((p) => p.id === targetId);
      if (match) {
        untracked(() => this.selectProject(match));
      }
    });
  }

  selectProject(proj: BeforeAfterProject) {
    this.activeProject.set(proj);
    this.sliderPosition.set(50);
    this.stopAutoSlide();
  }

  setSliderPos(pos: number) {
    this.viewMode.set('split');
    this.sliderPosition.set(pos);
    this.stopAutoSlide();
  }

  toggleAutoSlide() {
    if (this.isAutoSliding()) {
      this.stopAutoSlide();
    } else {
      this.viewMode.set('split');
      this.startAutoSlide();
    }
  }

  private startAutoSlide() {
    this.stopAutoSlide();
    this.isAutoSliding.set(true);
    let direction = 1; // 1 for right, -1 for left
    this.autoSlideInterval = setInterval(() => {
      const current = this.sliderPosition();
      if (current >= 95) direction = -1;
      if (current <= 5) direction = 1;
      this.sliderPosition.set(Math.max(0, Math.min(100, current + direction)));
    }, 40);
  }

  private stopAutoSlide() {
    this.isAutoSliding.set(false);
    if (this.autoSlideInterval) {
      clearInterval(this.autoSlideInterval);
      this.autoSlideInterval = null;
    }
  }

  onPointerDown(event: PointerEvent) {
    if (event.pointerType === 'mouse' && event.button !== 0) {
      return;
    }
    event.preventDefault();
    const target = event.currentTarget as HTMLElement | null;
    target?.focus?.({ preventScroll: true });
    try {
      target?.setPointerCapture?.(event.pointerId);
    } catch {
      // Ignore if pointer capture is unsupported
    }
    this.isDragging.set(true);
    this.stopAutoSlide();
    this.updatePositionFromClientX(event.clientX);
  }

  onPointerMove(event: PointerEvent) {
    if (!this.isDragging()) return;
    this.updatePositionFromClientX(event.clientX);
  }

  onPointerUp(event: PointerEvent) {
    if (!this.isDragging()) return;
    const target = event.currentTarget as HTMLElement | null;
    try {
      if (target?.hasPointerCapture?.(event.pointerId)) {
        target.releasePointerCapture(event.pointerId);
      }
    } catch {
      // Ignore release errors
    }
    this.isDragging.set(false);
  }

  stopDragging() {
    this.isDragging.set(false);
  }

  private updatePositionFromClientX(clientX: number) {
    const el = this.sliderStage()?.nativeElement;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;

    const offsetX = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (offsetX / rect.width) * 100));
    this.sliderPosition.set(Math.round(percentage));
  }

  handleKeyDown(event: KeyboardEvent) {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      this.setSliderPos(Math.max(0, this.sliderPosition() - 5));
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      this.setSliderPos(Math.min(100, this.sliderPosition() + 5));
    } else if (event.key === 'Home') {
      event.preventDefault();
      this.setSliderPos(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      this.setSliderPos(100);
    }
  }
}
