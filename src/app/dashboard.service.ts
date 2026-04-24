import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {

  private baseApiUrl = 'https://localhost:7208';

  constructor(private http: HttpClient) {}

  // ✅ CALL STUDENT DASHBOARD API
  getStudentDashboard(): Observable<any> {
    return this.http.get(
      `${this.baseApiUrl}/api/Dashboard/student`
    );
  }
}
