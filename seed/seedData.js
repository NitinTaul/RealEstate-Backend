require("dotenv").config();
const mongoose = require("mongoose");
const Property = require("../models/Property");
const connectDB = require("../config/db");

const seedProperties = [
  {
    title: "Luxury Apartment",
    location: "Cyberhub, Gurgaon",
    price: 9500000,
    bhk: 3,
    type: "Apartment",
    description: "A luxury apartment in Cyberhub with modern amenities."
  },
  {
    title: "Budget Flat",
    location: "MG Road, Gurgaon",
    price: 5500000,
    bhk: 2,
    type: "Flat",
    description: "Affordable flat close to metro station."
  },
  {
    title: "Spacious Villa",
    location: "Golf Course Road, Gurgaon",
    price: 25000000,
    bhk: 5,
    type: "Villa",
    description: "Premium villa with garden and private parking."
  },
  {
    title: "Modern Studio",
    location: "DLF Phase 1, Gurgaon",
    price: 3200000,
    bhk: 1,
    type: "Studio",
    description: "Compact studio apartment ideal for bachelors."
  },
  {
    title: "Family Apartment",
    location: "Sohna Road, Gurgaon",
    price: 7500000,
    bhk: 3,
    type: "Apartment",
    description: "Spacious apartment with kids play area."
  },
  {
    title: "Penthouse Suite",
    location: "Golf Course Extension, Gurgaon",
    price: 18000000,
    bhk: 4,
    type: "Penthouse",
    description: "Luxurious penthouse with skyline views."
  },
  {
    title: "Affordable Flat",
    location: "Sector 56, Gurgaon",
    price: 4200000,
    bhk: 2,
    type: "Flat",
    description: "Budget-friendly flat near schools and shops."
  },
  {
    title: "Green Residency",
    location: "Palam Vihar, Gurgaon",
    price: 6800000,
    bhk: 3,
    type: "Apartment",
    description: "Eco-friendly apartment with solar panels."
  },
  {
    title: "Corporate Housing",
    location: "Udyog Vihar, Gurgaon",
    price: 12000000,
    bhk: 4,
    type: "Apartment",
    description: "Fully furnished housing for corporate employees."
  },
  {
    title: "Luxury Farmhouse",
    location: "Manesar, Gurgaon",
    price: 30000000,
    bhk: 6,
    type: "Farmhouse",
    description: "Expansive farmhouse with greenery and pool."
  },
  {
    title: "Smart Apartment",
    location: "Sector 45, Gurgaon",
    price: 8200000,
    bhk: 3,
    type: "Apartment",
    description: "Apartment with smart home automation."
  },
  {
    title: "Compact Flat",
    location: "Sector 14, Gurgaon",
    price: 3500000,
    bhk: 1,
    type: "Flat",
    description: "Small and affordable flat for singles."
  },
  {
    title: "Premium Villa",
    location: "Sector 50, Gurgaon",
    price: 22000000,
    bhk: 5,
    type: "Villa",
    description: "High-end villa with landscaped garden."
  },
  {
    title: "Student Housing",
    location: "HUDA City Center, Gurgaon",
    price: 2800000,
    bhk: 1,
    type: "Studio",
    description: "Affordable housing ideal for students."
  },
  {
    title: "Elegant Apartment",
    location: "Sector 29, Gurgaon",
    price: 9200000,
    bhk: 3,
    type: "Apartment",
    description: "Elegant apartment with clubhouse access."
  },
  {
    title: "Serviced Apartment",
    location: "Sector 44, Gurgaon",
    price: 10500000,
    bhk: 2,
    type: "Apartment",
    description: "Serviced apartment with housekeeping."
  },
  {
    title: "Budget Studio",
    location: "Sector 31, Gurgaon",
    price: 2500000,
    bhk: 1,
    type: "Studio",
    description: "Low-cost studio near shopping malls."
  },
  {
    title: "Luxury Flat",
    location: "South City 1, Gurgaon",
    price: 11500000,
    bhk: 4,
    type: "Flat",
    description: "High-rise flat with modern architecture."
  },
  {
    title: "Independent House",
    location: "Sector 40, Gurgaon",
    price: 13500000,
    bhk: 4,
    type: "House",
    description: "Independent house with parking and terrace."
  },
  {
    title: "Affordable Apartment",
    location: "Sector 10A, Gurgaon",
    price: 4800000,
    bhk: 2,
    type: "Apartment",
    description: "Affordable apartment in a safe locality."
  }
];

const seedDB = async () => {
  await connectDB();
  await Property.deleteMany();
  await Property.insertMany(seedProperties);
  console.log("✅ Sample properties added!");
  mongoose.connection.close();
};

seedDB();
