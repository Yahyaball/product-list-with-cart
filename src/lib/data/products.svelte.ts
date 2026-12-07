interface ProductProps {
  image: {
    thumbnail: string;
    mobile: string;
    tablet: string;
    desktop: string;
  };
  name: string;
  category: string;
  price: number;
}

export interface AmountProduct extends ProductProps {
  imageThumbnail: string;
  imageMobile: string;
  imageTablet: string;
  imageDesktop: string;
  id: number;
  amount: number;
  addedAt: number;
}

let orderCounter = 0;

const imageModules = import.meta.glob<{ default: string }>(
  "../assets/images/*.{png,jpg,jpeg,webp,svg}",
  { eager: true },
);

function getImageUrl(filename: string): string {
  const basename = filename.split("/").pop();
  const match = Object.entries(imageModules).find(([path]) =>
    path.endsWith(`/${basename}`),
  );
  return match ? match[1].default : "";
}

const rawProducts: ProductProps[] = [
  {
    image: {
      thumbnail: "../assets/images/image-waffle-thumbnail.jpg",
      mobile: "../assets/images/image-waffle-mobile.jpg",
      tablet: "../assets/images/image-waffle-tablet.jpg",
      desktop: "../assets/images/image-waffle-desktop.jpg",
    },
    name: "Waffle with Berries",
    category: "Waffle",
    price: 6.5,
  },
  {
    image: {
      thumbnail: "../assets/images/image-creme-brulee-thumbnail.jpg",
      mobile: "../assets/images/image-creme-brulee-mobile.jpg",
      tablet: "../assets/images/image-creme-brulee-tablet.jpg",
      desktop: "../assets/images/image-creme-brulee-desktop.jpg",
    },
    name: "Vanilla Bean Crème Brûlée",
    category: "Crème Brûlée",
    price: 7.0,
  },
  {
    image: {
      thumbnail: "../assets/images/image-macaron-thumbnail.jpg",
      mobile: "../assets/images/image-macaron-mobile.jpg",
      tablet: "../assets/images/image-macaron-tablet.jpg",
      desktop: "../assets/images/image-macaron-desktop.jpg",
    },
    name: "Macaron Mix of Five",
    category: "Macaron",
    price: 8.0,
  },
  {
    image: {
      thumbnail: "../assets/images/image-tiramisu-thumbnail.jpg",
      mobile: "../assets/images/image-tiramisu-mobile.jpg",
      tablet: "../assets/images/image-tiramisu-tablet.jpg",
      desktop: "../assets/images/image-tiramisu-desktop.jpg",
    },
    name: "Classic Tiramisu",
    category: "Tiramisu",
    price: 5.5,
  },
  {
    image: {
      thumbnail: "../assets/images/image-baklava-thumbnail.jpg",
      mobile: "../assets/images/image-baklava-mobile.jpg",
      tablet: "../assets/images/image-baklava-tablet.jpg",
      desktop: "../assets/images/image-baklava-desktop.jpg",
    },
    name: "Pistachio Baklava",
    category: "Baklava",
    price: 4.0,
  },
  {
    image: {
      thumbnail: "../assets/images/image-meringue-thumbnail.jpg",
      mobile: "../assets/images/image-meringue-mobile.jpg",
      tablet: "../assets/images/image-meringue-tablet.jpg",
      desktop: "../assets/images/image-meringue-desktop.jpg",
    },
    name: "Lemon Meringue Pie",
    category: "Pie",
    price: 5.0,
  },
  {
    image: {
      thumbnail: "../assets/images/image-cake-thumbnail.jpg",
      mobile: "../assets/images/image-cake-mobile.jpg",
      tablet: "../assets/images/image-cake-tablet.jpg",
      desktop: "../assets/images/image-cake-desktop.jpg",
    },
    name: "Red Velvet Cake",
    category: "Cake",
    price: 4.5,
  },
  {
    image: {
      thumbnail: "../assets/images/image-brownie-thumbnail.jpg",
      mobile: "../assets/images/image-brownie-mobile.jpg",
      tablet: "../assets/images/image-brownie-tablet.jpg",
      desktop: "../assets/images/image-brownie-desktop.jpg",
    },
    name: "Salted Caramel Brownie",
    category: "Brownie",
    price: 4.5,
  },
  {
    image: {
      thumbnail: "../assets/images/image-panna-cotta-thumbnail.jpg",
      mobile: "../assets/images/image-panna-cotta-mobile.jpg",
      tablet: "../assets/images/image-panna-cotta-tablet.jpg",
      desktop: "../assets/images/image-panna-cotta-desktop.jpg",
    },
    name: "Vanilla Panna Cotta",
    category: "Panna Cotta",
    price: 6.5,
  },
];

export const products = $state<AmountProduct[]>(
  rawProducts.map((item, index) => ({
    id: index + 1,
    ...item,
    imageThumbnail: getImageUrl(item.image.thumbnail),
    imageMobile: getImageUrl(item.image.mobile),
    imageTablet: getImageUrl(item.image.tablet),
    imageDesktop: getImageUrl(item.image.desktop),
    amount: 0,
    addedAt: 0,
  })),
);

export const addToCart = (id: number) => {
  const product = products.find((p) => p.id === id);
  if (product) {
    product.amount += 1;
    product.addedAt = ++orderCounter;
  }
};

export const removeToCart = (id: number) => {
  const product = products.find((p) => p.id === id);
  if (product) {
    if (product.amount > 0) {
      product.amount -= 1;
      if (product.amount === 0) product.addedAt = 0;
    }
  }
};

export const removeAll = (id: number) => {
  const product = products.find((p) => p.id === id);
  if (product) {
    product.amount = 0;
    product.addedAt = 0;
  }
};

export const calculateCart = () =>
  products.reduce((sum, item) => sum + item.amount, 0);

export const grandTotal = () =>
  products.reduce((sum, item) => {
    return sum + item.price * item.amount;
  }, 0);

export const startNewOrder = () => {
  products.forEach((item) => {
    item.amount = 0;
    item.addedAt = 0;
  });
};

export const cartItems = () => {
  return products
    .filter((p) => p.amount > 0)
    .sort((a, b) => a.addedAt - b.addedAt);
};
