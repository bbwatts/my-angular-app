import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { InventoryService } from '../../services/inventory.service';
import { InventoryObject } from '../../models/inventory-object';

@Component({
  selector: 'app-object-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './list.html',
})
export class ObjectListPage implements OnInit {
  objects: InventoryObject[] = [];
  loading = false;
  error: string | null = null;

  constructor(private inventoryService: InventoryService) {}

  ngOnInit() {
    this.loadObjects();
  }

  loadObjects() {
    this.loading = true;
    this.error = null;
    this.inventoryService.getObjects().subscribe({
      next: (objects) => {
        this.objects = objects;
        this.loading = false;
      },
      error: (err) => {
        this.error = err.message;
        this.loading = false;
      },
    });
  }

  deleteObject(id: string) {
    if (!confirm('Delete this object?')) {
      return;
    }

    this.loading = true;
    this.inventoryService.deleteObject(id).subscribe({
      next: () => this.loadObjects(),
      error: (err) => {
        this.error = err.message;
        this.loading = false;
      },
    });
  }
}
