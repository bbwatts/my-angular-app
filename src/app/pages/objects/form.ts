import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { InventoryService } from '../../services/inventory.service';
import { InventoryObject, InventoryObjectPayload } from '../../models/inventory-object';

@Component({
  selector: 'app-object-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './form.html',
})
export class ObjectFormPage implements OnInit {
  form: FormGroup;
  loading = false;
  error: string | null = null;
  isEdit = false;
  objectId: string | null = null;

  constructor(
    private fb: FormBuilder,
    private inventoryService: InventoryService,
    private route: ActivatedRoute,
    private router: Router,
  ) {
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      color: ['', [Validators.required, Validators.minLength(3)]],
      price: [null, [Validators.required, Validators.min(0.01)]],
      quantity: [null, [Validators.required, Validators.min(0)]],
      description: [''],
    });
  }

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEdit = true;
      this.objectId = id;
      this.loadObject(id);
    }
  }

  private loadObject(id: string) {
    this.loading = true;
    this.inventoryService.getObject(id).subscribe({
      next: (object) => {
        this.loading = false;
        this.form.patchValue({
          name: object.name,
          color: object.data?.color ?? '',
          price: object.data?.price ?? null,
          quantity: object.data?.quantity ?? null,
          description: object.data?.description ?? '',
        });
      },
      error: (err) => {
        this.error = err.message;
        this.loading = false;
      },
    });
  }

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const payload: InventoryObjectPayload = {
      name: this.form.value.name,
      data: {
        color: this.form.value.color,
        price: Number(this.form.value.price),
        quantity: Number(this.form.value.quantity),
        description: this.form.value.description || undefined,
      },
    };

    this.loading = true;
    this.error = null;

    const request =
      this.isEdit && this.objectId
        ? this.inventoryService.updateObject(this.objectId, payload)
        : this.inventoryService.createObject(payload);

    request.subscribe({
      next: () => {
        this.loading = false;
        this.router.navigate(['/objects']);
      },
      error: (err) => {
        this.error = err.message;
        this.loading = false;
      },
    });
  }

  get control() {
    return this.form.controls;
  }
}
