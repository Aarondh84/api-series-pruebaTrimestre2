import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { SeriesService } from '../../services/series';

@Component({
  selector: 'app-new',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './new.html'
})
export class NewComponent {

  message = '';
  form: any;

  constructor(
    private fb: FormBuilder,
    private service: SeriesService,
    private router: Router
  ) {

    this.form = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(3)]],
      channel: ['', Validators.required],
      rating: ['', [Validators.required, Validators.min(0), Validators.max(10)]]
    });

  }

  submit() {

    if (this.form.valid) {

      this.service.create(this.form.value)
        .subscribe((response: any) => {

          this.message = response.message || 'Serie creada correctamente';

          setTimeout(() => {
            this.router.navigate(['/home']);
          }, 2000);

        });

    }

  }
}
