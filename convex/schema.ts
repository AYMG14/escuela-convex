import { defineTable,defineSchema } from "convex/server";
import {v} from "convex/values";


//define la tabla de alumnos
export const estudiantes = defineTable(
    v.object({
        matricula: v.string(),
        nombre: v.string(),
        correo: v.string(),
    })
);

export const maestros = defineTable(
    v.object({
        n_empelado: v.string(),
        nombre: v.string(),
        correo: v.string(),
    })
);

export const materia = defineTable(
    v.object({
        id_m: v.string(),
        nombre: v.string()
    })
);


export const salones = defineTable(
    v.object({
        numero: v.number(),
        edificio: v.string(),
        planta: v.string()
    })
);

export const horario = defineTable(
    v.object({
        columnas: v.string(),
    })
);

export default defineSchema({
    estudiantes,
    maestros,
    materia,
    salones,
    horario,
})