import { Component, input, OnInit } from '@angular/core';
import { BreadcrumbModule } from 'primeng/breadcrumb';
import { MessageModule } from 'primeng/message';

@Component({
  selector: 'app-signals-children',
  imports: [MessageModule, BreadcrumbModule],
  templateUrl: './signals-children.html',
  styleUrl: './signals-children.css',
})
export class SignalsChildren implements OnInit {
  text = input<string>();

  ngOnInit(): void {
    console.log('SignalsChildren component initialized with text:', this.text());
  }

  public items = [
    { label: 'Home', url: './', target: '_self' },
    { label: 'Signals', url: './signals', target: '_self' },
  ];


}
