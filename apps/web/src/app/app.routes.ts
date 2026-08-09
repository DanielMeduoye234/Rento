import { Routes } from '@angular/router';
import { HomeComponent } from './features/home/home.component';
import { ExploreComponent } from './features/explore/explore.component';
import { PodDetailComponent } from './features/pod-detail/pod-detail.component';
import { PodConfiguratorComponent } from './features/pod-configurator/pod-configurator.component';
import { PodWalkthroughComponent } from './features/pod-walkthrough/pod-walkthrough.component';
import { CompareComponent } from './features/compare/compare.component';
import { ConciergePageComponent } from './features/ai/concierge-page.component';
import { TripBuilderComponent } from './features/ai/trip-builder.component';
import { BookingReviewComponent } from './features/booking/booking-review.component';
import { BookingCheckoutComponent } from './features/booking/booking-checkout.component';
import { BookingSuccessComponent } from './features/booking/booking-success.component';
import { AccountOverviewComponent } from './features/account/account-overview.component';
import { PartnerOverviewComponent } from './features/partner/partner-overview.component';
import { AdminOverviewComponent } from './features/admin/admin-overview.component';
import { SandboxLabComponent } from './features/showcase/3d-sandbox-lab.component';
import { DesignSystemComponent } from './features/showcase/design-system.component';
import { HowItWorksComponent } from './features/trust/how-it-works.component';
import { SafetyComponent } from './features/trust/safety.component';
import { PricingPageComponent } from './features/trust/pricing-page.component';
import { BecomePartnerComponent } from './features/become-partner/become-partner.component';
import { TermsComponent, PrivacyComponent, CancellationComponent } from './features/legal/legal-pages.component';
import { SignInComponent } from './features/auth/auth-pages.component';
import { ExperiencesComponent } from './features/experiences/experiences.component';

export class NotFoundComponent {}

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'explore', component: ExploreComponent },
  { path: 'pods/:slug', component: PodDetailComponent },
  { path: 'pods/:slug/configure', component: PodConfiguratorComponent },
  { path: 'pods/:slug/walkthrough', component: PodWalkthroughComponent },
  { path: 'compare', component: CompareComponent },
  { path: 'experiences', component: ExperiencesComponent },
  { path: 'concierge', component: ConciergePageComponent },
  { path: 'trip-builder', component: TripBuilderComponent },
  { path: 'booking/:configurationId/review', component: BookingReviewComponent },
  { path: 'booking/:configurationId/checkout', component: BookingCheckoutComponent },
  { path: 'booking/success/:bookingId', component: BookingSuccessComponent },
  { path: 'account/overview', component: AccountOverviewComponent },
  { path: 'account/bookings', component: AccountOverviewComponent },
  { path: 'partner/overview', component: PartnerOverviewComponent },
  { path: 'partner/listings', component: PartnerOverviewComponent },
  { path: 'admin/overview', component: AdminOverviewComponent },
  { path: 'admin/users', component: AdminOverviewComponent },
  { path: 'how-it-works', component: HowItWorksComponent },
  { path: 'safety', component: SafetyComponent },
  { path: 'pricing', component: PricingPageComponent },
  { path: 'become-a-partner', component: BecomePartnerComponent },
  { path: 'legal/terms', component: TermsComponent },
  { path: 'legal/privacy', component: PrivacyComponent },
  { path: 'legal/cancellation', component: CancellationComponent },
  { path: 'auth/sign-in', component: SignInComponent },
  { path: 'lab/3d', component: SandboxLabComponent },
  { path: 'design-system', component: DesignSystemComponent },
  { path: '**', redirectTo: '' }
];
