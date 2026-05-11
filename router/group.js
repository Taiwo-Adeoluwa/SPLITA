const {createGroup, getAll, getOne} = require('../controller/groupController')
const { removeMemberFromGroup } = require('../controller/groupController')
const { authentication } = require('../middlewares/auth')
const { addValidator } = require('../middlewares/validator')
const router = require('express').Router()

router.post('/',authentication, addValidator, createGroup)
router.get('/', authentication, getAll)
router.get('/groups', authentication, getOne)
router.patch('/:groupId/:memberId', authentication, removeMemberFromGroup)

module.exports = router