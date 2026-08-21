import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-experience',
  imports: [CommonModule],
  templateUrl: './experience.component.html',
  styleUrl: './experience.component.css'
})
export class ExperienceComponent {
experienceList = [
    {
      years: '2024 – Present',
      location: 'CHARLOTTE, NC',
      role: 'Software Engineer',
      field: 'Backend Development',
      company: 'Company Name',
      image: 'assets/experience/company1.jpg',
      summary: 'At this role I worked on... I really enjoyed... and learned a lot about...'
    },
    {
      years: '2019 – 2022',
      location: 'PUNE, INDIA',
      role: 'Software Developer',
      field: 'Full Stack Development',
      company: 'Previous Company',
      image: 'assets/experience/company2.jpg',
      summary: 'In this role I built... I particularly enjoyed... and it taught me...'
    }
  ];

  selectedExp: any = null;

  openExp(exp: any) {
    this.selectedExp = exp;
  }

  closeExp() {
    this.selectedExp = null;
  }
}
