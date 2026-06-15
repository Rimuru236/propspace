const Property = require('../models/Property');

const PropertyRepository = {
  async create(data) {
    return Property.create(data);
  },

  // Populate owner so callers get { username, email, phone, avatarUrl }
  // and so ownership checks (owner._id vs userId) work correctly
  async findById(id) {
    return Property.findById(id).populate('owner', 'username email phone avatarUrl');
  },

  async findPublicFeed(filter, { skip, limit, sort }) {
    const [items, total] = await Promise.all([
      Property.find(filter)
        .populate('owner', 'username email avatarUrl')
        .sort(sort)
        .skip(skip)
        .limit(limit),
      Property.countDocuments(filter),
    ]);
    return { items, total };
  },

  async findByOwner(ownerId) {
    return Property.find({ owner: ownerId })
      .populate('owner', 'username email avatarUrl')
      .sort({ createdAt: -1 });
  },

  async updateById(id, updates) {
    return Property.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    }).populate('owner', 'username email phone avatarUrl');
  },

  async deleteById(id) {
    return Property.findByIdAndDelete(id);
  },
};

module.exports = PropertyRepository;
