import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    console.log('🌱 Seeding database...');

    // 1. Create a Reciter
    const reciter = await prisma.reciter.upsert({
        where: { name: 'Mishary Rashid Alafasy' },
        update: {},
        create: {
            name: 'Mishary Rashid Alafasy',
            style: 'Murattal',
        },
    });

    // 2. Create Surah 1 (Al-Fatiha)
    const surah1 = await prisma.surah.upsert({
        where: { id: 1 },
        update: {},
        create: {
            id: 1,
            nameArabic: 'الفاتحة',
            nameFrench: 'L’Ouverture',
            nameEnglish: 'The Opening',
            numberOfAyahs: 7,
        },
    });

    console.log(`✅ Seeded: ${reciter.name} and Surah ${surah1.id}`);
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
