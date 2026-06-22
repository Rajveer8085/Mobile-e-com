import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

const ADMIN_EMAIL = process.env.ADMIN_EMAIL ?? 'admin@mobcover.test';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD ?? 'admin12345';

function slugify(input: string): string {
  return input.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}

// Stable placeholder images; replace from the admin panel later.
const img = (seed: string) => `https://picsum.photos/seed/${seed}/900/900`;

const categories = [
  { name: 'Clear Cases', description: 'Crystal-clear cases that show off your phone.' },
  { name: 'Silicone Cases', description: 'Soft-touch silicone with a premium grip.' },
  { name: 'Leather Cases', description: 'Genuine and vegan leather for a classic look.' },
  { name: 'Rugged Cases', description: 'Military-grade drop protection.' },
  { name: 'Wallet Cases', description: 'Card slots and a folio cover in one.' },
  { name: 'Designer Cases', description: 'Printed and patterned statement covers.' },
];

type SeedProduct = {
  name: string;
  category: string;
  price: number; // paise
  compareAtPrice?: number;
  stock: number;
  brand: string;
  phoneModel: string;
  material: string;
  color: string;
  rating: number;
  numReviews: number;
  description: string;
};

const products: SeedProduct[] = [
  {
    name: 'UltraClear Slim Case for iPhone 15 Pro',
    category: 'Clear Cases', price: 49900, compareAtPrice: 79900, stock: 120,
    brand: 'Apple', phoneModel: 'iPhone 15 Pro', material: 'Polycarbonate', color: 'Transparent',
    rating: 4.7, numReviews: 214,
    description: 'A 1.2mm slim clear case with anti-yellowing coating and raised camera lips. Wireless-charging compatible.',
  },
  {
    name: 'SoftTouch Silicone Case for iPhone 15',
    category: 'Silicone Cases', price: 59900, compareAtPrice: 89900, stock: 90,
    brand: 'Apple', phoneModel: 'iPhone 15', material: 'Liquid Silicone', color: 'Midnight Black',
    rating: 4.6, numReviews: 158,
    description: 'Velvety liquid-silicone exterior with a microfiber lining and tactile buttons. Slim and grippy.',
  },
  {
    name: 'Heritage Leather Case for iPhone 14 Pro',
    category: 'Leather Cases', price: 119900, compareAtPrice: 149900, stock: 40,
    brand: 'Apple', phoneModel: 'iPhone 14 Pro', material: 'Genuine Leather', color: 'Tan Brown',
    rating: 4.8, numReviews: 76,
    description: 'Full-grain leather that develops a rich patina over time. Precision stitching and metal buttons.',
  },
  {
    name: 'ArmorGuard Rugged Case for Samsung Galaxy S24',
    category: 'Rugged Cases', price: 89900, stock: 65,
    brand: 'Samsung', phoneModel: 'Galaxy S24', material: 'TPU + Polycarbonate', color: 'Graphite',
    rating: 4.5, numReviews: 132,
    description: 'Dual-layer construction with a 3m drop rating, reinforced corners and a built-in screen bezel.',
  },
  {
    name: 'Folio Wallet Case for iPhone 15 Plus',
    category: 'Wallet Cases', price: 99900, compareAtPrice: 129900, stock: 55,
    brand: 'Apple', phoneModel: 'iPhone 15 Plus', material: 'PU Leather', color: 'Navy Blue',
    rating: 4.4, numReviews: 64,
    description: 'Three card slots, a cash pocket and a magnetic close. Folds into a media stand.',
  },
  {
    name: 'Bloom Floral Designer Case for iPhone 13',
    category: 'Designer Cases', price: 64900, stock: 80,
    brand: 'Apple', phoneModel: 'iPhone 13', material: 'Polycarbonate', color: 'Floral White',
    rating: 4.3, numReviews: 41,
    description: 'Scratch-resistant matte print with a hand-illustrated floral pattern and soft TPU bumper.',
  },
  {
    name: 'UltraClear Slim Case for Samsung Galaxy S23',
    category: 'Clear Cases', price: 47900, stock: 110,
    brand: 'Samsung', phoneModel: 'Galaxy S23', material: 'Polycarbonate', color: 'Transparent',
    rating: 4.5, numReviews: 98,
    description: 'Slim, clear and shock-absorbing with air-cushion corners. Shows off the natural finish of your phone.',
  },
  {
    name: 'SoftTouch Silicone Case for iPhone 14',
    category: 'Silicone Cases', price: 54900, compareAtPrice: 84900, stock: 70,
    brand: 'Apple', phoneModel: 'iPhone 14', material: 'Liquid Silicone', color: 'Sage Green',
    rating: 4.6, numReviews: 121,
    description: 'Comfortable silicone shell in a calming sage tone, with full port cutouts and raised edges.',
  },
  {
    name: 'ArmorGuard Rugged Case for iPhone 15 Pro Max',
    category: 'Rugged Cases', price: 94900, compareAtPrice: 119900, stock: 48,
    brand: 'Apple', phoneModel: 'iPhone 15 Pro Max', material: 'TPU + Polycarbonate', color: 'Tactical Black',
    rating: 4.7, numReviews: 187,
    description: 'Heavy-duty protection with a kickstand, port covers and a 3m military-grade drop rating.',
  },
  {
    name: 'Heritage Leather Case for Samsung Galaxy S24 Ultra',
    category: 'Leather Cases', price: 124900, stock: 30,
    brand: 'Samsung', phoneModel: 'Galaxy S24 Ultra', material: 'Vegan Leather', color: 'Cognac',
    rating: 4.6, numReviews: 53,
    description: 'Premium vegan leather wrap with soft microsuede lining and an S Pen-friendly fit.',
  },
  {
    name: 'Folio Wallet Case for Samsung Galaxy S23 FE',
    category: 'Wallet Cases', price: 84900, stock: 60,
    brand: 'Samsung', phoneModel: 'Galaxy S23 FE', material: 'PU Leather', color: 'Charcoal',
    rating: 4.2, numReviews: 37,
    description: 'A slim folio with RFID-blocking card slots and a secure magnetic flap.',
  },
  {
    name: 'Aurora Gradient Designer Case for iPhone 15 Pro',
    category: 'Designer Cases', price: 69900, compareAtPrice: 99900, stock: 75,
    brand: 'Apple', phoneModel: 'iPhone 15 Pro', material: 'Polycarbonate', color: 'Aurora Purple',
    rating: 4.5, numReviews: 88,
    description: 'A glossy gradient finish that shifts colour in the light, on a slim shock-absorbing frame.',
  },
];

