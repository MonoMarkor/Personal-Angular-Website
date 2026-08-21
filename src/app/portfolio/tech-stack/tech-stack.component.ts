import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-tech-stack',
  imports: [CommonModule],
  templateUrl: './tech-stack.component.html',
  styleUrl: './tech-stack.component.css'
})
export class TechStackComponent {
categories = [
    { title: 'Programming Languages', items: ['C#', 'Python', 'TypeScript', 'SQL'] },
    { title: 'Frameworks & Web Technologies', items: ['ASP.NET Core', 'Angular', 'FastAPI'] },
    { title: 'DevOps & Tools', items: ['Git/GitHub', 'Docker', 'MCP', 'CI/CD'] },
    { title: 'Technical Focus Areas', items: ['Generative AI', 'RAG Architectures', 'API Development', 'OOP'] },
    { title: 'Databases', items: ['Relational Databases (SQL, PostgreSQL)', 'Graph Databases (Neo4j)', 'Vector Databases (Qdrant)', 'Object Storage (MinIO)'] }
  ];
}
