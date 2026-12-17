import { Component, inject, signal } from '@angular/core';
import { PriceModel } from '../../shared/price-model';
import { FormBuilder } from '@angular/forms';
import { PriceService } from '../../shared/price-service';

interface Groupedprice {
  name: string;
  stype: string;
  short?: PriceModel;
  medium?: PriceModel;
  long?: PriceModel;
  single?: PriceModel;

}

@Component({
  selector: 'app-price-component',
  imports: [],
  templateUrl: './price-component.html',
  styleUrl: './price-component.css',
})
export class PriceComponent {
  builder = inject(FormBuilder)
  itemsApi = inject(PriceService)

  items = signal<PriceModel[]>([]);
  groupedItems = signal<Groupedprice[]>([]);

  pricesForm = this.builder.group({
    id: [null as number | null],
    name: [''],
    description: [''],
    stype: [''],
    price: [null as number | null]
  })

  ngOnInit() {
    this.getItems()
  }

  getItems() {
    this.itemsApi.getItems().subscribe({
      next: (res: PriceModel[]) => {
        // console.log(res)
        this.items.set(res)
        this.groupItems(res)
      },
      error: (error) => {
        console.error(error)
      }
    });
  }
  groupItems(prices: PriceModel[]) {
    const groups = new Map<string, Groupedprice>();

    prices.forEach(price => {
      if (!groups.has(price.name)) {
        groups.set(price.name, {
          name: price.name,
          stype: price.stype
        });
      }

      const group = groups.get(price.name)!;

      switch (price.description.toLowerCase()) {
        case 'rövid':
          group.short = price;
          break;

        case 'közepes':
          group.medium = price;
          break;

        case 'hosszú':
          group.long = price;
          break;

        default:
          group.single = price;
          break;
      }
    });

    this.groupedItems.set(Array.from(groups.values()));
  }
}
