const { model, Schema } = require("mongoose");
Schema, model

const Esquema = new Schema({
    name = string,
    apepat=string,
    calif=Number
})

export const tabla = new model
("Alumnos Reprobados", Esquema)