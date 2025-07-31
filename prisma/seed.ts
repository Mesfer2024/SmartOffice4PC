 import { PrismaClient } from '@prisma/client';
 import bcrypt from 'bcryptjs';

 const prisma = new PrismaClient();

 async function main() {
   console.log('Start seeding ...');

   // المستخدم الأول: مدير النظام
   const adminPass = await bcrypt.hash('AdminPass123', 10);
   await prisma.user.upsert({
     where: { employeeId: '1001' }, update: {},
     create: { employeeId: '1001', name: 'مدير النظام', password: adminPass, role: 'ADMIN' },
   });

   // المستخدم الثاني: مسفر غريب
   const mesferPass = await bcrypt.hash('MesferPass456', 10);
   await prisma.user.upsert({
     where: { employeeId: '5211' }, update: {},
     create: { employeeId: '5211', name: 'مسفر غريب', password: mesferPass, role: 'USER' },
   });

   // المستخدم الثالث: فهيد القحطاني
   const faheedPass = await bcrypt.hash('FaheedPass789', 10);
   await prisma.user.upsert({
     where: { employeeId: '5000' }, update: {},
     create: { employeeId: '5000', name: 'فهيد القحطاني', password: faheedPass, role: 'USER' },
   });

   console.log('Seeding finished.');
 }

 main().catch((e) => { console.error(e); process.exit(1); })
   .finally(async () => { await prisma.$disconnect(); });
