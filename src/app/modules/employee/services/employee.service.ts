import { Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { EmployeeList } from '../models/tim-resp.model';
import { map } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {
  apiURL = environment.apiUrl;
  headers!: HttpHeaders;

  constructor(
    private httpClient: HttpClient, 
  ) { }

  getData(pages: number, limit: number) {
      return this.httpClient.get<EmployeeList>(`${this.apiURL}employes?page=${pages}&limit=${limit}`);
  }
}
