import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../generated/prisma/client'; // путь к вашему generated client
import type {
    UserRole,
    Status,
    Priority,
    DocType,
    DocStatus,
    MeetingType,
    MeetingStatus,
    RecurringPattern,
    MembershipStatus,
} from '../generated/prisma/client';

// @ts-ignore
const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
    throw new Error('DATABASE_URL is not defined');
}

const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

// Далее весь остальной код без изменений...
// Вспомогательные функции для генерации случайных данных
function randomElement<T>(array: T[]): T {
    return array[Math.floor(Math.random() * array.length)];
}

function randomInt(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomDate(start: Date, end: Date): Date {
    return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
}

function randomBool(): boolean {
    return Math.random() > 0.5;
}

async function main() {
    console.log('🌱 Начинаем заполнение базы данных...');

    // Очистка базы данных (опционально)
    console.log('🗑️  Очистка существующих данных...');
    await prisma.favorite.deleteMany();
    await prisma.tagOnEntity.deleteMany();
    await prisma.tag.deleteMany();
    await prisma.attachment.deleteMany();
    await prisma.comment.deleteMany();
    await prisma.taskDependency.deleteMany();
    await prisma.task.deleteMany();
    await prisma.projectMember.deleteMany();
    await prisma.project.deleteMany();
    await prisma.meeting.deleteMany();
    await prisma.doc.deleteMany();
    await prisma.teamspaceUsersRole.deleteMany();
    await prisma.teamspace.deleteMany();
    await prisma.user.deleteMany();

    // 1. Создание пользователей
    console.log('👥 Создание пользователей...');
    const users = [];
    const userNames = [
        'Олександр Коваленко',
        'Марія Шевченко',
        'Дмитро Бондаренко',
        'Анна Ткаченко',
        'Іван Мельник',
        'Олена Поліщук',
        'Сергій Кравченко',
        'Наталія Гриценко',
        'Андрій Левченко',
        'Юлія Морозова',
    ];

    for (let i = 0; i < userNames.length; i++) {
        const name = userNames[i];
        const username = name.toLowerCase().replace(/\s+/g, '_').replace(/[іїє]/g, 'i');
        const user = await prisma.user.create({
            data: {
                email: `${username}@example.com`,
                username: username,
                avatar: `https://i.pravatar.cc/150?img=${i + 1}`,
                isActive: randomBool(),
                passwordHash: '$2b$10$randomHashedPasswordExample',
                settings: {
                    theme: randomElement(['light', 'dark', 'auto']),
                    notifications: randomBool(),
                    language: 'uk',
                },
                lastLoginAt: randomDate(new Date(2024, 0, 1), new Date()),
            },
        });
        users.push(user);
    }
    console.log(`✅ Создано ${users.length} пользователей`);

    // 2. Создание Teamspaces
    console.log('🏢 Создание рабочих пространств...');
    const teamspaces = [];
    const teamspaceNames = [
        'Розробка продукту',
        'Маркетинг',
        'Фінанси та аналітика',
    ];

    for (const name of teamspaceNames) {
        const teamspace = await prisma.teamspace.create({
            data: {
                name: name,
                users: {
                    connect: users.slice(0, randomInt(5, users.length)).map(u => ({ id: u.id })),
                },
            },
        });
        teamspaces.push(teamspace);
    }
    console.log(`✅ Создано ${teamspaces.length} рабочих пространств`);

    // 3. Создание ролей пользователей в teamspaces
    console.log('🎭 Назначение ролей пользователям...');
    const roles: UserRole[] = ['admin', 'editor', 'viewer'];
    let roleCount = 0;

    for (const teamspace of teamspaces) {
        const teamspaceUsers = await prisma.teamspace.findUnique({
            where: { id: teamspace.id },
            include: { users: true },
        });

        if (teamspaceUsers?.users) {
            for (const user of teamspaceUsers.users) {
                await prisma.teamspaceUsersRole.create({
                    data: {
                        teamspaceId: teamspace.id,
                        userId: user.id,
                        role: randomElement(roles),
                    },
                });
                roleCount++;
            }
        }
    }
    console.log(`✅ Назначено ${roleCount} ролей`);

    // 4. Создание проектов
    console.log('📋 Создание проектов...');
    const projects = [];
    const projectNames = [
        'Редизайн веб-сайту',
        'Мобільний додаток v2.0',
        'Оптимізація бази даних',
        'Маркетингова кампанія Q1',
        'Автоматизація тестування',
        'Розробка API',
        'Дослідження ринку',
        'Міграція на хмару',
    ];

    const statuses: Status[] = ['not_started', 'in_progress', 'done', 'cancelled', 'on_hold'];
    const priorities: Priority[] = ['low', 'medium', 'high', 'urgent'];

    for (let i = 0; i < projectNames.length; i++) {
        const teamspace = randomElement(teamspaces);
        const manager = randomElement(users);
        const startDate = randomDate(new Date(2024, 0, 1), new Date(2024, 6, 1));
        const endDate = randomDate(startDate, new Date(2025, 11, 31));

        const project = await prisma.project.create({
            data: {
                name: projectNames[i],
                description: `Опис проекту: ${projectNames[i]}. Це важливий проект для нашої команди.`,
                status: randomElement(statuses),
                priority: randomElement(priorities),
                startDate: startDate,
                endDate: endDate,
                budget: randomInt(10000, 500000),
                progress: randomInt(0, 100),
                category: randomElement(['Development', 'Marketing', 'Research', 'Infrastructure']),
                managerId: manager.id,
                teamspaceId: teamspace.id,
            },
        });
        projects.push(project);
    }
    console.log(`✅ Создано ${projects.length} проектов`);

    // 5. Создание членов проектов
    console.log('👨‍💼 Добавление участников в проекты...');
    const membershipStatuses: MembershipStatus[] = ['pending', 'active', 'declined', 'removed'];
    let memberCount = 0;

    for (const project of projects) {
        const membersCount = randomInt(2, 6);
        const selectedUsers = users
            .sort(() => Math.random() - 0.5)
            .slice(0, membersCount);

        for (const user of selectedUsers) {
            await prisma.projectMember.create({
                data: {
                    projectId: project.id,
                    userId: user.id,
                    status: randomElement(membershipStatuses),
                    joinedAt: randomDate(new Date(2024, 0, 1), new Date()),
                },
            });
            memberCount++;
        }
    }
    console.log(`✅ Добавлено ${memberCount} участников проектов`);

    // 6. Создание задач
    console.log('📝 Создание задач...');
    const tasks = [];
    const taskNames = [
        'Дизайн головної сторінки',
        'Налаштування CI/CD',
        'Написання документації',
        'Code review',
        'Тестування функціоналу',
        'Виправлення багів',
        'Оптимізація запитів',
        'Створення макетів',
        'Інтеграція API',
        'Налаштування моніторингу',
    ];

    for (const project of projects) {
        const tasksCount = randomInt(3, 8);
        for (let i = 0; i < tasksCount; i++) {
            const author = randomElement(users);
            const dueDate = randomDate(new Date(), new Date(2025, 11, 31));
            const assigneesCount = randomInt(1, 3);
            const assignees = users
                .sort(() => Math.random() - 0.5)
                .slice(0, assigneesCount);

            const task = await prisma.task.create({
                data: {
                    name: randomElement(taskNames),
                    description: `Детальний опис завдання з конкретними вимогами та очікуваними результатами.`,
                    status: randomElement(statuses),
                    priority: randomElement(priorities),
                    summary: 'Короткий опис завдання',
                    dueDate: dueDate,
                    estimatedTime: randomInt(1, 40),
                    actualTime: randomInt(1, 50),
                    completedAt: randomBool() ? randomDate(new Date(2024, 0, 1), new Date()) : null,
                    authorId: author.id,
                    projectId: project.id,
                    assignees: {
                        connect: assignees.map(a => ({ id: a.id })),
                    },
                },
            });
            tasks.push(task);
        }
    }
    console.log(`✅ Создано ${tasks.length} задач`);

    // 7. Создание подзадач и зависимостей
    console.log('🔗 Создание подзадач и зависимостей...');
    let subtaskCount = 0;
    let dependencyCount = 0;

    for (let i = 0; i < Math.min(10, tasks.length / 2); i++) {
        const parentTask = randomElement(tasks);
        const author = randomElement(users);
        const assignees = users.sort(() => Math.random() - 0.5).slice(0, randomInt(1, 2));

        await prisma.task.create({
            data: {
                name: 'Підзавдання: ' + parentTask.name,
                description: 'Підзавдання для основного завдання',
                status: randomElement(statuses),
                priority: parentTask.priority,
                authorId: author.id,
                projectId: parentTask.projectId,
                parentTaskId: parentTask.id,
                assignees: {
                    connect: assignees.map(a => ({ id: a.id })),
                },
            },
        });
        subtaskCount++;
    }

    // Создание зависимостей между задачами
    for (let i = 0; i < Math.min(15, tasks.length / 2); i++) {
        const fromTask = randomElement(tasks);
        const toTask = randomElement(tasks.filter(t => t.id !== fromTask.id && t.projectId === fromTask.projectId));

        if (toTask) {
            try {
                await prisma.taskDependency.create({
                    data: {
                        fromId: fromTask.id,
                        toId: toTask.id,
                    },
                });
                dependencyCount++;
            } catch (error) {
                // Игнорируем дубликаты
            }
        }
    }
    console.log(`✅ Создано ${subtaskCount} подзадач и ${dependencyCount} зависимостей`);

    // 8. Создание документов
    console.log('📄 Создание документов...');
    const docs = [];
    const docTitles = [
        'Технічна специфікація',
        'Стратегічний план',
        'Звіт про дослідження',
        'Інструкція користувача',
        'Архітектура системи',
        'Маркетинговий план',
        'Протокол зустрічі',
        'Аналіз конкурентів',
    ];

    const docTypes: DocType[] = ['page', 'document', 'note'];
    const docStatuses: DocStatus[] = ['draft', 'published', 'archived'];

    for (let i = 0; i < docTitles.length; i++) {
        const author = randomElement(users);
        const teamspace = randomElement(teamspaces);
        const content = `# ${docTitles[i]}

## Вступ
Це детальний документ, що містить важливу інформацію для проекту.

## Основна частина
Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.

### Секція 1
Детальний опис першої секції з важливими деталями.

### Секція 2
Додаткова інформація та рекомендації.

## Висновки
Підсумкові думки та наступні кроки.`;

        const doc = await prisma.doc.create({
            data: {
                title: docTitles[i],
                content: content,
                type: randomElement(docTypes),
                status: randomElement(docStatuses),
                category: randomElement(['Technical', 'Business', 'Meeting Notes', 'Research']),
                wordCount: content.split(/\s+/).length,
                readTime: Math.ceil(content.split(/\s+/).length / 200), // ~200 слов в минуту
                authorId: author.id,
                teamspaceId: teamspace.id,
            },
        });
        docs.push(doc);
    }
    console.log(`✅ Создано ${docs.length} документов`);

    // 9. Создание встреч
    console.log('📅 Создание встреч...');
    const meetings = [];
    const meetingTitles = [
        'Щоденний stand-up',
        'Ретроспектива спринту',
        'Планування спринту',
        'Демонстрація продукту',
        'Технічне обговорення',
        'Зустріч з клієнтом',
        'Стратегічна сесія',
        'Code review сесія',
    ];

    const meetingTypes: MeetingType[] = ['video', 'audio', 'in_person', 'hybrid'];
    const meetingStatuses: MeetingStatus[] = ['scheduled', 'in_progress', 'completed', 'cancelled'];
    const recurringPatterns: RecurringPattern[] = ['daily', 'weekly', 'monthly'];

    for (let i = 0; i < meetingTitles.length; i++) {
        const organizer = randomElement(users);
        const teamspace = randomElement(teamspaces);
        const startTime = randomDate(new Date(), new Date(2025, 11, 31));
        const participantsCount = randomInt(2, 6);
        const participants = users
            .sort(() => Math.random() - 0.5)
            .slice(0, participantsCount);

        const isRecurring = randomBool();
        const meeting = await prisma.meeting.create({
            data: {
                title: meetingTitles[i],
                description: `Опис зустрічі: ${meetingTitles[i]}. Важлива зустріч для команди.`,
                startTime: startTime,
                type: randomElement(meetingTypes),
                status: randomElement(meetingStatuses),
                location: randomElement(['Офіс, кімната 301', 'Zoom', 'Google Meet', 'Кафе "Central"', null]),
                meetingUrl: randomElement(['https://zoom.us/j/123456789', 'https://meet.google.com/abc-defg-hij', null]),
                agenda: [
                    'Обговорення поточних завдань',
                    'Планування наступних кроків',
                    'Q&A',
                ],
                notes: randomBool() ? 'Нотатки з зустрічі будуть додані пізніше' : null,
                isRecurring: isRecurring,
                recurringPattern: isRecurring ? randomElement(recurringPatterns) : null,
                reminderMinutes: randomElement([5, 10, 15, 30, 60]),
                category: randomElement(['Team Sync', 'Planning', 'Review', 'Client Meeting']),
                organizerId: organizer.id,
                teamspaceId: teamspace.id,
                participants: {
                    connect: participants.map(p => ({ id: p.id })),
                },
            },
        });
        meetings.push(meeting);
    }
    console.log(`✅ Создано ${meetings.length} встреч`);

    // 10. Создание комментариев
    console.log('💬 Создание комментариев...');
    const comments = [];
    const commentTexts = [
        'Відмінна робота! Продовжуйте в тому ж дусі.',
        'Маю кілька питань по цьому пункту.',
        'Можливо варто розглянути альтернативний підхід?',
        'Погоджуюсь з цим рішенням.',
        'Потрібні додаткові роз\'яснення.',
        'Чудова ідея! Давайте реалізуємо.',
        'Є занепокоєння щодо термінів.',
        'Все виглядає добре, схвалюю.',
    ];

    // Комментарии к проектам
    for (let i = 0; i < 20; i++) {
        const project = randomElement(projects);
        const author = randomElement(users);
        await prisma.comment.create({
            data: {
                text: randomElement(commentTexts),
                authorId: author.id,
                projectId: project.id,
            },
        });
        comments.push('project comment');
    }

    // Комментарии к задачам
    for (let i = 0; i < 30; i++) {
        const task = randomElement(tasks);
        const author = randomElement(users);
        await prisma.comment.create({
            data: {
                text: randomElement(commentTexts),
                authorId: author.id,
                taskId: task.id,
            },
        });
        comments.push('task comment');
    }

    // Комментарии к документам
    for (let i = 0; i < 15; i++) {
        const doc = randomElement(docs);
        const author = randomElement(users);
        await prisma.comment.create({
            data: {
                text: randomElement(commentTexts),
                authorId: author.id,
                docId: doc.id,
            },
        });
        comments.push('doc comment');
    }

    // Комментарии к встречам
    for (let i = 0; i < 10; i++) {
        const meeting = randomElement(meetings);
        const author = randomElement(users);
        await prisma.comment.create({
            data: {
                text: randomElement(commentTexts),
                authorId: author.id,
                meetingId: meeting.id,
            },
        });
        comments.push('meeting comment');
    }
    console.log(`✅ Создано ${comments.length} комментариев`);

    // 11. Создание вложений
    console.log('📎 Создание вложений...');
    const attachments = [];
    const fileTypes = [
        { name: 'Презентація.pptx', type: 'application/vnd.ms-powerpoint' },
        { name: 'Звіт.pdf', type: 'application/pdf' },
        { name: 'Дизайн.sketch', type: 'application/sketch' },
        { name: 'Дані.xlsx', type: 'application/vnd.ms-excel' },
        { name: 'Фото.jpg', type: 'image/jpeg' },
        { name: 'Відео.mp4', type: 'video/mp4' },
        { name: 'Документ.docx', type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' },
    ];

    // Вложения к проектам
    for (let i = 0; i < 10; i++) {
        const project = randomElement(projects);
        const fileType = randomElement(fileTypes);
        await prisma.attachment.create({
            data: {
                name: fileType.name,
                url: `https://example.com/files/project_${project.id}_${i}_${Date.now()}.${fileType.name.split('.').pop()}`,
                type: fileType.type,
                projectId: project.id,
            },
        });
        attachments.push('project attachment');
    }

    // Вложения к задачам
    for (let i = 0; i < 15; i++) {
        const task = randomElement(tasks);
        const fileType = randomElement(fileTypes);
        await prisma.attachment.create({
            data: {
                name: fileType.name,
                url: `https://example.com/files/task_${task.id}_${i}_${Date.now()}.${fileType.name.split('.').pop()}`,
                type: fileType.type,
                taskId: task.id,
            },
        });
        attachments.push('task attachment');
    }

    // Вложения к документам
    for (let i = 0; i < 8; i++) {
        const doc = randomElement(docs);
        const fileType = randomElement(fileTypes);
        await prisma.attachment.create({
            data: {
                name: fileType.name,
                url: `https://example.com/files/doc_${doc.id}_${i}_${Date.now()}.${fileType.name.split('.').pop()}`,
                type: fileType.type,
                docId: doc.id,
            },
        });
        attachments.push('doc attachment');
    }

    // Вложения к встречам
    for (let i = 0; i < 8; i++) {
        const meeting = randomElement(meetings);
        const fileType = randomElement(fileTypes);
        await prisma.attachment.create({
            data: {
                name: fileType.name,
                url: `https://example.com/files/meeting_${meeting.id}_${i}_${Date.now()}.${fileType.name.split('.').pop()}`,
                type: fileType.type,
                meetingId: meeting.id,
            },
        });
        attachments.push('meeting attachment');
    }
    console.log(`✅ Создано ${attachments.length} вложений`);

    // 12. Создание тегов
    console.log('🏷️  Создание тегов...');
    const tags = [];
    const tagNames = [
        'важливо',
        'терміново',
        'frontend',
        'backend',
        'дизайн',
        'багфікс',
        'покращення',
        'документація',
        'тестування',
        'безпека',
    ];

    for (const name of tagNames) {
        const tag = await prisma.tag.create({
            data: { name },
        });
        tags.push(tag);
    }
    console.log(`✅ Создано ${tags.length} тегов`);

    // 13. Связывание тегов с сущностями
    console.log('🔖 Связывание тегов с сущностями...');
    let tagLinkCount = 0;

    // Теги для проектов
    for (const project of projects) {
        const projectTags = tags.sort(() => Math.random() - 0.5).slice(0, randomInt(1, 3));
        for (const tag of projectTags) {
            try {
                await prisma.tagOnEntity.create({
                    data: {
                        tagId: tag.id,
                        entityId: project.id,
                        entityType: 'project',
                        projectId: project.id,
                    },
                });
                tagLinkCount++;
            } catch (error) {
                // Игнорируем дубликаты
            }
        }
    }

    // Теги для задач
    for (const task of tasks) {
        const taskTags = tags.sort(() => Math.random() - 0.5).slice(0, randomInt(1, 3));
        for (const tag of taskTags) {
            try {
                await prisma.tagOnEntity.create({
                    data: {
                        tagId: tag.id,
                        entityId: task.id,
                        entityType: 'task',
                        taskId: task.id,
                    },
                });
                tagLinkCount++;
            } catch (error) {
                // Игнорируем дубликаты
            }
        }
    }

    // Теги для документов
    for (const doc of docs) {
        const docTags = tags.sort(() => Math.random() - 0.5).slice(0, randomInt(1, 3));
        for (const tag of docTags) {
            try {
                await prisma.tagOnEntity.create({
                    data: {
                        tagId: tag.id,
                        entityId: doc.id,
                        entityType: 'doc',
                        docId: doc.id,
                    },
                });
                tagLinkCount++;
            } catch (error) {
                // Игнорируем дубликаты
            }
        }
    }
    console.log(`✅ Создано ${tagLinkCount} связей с тегами`);

    // 14. Создание избранного
    console.log('⭐ Создание избранного...');
    let favoriteCount = 0;

    for (const user of users) {
        // Избранные проекты
        const favProjects = projects.sort(() => Math.random() - 0.5).slice(0, randomInt(0, 3));
        for (const project of favProjects) {
            try {
                await prisma.favorite.create({
                    data: {
                        userId: user.id,
                        entityId: project.id,
                        entityType: 'project',
                    },
                });
                favoriteCount++;
            } catch (error) {
                // Игнорируем дубликаты
            }
        }

        // Избранные задачи
        const favTasks = tasks.sort(() => Math.random() - 0.5).slice(0, randomInt(0, 3));
        for (const task of favTasks) {
            try {
                await prisma.favorite.create({
                    data: {
                        userId: user.id,
                        entityId: task.id,
                        entityType: 'task',
                    },
                });
                favoriteCount++;
            } catch (error) {
                // Игнорируем дубликаты
            }
        }

        // Избранные документы
        const favDocs = docs.sort(() => Math.random() - 0.5).slice(0, randomInt(0, 2));
        for (const doc of favDocs) {
            try {
                await prisma.favorite.create({
                    data: {
                        userId: user.id,
                        entityId: doc.id,
                        entityType: 'doc',
                    },
                });
                favoriteCount++;
            } catch (error) {
                // Игнорируем дубликаты
            }
        }
    }
    console.log(`✅ Создано ${favoriteCount} избранных элементов`);

    console.log('\n🎉 Заполнение базы данных завершено успешно!');
    console.log('\n📊 Статистика:');
    console.log(`   👥 Пользователи: ${users.length}`);
    console.log(`   🏢 Рабочие пространства: ${teamspaces.length}`);
    console.log(`   📋 Проекты: ${projects.length}`);
    console.log(`   📝 Задачи: ${tasks.length}`);
    console.log(`   📄 Документы: ${docs.length}`);
    console.log(`   📅 Встречи: ${meetings.length}`);
    console.log(`   💬 Комментарии: ${comments.length}`);
    console.log(`   📎 Вложения: ${attachments.length}`);
    console.log(`   🏷️  Теги: ${tags.length}`);
    console.log(`   ⭐ Избранное: ${favoriteCount}`);
}

main()
    .catch((e) => {
        console.error('❌ Ошибка при заполнении базы данных:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });