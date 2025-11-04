const express_vc = require('express');
const router_vc = express_vc.Router();

/* GET users listing. */
router_vc.get('/', (req_vc, res_vc, next_vc) => {
  res_vc.send('respond with a resource');
});

module.exports = router_vc;