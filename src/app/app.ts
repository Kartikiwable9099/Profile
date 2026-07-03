import { Component } from '@angular/core';
import { EmployeeProfileComponent } from './employee-profile/employee-profile';

@Component({
  selector: 'app-root',
  standalone:true,
  imports: [EmployeeProfileComponent],
  templateUrl: './app.html',
})
export class App {}
