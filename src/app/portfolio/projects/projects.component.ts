import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-projects',
  imports: [CommonModule],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.css'
})
export class ProjectsComponent {

   projects = [
    {
      title: 'Project One',
      image: 'assets/project1.jpg',
      goal: 'Built a tool to automate X so that Y became easier.',
      tech: 'Angular, Node.js, PostgreSQL',
      demoLink: 'https://your-demo-link.com',
      githubLink: 'https://github.com/yourname/project-one'
    },
    {
      title: 'Project Two',
      image: 'assets/project2.jpg',
      goal: 'Solved Z problem using a custom algorithm.',
      tech: 'Python, Flask, Docker',
      demoLink: 'https://your-demo-link.com',
      githubLink: 'https://github.com/yourname/project-two'
    }
  ];

  selectedProject: any = null;

  openProject(project: any) {
    this.selectedProject = project;
  }

  closeProject() {
    this.selectedProject = null;
  }

}
