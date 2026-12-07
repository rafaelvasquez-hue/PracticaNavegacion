
# Catálogo de cursos - NativeScript y Angular

## Evaluación del proyecto - Módulo 1

### Autor

Rafael Vásquez Alzamora

### Descripción del proyecto

Aplicación móvil y web desarrollada con NativeScript,
Angular y TypeScript para la evaluación del Módulo 1
del curso de Coursera.

El proyecto permite visualizar un catálogo de cursos,
navegar entre componentes y personalizar los estilos
según la plataforma de ejecución.

## Tecnologías utilizadas

- NativeScript 9
- Angular 22
- TypeScript 6
- Node.js
- Android SDK
- Java JDK 21
- Git y GitHub

## Cumplimiento de los requisitos de evaluación

| N.º | Requisito | Implementación |
|---|---|---|
| 1 | Plantilla Side Drawer | template-drawer-navigation-ng |
| 2 | Dos componentes nuevos | InicioComponent y DetalleComponent |
| 3 | Nuevo módulo de funcionalidad | NavegacionModule |
| 4 | Submódulo de ruteo | NavegacionRoutingModule |
| 5 | Integración al Side Drawer | Opción Navegación |
| 6 | Servicio global | CursosService con providedIn: root |
| 7 | Vista con ngFor | Listado dinámico de cursos |
| 8 | CSS por plataforma | Archivos android.css e ios.css |
| 9 | Icono personalizado | icono_cursos.png en App_Resources |
| 10 | Variable exclusiva de Android | Condicional if (isAndroid) |

## Ubicación de los archivos principales

- src/app/navegacion/inicio/
- src/app/navegacion/detalle/
- src/app/navegacion/navegacion.module.ts
- src/app/navegacion/navegacion-routing.module.ts
- src/app/services/cursos.service.ts
- src/app/services/cursos.data.ts
- src/app/app-routing.module.ts
- src/app/app.component.html

## Estilos personalizados por plataforma

- inicio.component.css
- inicio.component.android.css
- inicio.component.ios.css

Android utiliza colores verdes e iOS utiliza colores
azules con bordes más redondeados.

## Icono personalizado

El recurso gráfico se encuentra en:

App_Resources/Android/src/main/res/drawable-nodpi/icono_cursos.png

## Coexistencia web y móvil

El proyecto contiene dos aplicaciones:

- Aplicación móvil: NativeScript + Angular.
- Aplicación web: Angular, ubicada en la carpeta web.

Ambas reutilizan los datos del archivo cursos.data.ts,
mediante servicios Angular independientes.

## Ejecutar la aplicación móvil

Desde la raíz del proyecto:

    npm.cmd install
    tns.cmd doctor android
    tns.cmd run android

## Ejecutar la aplicación web

Desde la raíz del proyecto:

    cd web
    npm.cmd install
    npm.cmd start

Abrir en el navegador la dirección indicada por Angular.

## Pruebas realizadas

- Navegación mediante el Side Drawer.
- Navegación entre los componentes Inicio y Detalle.
- Retorno a la pantalla principal.
- Visualización dinámica del catálogo.
- Aplicación de estilos específicos de Android.
- Visualización del icono personalizado.
- Detección de la plataforma Android.
- Ejecución de la versión web.

La versión iOS cuenta con estilos personalizados,
pero no ha sido compilada ni probada debido a que
el entorno de desarrollo utiliza Windows.

## Aprendizajes adquiridos

- Arquitectura modular de Angular.
- Navegación entre componentes.
- Inyección de dependencias.
- Directivas estructurales.
- Personalización de recursos nativos.
- Estilos específicos por plataforma.
- Reutilización de código entre aplicaciones web y móvil.


## Plantilla original

El proyecto está basado en la plantilla oficial de NativeScript
con Angular y navegación mediante Side Drawer:

- Plantilla: @nativescript/template-drawer-navigation-ng
- Repositorio oficial: https://github.com/NativeScript/nativescript-app-templates
- Paquete oficial: https://www.npmjs.com/package/@nativescript/template-drawer-navigation-ng


## Finalidad

Proyecto académico desarrollado para la evaluación
del Módulo 1 de Coursera.
