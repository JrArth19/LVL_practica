import { Component, AfterViewInit, ViewChild, ElementRef } from '@angular/core';
import { Chart, ChartConfiguration } from 'chart.js/auto';

@Component({
  selector: 'app-line-chart',
  templateUrl: './line-chart.html',
  styleUrls: ['./line-chart.css'],
})
export class LineChart implements AfterViewInit {

  @ViewChild('chartCanvas')
  canvas!: ElementRef<HTMLCanvasElement>;

  ngAfterViewInit(): void {
    new Chart(this.canvas.nativeElement, this.getConfig());
  }

  private getConfig(): ChartConfiguration<'line'> {
    const labels = this.getLabels();
    const data = this.getData();

    return {
      type: 'line',
      data: {
        labels,
        datasets: [{
          data,
          borderColor: '#14f1a0',
          borderWidth: 2,
          tension: 0,
          pointRadius: 0,
          fill: true,
          backgroundColor: (ctx) => this.createGradient(ctx, data),
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        layout: {
          padding: { top: 10, right: 10, left: 10, bottom: 0 }
        },
        plugins: {
          legend: { display: false },
          tooltip: { enabled: false }
        },
        scales: {
          x: {
            grid: { display: false },
            border: { display: false },
            ticks: {
              color: '#6b7280',
              font: { size: 12 },
              autoSkip: false,
              maxRotation: 0,
              callback: (_, i) => labels[i]
            }
          },
          y: {
            position: 'left',
            min: 0,
            max: 100,
            grid: { display: false },
            border: { display: false },
            ticks: {
              color: '#6b7280',
              font: { size: 12 },
              callback: (value, _, ticks) => {
                const min = ticks[0].value;
                const max = ticks[ticks.length - 1].value;
                return value === min || value === max ? value : '';
              }
            }
          },
          y1: {
            position: 'right',
            min: 10,
            max: 15,
            grid: { display: false },
            border: { display: false },
            ticks: {
              stepSize: 5,
              color: '#6b7280',
              callback: (value) => value + '%'
            }
          }
        }
      }
    };
  }

  private getLabels(): string[] {
    const days = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
    return days.flatMap(d => [d, '', '']);
  }

  private getData(): number[] {
    return [
      60, 70, 65,
      75, 80, 100,
      40, 85, 70,
      75, 90, 75,
      60, 60, 60,
      80, 70, 90,
      45, 45, 10
    ];
  }

  private createGradient(context: any, data: number[]) {
    const { ctx, chartArea, scales } = context.chart;
    if (!chartArea) return 'transparent';

    const yScale = scales['y'];

    const topY = yScale.getPixelForValue(Math.max(...data));

    const gradient = ctx.createLinearGradient(
      0,
      topY,
      0,
      topY + 80
    );

    gradient.addColorStop(0, 'rgba(52, 211, 153, 0.35)');
    gradient.addColorStop(0.6, 'rgba(52, 211, 153, 0.15)');
    gradient.addColorStop(1, 'rgba(52, 211, 153, 0)');

    return gradient;
  }
}