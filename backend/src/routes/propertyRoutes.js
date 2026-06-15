const express = require('express');
const { body, param, query } = require('express-validator');
const PropertyController = require('../controllers/propertyController');
const validate = require('../middleware/validate');
const { requireAuth } = require('../middleware/auth');
const { PROPERTY_TYPES, LISTING_PURPOSES } = require('../models/Property');

const router = express.Router();

const createValidators = [
  body('title').trim().isLength({ min: 3, max: 120 }).withMessage('Title must be 3-120 characters'),
  body('description')
    .trim()
    .isLength({ min: 10, max: 2000 })
    .withMessage('Description must be at least 10 characters'),
  body('price').isFloat({ min: 0 }).withMessage('Price must be a positive number'),
  body('location.city').trim().notEmpty().withMessage('City is required'),
  body('location.country').trim().notEmpty().withMessage('Country is required'),
  body('propertyType')
    .isIn(PROPERTY_TYPES)
    .withMessage(`Property type must be one of: ${PROPERTY_TYPES.join(', ')}`),
  body('listingPurpose')
    .optional()
    .isIn(LISTING_PURPOSES)
    .withMessage(`Listing purpose must be one of: ${LISTING_PURPOSES.join(', ')}`),
  body('images').optional().isArray().withMessage('Images must be an array of URLs'),
  body('images.*').optional().isString().withMessage('Each image must be a URL string'),
];

const updateValidators = [
  body('title').optional().trim().isLength({ min: 3, max: 120 }),
  body('description').optional().trim().isLength({ min: 10, max: 2000 }),
  body('price').optional().isFloat({ min: 0 }),
  body('location.city').optional().trim().notEmpty(),
  body('location.country').optional().trim().notEmpty(),
  body('propertyType').optional().isIn(PROPERTY_TYPES),
  body('listingPurpose').optional().isIn(LISTING_PURPOSES),
  body('images').optional().isArray(),
];

const idValidator = [param('id').isMongoId().withMessage('Invalid property id')];

const feedValidators = [
  query('city').optional().trim(),
  query('minPrice').optional().isFloat({ min: 0 }),
  query('maxPrice').optional().isFloat({ min: 0 }),
  query('propertyType').optional().isIn(PROPERTY_TYPES),
  query('listingPurpose').optional().isIn(LISTING_PURPOSES),
  query('page').optional().isInt({ min: 1 }),
  query('limit').optional().isInt({ min: 1, max: 50 }),
];

// Public feed - no auth required
router.get('/', feedValidators, validate, PropertyController.getPublicFeed);

// Authenticated routes - order matters: /mine before /:id
router.get('/mine', requireAuth, PropertyController.getMyListings);

router.post('/', requireAuth, createValidators, validate, PropertyController.create);

router.get('/:id', idValidator, validate, PropertyController.getOne);

router.put(
  '/:id',
  requireAuth,
  [...idValidator, ...updateValidators],
  validate,
  PropertyController.update
);

router.delete('/:id', requireAuth, idValidator, validate, PropertyController.remove);

module.exports = router;
