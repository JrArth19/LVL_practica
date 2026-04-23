import { Component } from '@angular/core';
import { LineChart } from '../../componentes/chart/line-chart/line-chart';
import { DonutChart } from '../../componentes/chart/donut-chart/donut-chart';

@Component({
  selector: 'app-dashboard',
  imports: [LineChart, DonutChart],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {

}
