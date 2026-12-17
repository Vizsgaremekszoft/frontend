import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { PriceModel } from './price-model';

@Injectable({
  providedIn: 'root',
})
export class PriceService {
    http = inject(HttpClient)
    host = 'http://localhost:8000/api'

    getItems() {
        const url = this.host + '/services'
        const token = localStorage.getItem('token')
        const headers = { Authorization: `Bearer ${token}` }
        return this.http.get<PriceModel[]>(url, { headers });
    }
}
