import React, { useState } from 'react';
import { Plus, Coffee, Leaf, Cake } from 'lucide-react';
import './Menu.css';

const MENU_ITEMS = [
  // Coffee
  {
    id: 1,
    name: 'Espresso',
    category: 'coffee',
    price: 3.50,
    description: 'Rich and bold single shot of espresso',
    icon: '☕'
  },
  {
    id: 2,
    name: 'Cappuccino',
    category: 'coffee',
    price: 4.50,
    description: 'Smooth espresso with velvety steamed milk',
    icon: '☕'
  },
  {
    id: 3,
    name: 'Latte',
    category: 'coffee',
    price: 4.75,
    description: 'Creamy coffee with plenty of warm milk',
    icon: '☕'
  },
  {
    id: 4,
    name: 'Americano',
    category: 'coffee',
    price: 3.75,
    description: 'Bold espresso diluted with hot water',
    icon: '☕'
  },
  {
    id: 5,
    name: 'Macchiato',
    category: 'coffee',
    price: 4.25,
    description: 'Espresso marked with a touch of foam',
    icon: '☕'
  },
  {
    id: 6,
    name: 'Mocha',
    category: 'coffee',
    price: 5.00,
    description: 'Espresso with chocolate and steamed milk',
    icon: '☕'
  },
  // Drinks
  {
    id: 7,
    name: 'Iced Latte',
    category: 'drinks',
    price: 4.75,
    description: 'Chilled coffee with cold milk and ice',
    icon: '🧊'
  },
  {
    id: 8,
    name: 'Cold Brew',
    category: 'drinks',
    price: 4.00,
    description: 'Smooth cold brew coffee concentrate',
    icon: '🧊'
  },
  {
    id: 9,
    name: 'Matcha Latte',
    category: 'drinks',
    price: 5.25,
    description: 'Creamy matcha green tea with steamed milk',
    icon: '🍵'
  },
  {
    id: 10,
    name: 'Chai Latte',
    category: 'drinks',
    price: 4.75,
    description: 'Aromatic chai spices with steamed milk',
    icon: '🍵'
  },
  {
    id: 11,
    name: 'Iced Matcha',
    category: 'drinks',
    price: 5.00,
    description: 'Refreshing iced matcha with milk',
    icon: '🧊'
  },
  {
    id: 12,
    name: 'Hot Chocolate',
    category: 'drinks',
    price: 4.50,
    description: 'Rich and creamy hot chocolate',
    icon: '🍫'
  },
  // Pastries
  {
    id: 13,
    name: 'Croissant',
    category: 'pastries',
    price: 3.50,
    description: 'Buttery, flaky French croissant',
    icon: '🥐'
  },
  {
    id: 14,
    name: 'Chocolate Croissant',
    category: 'pastries',
    price: 4.00,
    description: 'Croissant filled with rich chocolate',
    icon: '🥐'
  },
  {
    id: 15,
    name: 'Blueberry Muffin',
    category: 'pastries',
    price: 3.75,
    description: 'Fresh blueberry muffin, warm and moist',
    icon: '🧁'
  },
  {
    id: 16,
    name: 'Cinnamon Roll',
    category: 'pastries',
    price: 4.25,
    description: 'Soft roll with sweet cinnamon swirl',
    icon: '🍪'
  },
  {
    id: 17,
    name: 'Almond Biscotti',
    category: 'pastries',
    price: 3.25,
    description: 'Crispy Italian almond biscotti',
    icon: '🍪'
  },
  {
    id: 18,
    name: 'Lemon Cake',
    category: 'pastries',
    price: 4.50,
    description: 'Zesty lemon cake with light frosting',
    icon: '🎂'
  },
];

export default function Menu({ onAddToCart }) {
  const [selectedCategory, setSelectedCategory] = useState('coffee');

  const categories = [
    { id: 'coffee', label: 'Coffee', icon: Coffee },
    { id: 'drinks', label: 'Drinks', icon: Leaf },
    { id: 'pastries', label: 'Pastries', icon: Cake },
  ];

  const filteredItems = MENU_ITEMS.filter(item => item.category === selectedCategory);

  return (
    <div className="menu">
      <div className="menu-header">
        <h1>Our Menu</h1>
        <p>Handcrafted beverages and fresh pastries</p>
      </div>

      <div className="category-filter">
        {categories.map(cat => {
          const Icon = cat.icon;
          return (
            <button
              key={cat.id}
              className={`category-btn ${selectedCategory === cat.id ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat.id)}
            >
              <Icon size={20} />
              {cat.label}
            </button>
          );
        })}
      </div>

      <div className="menu-grid">
        {filteredItems.map(item => (
          <div key={item.id} className="menu-item fade-in">
            <div className="item-icon">{item.icon}</div>
            <h3>{item.name}</h3>
            <p className="item-description">{item.description}</p>
            <div className="item-footer">
              <span className="item-price">${item.price.toFixed(2)}</span>
              <button
                className="add-btn"
                onClick={() => onAddToCart(item)}
                title="Add to cart"
              >
                <Plus size={20} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
