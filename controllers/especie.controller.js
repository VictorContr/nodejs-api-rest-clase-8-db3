// Importamos el modelo Especie desde models/index.js
// require('../models') funciona porque CommonJS busca 'index.js' automáticamente
const { Especie: Especie_vc } = require('../models'); 

// GET todas las Especies
exports.getEspecies_vc = async (req_vc, res_vc) => {
  try {
    const especies_vc = await Especie_vc.findAll();
    res_vc.json(especies_vc);
  } catch (error_vc) {
    return res_vc.status(500).json({ message_vc: "Error al obtener especies", error_vc: error_vc.message });
  }
};

// GET una Especie por ID
exports.getEspecie_vc = async (req_vc, res_vc) => {
  try {
    const { id: id_vc } = req_vc.params;
    const especie_vc = await Especie_vc.findByPk(id_vc);

    if (!especie_vc) {
      return res_vc.status(404).json({ message_vc: "Especie no encontrada" });
    }
    res_vc.json(especie_vc);
  } catch (error_vc) {
    return res_vc.status(500).json({ message_vc: "Error al obtener especie", error_vc: error_vc.message });
  }
};

// CREATE una Especie
exports.createEspecie_vc = async (req_vc, res_vc) => {
  try {
    const newEspecie_vc = await Especie_vc.create(req_vc.body);
    res_vc.status(201).json(newEspecie_vc);
  } catch (error_vc) {
    return res_vc.status(500).json({ message_vc: "Error al crear especie", error_vc: error_vc.message });
  }
};

// UPDATE una Especie
exports.updateEspecie_vc = async (req_vc, res_vc) => {
  try {
    const { id: id_vc } = req_vc.params;

    const [rowsUpdated_vc] = await Especie_vc.update(req_vc.body, {
      where: { idEspecie_vc: id_vc } 
    });

    if (rowsUpdated_vc === 0)
      return res_vc.status(404).json({ message_vc: "Especie no encontrada" });

    const updatedEspecie_vc = await Especie_vc.findByPk(id_vc);
    res_vc.json(updatedEspecie_vc);

  } catch (error_vc) {
    return res_vc.status(500).json({ message_vc: "Error al actualizar especie", error_vc: error_vc.message });
  }
};

// DELETE una Especie
exports.deleteEspecie_vc = async (req_vc, res_vc) => {
  try {
    const { id: id_vc } = req_vc.params;
    const rowsDeleted_vc = await Especie_vc.destroy({
      where: { idEspecie_vc: id_vc } 
    });

    if (rowsDeleted_vc === 0) {
      return res_vc.status(404).json({ message_vc: "Especie no encontrada" });
    }

    res_vc.sendStatus(204); 
  } catch (error_vc) {
    return res_vc.status(500).json({ message_vc: "Error al eliminar especie", error_vc: error_vc.message });
  }
};