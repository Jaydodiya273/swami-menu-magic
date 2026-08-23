/**
 * ============================================================
 * MENU DATA — THIS IS THE ONLY FILE YOU EDIT FOR THE MENU
 * ============================================================
 * Every dish from the Hotel Swami Madras menu card lives here.
 * Change a name, price or category and the website updates.
 *
 * HOW TO ADD A DISH — copy a block and change the values:
 *   { id: "dosa-masala-dosa", name: "Masala Dosa", price: 100,
 *     category: "Dosa", veg: true }
 *
 * PHOTOS: each dish has its own photo, looked up by `id` in
 * src/data/dish-images.ts. Add a URL there for a new dish, or
 * leave it out and a category photo is used automatically.
 */

import { dishImages, categoryFallbackImages, defaultDishImage } from "./dish-images";

export type MenuItem = {
  id: string;
  name: string;
  price: number;
  category: string;
  subcategory?: string;
  veg?: boolean;
  description?: string;
  ingredients?: string[];
};

export function imageFor(item: MenuItem) {
  return (
    dishImages[item.id] ??
    categoryFallbackImages[item.category] ??
    defaultDishImage
  );
}

export const menuItems: MenuItem[] = [
  // ---------- SOUTH INDIAN ----------
  { id: "south-indian-idli-sambar", name: "Idli Sambar", price: 55, category: "South Indian", veg: true },
  { id: "south-indian-medu-wada", name: "Medu Wada", price: 60, category: "South Indian", veg: true },
  { id: "south-indian-double-idli-wada", name: "Double Idli Wada", price: 80, category: "South Indian", veg: true },
  { id: "south-indian-upma", name: "Upma", price: 55, category: "South Indian", veg: true },
  { id: "south-indian-sheera-keshari", name: "Sheera (Keshari)", price: 60, category: "South Indian", veg: true },
  { id: "south-indian-dahi-wada-salted-sweet", name: "Dahi Wada (Salted/Sweet)", price: 100, category: "South Indian", veg: true },
  { id: "south-indian-idli-fry", name: "Idli Fry", price: 100, category: "South Indian", veg: true },
  { id: "south-indian-sheera-upma-mix", name: "Sheera-Upma Mix", price: 60, category: "South Indian", veg: true },
  // ---------- DOSA ----------
  { id: "dosa-plain-dosa", name: "Plain Dosa", price: 90, category: "Dosa", veg: true },
  { id: "dosa-butter-plain-dosa", name: "Butter Plain Dosa", price: 100, category: "Dosa", veg: true },
  { id: "dosa-ghee-plain-dosa", name: "Ghee Plain Dosa", price: 120, category: "Dosa", veg: true },
  { id: "dosa-ghee-masala-dosa", name: "Ghee Masala Dosa", price: 150, category: "Dosa", veg: true },
  { id: "dosa-masala-dosa", name: "Masala Dosa", price: 100, category: "Dosa", veg: true },
  { id: "dosa-butter-masala-dosa", name: "Butter Masala Dosa", price: 120, category: "Dosa", veg: true },
  { id: "dosa-onion-plain-dosa", name: "Onion Plain Dosa", price: 100, category: "Dosa", veg: true },
  { id: "dosa-onion-masala-dosa", name: "Onion Masala Dosa", price: 120, category: "Dosa", veg: true },
  { id: "dosa-ghee-pudi-plain-dosa", name: "Ghee Pudi Plain Dosa", price: 130, category: "Dosa", veg: true },
  { id: "dosa-ghee-pudi-masala-dosa", name: "Ghee Pudi Masala Dosa", price: 170, category: "Dosa", veg: true },
  { id: "dosa-paneer-plain-dosa", name: "Paneer Plain Dosa", price: 150, category: "Dosa", veg: true },
  { id: "dosa-paneer-masala-dosa", name: "Paneer Masala Dosa", price: 180, category: "Dosa", veg: true },
  { id: "dosa-paneer-butter-plain-dosa", name: "Paneer Butter Plain Dosa", price: 190, category: "Dosa", veg: true },
  { id: "dosa-paneer-butter-masala-dosa", name: "Paneer Butter Masala Dosa", price: 200, category: "Dosa", veg: true },
  { id: "dosa-paneer-ghee-plain-dosa", name: "Paneer Ghee Plain Dosa", price: 180, category: "Dosa", veg: true },
  { id: "dosa-paneer-ghee-masala-dosa", name: "Paneer Ghee Masala Dosa", price: 200, category: "Dosa", veg: true },
  { id: "dosa-cheese-plain-dosa", name: "Cheese Plain Dosa", price: 200, category: "Dosa", veg: true },
  { id: "dosa-cheese-masala-dosa", name: "Cheese Masala Dosa", price: 220, category: "Dosa", veg: true },
  { id: "dosa-cheese-butter-plain-dosa", name: "Cheese Butter Plain Dosa", price: 220, category: "Dosa", veg: true },
  { id: "dosa-cheese-butter-masala-dosa", name: "Cheese Butter Masala Dosa", price: 250, category: "Dosa", veg: true },
  { id: "dosa-mysore-plain-dosa", name: "Mysore Plain Dosa", price: 200, category: "Dosa", veg: true },
  { id: "dosa-mysore-butter-plain-dosa", name: "Mysore Butter Plain Dosa", price: 220, category: "Dosa", veg: true },
  { id: "dosa-mysore-masala-dosa", name: "Mysore Masala Dosa", price: 220, category: "Dosa", veg: true },
  { id: "dosa-mysore-butter-masala-dosa", name: "Mysore Butter Masala Dosa", price: 230, category: "Dosa", veg: true },
  { id: "dosa-rava-plain-dosa", name: "Rava Plain Dosa", price: 110, category: "Dosa", veg: true },
  { id: "dosa-rava-butter-plain-dosa", name: "Rava Butter Plain Dosa", price: 120, category: "Dosa", veg: true },
  { id: "dosa-rava-masala-dosa", name: "Rava Masala Dosa", price: 150, category: "Dosa", veg: true },
  { id: "dosa-rava-butter-masala-dosa", name: "Rava Butter Masala Dosa", price: 170, category: "Dosa", veg: true },
  { id: "dosa-rava-onion-plain-dosa", name: "Rava Onion Plain Dosa", price: 150, category: "Dosa", veg: true },
  { id: "dosa-rava-onion-butter-plain-dosa", name: "Rava Onion Butter Plain Dosa", price: 170, category: "Dosa", veg: true },
  { id: "dosa-rava-onion-butter-masala-dosa", name: "Rava Onion Butter Masala Dosa", price: 180, category: "Dosa", veg: true },
  { id: "dosa-rava-onion-masala-dosa", name: "Rava Onion Masala Dosa", price: 170, category: "Dosa", veg: true },
  { id: "dosa-rava-ghee-plain-dosa", name: "Rava Ghee Plain Dosa", price: 180, category: "Dosa", veg: true },
  { id: "dosa-rava-ghee-masala-dosa", name: "Rava Ghee Masala Dosa", price: 200, category: "Dosa", veg: true },
  { id: "dosa-paper-plain-dosa", name: "Paper Plain Dosa", price: 200, category: "Dosa", veg: true },
  { id: "dosa-paper-butter-plain-dosa", name: "Paper Butter Plain Dosa", price: 220, category: "Dosa", veg: true },
  { id: "dosa-paper-masala-dosa", name: "Paper Masala Dosa", price: 220, category: "Dosa", veg: true },
  { id: "dosa-paper-butter-masala-dosa", name: "Paper Butter Masala Dosa", price: 230, category: "Dosa", veg: true },
  { id: "dosa-paper-ghee-plain-dosa", name: "Paper Ghee Plain Dosa", price: 250, category: "Dosa", veg: true },
  { id: "dosa-paper-ghee-masala-dosa", name: "Paper Ghee Masala Dosa", price: 270, category: "Dosa", veg: true },
  // ---------- UTTAPPA ----------
  { id: "uttappa-plain-uttappa", name: "Plain Uttappa", price: 90, category: "Uttappa", veg: true },
  { id: "uttappa-butter-plain-uttappa", name: "Butter Plain Uttappa", price: 100, category: "Uttappa", veg: true },
  { id: "uttappa-onion-uttappa", name: "Onion Uttappa", price: 100, category: "Uttappa", veg: true },
  { id: "uttappa-onion-tomato-uttappa", name: "Onion Tomato Uttappa", price: 120, category: "Uttappa", veg: true },
  { id: "uttappa-masala-uttappa", name: "Masala Uttappa", price: 150, category: "Uttappa", veg: true },
  { id: "uttappa-mix-uttappa", name: "Mix Uttappa", price: 170, category: "Uttappa", veg: true },
  { id: "uttappa-paneer-uttappa", name: "Paneer Uttappa", price: 180, category: "Uttappa", veg: true },
  { id: "uttappa-cheese-uttappa", name: "Cheese Uttappa", price: 200, category: "Uttappa", veg: true },
  { id: "uttappa-plain-pudi-uttappa", name: "Plain Pudi Uttappa", price: 200, category: "Uttappa", veg: true },
  { id: "uttappa-masala-pudi-uttappa", name: "Masala Pudi Uttappa", price: 220, category: "Uttappa", veg: true },
  { id: "uttappa-tomato-uttappa", name: "Tomato Uttappa", price: 120, category: "Uttappa", veg: true },
  // ---------- PANTRY ----------
  { id: "pantry-finger-chips", name: "Finger Chips", price: 150, category: "Pantry", veg: true },
  { id: "pantry-veg-cutlet", name: "Veg Cutlet", price: 160, category: "Pantry", veg: true },
  { id: "pantry-tomato-omelet", name: "Tomato Omelet", price: 160, category: "Pantry", veg: true },
  { id: "pantry-chole-bhatura-big-puri", name: "Chole Bhatura (Big Puri)", price: 150, category: "Pantry", veg: true },
  { id: "pantry-chole-puri-small-puri", name: "Chole Puri (Small Puri)", price: 130, category: "Pantry", veg: true },
  { id: "pantry-puri-bhaji-small-puri", name: "Puri Bhaji (Small Puri)", price: 90, category: "Pantry", veg: true },
  { id: "pantry-extra-bhatura-1-piece", name: "Extra Bhatura (1 Piece)", price: 70, category: "Pantry", veg: true },
  { id: "pantry-extra-puri-5-pieces", name: "Extra Puri (5 Pieces)", price: 50, category: "Pantry", veg: true },
  // ---------- SNACKS ----------
  { id: "snacks-paneer-pakoda", name: "Paneer Pakoda", price: 200, category: "Snacks", veg: true },
  { id: "snacks-mix-pakoda", name: "Mix Pakoda", price: 180, category: "Snacks", veg: true },
  { id: "snacks-onion-pakoda", name: "Onion Pakoda", price: 170, category: "Snacks", veg: true },
  { id: "snacks-potato-pakoda", name: "Potato Pakoda", price: 150, category: "Snacks", veg: true },
  { id: "snacks-onion-bhajiya", name: "Onion Bhajiya", price: 170, category: "Snacks", veg: true },
  // ---------- SALAD & RAITA ----------
  { id: "salad-raita-green-salad", name: "Green Salad", price: 130, category: "Salad & Raita", veg: true },
  { id: "salad-raita-tomato-salad", name: "Tomato Salad", price: 150, category: "Salad & Raita", veg: true },
  { id: "salad-raita-cucumber-salad", name: "Cucumber Salad", price: 160, category: "Salad & Raita", veg: true },
  { id: "salad-raita-curd-cup", name: "Curd Cup", price: 50, category: "Salad & Raita", veg: true },
  { id: "salad-raita-curd-plate", name: "Curd Plate", price: 100, category: "Salad & Raita", veg: true },
  { id: "salad-raita-mix-raita", name: "Mix Raita", price: 150, category: "Salad & Raita", veg: true },
  { id: "salad-raita-boondi-raita", name: "Boondi Raita", price: 170, category: "Salad & Raita", veg: true },
  { id: "salad-raita-cucumber-raita", name: "Cucumber Raita", price: 200, category: "Salad & Raita", veg: true },
  // ---------- HOT DRINKS ----------
  { id: "hot-drinks-tea", name: "Tea", price: 25, category: "Hot Drinks", veg: true },
  { id: "hot-drinks-black-tea", name: "Black Tea", price: 20, category: "Hot Drinks", veg: true },
  { id: "hot-drinks-filter-coffee", name: "Filter Coffee", price: 35, category: "Hot Drinks", veg: true },
  { id: "hot-drinks-black-coffee", name: "Black Coffee", price: 30, category: "Hot Drinks", veg: true },
  { id: "hot-drinks-nescafe-coffee", name: "Nescafe Coffee", price: 50, category: "Hot Drinks", veg: true },
  { id: "hot-drinks-milk-glass", name: "Milk Glass", price: 50, category: "Hot Drinks", veg: true },
  { id: "hot-drinks-bournvita", name: "Bournvita", price: 70, category: "Hot Drinks", veg: true },
  // ---------- COLD DRINKS ----------
  { id: "cold-drinks-buttermilk", name: "Buttermilk", price: 40, category: "Cold Drinks", veg: true },
  { id: "cold-drinks-cold-coffee", name: "Cold Coffee", price: 100, category: "Cold Drinks", veg: true },
  { id: "cold-drinks-sweet-lassi", name: "Sweet Lassi", price: 100, category: "Cold Drinks", veg: true },
  { id: "cold-drinks-salted-lassi", name: "Salted Lassi", price: 90, category: "Cold Drinks", veg: true },
  { id: "cold-drinks-water-bottle-1-ltr", name: "Water Bottle (1 Ltr.)", price: 20, category: "Cold Drinks", veg: true },
  // ---------- THALI ----------
  { id: "thali-south-indian-thali", name: "South Indian Thali", price: 170, category: "Thali", veg: true },
  { id: "thali-punjabi-thali", name: "Punjabi Thali", price: 300, category: "Thali", veg: true },
  // ---------- BREADS ----------
  { id: "breads-roti", name: "Roti", price: 25, category: "Breads", veg: true },
  { id: "breads-butter-roti", name: "Butter Roti", price: 35, category: "Breads", veg: true },
  { id: "breads-missi-butter-roti", name: "Missi Butter Roti", price: 40, category: "Breads", veg: true },
  { id: "breads-plain-paratha", name: "Plain Paratha", price: 60, category: "Breads", veg: true },
  { id: "breads-butter-paratha", name: "Butter Paratha", price: 70, category: "Breads", veg: true },
  { id: "breads-plain-naan", name: "Plain Naan", price: 70, category: "Breads", veg: true },
  { id: "breads-butter-naan", name: "Butter Naan", price: 80, category: "Breads", veg: true },
  { id: "breads-aloo-paratha", name: "Aloo Paratha", price: 120, category: "Breads", veg: true },
  { id: "breads-gobi-paratha", name: "Gobi Paratha", price: 130, category: "Breads", veg: true },
  { id: "breads-paneer-paratha", name: "Paneer Paratha", price: 150, category: "Breads", veg: true },
  { id: "breads-stuff-paratha", name: "Stuff Paratha", price: 160, category: "Breads", veg: true },
  { id: "breads-mix-paratha", name: "Mix Paratha", price: 170, category: "Breads", veg: true },
  { id: "breads-garlic-naan-butter", name: "Garlic Naan Butter", price: 120, category: "Breads", veg: true },
  { id: "breads-plain-kulcha", name: "Plain Kulcha", price: 70, category: "Breads", veg: true },
  { id: "breads-butter-kulcha", name: "Butter Kulcha", price: 80, category: "Breads", veg: true },
  { id: "breads-masala-kulcha", name: "Masala Kulcha", price: 100, category: "Breads", veg: true },
  { id: "breads-kashmiri-naan-butter", name: "Kashmiri Naan Butter", price: 150, category: "Breads", veg: true },
  { id: "breads-roti-ki-tokri-family", name: "Roti Ki Tokri (Family)", price: 250, category: "Breads", veg: true },
  { id: "breads-chapati-plain", name: "Chapati Plain", price: 20, category: "Breads", veg: true },
  { id: "breads-chapati-butter", name: "Chapati Butter", price: 25, category: "Breads", veg: true },
  // ---------- DAL ----------
  { id: "dal-dal-plain", name: "Dal (Plain)", price: 100, category: "Dal", veg: true },
  { id: "dal-dal-fry", name: "Dal Fry", price: 150, category: "Dal", veg: true },
  { id: "dal-butter-dal-fry", name: "Butter Dal Fry", price: 160, category: "Dal", veg: true },
  { id: "dal-dal-tadka", name: "Dal Tadka", price: 180, category: "Dal", veg: true },
  { id: "dal-butter-dal-tadka", name: "Butter Dal Tadka", price: 200, category: "Dal", veg: true },
  { id: "dal-dal-fry-kolhapuri", name: "Dal Fry Kolhapuri", price: 220, category: "Dal", veg: true },
  { id: "dal-butter-dal-tadka-handi", name: "Butter Dal Tadka Handi", price: 250, category: "Dal", veg: true },
  // ---------- PUNJABI ----------
  { id: "punjabi-aloo-jeera", name: "Aloo Jeera", price: 120, category: "Punjabi", veg: true },
  { id: "punjabi-aloo-gobi", name: "Aloo Gobi", price: 170, category: "Punjabi", veg: true },
  { id: "punjabi-aloo-mutter", name: "Aloo Mutter", price: 170, category: "Punjabi", veg: true },
  { id: "punjabi-aloo-palak", name: "Aloo Palak", price: 180, category: "Punjabi", veg: true },
  { id: "punjabi-aloo-tomato", name: "Aloo Tomato", price: 180, category: "Punjabi", veg: true },
  { id: "punjabi-gobi-tikka-masala", name: "Gobi Tikka Masala", price: 180, category: "Punjabi", veg: true },
  { id: "punjabi-bhendi-fry", name: "Bhendi Fry", price: 180, category: "Punjabi", veg: true },
  { id: "punjabi-bhendi-masala", name: "Bhendi Masala", price: 190, category: "Punjabi", veg: true },
  { id: "punjabi-baingan-masala", name: "Baingan Masala", price: 170, category: "Punjabi", veg: true },
  { id: "punjabi-baingan-bharta", name: "Baingan Bharta", price: 190, category: "Punjabi", veg: true },
  { id: "punjabi-chana-masala", name: "Chana Masala", price: 170, category: "Punjabi", veg: true },
  { id: "punjabi-chana-fry-dry", name: "Chana Fry (Dry)", price: 170, category: "Punjabi", veg: true },
  { id: "punjabi-dum-aloo", name: "Dum Aloo", price: 180, category: "Punjabi", veg: true },
  { id: "punjabi-dum-aloo-hyderabadi", name: "Dum Aloo Hyderabadi", price: 190, category: "Punjabi", veg: true },
  { id: "punjabi-dum-aloo-kashmiri-sweet", name: "Dum Aloo Kashmiri (Sweet)", price: 180, category: "Punjabi", veg: true },
  { id: "punjabi-plain-palak", name: "Plain Palak", price: 160, category: "Punjabi", veg: true },
  { id: "punjabi-palak-mutter", name: "Palak Mutter", price: 170, category: "Punjabi", veg: true },
  { id: "punjabi-lasuni-palak", name: "Lasuni Palak", price: 190, category: "Punjabi", veg: true },
  { id: "punjabi-rani-palak", name: "Rani Palak", price: 190, category: "Punjabi", veg: true },
  { id: "punjabi-green-peas-masala", name: "Green Peas Masala", price: 170, category: "Punjabi", veg: true },
  { id: "punjabi-veg-kofta", name: "Veg Kofta", price: 180, category: "Punjabi", veg: true },
  { id: "punjabi-malai-kofta-sweet", name: "Malai Kofta (Sweet)", price: 190, category: "Punjabi", veg: true },
  { id: "punjabi-pahadi-kofta", name: "Pahadi Kofta", price: 220, category: "Punjabi", veg: true },
  { id: "punjabi-tiranga-tri-murti-kofta", name: "Tiranga/Tri Murti Kofta", price: 220, category: "Punjabi", veg: true },
  { id: "punjabi-tomato-chatni", name: "Tomato Chatni", price: 150, category: "Punjabi", veg: true },
  { id: "punjabi-stuff-tomato", name: "Stuff Tomato", price: 150, category: "Punjabi", veg: true },
  { id: "punjabi-stuff-capsicum", name: "Stuff Capsicum", price: 170, category: "Punjabi", veg: true },
  { id: "punjabi-mix-veg", name: "Mix Veg", price: 170, category: "Punjabi", veg: true },
  { id: "punjabi-veg-kolhapuri", name: "Veg Kolhapuri", price: 180, category: "Punjabi", veg: true },
  { id: "punjabi-veg-makhanwala", name: "Veg Makhanwala", price: 190, category: "Punjabi", veg: true },
  { id: "punjabi-veg-kheema-masala", name: "Veg Kheema Masala", price: 160, category: "Punjabi", veg: true },
  { id: "punjabi-veg-jaipuri-sweet", name: "Veg Jaipuri (Sweet)", price: 190, category: "Punjabi", veg: true },
  { id: "punjabi-veg-khurma", name: "Veg Khurma", price: 180, category: "Punjabi", veg: true },
  { id: "punjabi-shev-bhaji", name: "Shev Bhaji", price: 170, category: "Punjabi", veg: true },
  { id: "punjabi-shev-tomato", name: "Shev Tomato", price: 200, category: "Punjabi", veg: true },
  // ---------- PANEER ----------
  { id: "paneer-paneer-pasanda", name: "Paneer Pasanda", price: 250, category: "Paneer", veg: true },
  { id: "paneer-paneer-manmohani", name: "Paneer Manmohani", price: 300, category: "Paneer", veg: true },
  { id: "paneer-paneer-punjabi", name: "Paneer Punjabi", price: 270, category: "Paneer", veg: true },
  { id: "paneer-paneer-butter-masala", name: "Paneer Butter Masala", price: 220, category: "Paneer", veg: true },
  { id: "paneer-paneer-makhanwala", name: "Paneer Makhanwala", price: 250, category: "Paneer", veg: true },
  { id: "paneer-paneer-tikka-masala", name: "Paneer Tikka Masala", price: 270, category: "Paneer", veg: true },
  { id: "paneer-paneer-mutter-masala", name: "Paneer Mutter Masala", price: 250, category: "Paneer", veg: true },
  { id: "paneer-paneer-masala", name: "Paneer Masala", price: 280, category: "Paneer", veg: true },
  { id: "paneer-paneer-dil-bahar", name: "Paneer Dil Bahar", price: 300, category: "Paneer", veg: true },
  { id: "paneer-paneer-palak", name: "Paneer Palak", price: 260, category: "Paneer", veg: true },
  { id: "paneer-paneer-mirchi-masala", name: "Paneer Mirchi Masala", price: 270, category: "Paneer", veg: true },
  { id: "paneer-paneer-lajawab", name: "Paneer Lajawab", price: 300, category: "Paneer", veg: true },
  { id: "paneer-paneer-bhurji", name: "Paneer Bhurji", price: 300, category: "Paneer", veg: true },
  { id: "paneer-paneer-kofta", name: "Paneer Kofta", price: 350, category: "Paneer", veg: true },
  { id: "paneer-paneer-handi", name: "Paneer Handi", price: 400, category: "Paneer", veg: true },
  { id: "paneer-paneer-kadai", name: "Paneer Kadai", price: 350, category: "Paneer", veg: true },
  { id: "paneer-shahi-paneer-sweet", name: "Shahi Paneer (Sweet)", price: 400, category: "Paneer", veg: true },
  { id: "paneer-paneer-finger-masala", name: "Paneer Finger Masala", price: 350, category: "Paneer", veg: true },
  { id: "paneer-paneer-mushroom-masala", name: "Paneer Mushroom Masala", price: 350, category: "Paneer", veg: true },
  { id: "paneer-paneer-do-pyaza", name: "Paneer Do Pyaza", price: 300, category: "Paneer", veg: true },
  // ---------- SOUP ----------
  { id: "soup-tomato-soup", name: "Tomato Soup", price: 135, category: "Soup", veg: true },
  { id: "soup-mushroom-soup", name: "Mushroom Soup", price: 165, category: "Soup", veg: true },
  { id: "soup-veg-hot-sour-soup", name: "Veg Hot & Sour Soup", price: 140, category: "Soup", veg: true },
  { id: "soup-veg-manchow-soup", name: "Veg Manchow Soup", price: 135, category: "Soup", veg: true },
  { id: "soup-veg-clear-soup", name: "Veg Clear Soup", price: 125, category: "Soup", veg: true },
  { id: "soup-rasam-south-indian-special-soup", name: "Rasam South Indian Special Soup", price: 110, category: "Soup", veg: true },
  // ---------- SPECIAL VEGETABLES ----------
  { id: "special-vegetables-kaju-curry-masala", name: "Kaju Curry Masala", price: 250, category: "Special Vegetables", veg: true },
  { id: "special-vegetables-kaju-curry-handi", name: "Kaju Curry Handi", price: 300, category: "Special Vegetables", veg: true },
  { id: "special-vegetables-kaju-paneer-masala", name: "Kaju Paneer Masala", price: 250, category: "Special Vegetables", veg: true },
  { id: "special-vegetables-kaju-mushroom-masala", name: "Kaju Mushroom Masala", price: 300, category: "Special Vegetables", veg: true },
  { id: "special-vegetables-mushroom-masala", name: "Mushroom Masala", price: 270, category: "Special Vegetables", veg: true },
  { id: "special-vegetables-mushroom-handi", name: "Mushroom Handi", price: 350, category: "Special Vegetables", veg: true },
  { id: "special-vegetables-veg-handi", name: "Veg Handi", price: 350, category: "Special Vegetables", veg: true },
  { id: "special-vegetables-veg-kadai", name: "Veg Kadai", price: 325, category: "Special Vegetables", veg: true },
  { id: "special-vegetables-veg-navratan-khurma-sweet", name: "Veg Navratan Khurma (Sweet)", price: 400, category: "Special Vegetables", veg: true },
  { id: "special-vegetables-veg-tadka", name: "Veg Tadka", price: 220, category: "Special Vegetables", veg: true },
  { id: "special-vegetables-veg-patiyala", name: "Veg Patiyala", price: 250, category: "Special Vegetables", veg: true },
  { id: "special-vegetables-veg-hyderabadi", name: "Veg Hyderabadi", price: 200, category: "Special Vegetables", veg: true },
  { id: "special-vegetables-veg-maratha", name: "Veg Maratha", price: 220, category: "Special Vegetables", veg: true },
  { id: "special-vegetables-veg-jalfrezi", name: "Veg Jalfrezi", price: 250, category: "Special Vegetables", veg: true },
  { id: "special-vegetables-veg-mughlai", name: "Veg Mughlai", price: 270, category: "Special Vegetables", veg: true },
  { id: "special-vegetables-veg-kasturi", name: "Veg Kasturi", price: 260, category: "Special Vegetables", veg: true },
  { id: "special-vegetables-veg-kamal-ki", name: "Veg Kamal Ki", price: 250, category: "Special Vegetables", veg: true },
  { id: "special-vegetables-veg-do-pyaza", name: "Veg Do Pyaza", price: 210, category: "Special Vegetables", veg: true },
  { id: "special-vegetables-veg-nawabi-handi", name: "Veg Nawabi Handi", price: 250, category: "Special Vegetables", veg: true },
  { id: "special-vegetables-veg-tiranga", name: "Veg Tiranga", price: 0, category: "Special Vegetables", veg: true },
  { id: "special-vegetables-veg-hara-bhara-masala", name: "Veg Hara Bhara Masala", price: 200, category: "Special Vegetables", veg: true },
  { id: "special-vegetables-veg-sham-savera", name: "Veg Sham Savera", price: 270, category: "Special Vegetables", veg: true },
  { id: "special-vegetables-veg-garden-surprise", name: "Veg Garden Surprise", price: 300, category: "Special Vegetables", veg: true },
  { id: "special-vegetables-veg-hungama", name: "Veg Hungama", price: 400, category: "Special Vegetables", veg: true },
  { id: "special-vegetables-paneer-hilltop", name: "Paneer Hilltop", price: 250, category: "Special Vegetables", veg: true },
  { id: "special-vegetables-paneer-lahari", name: "Paneer Lahari", price: 300, category: "Special Vegetables", veg: true },
  { id: "special-vegetables-veg-eden-garden", name: "Veg Eden Garden", price: 400, category: "Special Vegetables", veg: true },
  { id: "special-vegetables-veg-bhuna-masala", name: "Veg Bhuna Masala", price: 300, category: "Special Vegetables", veg: true },
  { id: "special-vegetables-spl-swami-madras-veg", name: "Spl. Swami Madras Veg", price: 500, category: "Special Vegetables", veg: true },
  // ---------- CHINESE ----------
  { id: "chinese-paneer-chilly-dry-gravy", name: "Paneer Chilly (Dry/Gravy)", price: 250, category: "Chinese", veg: true },
  { id: "chinese-paneer-manchurian-dry-gravy", name: "Paneer Manchurian (Dry/Gravy)", price: 300, category: "Chinese", veg: true },
  { id: "chinese-paneer-in-hot-garlic-sauce-dry-gravy", name: "Paneer in Hot Garlic Sauce (Dry/Gravy)", price: 250, category: "Chinese", veg: true },
  { id: "chinese-paneer-65-dry-gravy", name: "Paneer 65 (Dry/Gravy)", price: 250, category: "Chinese", veg: true },
  { id: "chinese-gobi-manchurian-dry-gravy", name: "Gobi Manchurian (Dry/Gravy)", price: 200, category: "Chinese", veg: true },
  { id: "chinese-potato-chilly-dry-gravy", name: "Potato Chilly (Dry/Gravy)", price: 200, category: "Chinese", veg: true },
  { id: "chinese-veg-american-chopsuey", name: "Veg American Chopsuey", price: 220, category: "Chinese", veg: true },
  { id: "chinese-veg-bullet", name: "Veg Bullet", price: 300, category: "Chinese", veg: true },
  { id: "chinese-veg-manchurian-dry-gravy", name: "Veg Manchurian (Dry/Gravy)", price: 220, category: "Chinese", veg: true },
  { id: "chinese-idli-chilly", name: "Idli Chilly", price: 200, category: "Chinese", veg: true },
  { id: "chinese-veg-chowmein", name: "Veg Chowmein", price: 160, category: "Chinese", veg: true },
  { id: "chinese-veg-hakka-noodles", name: "Veg Hakka Noodles", price: 160, category: "Chinese", veg: true },
  { id: "chinese-veg-schezwan-noodles", name: "Veg Schezwan Noodles", price: 200, category: "Chinese", veg: true },
  { id: "chinese-garlic-chilly-noodles", name: "Garlic Chilly Noodles", price: 200, category: "Chinese", veg: true },
  { id: "chinese-veg-hong-kong-noodles", name: "Veg Hong Kong Noodles", price: 250, category: "Chinese", veg: true },
  { id: "chinese-veg-fried-rice", name: "Veg Fried Rice", price: 180, category: "Chinese", veg: true },
  { id: "chinese-paneer-fried-rice", name: "Paneer Fried Rice", price: 250, category: "Chinese", veg: true },
  { id: "chinese-mushroom-fried-rice", name: "Mushroom Fried Rice", price: 250, category: "Chinese", veg: true },
  { id: "chinese-kaju-fried-rice", name: "Kaju Fried Rice", price: 300, category: "Chinese", veg: true },
  { id: "chinese-veg-schezwan-fried-rice", name: "Veg Schezwan Fried Rice", price: 200, category: "Chinese", veg: true },
  { id: "chinese-veg-hong-kong-fried-rice", name: "Veg Hong Kong Fried Rice", price: 250, category: "Chinese", veg: true },
  { id: "chinese-veg-manchurian-fried-rice", name: "Veg Manchurian Fried Rice", price: 300, category: "Chinese", veg: true },
  { id: "chinese-veg-triple-schezwan-fried-rice", name: "Veg Triple Schezwan Fried Rice", price: 350, category: "Chinese", veg: true },
  // ---------- CHINESE STARTERS ----------
  { id: "chinese-starters-veg-lollypop", name: "Veg Lollypop", price: 220, category: "Chinese Starters", veg: true },
  { id: "chinese-starters-veg-hara-bhara-kabab", name: "Veg Hara Bhara Kabab", price: 200, category: "Chinese Starters", veg: true },
  { id: "chinese-starters-veg-golden-coin", name: "Veg Golden Coin", price: 200, category: "Chinese Starters", veg: true },
  { id: "chinese-starters-paneer-golden-finger", name: "Paneer Golden Finger", price: 250, category: "Chinese Starters", veg: true },
  { id: "chinese-starters-onion-ring-roll", name: "Onion Ring Roll", price: 190, category: "Chinese Starters", veg: true },
  { id: "chinese-starters-chinese-bhel", name: "Chinese Bhel", price: 200, category: "Chinese Starters", veg: true },
  // ---------- RICE & BIRYANI ----------
  { id: "rice-biryani-plain-steam-rice-full", name: "Plain Steam Rice (Full)", price: 70, category: "Rice & Biryani", veg: true },
  { id: "rice-biryani-plain-steam-rice-half", name: "Plain Steam Rice (Half)", price: 45, category: "Rice & Biryani", veg: true },
  { id: "rice-biryani-dal-rice", name: "Dal Rice", price: 160, category: "Rice & Biryani", veg: true },
  { id: "rice-biryani-curd-rice", name: "Curd Rice", price: 95, category: "Rice & Biryani", veg: true },
  { id: "rice-biryani-jeera-rice-full", name: "Jeera Rice (Full)", price: 100, category: "Rice & Biryani", veg: true },
  { id: "rice-biryani-jeera-rice-half", name: "Jeera Rice (Half)", price: 60, category: "Rice & Biryani", veg: true },
  { id: "rice-biryani-tomato-rice", name: "Tomato Rice", price: 95, category: "Rice & Biryani", veg: true },
  { id: "rice-biryani-lemon-rice", name: "Lemon Rice", price: 95, category: "Rice & Biryani", veg: true },
  { id: "rice-biryani-masala-rice", name: "Masala Rice", price: 110, category: "Rice & Biryani", veg: true },
  { id: "rice-biryani-butter-dal-khichadi", name: "Butter Dal Khichadi", price: 175, category: "Rice & Biryani", veg: true },
  { id: "rice-biryani-butter-palak-khichadi", name: "Butter Palak Khichadi", price: 180, category: "Rice & Biryani", veg: true },
  { id: "rice-biryani-veg-pulav", name: "Veg Pulav", price: 155, category: "Rice & Biryani", veg: true },
  { id: "rice-biryani-veg-navratan-pulav-sweet", name: "Veg Navratan Pulav (Sweet)", price: 175, category: "Rice & Biryani", veg: true },
  { id: "rice-biryani-green-peas-pulav", name: "Green Peas Pulav", price: 170, category: "Rice & Biryani", veg: true },
  { id: "rice-biryani-paneer-pulav", name: "Paneer Pulav", price: 185, category: "Rice & Biryani", veg: true },
  { id: "rice-biryani-kashmiri-pulav-sweet", name: "Kashmiri Pulav (Sweet)", price: 195, category: "Rice & Biryani", veg: true },
  { id: "rice-biryani-veg-biryani", name: "Veg Biryani", price: 175, category: "Rice & Biryani", veg: true },
  { id: "rice-biryani-veg-hyderabadi-biryani", name: "Veg Hyderabadi Biryani", price: 185, category: "Rice & Biryani", veg: true },
  { id: "rice-biryani-veg-dum-handi-biryani", name: "Veg Dum Handi Biryani", price: 215, category: "Rice & Biryani", veg: true },
  { id: "rice-biryani-sambar-rice", name: "Sambar Rice", price: 105, category: "Rice & Biryani", veg: true },
  { id: "rice-biryani-rasam-rice", name: "Rasam Rice", price: 100, category: "Rice & Biryani", veg: true },
];

