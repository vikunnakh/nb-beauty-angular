import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { Registration } from '../../interfaces/registration';

@Component({
  selector: 'app-registration',
  imports: [ RouterModule, ReactiveFormsModule],
  templateUrl: './registration.component.html',
  styleUrl: './registration.component.css'
})
export class RegistrationComponent {

  form!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router

  ) {}

  ngOnInit() {
  this.form = this.fb.group({
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', Validators.required],
    password: ['', [Validators.required, Validators.minLength(9)]]
  });
}
onSubmit() {
  if (this.form.invalid) return;

  const data: Registration = this.form.value;

  this.authService.registration(data).subscribe({
    next: () => {
      this.router.navigate(['/login']);
    },
    error: (err) => {
      console.log('ბექენდის ერორი:', err.error); //
    }
  });
}

}
