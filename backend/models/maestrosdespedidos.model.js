const { model, Schema } = require("mongoose");

Schema, model

const Esquema = new Schema({
    name = string,
    apepat=string,
    edad= Number,
    sueldo = Number,
    materia = string,
})

export const tabla = new model
("Profesdespedidos", Esquema)