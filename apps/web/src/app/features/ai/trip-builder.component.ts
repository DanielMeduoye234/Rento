import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AiApiService, TripPlanResponse } from '../../core/services/ai-api.service';

@Component({
  selector: 'app-trip-builder',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="max-w-4xl mx-auto px-4 py-10 space-y-8">
      
      <div class="text-center space-y-2">
        <span class="text-xs font-mono uppercase text-aurora-400">AI Experience Planner</span>
        <h1 class="font-display font-extrabold text-3xl sm:text-4xl text-white">Custom Trip Builder Wizard</h1>
        <p class="text-xs text-white/60">Generate a personalized multi-day itinerary and ranked pod selection.</p>
      </div>

      <div class="glass-card p-8 rounded-3xl border border-white/10 space-y-6">
        
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label class="block text-xs font-mono text-white/60 uppercase mb-1">Occasion</label>
            <select [(ngModel)]="req.occasion" class="w-full glass-input rounded-xl px-3 py-2 text-xs bg-obsidian-950">
              <option value="Anniversary">Anniversary</option>
              <option value="Proposal">Marriage Proposal</option>
              <option value="Stargazing Retreat">Stargazing Retreat</option>
              <option value="Wellness Escape">Wellness Escape</option>
              <option value="Remote Work Sprint">Remote Work Sprint</option>
            </select>
          </div>

          <div>
            <label class="block text-xs font-mono text-white/60 uppercase mb-1">Vibe & Atmosphere</label>
            <select [(ngModel)]="req.vibe" class="w-full glass-input rounded-xl px-3 py-2 text-xs bg-obsidian-950">
              <option value="stargazing romantic">Romantic Celestial</option>
              <option value="wellness sauna">Nordic Sauna Wellness</option>
              <option value="creator production">Creator & Production</option>
              <option value="family adventure">Family Adventure</option>
            </select>
          </div>

          <div>
            <label class="block text-xs font-mono text-white/60 uppercase mb-1">Destination</label>
            <input [(ngModel)]="req.location" class="w-full glass-input rounded-xl px-3 py-2 text-xs" />
          </div>

          <div>
            <label class="block text-xs font-mono text-white/60 uppercase mb-1">Guests</label>
            <select [(ngModel)]="req.guests" class="w-full glass-input rounded-xl px-3 py-2 text-xs bg-obsidian-950">
              <option [ngValue]="1">1 Guest</option>
              <option [ngValue]="2">2 Guests</option>
              <option [ngValue]="3">3 Guests</option>
              <option [ngValue]="4">4 Guests</option>
            </select>
          </div>
        </div>

        <button (click)="generatePlan()" [disabled]="aiApi.isAiLoading()" class="btn-primary w-full py-3.5 text-xs font-bold rounded-xl flex items-center justify-center gap-2">
          @if (aiApi.isAiLoading()) {
            <span class="w-4 h-4 rounded-full border-2 border-obsidian-950 border-t-transparent animate-spin"></span>
            <span>Generating AI Itinerary...</span>
          } @else {
            <span>Generate Customized Trip Plan</span>
          }
        </button>

      </div>

      <!-- Result Itinerary -->
      @if (plan) {
        <div class="glass-card p-8 rounded-3xl border border-aurora-500/30 space-y-6">
          <div>
            <span class="text-xs font-mono text-aurora-400 uppercase">AI Recommended Plan</span>
            <h2 class="font-display font-extrabold text-2xl text-white mt-1">{{ plan.summary }}</h2>
            <p class="text-xs text-white/60 mt-1">{{ plan.delivery_notes }}</p>
          </div>

          <div class="space-y-4">
            @for (day of plan.itinerary; track day.day) {
              <div class="p-4 bg-white/5 rounded-2xl border border-white/10 space-y-2">
                <div class="font-display font-bold text-sm text-aurora-400">Day {{ day.day }}: {{ day.title }}</div>
                <div class="space-y-1 text-xs text-white/70">
                  @for (s of day.schedule; track s.time) {
                    <div class="flex gap-2">
                      <span class="font-mono text-white/50">{{ s.time }}</span>
                      <span class="font-bold text-white">{{ s.activity }}:</span>
                      <span>{{ s.details }}</span>
                    </div>
                  }
                </div>
              </div>
            }
          </div>

          <div class="pt-4 border-t border-white/10 flex justify-end">
            <a routerLink="/pods/aurora-glass-sanctuary/configure" class="btn-primary text-xs px-6 py-2.5">
              Proceed with Recommended Pod
            </a>
          </div>
        </div>
      }

    </div>
  `
})
export class TripBuilderComponent {
  public aiApi = inject(AiApiService);

  public req = {
    occasion: 'Anniversary',
    vibe: 'stargazing romantic',
    location: 'Aspen, Colorado',
    dates: { start: '2026-09-10', end: '2026-09-13' },
    guests: 2,
    budget: '$500/night'
  };

  public plan: TripPlanResponse | undefined;

  async generatePlan() {
    this.plan = await this.aiApi.generateTripPlan(this.req);
  }
}
