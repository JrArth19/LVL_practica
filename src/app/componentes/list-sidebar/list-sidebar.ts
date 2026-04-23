import { Component, output, signal, input, effect} from '@angular/core';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { NgClass } from '@angular/common';

interface MenuItem {
  path: string;
  icon: string;
  label: string;
  children?: { label: string; path: string }[];
}

@Component({
  selector: 'app-list-sidebar',
  imports: [MatListModule, MatIconModule, RouterLink, RouterLinkActive, NgClass],
  templateUrl: './list-sidebar.html',
  styleUrl: './list-sidebar.css',
})
export class ListSidebar {

  items = signal<MenuItem[]>([
    { path: '/dashboard', icon: 'dashboard', label: 'Dashboard' },
    { path: '/producto', icon: 'inventory_2', label: 'Productos' },
    { path: '/apps', icon: 'apps', label: 'App' },
    {
      path: '/paginaweb', icon: 'language', label: 'Páginas Web',
      children: [
        { label: 'Administrador', path: '/paginaweb/administrador' },
        { label: 'Recursos humanos', path: '/recursos-humanos' },
        { label: 'Estudios contables', path: '/estudios-contables' },
        { label: 'Logistica', path: '/logistica' },
      ],
    },
    { path: '/servidores', icon: 'cloud', label: 'Servidores' },
    { path: '/tienda', icon: 'store', label: 'Tienda' },
    { path: '/ayuda', icon: 'help_outline', label: 'Centro de ayuda' },
  ]);

alternar = output();
alternarIcon= input.required<boolean>();

abrirAcordeon = signal<string | null>(null);

constructor() {
  effect(() => {
    if (this.alternarIcon()) {
      this.abrirAcordeon.set(null);
    }
  });
}

alternarA(item: MenuItem) {
  if (this.abrirAcordeon() === item.label) {
    this.abrirAcordeon.set(null);
  } else {
    this.abrirAcordeon.set(item.label);
  }
}
}
