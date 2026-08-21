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
    { label: 'GitHub', link: 'https://github.com/MonoMarkor', icon: 'github' },
    { label: 'Email', link: 'mailto:backup.mma8@gmail.com', icon: 'email' },
    { label: 'LinkedIn', link: 'https://www.linkedin.com/in/mo8z', icon: 'linkedin' }
  ];
}
