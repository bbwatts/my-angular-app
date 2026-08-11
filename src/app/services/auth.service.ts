import { Injectable, signal } from '@angular/core';

export interface UserAccount {
  name: string;
  email: string;
}

const storageKey = 'inventory-manager-user';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private currentUser = signal<UserAccount | null>(this.loadStoredUser());

  get user() {
    return this.currentUser();
  }

  get isLoggedIn() {
    return !!this.currentUser();
  }

  login(name: string, email: string) {
    const user: UserAccount = { name, email };
    this.saveUser(user);
    return user;
  }

  logout() {
    this.saveUser(null);
  }

  private saveUser(user: UserAccount | null) {
    this.currentUser.set(user);
    if (user) {
      localStorage.setItem(storageKey, JSON.stringify(user));
    } else {
      localStorage.removeItem(storageKey);
    }
  }

  private loadStoredUser(): UserAccount | null {
    const raw = localStorage.getItem(storageKey);
    if (!raw) {
      return null;
    }

    try {
      return JSON.parse(raw) as UserAccount;
    } catch {
      return null;
    }
  }
}
