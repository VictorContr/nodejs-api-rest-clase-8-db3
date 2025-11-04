const express_vc = require('express');
const router_vc = express_vc.Router();

/* GET home page. */
router_vc.get('/', (req_vc, res_vc, next_vc) => {
  res_vc.render('index', { title_vc: 'Express' });
});

module.exports = router_vc;