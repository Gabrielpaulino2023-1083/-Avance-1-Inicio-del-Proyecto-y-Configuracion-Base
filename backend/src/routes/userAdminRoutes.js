const express = require('express');
const controller = require('../controllers/userAdminController');
const { verifyToken, requirePermission } = require('../middlewares/authMiddleware');
const validate = require('../middlewares/validate');
const {
  createUserDto, updateUserDto, statusDto, roleDto, academicRoleDto
} = require('../dtos/userAdmin.dto');

const router = express.Router();

// verifyToken revalida cuenta y roles actuales; después se exige ADMINISTRADOR.
router.use(verifyToken, requirePermission('users:manage'));

router.get('/', controller.list);
router.post('/', validate(createUserDto), controller.create);
router.get('/:id', controller.getById);
router.patch('/:id', validate(updateUserDto), controller.update);
router.patch('/:id/estado', validate(statusDto), controller.changeStatus);
router.post('/:id/roles', validate(roleDto), controller.assignRole);
router.delete('/:id/roles/:rol', controller.removeRole);
router.put('/:id/rol-academico', validate(academicRoleDto), controller.changeAcademicRole);

module.exports = router;