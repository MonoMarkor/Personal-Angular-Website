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
      years: 'Aug 2024 – Mar 2025',
      location: 'Erfurt, Germany',
      role: 'Intern & Bachelorand',
      field: 'Software Development',
      company: 'CiS Forschungsinstitut für Mikrosensorik GmbH',
      image: 'assets/portfolio/header-cis-herbst.jpg',
      summary: 'At this role I worked on... I really enjoyed... and learned a lot about...'
    },
    {
      years: 'Apr 2025 – June 2026',
      location: 'Erfurt, Germany',
      role: 'Software Engineer (AI/LLM focus)',
      field: 'Applied AI & Software Engineering',
      company: 'CiS Forschungsinstitut für Mikrosensorik GmbH',
      image: 'assets/portfolio/header-cis.jpg',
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
