
import { Component } from '@angular/core';
import { RouterExtensions } from '@nativescript/angular';
import { Application, isAndroid } from '@nativescript/core';
import { RadSideDrawer } from 'nativescript-ui-sidedrawer';

import { CursosService } from '../../services/cursos.service';

@Component({
    selector: 'ns-inicio',
    templateUrl: './inicio.component.html',
    styleUrls: ['./inicio.component.css'],
    standalone: false
})
export class InicioComponent {

    cursos: string[] = [];
    mensajeAndroid: string = '';

    constructor(
        private routerExtensions: RouterExtensions,
        private cursosService: CursosService
    ) {
        this.cursos = this.cursosService.obtenerCursos();

        // Asignación exclusiva para Android
        if (isAndroid) {
            this.mensajeAndroid = 'Ejecutando en Android';
        }
    }

    irDetalle(): void {
        this.routerExtensions.navigate(['/navegacion/detalle']);
    }

    onDrawerButtonTap(): void {
        const sideDrawer = <RadSideDrawer>Application.getRootView();
        sideDrawer.showDrawer();
    }

}
