const { forgotPassword } = require('../controller/userController');
const { resetPassword } = require('../controller/userController');
const {createUser, updateUser, verifyEmail, login} = require('../controller/userController');
const { upload } = require('../middlewares/multer');
const { authentication, adminAuth} = require('../middlewares/auth')
const { signupValidator, resetPasswordValidator, changePasswordValidator } = require('../middlewares/validator');
const { changePassword } = require('../controller/userController');
const { profile, loginProfile } = require('../middlewares/passport');
const { loginWithGoogle } = require('../controller/userController');
const { getAllUsers } = require('../controller/userController');
const { deleteUser } = require('../controller/userController');
const router = require('express').Router();


router.post('/', signupValidator, createUser);
router.put('/update/:id', upload.single('profilePicture'), updateUser);
router.post('/check', verifyEmail);
router.post('/login', login) 

router.post('/forgot-password', forgotPassword)
router.post('/reset-password',resetPasswordValidator, resetPassword)
router.post('/change-password',authentication,changePasswordValidator, changePassword)

router.get('/auth/google', profile)
router.get('/auth/google/callback', loginProfile, loginWithGoogle)

router.get('/users', authentication, adminAuth, getAllUsers)
router.delete('/user/:id', authentication, adminAuth, deleteUser)

module.exports = router