async function main() {
  console.log('🌱 Seeding database...');

  // Reset catalog tables (safe order for FKs). Keeps users/orders intact across reseeds is not required here.
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.cartItem.deleteMany();
  await prisma.review.deleteMany();
  await prisma.productImage.deleteMany();
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();

  // Admin user
  await prisma.user.upsert({
    where: { email: ADMIN_EMAIL },
    update: { role: 'ADMIN', emailVerified: new Date() },
    create: {
      name: 'Store Admin',
      email: ADMIN_EMAIL,
      passwordHash: await bcrypt.hash(ADMIN_PASSWORD, 10),
      role: 'ADMIN',
      emailVerified: new Date(),
      cart: { create: {} },
    },
  });
  console.log(`👤 Admin ready: ${ADMIN_EMAIL} / ${ADMIN_PASSWORD}`);

  // Categories
  const categoryMap = new Map<string, string>();
  for (const c of categories) {
    const created = await prisma.category.create({
      data: { name: c.name, slug: slugify(c.name), description: c.description, imageUrl: img(slugify(c.name)) },
    });
    categoryMap.set(c.name, created.id);
  }
  console.log(`🗂️  ${categories.length} categories created`);

  // Products
  for (const [i, p] of products.entries()) {
    const slug = slugify(p.name);
    await prisma.product.create({
      data: {
        name: p.name,
        slug,
        description: p.description,
        price: p.price,
        compareAtPrice: p.compareAtPrice ?? null,
        stock: p.stock,
        sku: `MC-${String(i + 1).padStart(4, '0')}`,
        brand: p.brand,
        phoneModel: p.phoneModel,
        material: p.material,
        color: p.color,
        rating: p.rating,
        numReviews: p.numReviews,
        categoryId: categoryMap.get(p.category)!,
        images: {
          create: [
            { url: img(slug), alt: `${p.name} - front`, position: 0 },
            { url: img(`${slug}-2`), alt: `${p.name} - back`, position: 1 },
            { url: img(`${slug}-3`), alt: `${p.name} - in hand`, position: 2 },
          ],
        },
      },
    });
  }
  console.log(`📦 ${products.length} products created`);
  console.log('✅ Seed complete');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
