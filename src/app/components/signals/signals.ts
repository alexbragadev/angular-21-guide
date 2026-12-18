import { CommonModule } from '@angular/common';
import { Component, inject, input, OnInit } from '@angular/core';
import { BreadcrumbModule } from 'primeng/breadcrumb';
import { CounterStateService } from '../../services/counter-state';
import { ButtonModule } from 'primeng/button';
import { FormsModule } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { FloatLabelModule } from 'primeng/floatlabel';
import { MessageModule } from 'primeng/message';
import { ActivatedRoute, Router, RouterOutlet } from '@angular/router';
import { SignalsChildren } from './signals-children/signals-children';

@Component({
  selector: 'app-signals',
  imports: [
    BreadcrumbModule,
    CommonModule,
    ButtonModule,
    FormsModule,
    InputTextModule,
    FloatLabelModule,
    MessageModule,
    SignalsChildren
  ],
  templateUrl: './signals.html',
  styleUrl: './signals.css',
})
export class SignalsComponent implements OnInit {
  state = inject(CounterStateService);
  router = inject(Router);
  ActivatedRoute = inject(ActivatedRoute);
  text: string = '';
  redirecionar: boolean = false;

  count = this.state.count;
  name = '';
  country = '';
  novaNota = 0;

  public items = [
    { label: 'Home', url: './', target: '_self' },
    { label: 'Signals', url: './signals', target: '_self' },
  ];

  ngOnInit(): void {

  }

  sendPersonalInfo() {
    this.state.setPersonName(this.name);
    this.state.setCountry(this.country);
  }

  adicionar() {
    this.state.adicionarNota(this.novaNota);
  }

  nextPage() {
    this.redirecionar = true;
    // this.state.setText(this.text);
    // this.router.navigate(['signals-children'], { relativeTo: this.ActivatedRoute });
  }
}
