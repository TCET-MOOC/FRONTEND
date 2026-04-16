import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard-shell',
  standalone: false,
  template: `
    <div class="shell">
      <aside class="sidebar">
        <div class="sidebar-logo">🎓 MOOC Admin</div>
        <nav>
          <a routerLink="/dashboard" routerLinkActive="active" [routerLinkActiveOptions]="{exact:true}">🏠 Overview</a>
          <a routerLink="/dashboard/users" routerLinkActive="active">👥 Users</a>
          <a routerLink="/dashboard/departments" routerLinkActive="active">🏢 Departments</a>
          <a routerLink="/dashboard/roles" routerLinkActive="active">🎭 Roles</a>
          <a routerLink="/dashboard/tests" routerLinkActive="active">📝 Tests</a>
          <a routerLink="/dashboard/enrollments" routerLinkActive="active">🎓 Enrollments</a>
        </nav>
        <div class="sidebar-footer">
          <a routerLink="/auth/login" class="logout-link">← Logout</a>
        </div>
      </aside>
      <main class="main-content">
        <router-outlet></router-outlet>
      </main>
    </div>
  `,
  styles: [`
    .shell { display: flex; min-height: 100vh; background: #f0f4f8; }
    .sidebar {
      width: 240px; min-height: 100vh; background: #0f172a;
      display: flex; flex-direction: column; padding: 0; flex-shrink: 0;
      position: fixed; top: 0; left: 0; bottom: 0; z-index: 100;
    }
    .sidebar-logo {
      padding: 1.6rem 1.4rem; font-size: 1.1rem; font-weight: 800;
      color: #fff; border-bottom: 1px solid rgba(255,255,255,0.1); letter-spacing: -0.02em;
    }
    .sidebar nav { flex: 1; padding: 1rem 0; }
    .sidebar nav a {
      display: block; padding: 0.75rem 1.4rem; color: rgba(255,255,255,0.6);
      text-decoration: none; font-size: 0.92rem; font-weight: 500;
      transition: all 0.15s; border-left: 3px solid transparent;
    }
    .sidebar nav a:hover { color: #fff; background: rgba(255,255,255,0.07); }
    .sidebar nav a.active { color: #fff; background: rgba(59,130,246,0.2); border-left-color: #3b82f6; }
    .sidebar-footer { padding: 1.2rem 1.4rem; border-top: 1px solid rgba(255,255,255,0.1); }
    .logout-link { color: rgba(255,255,255,0.5); font-size: 0.85rem; text-decoration: none; }
    .logout-link:hover { color: #fff; }
    .main-content { margin-left: 240px; flex: 1; padding: 2rem 2.5rem; }
  `]
})
export class DashboardShellComponent {}
