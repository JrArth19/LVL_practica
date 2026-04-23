import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, catchError } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class DataService {
    private baseUrl = 'assets/data';

    constructor(private http: HttpClient) { }

    getPages(): Observable<any> {
        return this.http.get(`${this.baseUrl}/pages.json`).pipe(
            catchError(() => of(this.getPagesDummy()))
        );
    }

    getFormData(): Observable<any> {
        return this.http.get(`${this.baseUrl}/form-data.json`).pipe(
            catchError(() => of(this.getFormDataDummy()))
        );
    }

    getRandomImage(width: number = 400, height: number = 300, seed?: string): string {
        const seedParam = seed ? `/seed/${seed}` : '';
        return `https://picsum.photos${seedParam}/${width}/${height}`;
    }

    getUnsplashImage(query: string = 'business', width: number = 400, height: number = 300): string {
        return `https://source.unsplash.com/${width}x${height}/?${query}`;
    }

    private getPagesDummy() {
        return {
            pages: [
                { id: 1, category: "Recursos gráficos", subcategory: "Recursos gráficos", description: "Recursos gráficos que se usarán en páginas que se deberán usar en su momento", date: "15/04/24 - 6:30 hrs.", categoryType: "Imágenes", imageUrl: "https://picsum.photos/seed/page1/100/100" },
                { id: 2, category: "Recursos gráficos", subcategory: "Recursos gráficos", description: "Recursos gráficos que se usarán en páginas que se deberán usar en su momento", date: "15/04/24 - 6:30 hrs.", categoryType: "Imágenes", imageUrl: "https://picsum.photos/seed/page2/100/100" },
                { id: 3, category: "Recursos gráficos", subcategory: "Recursos gráficos", description: "Recursos gráficos que se usarán en páginas que se deberán usar en su momento", date: "15/04/24 - 6:30 hrs.", categoryType: "Documento", imageUrl: "https://picsum.photos/seed/page3/100/100" },
                { id: 4, category: "Recursos gráficos", subcategory: "Recursos gráficos", description: "Recursos gráficos que se usarán en páginas que se deberán usar en su momento", date: "15/04/24 - 6:30 hrs.", categoryType: "Documento", imageUrl: "https://picsum.photos/seed/page4/100/100" },
                { id: 5, category: "Recursos gráficos", subcategory: "Recursos gráficos", description: "Recursos gráficos que se usarán en páginas que se deberán usar en su momento", date: "15/04/24 - 6:30 hrs.", categoryType: "Videos", imageUrl: "https://picsum.photos/seed/page5/100/100" },
                { id: 6, category: "Recursos gráficos", subcategory: "Recursos gráficos", description: "Recursos gráficos que se usarán en páginas que se deberán usar en su momento", date: "15/04/24 - 6:30 hrs.", categoryType: "Videos", imageUrl: "https://picsum.photos/seed/page6/100/100" },
                { id: 7, category: "Recursos gráficos", subcategory: "Recursos gráficos", description: "Recursos gráficos que se usarán en páginas que se deberán usar en su momento", date: "15/04/24 - 6:30 hrs.", categoryType: "Videos", imageUrl: "https://picsum.photos/seed/page7/100/100" },
                { id: 8, category: "Recursos gráficos", subcategory: "Recursos gráficos", description: "Recursos gráficos que se usarán en páginas que se deberán usar en su momento", date: "15/04/24 - 6:30 hrs.", categoryType: "Videos", imageUrl: "https://picsum.photos/seed/page8/100/100" }
            ],
            totalPages: 2,
            currentPage: 1,
            itemsPerPage: 10
        };
    }

    private getFormDataDummy() {
        return {
            companies: [
                { id: 1, name: "LVL Consulting", type: "Consultoría" },
                { id: 2, name: "Tech Solutions", type: "Tecnología" },
                { id: 3, name: "Marketing Pro", type: "Marketing" }
            ],
            companyTypes: [
                { id: 1, name: "Consultoría" },
                { id: 2, name: "Tecnología" },
                { id: 3, name: "Marketing" },
                { id: 4, name: "Finanzas" },
                { id: 5, name: "Educación" }
            ],
            categories: ["Administrador", "Recursos humanos", "Estudios contables", "Logística", "Ventas", "Marketing"]
        };
    }
}