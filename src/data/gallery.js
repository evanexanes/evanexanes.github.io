/*
Program name : gallery.js
Description  : List the gallery screenshots, their sizes and captions.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
*/

// Category labels shown on the filter buttons.
export const galleryCategories = [
  { value: 'all', label: 'All' },
  { value: 'own-site', label: 'Sites of my own' },
  { value: 'school', label: 'School projects' },
]

// Sizes were read from the files with the file command on 2026-12-10.
export const gallery = [
  { id: 'corporate-home-desktop', src: 'gallery/corporate-home-desktop.webp', width: 1280, height: 800, category: 'own-site', alt: 'Home page of the corporate practice website on desktop', caption: 'Company site in Elementor, home page, desktop. Practice site with placeholder text.', href: 'https://evanexanes.github.io/corporate-website/', linkLabel: 'Open the company site' },
  { id: 'corporate-home-phone', src: 'gallery/corporate-home-phone.webp', width: 780, height: 1688, category: 'own-site', alt: 'Home page of the corporate practice website on a phone', caption: 'Company site in Elementor, home page, phone. Practice site with placeholder text.', href: 'https://evanexanes.github.io/corporate-website/', linkLabel: 'Open the company site' },
  { id: 'personal-home-desktop', src: 'gallery/personal-home-desktop.webp', width: 1280, height: 800, category: 'own-site', alt: 'Home section of the personal practice website on desktop', caption: 'One-page personal site, home section, desktop. Practice site.', href: 'https://evanexanes.github.io/personal-website/', linkLabel: 'Open the personal site' },
  { id: 'personal-home-phone', src: 'gallery/personal-home-phone.webp', width: 780, height: 1688, category: 'own-site', alt: 'Home section of the personal practice website on a phone', caption: 'One-page personal site, home section, phone. Practice site.', href: 'https://evanexanes.github.io/personal-website/', linkLabel: 'Open the personal site' },
  { id: 'shop-home-desktop', src: 'gallery/shop-home-desktop.webp', width: 1280, height: 800, category: 'own-site', alt: 'First screen of the OneStopShop practice store on desktop', caption: 'OneStopShop WooCommerce store, first screen, desktop. Practice site with sample products.', href: 'https://evanexanes.github.io/ecommerce-website/', linkLabel: 'Open the store' },
  { id: 'shop-home-phone', src: 'gallery/shop-home-phone.webp', width: 780, height: 1688, category: 'own-site', alt: 'First screen of the OneStopShop practice store on a phone', caption: 'OneStopShop WooCommerce store, first screen, phone. Practice site with sample products.', href: 'https://evanexanes.github.io/ecommerce-website/', linkLabel: 'Open the store' },
  { id: 'motopulse-alerts-desktop', src: 'gallery/motopulse-alerts-desktop.webp', width: 1280, height: 800, category: 'school', alt: 'MotoPulse terminal with an urgent maintenance banner and a prioritised alerts list', caption: 'MotoPulse, alerts screen. Python school project built with a classmate.', href: 'https://github.com/evanexanes/motopulse', linkLabel: 'Read the MotoPulse code' },
  { id: 'motopulse-garage-desktop', src: 'gallery/motopulse-garage-desktop.webp', width: 1280, height: 800, category: 'school', alt: 'MotoPulse garage listing several motorcycles and a standard maintenance schedule', caption: 'MotoPulse, garage screen. Python school project built with a classmate.', href: 'https://github.com/evanexanes/motopulse', linkLabel: 'Read the MotoPulse code' },
  { id: 'nctn-main-menu-desktop', src: 'gallery/nctn-main-menu-desktop.webp', width: 1280, height: 800, category: 'school', alt: 'NCTN Bank main menu and account menu dialogs in Java Swing', caption: 'NCTN Bank, main menu. Java school project built with a classmate.', href: 'https://github.com/evanexanes/nctn-bank-java', linkLabel: 'Read the NCTN Bank code' },
  { id: 'nctn-account-ops-desktop', src: 'gallery/nctn-account-ops-desktop.webp', width: 1280, height: 800, category: 'school', alt: 'NCTN Bank dialogs for account creation, a transfer between accounts and the new balance', caption: 'NCTN Bank, account operations. Java school project built with a classmate.', href: 'https://github.com/evanexanes/nctn-bank-java', linkLabel: 'Read the NCTN Bank code' },
]

// Keep the filter logic testable outside React.
export function filterGallery(items, category) {
  if (category === 'all') return items
  return items.filter(item => item.category === category)
}
