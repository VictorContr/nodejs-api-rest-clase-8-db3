'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  up: async (queryInterface, Sequelize) => {
    
    await queryInterface.bulkInsert('tdEspecies_vc', [
      {
        nombreCientifico_vc: 'Boa constrictor',
        nombreComun_vc: 'Boa Común',
        idGenero_vc: 1, 
        createdAt: new Date(),  // <-- AÑADIDO
        updatedAt: new Date()   // <-- AÑADIDO
      },
      {
        nombreCientifico_vc: 'Crotalus durissus',
        nombreComun_vc: 'Cascabel',
        idGenero_vc: 2,
        createdAt: new Date(),  // <-- AÑADIDO
        updatedAt: new Date()   // <-- AÑADIDO
      },
      {
        nombreCientifico_vc: 'Micrurus isozonus',
        nombreComun_vc: 'Coral Común',
        idGenero_vc: 3,
        createdAt: new Date(),  // <-- AÑADIDO
        updatedAt: new Date()   // <-- AÑADIDO
      }
    ], {}); // <-- Se quitó la opción { timestamps: false }
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete('tdEspecies_vc', null, {});
  }
};