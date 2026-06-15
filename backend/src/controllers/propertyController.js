const PropertyService = require('../services/propertyService');

const PropertyController = {
  async create(req, res, next) {
    try {
      const property = await PropertyService.createListing(req.userId, req.body);
      res.status(201).json({ property });
    } catch (err) {
      next(err);
    }
  },

  async getPublicFeed(req, res, next) {
    try {
      const result = await PropertyService.getPublicFeed(req.query);
      res.status(200).json(result);
    } catch (err) {
      next(err);
    }
  },

  async getMyListings(req, res, next) {
    try {
      const properties = await PropertyService.getMyListings(req.userId);
      res.status(200).json({ properties });
    } catch (err) {
      next(err);
    }
  },

  async getOne(req, res, next) {
    try {
      const property = await PropertyService.getById(req.params.id);
      res.status(200).json({ property });
    } catch (err) {
      next(err);
    }
  },

  async update(req, res, next) {
    try {
      const property = await PropertyService.updateListing(req.params.id, req.userId, req.body);
      res.status(200).json({ property });
    } catch (err) {
      next(err);
    }
  },

  async remove(req, res, next) {
    try {
      await PropertyService.deleteListing(req.params.id, req.userId);
      res.status(200).json({ message: 'Listing deleted successfully' });
    } catch (err) {
      next(err);
    }
  },
};

module.exports = PropertyController;
