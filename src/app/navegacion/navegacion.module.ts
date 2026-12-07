
import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { NativeScriptCommonModule } from '@nativescript/angular';

import { InicioComponent } from './inicio/inicio.component';
import { DetalleComponent } from './detalle/detalle.component';

import { NavegacionRoutingModule } from './navegacion-routing.module';

@NgModule({
    declarations: [
        InicioComponent,
        DetalleComponent
    ],
    imports: [
        NativeScriptCommonModule,
        NavegacionRoutingModule
    ],
    schemas: [
        NO_ERRORS_SCHEMA
    ]
})
export class NavegacionModule { }
