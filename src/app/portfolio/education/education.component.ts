import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-education',
  imports: [CommonModule],
  templateUrl: './education.component.html',
  styleUrl: './education.component.css'
})
export class EducationComponent {
 educationList = [
    {
      years: '2022 – 2024',
      location: 'CHARLOTTE, NC',
      degree: 'Masters of Science',
      field: 'Computer Science',
      institution: 'University of North Carolina',
      image: 'assets/education/uncc.jpg',
      summary: 'During my masters I focused on... I really enjoyed... and learned a lot about...'
    },
    {
      years: '2015 – 2019',
      location: 'PUNE, INDIA',
      degree: 'Bachelors of Engineering',
      field: 'Computer Engineering',
      institution: 'Sinhgad Institutes · SKNCOE',
      image: 'assets/education/sinhgad.jpg',
      summary: 'My bachelors gave me a strong foundation in... I particularly enjoyed... and it taught me...'
    }
  ];

  selectedEdu: any = null;

  openEdu(edu: any) {
    this.selectedEdu = edu;
  }

  closeEdu() {
    this.selectedEdu = null;
  }
}
