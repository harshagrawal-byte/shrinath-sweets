export type Category = "Hot Snacks" | "Namkeen" | "Sweets";

export type MenuItem = {
  name: string;
  gu: string;
  category: Category;
  description: string;
  emoji: string;
  // ⚠️ Only fill once the owner confirms, e.g. "₹20 / piece" or "₹240 / kg"
  price?: string;
};

export const categories: Category[] = ["Hot Snacks", "Namkeen", "Sweets"];

export const menu: MenuItem[] = [
  { name: "Kachori", gu: "કચોરી", category: "Hot Snacks", emoji: "🥟", description: "Flaky, golden and stuffed, served with chutney." },
  { name: "Samosa", gu: "સમોસા", category: "Hot Snacks", emoji: "🔺", description: "Crisp pastry with spiced potato filling." },
  { name: "Bhajiya", gu: "ભજીયા", category: "Hot Snacks", emoji: "🧆", description: "Hot pakoras in besan batter." },
  { name: "Fresh Farsan", gu: "ફરસાણ", category: "Hot Snacks", emoji: "🍽️", description: "Daily Gujarati farsan made in the shop." },
  { name: "Sev", gu: "સેવ", category: "Namkeen", emoji: "🌾", description: "Fine and thick sev for snacking and topping." },
  { name: "Chiwda", gu: "ચેવડો", category: "Namkeen", emoji: "🥣", description: "Light, crunchy mixture for tea time." },
  { name: "Chips / Wafers", gu: "વેફર", category: "Namkeen", emoji: "🥔", description: "Crisp potato wafers and more." },
  { name: "Namkeen", gu: "નમકીન", category: "Namkeen", emoji: "🥜", description: "All types of namkeen, loose or packed." },
  { name: "Jalebi", gu: "જલેબી", category: "Sweets", emoji: "🍥", description: "Hot, crisp and dripping with syrup." },
  { name: "Sweets / Mithai", gu: "મીઠાઈ", category: "Sweets", emoji: "🍬", description: "Traditional sweets for gifting and festivals." },
];
