import { Component } from '@angular/core';

@Component({
  selector: 'app-listado',
  templateUrl: './listado.component.html'
})
export class ListadoComponent {

  productos: string[] = ['Laptop', 'Mouse', 'Teclado'];

  agregarProducto(nombre: string) {
    if (nombre.trim() !== '') {
      this.productos.push(nombre);
    }
  }

  eliminarProducto(index: number) {
    this.productos.splice(index, 1);
  }
}
