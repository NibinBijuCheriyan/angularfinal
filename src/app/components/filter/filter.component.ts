import { Component, EventEmitter, Output, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../services/product.service';

@Component({
    selector: 'app-filter',
    standalone: true,
    imports: [CommonModule, FormsModule],
    template: `
    <div class="card mb-4">
      <div class="card-body">
        <h5 class="card-title mb-3">Filters</h5>
        
        <div class="mb-3">
          <label class="form-label">Search</label>
          <input type="text" class="form-control" [(ngModel)]="searchTerm" (ngModelChange)="onSearch()" placeholder="Search products...">
        </div>

        <div class="mb-3">
          <label class="form-label d-block">Categories</label>
          <div class="btn-group-vertical w-100" role="group">
            <button type="button" class="btn btn-outline-primary text-start" 
                    [class.active]="selectedCategory === ''"
                    (click)="selectCategory('')">
              All Products
            </button>
            <button *ngFor="let cat of categories" type="button" class="btn btn-outline-primary text-start"
                    [class.active]="selectedCategory === cat"
                    (click)="selectCategory(cat)">
              {{ cat | titlecase }}
            </button>
          </div>
        </div>
      </div>
    </div>
  `
})
export class FilterComponent implements OnInit {
    @Output() categoryChange = new EventEmitter<string>();
    @Output() searchChange = new EventEmitter<string>();

    categories: string[] = [];
    selectedCategory = '';
    searchTerm = '';

    constructor(private productService: ProductService) { }

    ngOnInit() {
        this.productService.getCategories().subscribe(cats => this.categories = cats);
    }

    selectCategory(category: string) {
        this.selectedCategory = category;
        this.categoryChange.emit(category);
    }

    onSearch() {
        this.searchChange.emit(this.searchTerm);
    }
}
