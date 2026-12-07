
import { Component, inject } from '@angular/core';
import { CursosService } from './cursos.service';

@Component({
    selector: 'app-root',
    templateUrl: './app.html',
    styleUrl: './app.css'
})
export class App {

    private cursosService = inject(CursosService);

    titulo: string = 'Catálogo de cursos';

    cursos: string[] = this.cursosService.obtenerCursos();

    plataforma: string = 'Ejecutando en la plataforma Web';

}
