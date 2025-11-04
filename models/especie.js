'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Especie extends Model {
    static associate(models) {
      // Aquí definirás las asociaciones, por ejemplo:
      // Especie.belongsTo(models.Genero, { foreignKey: 'idGenero_vc' });
    }
  }

  //
  // --- INICIO DE MODIFICACIONES ---
  //
  
  // Este bloque 'init' es el que debemos modificar
  Especie.init({
    
    // 1. AÑADIMOS LA LLAVE PRIMARIA (PK)
    // El auto-generado no sabe cuál es tu PK, debemos definirla.
    idEspecie_vc: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false
    },
    
    // 2. MODIFICAMOS TUS COLUMNAS (con 'field')
    // El auto-generado solo puso el tipo, pero debemos mapear
    // el nombre del modelo (izquierda) al nombre de la BD (derecha).
    nombreCientifico: {
      type: DataTypes.STRING,
      field: 'nombreCientifico_vc', // <-- Mapea 'nombreCientifico' a 'nombreCientifico_vc'
      allowNull: false,
      unique: true
    },
    nombreComun: {
      type: DataTypes.STRING,
      field: 'nombreComun_vc' // <-- Mapea 'nombreComun' a 'nombreComun_vc'
    },
    idGenero: {
      type: DataTypes.INTEGER,
      field: 'idGenero_vc', // <-- Mapea 'idGenero' a 'idGenero_vc'
      allowNull: false
    }

  }, {
    sequelize,
    modelName: 'Especie',
    
    // 3. AÑADIMOS EL NOMBRE REAL DE LA TABLA
    tableName: 'tdEspecies_vc',

    // 4. DESACTIVAMOS LOS TIMESTAMPS
    timestamps: true
  });
  

  return Especie;
};