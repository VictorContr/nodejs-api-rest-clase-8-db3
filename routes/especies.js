// En: routes/especies.js

const { Router: Router_vc } = require('express');
const router_vc = Router_vc();
const {
  createEspecie_vc,
  deleteEspecie_vc,
  getEspecie_vc,
  getEspecies_vc,
  updateEspecie_vc,
} = require('../controllers/especie.controller'); // Sin .js

// El 'id' en la ruta (/:id) coincidirá con req.params.id en el controlador
router_vc.get("/especies", getEspecies_vc);
router_vc.get("/especies/:id", getEspecie_vc);
router_vc.delete("/especies/:id", deleteEspecie_vc);
router_vc.post("/especies", createEspecie_vc);
router_vc.patch("/especies/:id", updateEspecie_vc);

module.exports = router_vc;