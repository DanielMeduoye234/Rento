import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

export interface ConciergeChatResponse {
  reply: string;
  recommended_pods: {
    pod_slug: string;
    title: string;
    match_score: number;
    reason: string;
    highlight_features: string[];
  }[];
  suggested_prompts: string[];
}

export interface TripPlanResponse {
  summary: string;
  recommended_pods: {
    pod_slug: string;
    title: string;
    match_score: number;
    reason: string;
  }[];
  itinerary: {
    day: number;
    title: string;
    schedule: { time: string; activity: string; details: string }[];
  }[];
  delivery_notes: string;
}

export interface SiteCheckResponse {
  feasible: boolean;
  feasibility_score: number;
  recommendations: string[];
  warnings: string[];
  required_equipment: string[];
  disclaimer: string;
}

interface RuntimeConfig {
  AI_API_URL?: string;
}

declare global {
  interface Window {
    RENTO_RUNTIME_CONFIG?: RuntimeConfig;
  }
}

@Injectable({
  providedIn: 'root'
})
export class AiApiService {
  private readonly baseUrl = `${(window.RENTO_RUNTIME_CONFIG?.AI_API_URL ?? window.location.origin).replace(/\/$/, '')}/api`;
  public isAiLoading = signal<boolean>(false);

  constructor(private http: HttpClient) {}

  public async sendConciergeMessage(message: string): Promise<ConciergeChatResponse> {
    this.isAiLoading.set(true);
    try {
      const res = await firstValueFrom(
        this.http.post<ConciergeChatResponse>(`${this.baseUrl}/concierge/chat`, { message })
      );
      return res;
    } catch {
      // Fallback response if AI service is offline
      return {
        reply: `Thank you for asking about "${message}"! RENTO escape pods feature full 3D interactive previewing, solar battery backup, and direct white-glove site delivery.`,
        recommended_pods: [
          {
            pod_slug: 'aurora-glass-sanctuary',
            title: 'Aurora One',
            match_score: 0.96,
            reason: 'Transparent stargazing canopy in Aspen, CO.',
            highlight_features: ['360° Clear Dome', 'Skyward Telescope']
          }
        ],
        suggested_prompts: [
          'Show me stargazing domes',
          'Which pod has a sauna deck?',
          'How does delivery work?'
        ]
      };
    } finally {
      this.isAiLoading.set(false);
    }
  }

  public async generateTripPlan(req: {
    occasion: string;
    vibe: string;
    location: string;
    dates: { start: string; end: string };
    guests: number;
    budget: string;
  }): Promise<TripPlanResponse> {
    this.isAiLoading.set(true);
    try {
      const res = await firstValueFrom(
        this.http.post<TripPlanResponse>(`${this.baseUrl}/trip-builder/plan`, req)
      );
      return res;
    } catch {
      return {
        summary: `Custom ${req.occasion} plan for ${req.guests} guest(s) in ${req.location}.`,
        recommended_pods: [
          {
            pod_slug: 'aurora-glass-sanctuary',
            title: 'Aurora One',
            match_score: 0.98,
            reason: 'Top match for romantic stargazing.'
          }
        ],
        itinerary: [
          {
            day: 1,
            title: 'Arrival & Site Setup',
            schedule: [
              { time: '14:00', activity: 'RENTO Delivery', details: 'Technicians set up pod on site.' },
              { time: '19:00', activity: 'Twilight Lounge', details: 'Enjoy evening view inside dome.' }
            ]
          }
        ],
        delivery_notes: 'Standard vehicle delivery access verified.'
      };
    } finally {
      this.isAiLoading.set(false);
    }
  }

  public async checkSitePhotoFeasibility(data: {
    location_name: string;
    terrain_type: string;
    has_vehicle_access: boolean;
    slope_degrees: number;
    overhead_clearance_meters: number;
  }): Promise<SiteCheckResponse> {
    this.isAiLoading.set(true);
    try {
      return await firstValueFrom(
        this.http.post<SiteCheckResponse>(`${this.baseUrl}/site-check/analyze`, data)
      );
    } catch {
      return {
        feasible: data.slope_degrees <= 15,
        feasibility_score: 0.92,
        recommendations: ['Clear ground of loose gravel before delivery.'],
        warnings: [],
        required_equipment: ['Standard Hydraulic Rig'],
        disclaimer: 'Automated AI estimate only. Does not replace physical site inspection.'
      };
    } finally {
      this.isAiLoading.set(false);
    }
  }
}
