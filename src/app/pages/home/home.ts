import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SeriesService } from '../../services/series';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.html'
})
export class HomeComponent implements OnInit {

  series: any[] = [];

  constructor(private service: SeriesService) {}

  ngOnInit() {
    this.service.getAll().subscribe((data: any) => {
      this.series = data.results;
    });
  }
}
