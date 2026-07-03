import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';


@Component({

  selector: 'app-employee-profile',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './employee-profile.html',
  styleUrl: './employee-profile.css'

})
export class EmployeeProfileComponent {
  dark = false;
  employee = {
    name: "Mohini Wable",
    role: "Frontend Developer",
    bio: "Building modern web experiences using Angular and TypeScript.",
    education:"Btech IT",
    exp: "1.5+",
    projects: 5,
    rating: 98,


    skills: [

      { name: "HTML", level: 90 },
      { name: "CSS", level: 85 },
      { name: "UI/UX", level: 75 }
    ],



    achievements: [

      {
        icon: "🏆",
        title: "Top Performer",
        desc: "Employee of the year"
      },


      {
        icon: "🚀",
        title: "Top Performer",
        desc: "Employee of the Year"
      },


      {
        icon: "⭐",
        title: "Team Lead",
        desc: "Managed projects"
      }
    ]
  };



  changeTheme() {

    this.dark = !this.dark;

  }


}