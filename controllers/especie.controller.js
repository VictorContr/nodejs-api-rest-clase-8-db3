// Importamos el modelo Especie desde models/index.js
const { Especie } = require('../models');

// GET todas las Especies
exports.getEspecies = async (req, res) => {
  try {
    const especies = await Especie.findAll();
    res.json(especies);
  } catch (error) {
    return res.status(500).json({ message: "Error al obtener especies", error: error.message });
  }
};

// GET una Especie por ID
exports.getEspecie = async (req, res) => {
  try {
    // Usamos el nombre de la ruta, ej: /especies/12
    const { id } = req.params; 
    const especie = await Especie.findByPk(id);

    if (!especie) {
      return res.status(404).json({ message: "Especie no encontrada" });
    }
    res.json(especie);
  } catch (error) {
    return res.status(500).json({ message: "Error al obtener especie", error: error.message });
  }
};

// CREATE una Especie
exports.createEspecie = async (req, res) => {
  try {
    // El body debe traer los datos que coinciden con el modelo
    const newEspecie = await Especie.create(req.body);
    res.status(201).json(newEspecie);
  } catch (error) {
    return res.status(500).json({ message: "Error al crear especie", error: error.message });
  }
};

// UPDATE una Especie
exports.updateEspecie = async (req, res) => {
  try {
    const { id } = req.params;

    const [rowsUpdated] = await Especie.update(req.body, {
      where: { idEspecie_vc: id } // Usamos el nombre real de la columna PK
    });

    if (rowsUpdated === 0)
      return res.status(404).json({ message: "Especie no encontrada" });

    const updatedEspecie = await Especie.findByPk(id);
    res.json(updatedEspecie);

  } catch (error) {
    return res.status(500).json({ message: "Error al actualizar especie", error: error.message });
  }
};

// DELETE una Especie
exports.deleteEspecie = async (req, res) => {
  try {
    const { id } = req.params;
    const rowsDeleted = await Especie.destroy({
      where: { idEspecie_vc: id } // Usamos el nombre real de la columna PK
    });

    if (rowsDeleted === 0) {
      return res.status(404).json({ message: "Especie no encontrada" });
    }

    res.sendStatus(204); // 204 = No Content (Éxito)
  } catch (error) {
    return res.status(500).json({ message: "Error al eliminar especie", error: error.message });
  }
};