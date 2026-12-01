import { Component, inject, signal } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { ServicesService } from '../shared/services.service';
import { ServiceModel } from '../shared/service.model';



interface GroupedService {
  name: string;
  stype: string;
  short?: ServiceModel;
  medium?: ServiceModel;
  long?: ServiceModel;
  single?: ServiceModel;

}

@Component({
  selector: 'app-services',
  imports: [],
  templateUrl: './services.component.html',
  styleUrl: './services.component.css',
})

export class ServicesComponent {
  builder = inject(FormBuilder)
  servicesApi = inject(ServicesService)

  services = signal<ServiceModel[]>([]);
  groupedServices = signal<GroupedService[]>([]);

  servicesForm = this.builder.group({
    id: [null as number | null],
    name: [''],
    description: [''],
    stype: [''],
    price: [null as number | null]
  })

  ngOnInit() {
    this.getServices()
  }

  getServices() {
    this.servicesApi.getServices().subscribe({
      next: (res: ServiceModel[]) => {
        // console.log(res)
        this.services.set(res)
        this.groupServices(res)
      },
      error: (error) => {
        console.error(error)
      }
    });
  }
  groupServices(services: ServiceModel[]) {
    const groups = new Map<string, GroupedService>();

    services.forEach(service => {
      if (!groups.has(service.name)) {
        groups.set(service.name, {
          name: service.name,
          stype: service.stype
        });
      }

      const group = groups.get(service.name)!;

      switch (service.description.toLowerCase()) {
        case 'rövid':
          group.short = service;
          break;

        case 'közepes':
          group.medium = service;
          break;

        case 'hosszú':
          group.long = service;
          break;

        default:
          group.single = service;
          break;
      }
    });

    this.groupedServices.set(Array.from(groups.values()));
  }

}
