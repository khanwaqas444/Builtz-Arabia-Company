import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './services.html',
styleUrls: ['./services.css']
})
export class ServicesComponent {

  services = [
    {
      title: 'Project Management',
      desc: 'End-to-end planning, execution and monitoring of industrial projects.',
      img: 'assets/service1.jpg'
    },
    {
      title: 'Electrical & Instrumentation',
      desc: 'Reliable electrical solutions for industrial plants and infrastructure.',
      img: 'assets/service2.jpg'
    },
    {
      title: 'EPC Solutions',
      desc: 'Engineering, procurement and construction services with full support.',
      img: 'assets/service3.jpg'
    },
    {
      title: 'Fabrication',
      desc: 'Structure and pipeline fabrication with precision and quality.',
      img: 'assets/service4.jpg'
    },
    {
      title: 'Plant Maintenance',
      desc: 'Complete plant maintenance services ensuring operational efficiency.',
      img: 'assets/service5.jpg'
    },
    {
      title: 'Equipment Rental',
      desc: 'High-quality industrial equipment available for rent.',
      img: 'assets/service6.jpg'
    }
  ];

}
