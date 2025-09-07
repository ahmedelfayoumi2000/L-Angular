import { Component, Input, OnInit } from '@angular/core';
import { heroModel } from '../../models/heroModel';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-hero-item',
  templateUrl: './hero-item.component.html',
  styleUrls: ['./hero-item.component.css'],
  imports: [CommonModule]
})
export class HeroItemComponent implements OnInit {

  @Input() heroData!: heroModel;
  constructor() { }

  ngOnInit() {
  }

}
