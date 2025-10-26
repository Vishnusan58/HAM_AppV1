import { Component, OnInit } from '@angular/core';
import { BillingService } from '../core/services/bill.service';
import { Bill } from '../core/models/bill.model';

@Component({
  selector: 'app-view-bills',
  templateUrl: './view-bills.component.html',
  styleUrls: ['./view-bills.component.css']
})
export class ViewBillsComponent implements OnInit {
  bills: Bill[] = [];
  loading = false;
  errorMessage = '';

  constructor(private billingService: BillingService) {}

  ngOnInit(): void {
    this.fetchBills();
  }

  fetchBills(): void {
    this.loading = true;
    this.billingService.getAllBills().subscribe({
      next: (data) => {
        this.bills = data;
        this.loading = false;
      },
      error: (err) => {
        this.errorMessage = 'Failed to load bills.';
        console.error(err);
        this.loading = false;
      }
    });
  }
}
