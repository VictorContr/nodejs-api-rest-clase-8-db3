// En: routes/especies.js

const { Router } = require('express');
const router = Router();
const {
  createEspecie,
  deleteEspecie,
  getEspecie,
  getEspecies,
  updateEspecie,
} = require('../controllers/especie.controller');

// El 'id' en la ruta (/:id) coincidirá con req.params.id en el controlador
router.get("/especies", getEspecies);
router.get("/especies/:id", getEspecie);
router.delete("/especies/:id", deleteEspecie);
router.post("/especies", createEspecie);
router.patch("/especies/:id", updateEspecie);

module.exports = router;