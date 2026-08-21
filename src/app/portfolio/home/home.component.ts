import { Component } from '@angular/core';
import { IntroductionComponent } from '../introduction/introduction.component';
import { ProjectsComponent } from '../projects/projects.component';
import { LanguagesComponent } from '../languages/languages.component';
import { TechStackComponent } from "../tech-stack/tech-stack.component";
import { EducationComponent } from "../education/education.component";
import { ExperienceComponent } from "../experience/experience.component";
import { ContactComponent } from "../contact/contact.component";

@Component({
  selector: 'app-home',
  imports: [IntroductionComponent, ProjectsComponent, LanguagesComponent, TechStackComponent, EducationComponent, ExperienceComponent, ContactComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

}