/** Category order on the menu page. */
export const categoryOrder = [
  "South Indian",
  "Dosa",
  "Uttappa",
  "Pantry",
  "Snacks",
  "Salad & Raita",
  "Hot Drinks",
  "Cold Drinks",
  "Thali",
  "Breads",
  "Dal",
  "Punjabi",
  "Paneer",
  "Soup",
  "Special Vegetables",
  "Chinese",
  "Chinese Starters",
  "Rice & Biryani",
];

export function getCategories(items: MenuItem[]) {
  const found = Array.from(new Set(items.map((i) => i.category)));
  return found.sort((a, b) => {
    const ai = categoryOrder.indexOf(a);
    const bi = categoryOrder.indexOf(b);
    if (ai === -1 && bi === -1) return a.localeCompare(b);
    if (ai === -1) return 1;
    if (bi === -1) return -1;
    return ai - bi;
  });
}

export function getSubcategories(items: MenuItem[], category: string) {
  return Array.from(
    new Set(
      items
        .filter((i) => i.category === category && i.subcategory)
        .map((i) => i.subcategory as string),
    ),
  );
}

export function formatPrice(price: number) {
  return price > 0 ? `₹${price.toLocaleString("en-IN")}` : "On request";
}

/** Dishes highlighted as signature picks on the home page. */
export const signatureDishIds = [
  "thali-south-indian-thali",
  "dosa-mysore-masala-dosa",
  "special-vegetables-spl-swami-madras-veg",
  "south-indian-idli-sambar",
  "paneer-paneer-butter-masala",
  "dosa-paper-ghee-masala-dosa",
];
