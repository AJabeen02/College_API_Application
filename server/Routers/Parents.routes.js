const express = require('express');
const router = express.Router();

const parentController = require('../controller/Parents.controller');

// Create Parent
router.post('/', parentController.createParent);

// Get All Parents
router.get('/', parentController.getParents);

// Get Parent By ID
router.get('/:id', parentController.getParentById);

// Update Parent
router.put('/:id', parentController.updateParent);

// Delete Parent
router.delete('/:id', parentController.deleteParent);

module.exports = router;