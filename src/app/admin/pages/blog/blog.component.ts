import { Component } from '@angular/core';
import { BlogService } from '../../../services/blog.service';
import { Blog } from '../../../interfaces/blog';

@Component({
  selector: 'app-blog',
  imports: [],
  templateUrl: './blog.component.html',
  styleUrl: './blog.component.css'
})
export class BlogComponent {
blogs: Blog[] = [];

constructor (private blogService: BlogService) {}

ngOnInit() {
  this.blogService.getBlogs().subscribe((res: Blog[]) => {
    this.blogs = res;
  });
}

}
