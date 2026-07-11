const { signup, login  } = require('../controller/authcontroller');
const { signupvalidation, loginvalidation } = require('../middleware/authvalidation');

const router = require('express').Router();

router.post('/login', loginvalidation, login );
router.post('/signup', signupvalidation, signup);

module.exports = router;