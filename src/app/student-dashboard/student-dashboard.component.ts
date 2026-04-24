import { Component, OnInit } from '@angular/core';
import { AuthService } from '../auth.service';

export interface Announcement {
  title: string;
  date: string;
}

interface StudentSection {
  id: string;
  label: string;
  icon: string;
  description: string;
}

@Component({
  selector: 'app-student-dashboard',
  templateUrl: './student-dashboard.component.html',
  styleUrls: ['./student-dashboard.component.css']
})
export class StudentDashboardComponent implements OnInit {

  sections: StudentSection[] = [
    { id: 'overview',   label: 'Overview',   icon: 'bi-speedometer2',     description: 'Quick summary of your status' },
    { id: 'courses',    label: 'My Courses', icon: 'bi-journal-bookmark', description: 'Subjects you are enrolled in' },
    { id: 'attendance', label: 'Attendance', icon: 'bi-check2-square',    description: 'Track your presence' },
    { id: 'fees',       label: 'Fees',       icon: 'bi-cash',             description: 'Pending & paid fees' },
    { id: 'exams',      label: 'Exams',      icon: 'bi-calendar-event',   description: 'Upcoming exams & schedule' }
  ];

  activeSection = 'overview';

  totalCourses = 6;
  attendancePercent = 88;
  pendingFees = 7500;
  nextExamDate = '2025-12-20';

  announcements: Announcement[] = [
    { title: 'Mid-term exams schedule released', date: '2025-11-25' },
    { title: 'Last date for fee payment',        date: '2025-12-05' },
    { title: 'Workshop on Angular Basics',      date: '2025-12-10' }
  ];

  courses = [
    { code: 'BCA101', title: 'Programming Fundamentals',   faculty: 'Dr. Rao',      status: 'Ongoing' },
    { code: 'BCA202', title: 'Database Systems',           faculty: 'Prof. Mehta',  status: 'Ongoing' },
    { code: 'BCA303', title: 'Web Technologies',           faculty: 'Ms. Priya',    status: 'Ongoing' },
    { code: 'BCA404', title: 'Data Structures & Algo',     faculty: 'Dr. Gupta',    status: 'Completed' }
  ];

  constructor(public authService: AuthService) {}

  ngOnInit(): void {
    // For now, everything is hard-coded demo data
  }

  setSection(id: string): void {
    this.activeSection = id;
  }

  isActive(id: string): boolean {
    return this.activeSection === id;
  }
}
