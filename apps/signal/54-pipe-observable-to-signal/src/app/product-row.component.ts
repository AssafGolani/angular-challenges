import {
  ChangeDetectionStrategy,
  Component,
  effect,
  inject,
  input,
} from '@angular/core';
import { CurrencyPipe } from './currency.pipe';
import { CurrencyService } from './currency.service';
import { Product } from './product.model';

@Component({
  // eslint-disable-next-line @angular-eslint/component-selector
  selector: 'tr[product-row]',
  template: `
    <td>{{ product().name }}</td>
    <td>{{ product().priceA | currency: currencyService.symbol() }}</td>
    <td>{{ product().priceB | currency: currencyService.symbol() }}</td>
    <td>{{ product().priceC | currency: currencyService.symbol() }}</td>
  `,
  imports: [CurrencyPipe],
  providers: [CurrencyService],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductRowComponent {
  product = input.required<Product>();
  currencyService = inject(CurrencyService);

  constructor() {
    effect(() => {
      this.currencyService.updateCode(this.product().currencyCode);
    });
  }
}
