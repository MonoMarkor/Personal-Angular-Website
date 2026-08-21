import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { marked } from 'marked';
import hljs from 'highlight.js';
import { BlogService } from '../../services/blog.service';

@Component({
  selector: 'app-page',
  imports: [CommonModule],
  templateUrl: './page.component.html',
  styleUrl: './page.component.css'
})
export class PageComponent implements OnInit {
  htmlContent: string = '';

  constructor(private route: ActivatedRoute, private blogService: BlogService) {}

  ngOnInit() {
    const slug = this.route.snapshot.paramMap.get('slug')!;
    this.blogService.getPostContent(slug).subscribe(async markdown => {
      // strip frontmatter block before rendering
      const content = markdown.replace(/^---[\s\S]*?---/, '');
      this.htmlContent = await marked(content);
    });
  }
}
