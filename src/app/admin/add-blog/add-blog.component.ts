import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { BlogService } from '../../services/blog.service';
import { ActivatedRoute } from '@angular/router';
import { Router } from '@angular/router';
import { Blog } from '../../interfaces/blog';

@Component({
  selector: 'app-add-blog',
  imports: [],
  templateUrl: './add-blog.component.html',
  styleUrl: './add-blog.component.css'
})
export class AddBlogComponent {
  form!: FormGroup;
  blogId: string | null = null;

  constructor(
    private fb: FormBuilder,
    private blogService: BlogService,
    private route: ActivatedRoute,
    private router: Router
    
  ) {}

  ngOnInit() {
    this.form = this.fb.group({
      title: ['', Validators.required],
      description: ['', Validators.required],
      image: ['', Validators.required]
    });
    this.blogId = this.route.snapshot.paramMap.get('id');

    if (this.blogId) {
      this.blogService.getBlog(this.blogId).subscribe((res: Blog) => {
        this.form.patchValue(res);
      });
    }
  }

  onSubmit() {
    if (this.form.invalid) return;

    if (this.blogId) {
      // EDIT
      this.blogService.editBlog(this.blogId, this.form.value)
        .subscribe(() => this.router.navigate(['/admin/blog']));
    } else {
      // add
      this.blogService.addBlog(this.form.value)
        .subscribe(() => this.router.navigate(['/admin/blog']));
    }
  }


}
