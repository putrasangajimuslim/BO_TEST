import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { EmployeeService } from '../../services/employee.service';
import { EmployeeList, EmployeeResp } from '../../models/tim-resp.model';

@Component({
  selector: 'app-list',
  templateUrl: './list.component.html',
  styleUrl: './list.component.scss'
})
export class ListComponent {
  loading: boolean = true;
  deleteDialog: boolean = false;

  dataSource1: EmployeeResp[] = [];

  dataCount: number = 0;
  rowsPerPage: number = 10; // jumlah baris per halaman
  currentPage: number = 1; // halaman saat ini
  totalPages: number = 0;

   constructor(
      protected router: Router,
      private employeeService: EmployeeService,
  ) {}

  ngOnInit() {
      this.fetchData();

  }

  fetchData() {
    this.loading = true;
    this.employeeService.getData(this.currentPage, this.rowsPerPage).subscribe({
        next: (resp) => {
            this.dataSource1 = resp.data ?? [];
            this.dataCount = resp.pagination.totalRows;
            this.totalPages = resp.pagination.totalPages;
            
            setTimeout(() => {
                this.loading = false;
            }, 800);
        },
        error: (err) => {
            this.loading = false;
        },
    });
  }

  firstPage() {
    if (this.currentPage !== 1) {
        this.currentPage = 1;
        this.fetchData();
    }
  }

  prevPage() {
      if (this.currentPage > 1) {
          this.currentPage--;
          this.fetchData();
      }
  }

  nextPage() {
      if (this.currentPage < this.totalPages) {
          this.currentPage++;
          this.fetchData();
      }
  }

  lastPage() {
      if (this.currentPage !== this.totalPages) {
          this.currentPage = this.totalPages;
          this.fetchData();
      }
  }

  isNextDisabled(): boolean {
      return this.currentPage === this.totalPages;
  }

  isLastDisabled(): boolean {
      return this.currentPage === this.totalPages;
  }

  onClickAddEmployee() {
    this.router.navigate(['employee', 'add']);
  }
}
