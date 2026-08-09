import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ConvexService } from '../../core/services/convex-mock.service';
import { UserRole } from '@rento/shared';

@Component({
  selector: 'app-sign-in',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="max-w-xl mx-auto px-4 py-12 sm:py-16 space-y-8">
      <!-- Header -->
      <div class="text-center space-y-3">
        <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-aurora-400/30 bg-aurora-500/10 text-aurora-400 text-xs font-mono">
          <span class="w-2 h-2 rounded-full bg-aurora-400 animate-pulse"></span>
          Convex Realtime Auth Engine
        </div>
        <h1 class="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
          {{ mode() === 'signin' ? 'Welcome Back to RENTO' : 'Create Your RENTO Account' }}
        </h1>
        <p class="text-xs sm:text-sm text-white/60 max-w-md mx-auto">
          {{ mode() === 'signin' ? 'Access your saved 3D tours, active reservations, and custom estate builds.' : 'Join the world’s first room-first luxury stay platform connected directly to Convex database.' }}
        </p>
      </div>

      <!-- Main Card -->
      <div class="glass-card p-6 sm:p-8 rounded-3xl border border-white/10 space-y-6 shadow-2xl backdrop-blur-xl bg-obsidian-950/80">
        <!-- Tab Switcher -->
        <div class="grid grid-cols-2 gap-1 p-1 bg-white/5 rounded-xl border border-white/10 text-xs font-semibold">
          <button 
            type="button" 
            (click)="setMode('signin')" 
            class="py-2.5 rounded-lg transition-all text-center" 
            [ngClass]="mode() === 'signin' ? 'bg-white text-black font-bold' : 'text-white/70 hover:text-white'">
            Sign In
          </button>
          <button 
            type="button" 
            (click)="setMode('signup')" 
            class="py-2.5 rounded-lg transition-all text-center" 
            [ngClass]="mode() === 'signup' ? 'bg-white text-black font-bold' : 'text-white/70 hover:text-white'">
            Create Account
          </button>
        </div>

        @if (errorMessage()) {
          <div class="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs flex items-start gap-2.5">
            <svg class="w-4 h-4 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
            <span>{{ errorMessage() }}</span>
          </div>
        }

        @if (successMessage()) {
          <div class="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs flex items-start gap-2.5">
            <svg class="w-4 h-4 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
            <span>{{ successMessage() }}</span>
          </div>
        }

        <!-- SIGN IN FORM -->
        @if (mode() === 'signin') {
          <form (submit)="handleSignIn($event)" class="space-y-4">
            <div>
              <label class="block text-xs font-semibold text-white/80 mb-1.5">Email Address</label>
              <input 
                type="email" 
                [(ngModel)]="email" 
                name="email" 
                required 
                placeholder="customer@rento.pod" 
                class="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-aurora-400 transition-colors" />
            </div>

            <div>
              <div class="flex items-center justify-between mb-1.5">
                <label class="block text-xs font-semibold text-white/80">Password</label>
                <span class="text-[11px] text-aurora-400 cursor-pointer hover:underline">Forgot password?</span>
              </div>
              <input 
                type="password" 
                [(ngModel)]="password" 
                name="password" 
                required 
                placeholder="••••••••••••" 
                class="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-aurora-400 transition-colors" />
            </div>

            <button type="submit" class="w-full btn-primary py-3.5 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 mt-2">
              <span>Sign In to Account</span>
              <span aria-hidden="true">→</span>
            </button>
          </form>
        }

        <!-- SIGN UP FORM -->
        @if (mode() === 'signup') {
          <form (submit)="handleSignUp($event)" class="space-y-4">
            <div>
              <label class="block text-xs font-semibold text-white/80 mb-1.5">Full Name</label>
              <input 
                type="text" 
                [(ngModel)]="fullName" 
                name="fullName" 
                required 
                placeholder="e.g. Sarah Jenkins" 
                class="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-aurora-400 transition-colors" />
            </div>

            <div>
              <label class="block text-xs font-semibold text-white/80 mb-1.5">Email Address</label>
              <input 
                type="email" 
                [(ngModel)]="email" 
                name="email" 
                required 
                placeholder="sarah@example.com" 
                class="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-aurora-400 transition-colors" />
            </div>

            <div>
              <label class="block text-xs font-semibold text-white/80 mb-1.5">Password</label>
              <input 
                type="password" 
                [(ngModel)]="password" 
                name="password" 
                required 
                placeholder="At least 6 characters" 
                class="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-aurora-400 transition-colors" />
            </div>

            <div>
              <label class="block text-xs font-semibold text-white/80 mb-1.5">Account Role</label>
              <select 
                [(ngModel)]="selectedRole" 
                name="selectedRole" 
                class="w-full bg-obsidian-900 border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-aurora-400 transition-colors">
                <option value="customer">Guest / Customer (Book luxury stays & 3D tours)</option>
                <option value="partner">Partner / Host (List & manage digital twin estates)</option>
                <option value="admin">Platform Administrator (Full system moderation)</option>
              </select>
            </div>

            <button type="submit" class="w-full btn-primary py-3.5 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 mt-2">
              <span>Create Convex Account</span>
              <span aria-hidden="true">→</span>
            </button>
          </form>
        }

        <!-- Divider -->
        <div class="relative flex items-center justify-center my-4">
          <div class="absolute inset-0 flex items-center"><div class="w-full border-t border-white/10"></div></div>
          <span class="relative bg-obsidian-950 px-3 text-[10px] uppercase font-mono text-white/40">Or Quick Demo Sign In</span>
        </div>

        <!-- Quick Demo Role Switches -->
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
          <button (click)="loginAs('customer')" class="min-h-11 border border-white/10 hover:border-aurora-400/50 bg-white/5 hover:bg-aurora-500/10 rounded-xl p-2.5 text-left transition-colors group">
            <div class="text-[11px] font-semibold text-white group-hover:text-aurora-400">Customer</div>
            <div class="text-[9px] text-white/50 font-mono truncate">customer&#64;rento.pod</div>
          </button>

          <button (click)="loginAs('partner')" class="min-h-11 border border-white/10 hover:border-solar-400/50 bg-white/5 hover:bg-solar-500/10 rounded-xl p-2.5 text-left transition-colors group">
            <div class="text-[11px] font-semibold text-white group-hover:text-solar-400">Partner Host</div>
            <div class="text-[9px] text-white/50 font-mono truncate">partner&#64;rento.pod</div>
          </button>

          <button (click)="loginAs('admin')" class="min-h-11 border border-white/10 hover:border-purple-400/50 bg-white/5 hover:bg-purple-500/10 rounded-xl p-2.5 text-left transition-colors group">
            <div class="text-[11px] font-semibold text-white group-hover:text-purple-400">Admin</div>
            <div class="text-[9px] text-white/50 font-mono truncate">admin&#64;rento.pod</div>
          </button>
        </div>

      </div>
    </div>
  `
})
export class SignInComponent {
  public convex = inject(ConvexService);
  private router = inject(Router);

  public mode = signal<'signin' | 'signup'>('signin');
  public email = 'customer@rento.pod';
  public password = 'password123';
  public fullName = '';
  public selectedRole: UserRole = 'customer';

  public errorMessage = signal<string | null>(null);
  public successMessage = signal<string | null>(null);

  setMode(newMode: 'signin' | 'signup') {
    this.mode.set(newMode);
    this.errorMessage.set(null);
    this.successMessage.set(null);
  }

  handleSignIn(event: Event) {
    event.preventDefault();
    this.errorMessage.set(null);
    this.successMessage.set(null);

    if (!this.email || !this.password) {
      this.errorMessage.set('Please enter both email and password.');
      return;
    }

    try {
      const user = this.convex.signIn(this.email, this.selectedRole);
      this.successMessage.set(`Welcome back, ${user.name}! Redirecting...`);
      setTimeout(() => this.redirectUser(user.role as UserRole), 800);
    } catch (err: any) {
      this.errorMessage.set(err?.message || 'Invalid email or password.');
    }
  }

  handleSignUp(event: Event) {
    event.preventDefault();
    this.errorMessage.set(null);
    this.successMessage.set(null);

    if (!this.fullName || !this.email || !this.password) {
      this.errorMessage.set('Please fill out all required registration fields.');
      return;
    }

    if (this.password.length < 6) {
      this.errorMessage.set('Password must be at least 6 characters long.');
      return;
    }

    try {
      const newUser = this.convex.signUp(this.fullName, this.email, this.selectedRole);
      this.successMessage.set(`Account created successfully for ${newUser.name}! Syncing to Convex...`);
      setTimeout(() => this.redirectUser(newUser.role as UserRole), 800);
    } catch (err: any) {
      this.errorMessage.set(err?.message || 'Error creating account.');
    }
  }

  loginAs(role: UserRole) {
    this.convex.setRole(role);
    this.redirectUser(role);
  }

  private redirectUser(role: UserRole) {
    if (role === 'partner') {
      this.router.navigate(['/partner/overview']);
    } else if (role === 'admin') {
      this.router.navigate(['/admin/overview']);
    } else {
      this.router.navigate(['/account/overview']);
    }
  }
}

