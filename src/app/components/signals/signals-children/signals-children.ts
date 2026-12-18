import { Component, input, model, OnInit } from '@angular/core';
import { BreadcrumbModule } from 'primeng/breadcrumb';
import { MessageModule } from 'primeng/message';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-signals-children',
  imports: [MessageModule, BreadcrumbModule, ButtonModule],
  templateUrl: './signals-children.html',
  styleUrl: './signals-children.css',
})
export class SignalsChildren implements OnInit {
  text = input<string>();
  redirecionar = model(true);

  ngOnInit(): void {
    console.log('SignalsChildren component initialized with text:', this.text());
  }

  public items = [
    { label: 'Home', url: './', target: '_self' },
    { label: 'Signals', url: './signals', target: '_self' },
  ];

  back() {
    this.redirecionar.set(false);
  }

}
