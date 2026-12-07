
import { Injectable } from '@angular/core';
import { CURSOS } from '../../../src/app/services/cursos.data';

@Injectable({
    providedIn: 'root'
})
export class CursosService {

    obtenerCursos(): string[] {
        return [...CURSOS];
    }

}
