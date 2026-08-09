import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AiApiService, ConciergeChatResponse } from '../../core/services/ai-api.service';
import { AIConciergeMessage } from '@rento/shared';

@Component({
  selector: 'app-concierge-page',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="max-w-4xl mx-auto px-4 py-10 space-y-6">
      
      <!-- Concierge Header -->
      <div class="text-center space-y-2">
        <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel border border-aurora-500/30 text-xs font-mono text-aurora-400">
          <span class="w-2 h-2 rounded-full bg-aurora-400 animate-pulse"></span>
          <span>Grounded Inventory Assistant</span>
        </div>
        <h1 class="font-display font-extrabold text-3xl sm:text-4xl text-ivory-50">RENTO AI Concierge</h1>
        <p class="text-xs sm:text-sm text-white/60 max-w-lg mx-auto">
          Describe your occasion, location, weather tolerance, or budget. Our AI matches you with available pods and generates custom itineraries.
        </p>
      </div>

      <!-- Chat Messages Container -->
      <div class="glass-card rounded-3xl p-6 border border-white/10 h-[520px] flex flex-col justify-between overflow-hidden">
        
        <div class="overflow-y-auto space-y-4 pr-2 flex-grow">
          @for (msg of messages; track msg.id) {
            <div class="flex gap-3" [class.justify-end]="msg.role === 'user'">
              
              @if (msg.role === 'assistant') {
                <div class="w-8 h-8 rounded-full bg-aurora-500/20 border border-aurora-500/30 flex items-center justify-center shrink-0">
                  <svg class="w-4 h-4 text-aurora-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
                </div>
              }

              <div class="max-w-xl space-y-3">
                <div 
                  class="p-4 rounded-2xl text-xs sm:text-sm leading-relaxed"
                  [ngClass]="msg.role === 'assistant' ? 'bg-aurora-500/10 border border-aurora-500/20 text-ivory-50' : 'bg-white/10 text-white'">
                  {{ msg.content }}
                </div>

                <!-- Structured Pod Recommendation Cards inside Assistant Message -->
                @if (msg.recommendedPodSlugs && msg.recommendedPodSlugs.length > 0) {
                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    @for (slug of msg.recommendedPodSlugs; track slug) {
                      <div class="glass-card p-3 rounded-xl border border-white/10 flex items-center justify-between">
                        <div>
                          <div class="font-display font-bold text-xs text-white capitalize">{{ slug.replace('-', ' ') }}</div>
                          <div class="text-[10px] text-aurora-400">Match Score 98%</div>
                        </div>
                        <a [routerLink]="['/pods', slug]" class="btn-primary text-[10px] px-3 py-1">Inspect 3D</a>
                      </div>
                    }
                  </div>
                }
              </div>

            </div>
          }

          @if (aiApi.isAiLoading()) {
            <div class="flex items-center gap-3">
              <div class="w-8 h-8 rounded-full bg-aurora-500/20 border border-aurora-500/30 flex items-center justify-center">
                <span class="w-2 h-2 rounded-full bg-aurora-400 animate-ping"></span>
              </div>
              <div class="text-xs font-mono text-white/50 animate-pulse">AI Concierge is analyzing inventory...</div>
            </div>
          }
        </div>

        <!-- Input Box & Suggested Prompts -->
        <div class="pt-4 border-t border-white/10 space-y-3">
          <!-- Suggested Prompts Pills -->
          <div class="flex flex-wrap gap-2">
            @for (p of suggestedPrompts; track p) {
              <button (click)="sendMessage(p)" class="text-[11px] font-mono bg-white/5 hover:bg-white/10 border border-white/10 px-3 py-1 rounded-full text-white/70">
                {{ p }}
              </button>
            }
          </div>

          <div class="flex items-center gap-2">
            <input 
              [(ngModel)]="userPrompt" 
              (keyup.enter)="sendMessage(userPrompt)" 
              placeholder="Ask about stargazing pods, sauna escapes, or delivery locations..." 
              class="w-full glass-input rounded-2xl px-4 py-3 text-xs sm:text-sm" />

            <button (click)="sendMessage(userPrompt)" [disabled]="aiApi.isAiLoading() || !userPrompt.trim()" class="btn-primary px-6 py-3 text-xs font-bold rounded-2xl shrink-0">
              Send
            </button>
          </div>
        </div>

      </div>

    </div>
  `
})
export class ConciergePageComponent {
  public aiApi = inject(AiApiService);

  public userPrompt = '';
  public suggestedPrompts = [
    'Find stargazing pods in Aspen under $500/night',
    'Which pod includes a cedar sauna deck for Lake Tahoe?',
    'Show me pods with satellite WiFi for remote work'
  ];

  public messages: AIConciergeMessage[] = [
    {
      id: 'm1',
      role: 'assistant',
      content: 'Welcome to RENTO AI Concierge! How can I assist with your 3D escape pod search today?',
      timestamp: new Date().toISOString(),
      suggestedPrompts: this.suggestedPrompts
    }
  ];

  async sendMessage(promptText: string) {
    if (!promptText.trim()) return;

    const userMsg: AIConciergeMessage = {
      id: 'u_' + Date.now(),
      role: 'user',
      content: promptText,
      timestamp: new Date().toISOString()
    };

    this.messages = [...this.messages, userMsg];
    this.userPrompt = '';

    const res: ConciergeChatResponse = await this.aiApi.sendConciergeMessage(promptText);

    const assistantMsg: AIConciergeMessage = {
      id: 'a_' + Date.now(),
      role: 'assistant',
      content: res.reply,
      timestamp: new Date().toISOString(),
      recommendedPodSlugs: res.recommended_pods.map(p => p.pod_slug)
    };

    this.messages = [...this.messages, assistantMsg];
  }
}
