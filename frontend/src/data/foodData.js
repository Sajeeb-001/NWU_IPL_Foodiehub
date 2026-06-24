import { Clock3, Star, Truck } from "lucide-react";

export const navItems = [
  ["Home", "#/"],
  ["Menu", "#/menu"],
  ["About", "#/about"],
  ["Contact", "#/contact"],
];

export const services = [
  {
    icon: Clock3,
    title: "Fast Delivery",
    text: "Get your food delivered in 30 minutes or less",
  },
  {
    icon: Star,
    title: "Quality Food",
    text: "Fresh ingredients and expert preparation",
  },
  {
    icon: Truck,
    title: "Free Delivery",
    text: "On orders over ৳2000", 
  },
];

export const dishes = [
  {
    id: 1,
    name: "Classic Burger",
    category: "Burger",
    group: "Main Food",
    price: 200,
    rating: "4.8",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 2,
    name: "Italian Pizza",
    category: "Pizza",
    group: "Main Food",
    price: 500,
    rating: "4.9",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 3,
    name: "Pasta Bowl",
    category: "Pasta",
    group: "Main Food",
    price: 350,
    rating: "4.7",
    image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 4,
    name: "Chicken Platter",
    category: "Combo",
    group: "Main Food",
    price: 550,
    rating: "4.8",
    image: "https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 5,
    name: "Orange Juice",
    category: "Drinks",
    group: "Drinks",
    price: 120,
    rating: "4.6",
    image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 6,
    name: "Cold Coffee",
    category: "Drinks",
    group: "Drinks",
    price: 160,
    rating: "4.7",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 7,
    name: "Lemon Soda",
    category: "Drinks",
    group: "Drinks",
    price: 100,
    rating: "4.5",
    image: "https://images.unsplash.com/photo-1621263764928-df1444c5e859?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 8,
    name: "Mango Smoothie",
    category: "Drinks",
    group: "Drinks",
    price: 300,
    rating: "4.8",
    image: "https://images.unsplash.com/photo-1622597467836-f3285f2131b8?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 9,
    name: "Fresh Dessert",
    category: "Dessert",
    group: "Desserts",
    price: 150,
    rating: "4.9",
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 10,
    name: "Chocolate Cake",
    category: "Dessert",
    group: "Desserts",
    price: 250,
    rating: "4.8",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 11,
    name: "Ice Cream Cup",
    category: "Dessert",
    group: "Desserts",
    price: 200,
    rating: "4.7",
    image: "https://images.unsplash.com/photo-1567206563064-6f60f40a2b57?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 12,
    name: "Sweet Combo",
    category: "Dessert",
    group: "Desserts",
    price: 300,
    rating: "4.8",
    image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=900&q=80",
  },
];

export const stats = [
  ["500+", "Menu Items"],
  ["10K+", "Happy Customers"],
  ["4.8", "Average Rating"],
  ["30min", "Delivery Time"],
];

export const sampleOrders = [
  {
    id: "FH-1024",
    customer: "Rahim Ahmed",
    phone: "+1 (555) 210-9801",
    address: "45 Lake Street",
    total: 31.98,
    status: "Preparing",
  },
  {
    id: "FH-1025",
    customer: "Nadia Islam",
    phone: "+1 (555) 610-4488",
    address: "18 Market Road",
    total: 18.99,
    status: "On The Way",
  },
];
