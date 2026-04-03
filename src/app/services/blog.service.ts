import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Blog } from '../interfaces/blog';

@Injectable({
  providedIn: 'root'
})
export class BlogService {

  private apiUrl = 'http://localhost:8000/api/blog';


  constructor(private http: HttpClient) { }

  // ყველა ბლოგი
  getBlogs() {
  return this.http.get<Blog[]>(this.apiUrl);
  }  

  // ბლოგი
  getBlog(id: string) {
    return this.http.get<Blog>(`${this.apiUrl}/${id}`);
  }

  // დამატება
  addBlog(data: any) {
    return this.http.post(this.apiUrl, data);
  }

  // რედაქტირება
  editBlog(id: string, data: any) {
    return this.http.put(`${this.apiUrl}/${id}`, data);
  }

  // წაშლა

  deleteBlog(id: number) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
