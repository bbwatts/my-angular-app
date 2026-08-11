export interface InventoryData {
  color: string;
  price: number;
  quantity: number;
  description?: string;
}

export interface InventoryObject {
  id: string;
  name: string;
  data: InventoryData | null;
}

export interface InventoryObjectPayload {
  name: string;
  data: InventoryData | null;
}
