const mongoose = require('mongoose');
const Category = require('../models/Category');
require('dotenv').config();

const categories = [
  {
    name: 'Pain relievers (Analgesics)',
    description: 'Zikoreshwa cyane kubera ububabare busanzwe (umutwe, amenyo, umubiri)',
    examples: 'Paracetamol, Ibuprofen'
  },
  {
    name: 'Antimalarials',
    description: 'Kubera ko malaria ikiri indwara iboneka cyane',
    examples: 'Coartem'
  },
  {
    name: 'Antibiotics',
    description: 'Zikoreshwa mu kuvura infections zitandukanye',
    examples: 'Amoxicillin'
  },
  {
    name: 'Antihistamines',
    description: 'Kubera allergies, inkorora, n’ingaruka z’umukungugu',
    examples: 'Cetirizine'
  },
  {
    name: 'Antacids',
    description: 'Zikoreshwa ku bantu bafite ibibazo by’igifu (acid, ulcers)',
    examples: 'Magnesium hydroxide'
  },
  {
    name: 'Vitamins & Supplements',
    description: 'Kongera imbaraga na vitamine z’umubiri',
    examples: 'Vitamin C, Multivitamins'
  },
  {
    name: 'Cough & Cold',
    description: 'Zikoreshwa mu kuvura inkorora, ibicurane, n’ibindi',
    examples: 'Cough syrup, Cold tablets'
  }
];

const seedCategories = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');
    
    // Clear existing categories
    await Category.deleteMany({});
    console.log('Cleared existing categories');
    
    // Insert new categories
    await Category.insertMany(categories);
    console.log('Categories seeded successfully!');
    
    process.exit();
  } catch (error) {
    console.error('Error seeding categories:', error);
    process.exit(1);
  }
};

seedCategories();