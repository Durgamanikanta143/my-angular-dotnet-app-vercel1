import { Component, OnInit } from '@angular/core';
import { AuthService } from '../auth.service';

export interface RecentStudent {
  enrolNo: string;
  name: string;
  course: string;
  joinedOn: string;
}

interface AdminMenuItem {
  id: string;
  label: string;
  icon: string;
  description: string;
}

@Component({
  selector: 'app-admin-dashboard',
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.css']
})
export class AdminDashboardComponent implements OnInit {

  menuItems: AdminMenuItem[] = [
    { id: 'overview', label: 'Overview',       icon: 'bi-speedometer2',    description: 'Key metrics at a glance' },
    { id: 'students', label: 'Students',       icon: 'bi-people',          description: 'Manage student records' },
    { id: 'courses',  label: 'Courses',        icon: 'bi-journal-bookmark',description: 'Programs and subjects' },
    { id: 'fees',     label: 'Fees & Billing', icon: 'bi-cash-stack',      description: 'Collections and dues' },
    { id: 'reports',  label: 'Reports',        icon: 'bi-bar-chart',       description: 'Analytics & exports' },
    { id: 'settings', label: 'Settings',       icon: 'bi-gear',            description: 'System configuration' }
  ];

  activeSection = 'overview';   // default – always shows something

  // Hard-coded overview data
  totalStudents = 1200;
  activeCourses = 18;
  feesCollectedThisMonth = 350000;
  pendingFeesCount = 45;

  recentStudents: RecentStudent[] = [
    { enrolNo: 'ENR001', name: 'Ravi Kumar',   course: 'BCA',   joinedOn: '2025-06-10' },
    { enrolNo: 'ENR002', name: 'Sneha Reddy',  course: 'MCA',   joinedOn: '2025-06-12' },
    { enrolNo: 'ENR003', name: 'Arjun Singh',  course: 'MBA',   joinedOn: '2025-06-15' },
    { enrolNo: 'ENR004', name: 'Nisha Gupta',  course: 'B.Com', joinedOn: '2025-06-18' }
  ];

  feesSummary = {
    collected: 350000,
    target: 500000,
    overdueCount: 45
  };

  constructor(public authService: AuthService) {}

  ngOnInit(): void {}

  setActiveSection(id: string): void {
    this.activeSection = id;
  }

  isOverview(): boolean {
    return this.activeSection === 'overview';
  }

  get activeMenuItem(): AdminMenuItem | undefined {
    return this.menuItems.find(m => m.id === this.activeSection);
  }

  get feesCollectionPercent(): number {
    const { collected, target } = this.feesSummary;
    if (!target) { return 0; }
    return Math.round((collected / target) * 100);
  }
}
