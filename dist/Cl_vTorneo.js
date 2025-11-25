import Cl_vGeneral, { tHTMLElement } from "./tools/Cl_vGeneral.js";
export default class Cl_vTorneo extends Cl_vGeneral {
    constructor() {
        super({ formName: "negocios" });
        this.btAgregarEquipo = this.crearHTMLButtonElement("btAgregarEquipo", {
            onclick: () => this.agregarEquipo(),
        });
        this.divEquiposRegistrados = this.crearHTMLElement("divEquiposRegistrados", {
            type: tHTMLElement.CONTAINER,
            refresh: () => this.mostrarEquiposRegistrados(),
        });
    }
    mostrarEquiposRegistrados() {
        var _a;
        this.divEquiposRegistrados.innerHTML = "";
        let equipos = (_a = this.controlador) === null || _a === void 0 ? void 0 : _a.equiposRegistrados();
        if (!equipos)
            return;
        equipos.forEach((equipo) => {
            this.divEquiposRegistrados.innerHTML += `<tr>
            <td>${equipo.nombreEquipo}</td>
            <td>${equipo.licencia1}</td>
            <td>${equipo.licencia2}</td>
            <td>${equipo.licencia3}</td>
            <td>${equipo.licencia4 ? equipo.licencia4 : ""}</td>
            <td>${equipo.licencia5 ? equipo.licencia5 : ""}</td>
        </tr>`;
        });
    }
    agregarEquipo() {
        let nombreEquipo = prompt("Ingrese el nombre del equipo:");
        if (!nombreEquipo) { // Si es null o cadena vacía
            alert("Nombre de equipo no puede estar vacío.");
            return;
        }
        let licencia1 = prompt("Ingrese la licencia 1:");
        if (!licencia1) {
            alert("Licencia 1 no puede estar vacía.");
            return;
        }
        let licencia2 = prompt("Ingrese la licencia 2:");
        if (!licencia2) {
            alert("Licencia 2 no puede estar vacía.");
            return;
        }
        let licencia3 = prompt("Ingrese la licencia 3:");
        if (!licencia3) {
            alert("Licencia 3 no puede estar vacía.");
            return;
        }
        let licencia4 = prompt("Ingrese la licencia 4 (opcional):");
        let licencia5 = prompt("Ingrese la licencia 5 (opcional):");
        this.controlador.agregarEquipo({
            cargaData: {
                nombreEquipo: nombreEquipo,
                licencia1: licencia1,
                licencia2: licencia2,
                licencia3: licencia3,
                licencia4: licencia4 ? licencia4 : null,
                licencia5: licencia5 ? licencia5 : null,
            },
            callback: (error) => {
                if (error)
                    alert(error);
                this.refresh();
            },
        });
    }
}
