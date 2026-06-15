const PropertyRepository = require('../repositories/propertyRepository');
const ApiError = require('../utils/ApiError');

const PropertyService = {
  async createListing(ownerId, data) {
    const payload = {
      title: data.title,
      description: data.description,
      price: data.price,
      location: {
        city: data.location.city,
        country: data.location.country,
      },
      propertyType: data.propertyType,
      listingPurpose: data.listingPurpose || 'rent',
      images: data.images || [],
      owner: ownerId,
    };
    return PropertyRepository.create(payload);
  },

  async getPublicFeed(query) {
    const filter = {};

    if (query.city) {
      filter['location.city'] = { $regex: `^${escapeRegex(query.city)}$`, $options: 'i' };
    }

    if (query.minPrice || query.maxPrice) {
      filter.price = {};
      if (query.minPrice) filter.price.$gte = Number(query.minPrice);
      if (query.maxPrice) filter.price.$lte = Number(query.maxPrice);
    }

    if (query.propertyType) {
      filter.propertyType = query.propertyType;
    }

    if (query.listingPurpose) {
      filter.listingPurpose = query.listingPurpose;
    }

    const page = Math.max(1, parseInt(query.page, 10) || 1);
    const limit = Math.min(50, Math.max(1, parseInt(query.limit, 10) || 12));
    const skip = (page - 1) * limit;

    const { items, total } = await PropertyRepository.findPublicFeed(filter, {
      skip,
      limit,
      sort: { createdAt: -1 },
    });

    return {
      items,
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit) || 1,
    };
  },

  async getMyListings(ownerId) {
    return PropertyRepository.findByOwner(ownerId);
  },

  async getById(id) {
    const property = await PropertyRepository.findById(id);
    if (!property) throw ApiError.notFound('Property not found');
    return property;
  },

  async updateListing(id, requesterId, updates) {
    const property = await PropertyRepository.findById(id);
    if (!property) throw ApiError.notFound('Property not found');

    if (property.owner.toString() !== requesterId) {
      throw ApiError.forbidden('You are not allowed to modify this listing');
    }

    const allowedFields = [
      'title',
      'description',
      'price',
      'propertyType',
      'listingPurpose',
      'images',
    ];

    const payload = {};
    for (const field of allowedFields) {
      if (updates[field] !== undefined) payload[field] = updates[field];
    }
    if (updates.location) {
      payload.location = {
        city: updates.location.city ?? property.location.city,
        country: updates.location.country ?? property.location.country,
      };
    }

    return PropertyRepository.updateById(id, payload);
  },

  async deleteListing(id, requesterId) {
    const property = await PropertyRepository.findById(id);
    if (!property) throw ApiError.notFound('Property not found');

    if (property.owner.toString() !== requesterId) {
      throw ApiError.forbidden('You are not allowed to delete this listing');
    }

    await PropertyRepository.deleteById(id);
    return true;
  },
};

function escapeRegex(str) {
  return String(str).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

module.exports = PropertyService;
