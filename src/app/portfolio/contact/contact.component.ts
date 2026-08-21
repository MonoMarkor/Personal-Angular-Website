import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-contact',
  imports: [CommonModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css'
})
export class ContactComponent {
contacts = [
    { label: 'GitHub', link: 'https://github.com/yourusername', icon: 'github' },
    { label: 'Email', link: 'mailto:you@example.com', icon: 'email' },
    { label: 'LinkedIn', link: 'https://linkedin.com/in/yourusername', icon: 'linkedin' }
  ];
}
