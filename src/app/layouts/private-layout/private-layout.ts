import { Component, computed, signal } from '@angular/core';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatIconModule } from '@angular/material/icon';
import { Header } from '../../componentes/header/header';
import { ListSidebar } from '../../componentes/list-sidebar/list-sidebar';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-private-layout',
  imports: [MatSidenavModule, MatIconModule, Header, ListSidebar, RouterOutlet],
  templateUrl: './private-layout.html',
  styleUrl: './private-layout.css',
})
export class PrivateLayout {

  collapsed = signal(false);
  width = computed(() => (this.collapsed() ? 60 : 300));

}
