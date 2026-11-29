import bruschetta from './assets/images/bruschetta.jpg';
import carbonara from './assets/images/carbonara.jpg';
import lasagna from './assets/images/lasagna.jpg';
import margherita from './assets/images/margherita.jpg';

export const menuItems = [
  {
    name: "Brotherhood Bruschetta",
    description:
      "Toasted Italian bread topped with fresh tomatoes, basil, olive oil, and creamy mozzarella.",
    price: "180 f",
    category: "Starters",
    image: bruschetta,
  },
  {
    name: "Ezio's Margherita",
    description:
      "A classic wood-fired pizza with rich tomato sauce, fresh mozzarella, basil, and olive oil.",
    price: "320 f",
    category: "Main Course",
    image: margherita,
  },
  {
    name: "Altaïr's Lasagna",
    description:
      "Layers of tender pasta, slow-cooked beef ragù, creamy béchamel, and melted cheese.",
    price: "350 f",
    category: "Main Course",
    image: lasagna,
  },
  {
    name: "Connor's Carbonara",
    description:
      "Traditional spaghetti tossed in a rich egg and cheese sauce with crispy bacon and black pepper.",
    price: "290 f",
    category: "Main Course",
    image: carbonara,
  },
];

export const headerContent = {
    home: {
        title: 'The Hidden Blade',
        description: 'Welcome to The Hidden Blade, where history, flavor, and tradition meet. Inspired by the streets of Renaissance Italy, we serve hearty Mediterranean dishes worthy of legends.',
    },
    menu: {
        title: 'The Brotherhood\'s Feast',
        description: 'A collection of carefully prepared dishes inspired by the flavors of the Mediterranean.'
    },
    about: {
        title: 'Our Creed, Our Tradition.',
        description: 'The Hidden Blade was founded on the belief that great food brings people together. Inspired by the rich culinary traditions of Renaissance Italy, our restaurant offers an experience where every dish tells a story.\n\nFrom freshly prepared pasta to traditional Italian desserts, we bring history to your table through authentic flavors and timeless recipes.'
    }
}