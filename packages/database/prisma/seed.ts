import { PrismaClient, UserRole, ProductCondition, ProductStatus, ListingType, PostType } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seed...');

  // Clear existing data
  await prisma.$transaction([
    prisma.notification.deleteMany(),
    prisma.message.deleteMany(),
    prisma.like.deleteMany(),
    prisma.comment.deleteMany(),
    prisma.post.deleteMany(),
    prisma.review.deleteMany(),
    prisma.transaction.deleteMany(),
    prisma.product.deleteMany(),
    prisma.follow.deleteMany(),
    prisma.category.deleteMany(),
    prisma.user.deleteMany(),
  ]);

  console.log('✅ Cleared existing data');

  // Create categories
  const categories = await Promise.all([
    prisma.category.create({
      data: {
        name: 'Electronics',
        slug: 'electronics',
        description: 'Laptops, phones, tablets, and accessories',
        icon: '💻',
      },
    }),
    prisma.category.create({
      data: {
        name: 'Books',
        slug: 'books',
        description: 'Textbooks, novels, and study materials',
        icon: '📚',
      },
    }),
    prisma.category.create({
      data: {
        name: 'Furniture',
        slug: 'furniture',
        description: 'Desks, chairs, storage, and dorm furniture',
        icon: '🪑',
      },
    }),
    prisma.category.create({
      data: {
        name: 'Clothing',
        slug: 'clothing',
        description: 'Clothes, shoes, and accessories',
        icon: '👕',
      },
    }),
    prisma.category.create({
      data: {
        name: 'Sports & Outdoors',
        slug: 'sports-outdoors',
        description: 'Sports equipment, bikes, and outdoor gear',
        icon: '⚽',
      },
    }),
  ]);

  console.log('✅ Created categories');

  // Create users
  const hashedPassword = await bcrypt.hash('password123', 10);

  const users = await Promise.all([
    prisma.user.create({
      data: {
        email: 'john.student@university.fi',
        password: hashedPassword,
        firstName: 'John',
        lastName: 'Doe',
        username: 'johndoe',
        role: UserRole.STUDENT,
        studentId: 'STU001',
        university: 'University of Helsinki',
        program: 'Computer Science',
        graduationYear: 2026,
        city: 'Helsinki',
        bio: 'CS student, love tech and gaming',
        isEmailVerified: true,
        isStudentVerified: true,
        status: 'ACTIVE',
      },
    }),
    prisma.user.create({
      data: {
        email: 'emma.teacher@university.fi',
        password: hashedPassword,
        firstName: 'Emma',
        lastName: 'Smith',
        username: 'emmasmith',
        role: UserRole.TEACHER,
        university: 'Aalto University',
        city: 'Espoo',
        bio: 'Teaching mathematics and programming',
        isEmailVerified: true,
        isStudentVerified: true,
        status: 'ACTIVE',
      },
    }),
    prisma.user.create({
      data: {
        email: 'mike.student@university.fi',
        password: hashedPassword,
        firstName: 'Mike',
        lastName: 'Johnson',
        username: 'mikej',
        role: UserRole.STUDENT,
        studentId: 'STU002',
        university: 'University of Turku',
        program: 'Business',
        graduationYear: 2025,
        city: 'Turku',
        bio: 'Business student, entrepreneur wannabe',
        isEmailVerified: true,
        isStudentVerified: true,
        status: 'ACTIVE',
      },
    }),
    prisma.user.create({
      data: {
        email: 'contact@secondhandshop.fi',
        password: hashedPassword,
        firstName: 'Second Hand',
        lastName: 'Shop',
        username: 'secondhandshop',
        role: UserRole.BUSINESS,
        businessName: 'Campus Second Hand Shop',
        businessId: 'BUS001',
        businessAddress: 'Mannerheimintie 1, Helsinki',
        city: 'Helsinki',
        bio: 'Quality second-hand items for students',
        isEmailVerified: true,
        status: 'ACTIVE',
      },
    }),
  ]);

  console.log('✅ Created users');

  // Create follows
  await Promise.all([
    prisma.follow.create({
      data: {
        followerId: users[0].id,
        followingId: users[1].id,
      },
    }),
    prisma.follow.create({
      data: {
        followerId: users[0].id,
        followingId: users[2].id,
      },
    }),
    prisma.follow.create({
      data: {
        followerId: users[2].id,
        followingId: users[0].id,
      },
    }),
  ]);

  console.log('✅ Created follows');

  // Create products
  const products = await Promise.all([
    prisma.product.create({
      data: {
        title: 'MacBook Air M1 2020',
        description: 'Excellent condition MacBook Air, barely used. Perfect for students!',
        price: 750,
        images: ['https://example.com/macbook1.jpg', 'https://example.com/macbook2.jpg'],
        condition: ProductCondition.LIKE_NEW,
        status: ProductStatus.AVAILABLE,
        listingType: ListingType.SELL,
        location: 'Helsinki University Campus',
        city: 'Helsinki',
        sellerId: users[0].id,
        categoryId: categories[0].id,
      },
    }),
    prisma.product.create({
      data: {
        title: 'Introduction to Algorithms Textbook',
        description: 'CLRS textbook, 3rd edition. Some highlights but in good condition.',
        price: 45,
        images: ['https://example.com/book1.jpg'],
        condition: ProductCondition.GOOD,
        status: ProductStatus.AVAILABLE,
        listingType: ListingType.SELL,
        location: 'Aalto University',
        city: 'Espoo',
        sellerId: users[1].id,
        categoryId: categories[1].id,
      },
    }),
    prisma.product.create({
      data: {
        title: 'IKEA Desk Lamp',
        description: 'Free desk lamp, works perfectly. Pick up only.',
        price: 0,
        images: ['https://example.com/lamp1.jpg'],
        condition: ProductCondition.GOOD,
        status: ProductStatus.AVAILABLE,
        listingType: ListingType.FREE,
        location: 'Turku Student Village',
        city: 'Turku',
        sellerId: users[2].id,
        categoryId: categories[2].id,
      },
    }),
    prisma.product.create({
      data: {
        title: 'Ski Equipment Set',
        description: 'Complete ski set available for borrowing. Deposit required.',
        price: 20,
        deposit: 100,
        borrowDuration: 7,
        images: ['https://example.com/ski1.jpg', 'https://example.com/ski2.jpg'],
        condition: ProductCondition.GOOD,
        status: ProductStatus.AVAILABLE,
        listingType: ListingType.BORROW,
        location: 'Helsinki',
        city: 'Helsinki',
        sellerId: users[0].id,
        categoryId: categories[4].id,
      },
    }),
  ]);

  console.log('✅ Created products');

  // Create posts
  const posts = await Promise.all([
    prisma.post.create({
      data: {
        content: 'Just moved to Helsinki! Excited to start my studies 🎓',
        type: PostType.TEXT,
        authorId: users[0].id,
        views: 45,
      },
    }),
    prisma.post.create({
      data: {
        content: 'Check out my study setup! #studentlife',
        type: PostType.IMAGE,
        mediaUrls: ['https://example.com/setup1.jpg'],
        authorId: users[0].id,
        views: 123,
      },
    }),
    prisma.post.create({
      data: {
        content: 'Tips for first-year students 📚',
        type: PostType.VIDEO,
        mediaUrls: ['https://example.com/tips.mp4'],
        thumbnail: 'https://example.com/tips-thumb.jpg',
        duration: 45,
        authorId: users[1].id,
        views: 567,
      },
    }),
  ]);

  console.log('✅ Created posts');

  // Create comments
  await Promise.all([
    prisma.comment.create({
      data: {
        content: 'Welcome to Helsinki! 🎉',
        postId: posts[0].id,
        authorId: users[2].id,
      },
    }),
    prisma.comment.create({
      data: {
        content: 'Great setup! Where did you get that desk?',
        postId: posts[1].id,
        authorId: users[1].id,
      },
    }),
  ]);

  console.log('✅ Created comments');

  // Create likes
  await Promise.all([
    prisma.like.create({
      data: {
        postId: posts[0].id,
        userId: users[1].id,
      },
    }),
    prisma.like.create({
      data: {
        postId: posts[0].id,
        userId: users[2].id,
      },
    }),
    prisma.like.create({
      data: {
        postId: posts[1].id,
        userId: users[2].id,
      },
    }),
  ]);

  console.log('✅ Created likes');

  // Create a transaction
  await prisma.transaction.create({
    data: {
      type: 'PURCHASE',
      status: 'COMPLETED',
      amount: 45,
      productId: products[1].id,
      buyerId: users[2].id,
      sellerId: users[1].id,
      completedAt: new Date(),
    },
  });

  console.log('✅ Created transactions');

  // Create messages
  await Promise.all([
    prisma.message.create({
      data: {
        content: 'Hi! Is the MacBook still available?',
        senderId: users[2].id,
        receiverId: users[0].id,
        isRead: true,
      },
    }),
    prisma.message.create({
      data: {
        content: 'Yes it is! Would you like to come see it?',
        senderId: users[0].id,
        receiverId: users[2].id,
        isRead: true,
      },
    }),
  ]);

  console.log('✅ Created messages');

  // Create notifications
  await Promise.all([
    prisma.notification.create({
      data: {
        type: 'LIKE',
        title: 'New like on your post',
        message: 'Mike liked your post',
        userId: users[0].id,
        isRead: false,
      },
    }),
    prisma.notification.create({
      data: {
        type: 'MESSAGE',
        title: 'New message',
        message: 'You have a new message from Mike',
        userId: users[0].id,
        isRead: false,
      },
    }),
  ]);

  console.log('✅ Created notifications');

  console.log('🎉 Database seeded successfully!');
  console.log('\n📝 Sample credentials:');
  console.log('Email: john.student@university.fi');
  console.log('Password: password123');
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
