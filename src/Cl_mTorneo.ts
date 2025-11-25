import Cl_mEquipo, { iEquipo } from "./Cl_mEquipo.js";

const LOCAL_STORAGE_KEY = "dataLocal"

export default class Cl_mTorneo {
    private equipos: Cl_mEquipo[] = [];
    constructor() {
        this.loadData();
    }

    private loadData(): void {
        const data = localStorage.getItem(LOCAL_STORAGE_KEY);
        if (data) {
            try {
                const parsedData: iEquipo[] = JSON.parse(data);
                this.equipos = parsedData.map(data =>
                    Cl_mEquipo.fromObject(data)
                );
            } catch (error) {
                console.error("Error al cargar los datos locales del torneo:", error);
            }
        }
    }
    private saveData(): void {
        try {
            const dataTournament: iEquipo[] = this.listar();
            localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(dataTournament));
        } catch (error) {
            console.error("Error al guardar los datos locales del torneo:", error);
        }
    }

    agregarEquipo({
        equipo,
        callback
    }: {
        equipo: Cl_mEquipo;
        callback: (error: string | false) => void;
    }): void {
        // Verificar si el equipo ya existe en el arreglo
        const existe = this.equipos.find(
            (e) => e.nombreEquipo.toLowerCase() === equipo.nombreEquipo.toLowerCase()
        );
        if (existe) {
            callback(`El equipo ${equipo.nombreEquipo} ya existe en el torneo.`);
            return;
        }
        if (equipo.error()) {
            callback(equipo.error());
            return;
        }
        // Verificar si algun objeto es repetido
        for (const s of this.equipos) {
            if (
                s.existeJugador(equipo.licencia1) ||
                s.existeJugador(equipo.licencia2) ||
                s.existeJugador(equipo.licencia3) ||
                s.existeJugador(equipo.licencia4) ||
                s.existeJugador(equipo.licencia5)
            ) {
                callback(`El equipo ${s.nombreEquipo} tiene jugadores repetidos.`);
                return;
            }
        }
        this.equipos.push(equipo);
        this.saveData();
        callback(false);
    }
    listar(): iEquipo[] {
        let equipos: iEquipo[] = [];
        this.equipos.forEach((e) => equipos.push(e.toJSON()));
        return equipos;
    }
}