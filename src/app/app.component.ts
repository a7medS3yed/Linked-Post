import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FlowbiteServiceService } from './core/services/flowbite-service.service';
import { initFlowbite } from 'flowbite';

import { NgxSpinnerComponent } from 'ngx-spinner';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NgxSpinnerComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  constructor(private flowbiteService: FlowbiteServiceService) {}

  ngOnInit(): void {
    this.flowbiteService.loadFlowbite((flowbite) => {
      initFlowbite();
    });
  }
}
