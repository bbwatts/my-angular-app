import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { InventoryService } from '../../services/inventory.service';
import { InventoryObject } from '../../models/inventory-object';

@Component({
  selector: 'app-object-details',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './details.html',
})
export class ObjectDetailsPage implements OnInit {
  object: InventoryObject | null = null;
  loading = false;
  error: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private inventoryService: InventoryService,
  ) {}

  ngOnInit() {
    this.loadObject();
  }

  loadObject() {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) {
      this.error = 'Object id is required.';
      return;
    }

    this.loading = true;
    this.error = null;

    this.inventoryService.getObject(id).subscribe({
      next: (object) => {
        this.object = object;
        this.loading = false;
      },
      error: (err) => {
        this.error = err.message;
        this.loading = false;
      },
    });
  }

  patchQuantity() {
    if (!this.object) {
      return;
    }

    const currentData = this.object.data ?? { color: '', price: 0, quantity: 0 };
    const updatedData = {
      ...currentData,
      quantity: currentData.quantity + 1,
    };

    this.loading = true;
    this.inventoryService
      .patchObject(this.object.id, {
        name: this.object.name,
        data: updatedData,
      })
      .subscribe({
        next: (result) => {
          this.object = result;
          this.loading = false;
        },
        error: (err) => {
          this.error = err.message;
          this.loading = false;
        },
      });
  }
}
