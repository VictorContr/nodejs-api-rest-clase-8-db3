'use strict';

const fs_vc = require('fs');
const path_vc = require('path');
const Sequelize_vc = require('sequelize');
const process_vc = require('process');
const basename_vc = path_vc.basename(__filename);
const env_vc = process_vc.env.NODE_ENV || 'development';
const config_vc = require(__dirname + '/../config/config.js')[env_vc];
const db_vc = {};

let sequelize_vc;
if (config_vc.use_env_variable) {
  sequelize_vc = new Sequelize_vc(process_vc.env[config_vc.use_env_variable], config_vc);
} else {
  sequelize_vc = new Sequelize_vc(config_vc.database, config_vc.username, config_vc.password, config_vc);
}

fs_vc
  .readdirSync(__dirname)
  .filter(file_vc => {
    return (
      file_vc.indexOf('.') !== 0 &&
      file_vc !== basename_vc &&
      file_vc.slice(-3) === '.js' &&
      file_vc.indexOf('.test.js') === -1
    );
  })
  .forEach(file_vc => {
    const model_vc = require(path_vc.join(__dirname, file_vc))(sequelize_vc, Sequelize_vc.DataTypes);
    db_vc[model_vc.name] = model_vc;
  });

Object.keys(db_vc).forEach(modelName_vc => {
  if (db_vc[modelName_vc].associate) {
    db_vc[modelName_vc].associate(db_vc);
  }
});

db_vc.sequelize_vc = sequelize_vc;
db_vc.Sequelize_vc = Sequelize_vc;

module.exports = db_vc;