import 'dotenv/config'
import { PrismaPg } from '@prisma/adapter-pg'
import { PrismaClient } from '../generated/prisma/client'
import { UserRole, Status, Priority, DocType, DocStatus, MeetingType, MeetingStatus } from '../generated/prisma/client'

// @ts-ignore
const connectionString = process.env.DATABASE_URL
if (!connectionString) throw new Error('DATABASE_URL is not defined')

const adapter = new PrismaPg({ connectionString })
const prisma = new PrismaClient({ adapter })

async function main() {
    console.log('🌱 Seeding...')

    // ─── Users ───────────────────────────────────────────────────────────────
    const alice = await prisma.user.create({
        data: {
            email: 'alice@dev.io',
            username: 'alice',
            bio: 'PM',
            passwordHash: '$2b$10$fakehashfakehashfakehashfakehashfakehashfakeh',
            isActive: true,
            emailVerified: true,
        },
    })

    const bob = await prisma.user.create({
        data: {
            email: 'bob.johnson@company.com',
            username: 'bob_johnson_dev',
            bio: 'Full-stack developer. Loves TypeScript, hates CSS at 2am.',
            passwordHash: '$2b$10$fakehashfakehashfakehashfakehashfakehashfakeh',
            isActive: true,
            emailVerified: true,
        },
    })

    const carolina = await prisma.user.create({
        data: {
            email: 'carolina.smith-westbrook@enterprise-solutions.org',
            username: 'carolina_smith_westbrook',
            bio: 'Senior engineering lead at a mid-size SaaS. Previously at Google, Stripe, and a startup that shall not be named. Passionate about distributed systems, async communication, and really good coffee. She/her.',
            passwordHash: '$2b$10$fakehashfakehashfakehashfakehashfakehashfakeh',
            isActive: true,
            emailVerified: false,
        },
    })

    const dx = await prisma.user.create({
        data: {
            email: 'd@x.co',
            username: 'dx',
            passwordHash: '$2b$10$fakehashfakehashfakehashfakehashfakehashfakeh',
            isActive: true,
            emailVerified: true,
        },
    })

    const evgeny = await prisma.user.create({
        data: {
            email: 'evgeny.petrov@team.ru',
            username: 'evgeny_p',
            bio: 'Backend, PostgreSQL, coffee.',
            passwordHash: '$2b$10$fakehashfakehashfakehashfakehashfakehashfakeh',
            isActive: true,
            emailVerified: true,
        },
    })

    console.log('✓ users')

    // ─── Teamspaces ───────────────────────────────────────────────────────────
    const tsDev = await prisma.teamspace.create({
        data: {
            name: 'Dev',
            isPrivate: false,
            users: { connect: [{ id: alice.id }, { id: bob.id }, { id: evgeny.id }] },
        },
    })

    const tsDesign = await prisma.teamspace.create({
        data: {
            name: 'Design & Research',
            isPrivate: false,
            users: { connect: [{ id: carolina.id }, { id: dx.id }] },
        },
    })

    const tsOps = await prisma.teamspace.create({
        data: {
            name: 'Internal Ops — Q3/Q4 Planning and Execution Workstream',
            isPrivate: true,
            users: { connect: [{ id: alice.id }, { id: evgeny.id }] },
        },
    })

    console.log('✓ teamspaces')

    // ─── Teamspace roles ──────────────────────────────────────────────────────
    await prisma.teamspaceUsersRole.createMany({
        data: [
            { teamspaceId: tsDev.id, userId: alice.id, role: UserRole.admin },
            { teamspaceId: tsDev.id, userId: bob.id, role: UserRole.editor },
            { teamspaceId: tsDev.id, userId: evgeny.id, role: UserRole.viewer },
            { teamspaceId: tsDesign.id, userId: carolina.id, role: UserRole.admin },
            { teamspaceId: tsDesign.id, userId: dx.id, role: UserRole.editor },
            { teamspaceId: tsOps.id, userId: alice.id, role: UserRole.admin },
            { teamspaceId: tsOps.id, userId: evgeny.id, role: UserRole.editor },
        ],
    })

    console.log('✓ teamspace roles')

    // ─── Projects ─────────────────────────────────────────────────────────────
    const projectApi = await prisma.project.create({
        data: {
            name: 'API v2',
            status: Status.in_progress,
            priority: Priority.high,
            startDate: new Date('2024-11-01'),
            endDate: new Date('2025-02-28'),
            category: 'backend',
            managerId: alice.id,
            teamspaceId: tsDev.id,
        },
    })

    const projectMobile = await prisma.project.create({
        data: {
            name: 'Mobile App Redesign',
            description: 'Rework the mobile UI to match new design system. Focus on navigation, onboarding flow, and dark mode.',
            status: Status.not_started,
            priority: Priority.medium,
            startDate: new Date('2025-01-15'),
            endDate: new Date('2025-06-30'),
            category: 'design',
            managerId: carolina.id,
            teamspaceId: tsDesign.id,
        },
    })

    const projectInfra = await prisma.project.create({
        data: {
            name: 'Q4 Infrastructure Migration — PostgreSQL to Aurora + Multi-region Failover Setup with Zero Downtime Deployment Strategy',
            description:
                'A full migration of our primary PostgreSQL clusters to AWS Aurora with read replicas across us-east-1, eu-west-1, and ap-southeast-1. Includes canary deployments, rollback plans, load testing under 10x traffic, monitoring dashboards, and runbooks for on-call. Expected 3-month timeline with a 2-week freeze window before launch.',
            status: Status.not_started,
            priority: Priority.urgent,
            startDate: new Date('2025-03-01'),
            endDate: new Date('2025-05-31'),
            category: 'infrastructure',
            managerId: evgeny.id,
            teamspaceId: tsDev.id,
        },
    })

    const projectDocs = await prisma.project.create({
        data: {
            name: 'Docs',
            description: 'Internal wiki.',
            status: Status.in_progress,
            priority: Priority.low,
            managerId: bob.id,
            teamspaceId: tsOps.id,
        },
    })

    console.log('✓ projects')

    // ─── Project members ──────────────────────────────────────────────────────
    await prisma.projectMember.createMany({
        data: [
            { projectId: projectApi.id, userId: alice.id, status: 'active' },
            { projectId: projectApi.id, userId: bob.id, status: 'active' },
            { projectId: projectApi.id, userId: evgeny.id, status: 'active' },
            { projectId: projectMobile.id, userId: carolina.id, status: 'active' },
            { projectId: projectMobile.id, userId: dx.id, status: 'pending' },
            { projectId: projectInfra.id, userId: evgeny.id, status: 'active' },
            { projectId: projectInfra.id, userId: alice.id, status: 'active' },
            { projectId: projectDocs.id, userId: bob.id, status: 'active' },
        ],
    })

    console.log('✓ project members')

    // ─── Tasks ────────────────────────────────────────────────────────────────
    const taskLogin = await prisma.task.create({
        data: {
            name: 'Fix login',
            status: Status.done,
            priority: Priority.urgent,
            dueDate: new Date('2024-12-10'),
            estimatedTime: 2,
            authorId: alice.id,
            projectId: projectApi.id,
        },
    })

    const taskAuth = await prisma.task.create({
        data: {
            name: 'Refactor auth middleware',
            description: 'Extract JWT validation into a standalone middleware. Add refresh token rotation. Write unit tests.',
            status: Status.in_progress,
            priority: Priority.high,
            summary: 'Auth middleware needs cleanup',
            dueDate: new Date('2025-01-20'),
            estimatedTime: 8,
            authorId: bob.id,
            projectId: projectApi.id,
            assignees: { connect: [{ id: bob.id }, { id: evgeny.id }] },
        },
    })

    const taskCollab = await prisma.task.create({
        data: {
            name: 'Implement real-time collaborative editing with operational transform — spike, prototype, and production rollout plan including conflict resolution, cursor sync, offline support, and performance benchmarks on documents up to 100k tokens',
            description:
                'Long-running research + implementation task. Start with a spike (1 week) to evaluate OT vs CRDT. Then prototype in a sandboxed branch. Final deliverable includes a working demo, ADR, test coverage >80%, and a rollout plan with feature flags.',
            status: Status.not_started,
            priority: Priority.medium,
            summary: 'Big feature — needs scoping',
            dueDate: new Date('2025-04-01'),
            estimatedTime: 120,
            authorId: carolina.id,
            projectId: projectMobile.id,
        },
    })

    await prisma.task.create({
        data: {
            name: 'Update README',
            status: Status.not_started,
            priority: Priority.low,
            estimatedTime: 1,
            authorId: dx.id,
            projectId: projectDocs.id,
        },
    })

    await prisma.task.create({
        data: {
            name: 'DB indexes audit',
            description: 'Review slow query logs. Add missing indexes. Document findings.',
            status: Status.on_hold,
            priority: Priority.medium,
            dueDate: new Date('2025-02-15'),
            estimatedTime: 6,
            authorId: evgeny.id,
            projectId: projectInfra.id,
            assignees: { connect: [{ id: evgeny.id }] },
        },
    })

    console.log('✓ tasks')

    // ─── Docs ─────────────────────────────────────────────────────────────────
    await prisma.doc.createMany({
        data: [
            {
                title: 'ADR-001: Auth',
                content: 'We use JWT with refresh tokens.',
                type: DocType.document,
                status: DocStatus.published,
                category: 'architecture',
                wordCount: 7,
                readTime: 1,
                authorId: alice.id,
                teamspaceId: tsDev.id,
                projectId: projectApi.id,
            },
            {
                title: 'Onboarding Guide',
                content:
                    '## Getting started\n\nClone the repo, run `npm install`, copy `.env.example` to `.env`, then `npm run dev`. See the wiki for DB setup.',
                type: DocType.page,
                status: DocStatus.published,
                category: 'guides',
                wordCount: 42,
                readTime: 2,
                authorId: bob.id,
                teamspaceId: tsDev.id,
            },
            {
                title:
                    'Architecture Decision Record: Migration from Monolith to Event-Driven Microservices Using Kafka + Outbox Pattern — Context, Considered Alternatives, Decision, and Consequences',
                content:
                    '## Context\n\nOur monolith has grown to 300k LOC. Deploy time is 40 minutes. A single slow endpoint blocks unrelated features.\n\n## Decision\n\nAdopt an event-driven architecture using Kafka as the message broker, with the Transactional Outbox pattern for reliable event publishing. Services communicate via domain events. Each service owns its database.\n\n## Consequences\n\nPositive: independent deployability, fault isolation, scalable per service. Negative: increased operational complexity, eventual consistency to reason about, distributed tracing required.',
                type: DocType.document,
                status: DocStatus.draft,
                category: 'architecture',
                wordCount: 312,
                readTime: 14,
                authorId: carolina.id,
                teamspaceId: tsOps.id,
                projectId: projectInfra.id,
            },
            {
                title: 'Notes',
                content: 'TODO: add stuff here',
                type: DocType.note,
                status: DocStatus.draft,
                wordCount: 4,
                readTime: 1,
                authorId: dx.id,
                teamspaceId: tsOps.id,
            },
        ],
    })

    console.log('✓ docs')

    // ─── Meetings ─────────────────────────────────────────────────────────────
    await prisma.meeting.create({
        data: {
            title: 'Sync',
            startTime: new Date('2025-01-15T10:00:00'),
            type: MeetingType.video,
            status: MeetingStatus.scheduled,
            meetingUrl: 'https://meet.google.com/abc-defg-hij',
            agenda: ['Status update', 'Blockers'],
            isRecurring: true,
            reminderMinutes: 10,
            organizerId: alice.id,
            teamspaceId: tsDev.id,
            participants: { connect: [{ id: alice.id }, { id: bob.id }, { id: evgeny.id }] },
        },
    })

    await prisma.meeting.create({
        data: {
            title: 'Q1 Planning & OKR Alignment',
            description: 'Set team OKRs for Q1. Review backlog priorities. Discuss resourcing for the infra migration.',
            startTime: new Date('2025-01-20T14:00:00'),
            type: MeetingType.hybrid,
            status: MeetingStatus.scheduled,
            location: 'Berlin HQ — Room 3B',
            meetingUrl: 'https://zoom.us/j/1234567890',
            agenda: ['OKR review', 'Backlog grooming', 'Resourcing discussion', 'AOB'],
            isRecurring: false,
            reminderMinutes: 30,
            organizerId: carolina.id,
            teamspaceId: tsDesign.id,
            participants: { connect: [{ id: carolina.id }, { id: dx.id }, { id: alice.id }] },
        },
    })

    await prisma.meeting.create({
        data: {
            title:
                'Annual Engineering All-Hands: Roadmap Review, Architecture Deep-Dive, Post-Mortem on December Incident, Q4 Retro, and 2025 Hiring Plan',
            description:
                'Yearly sync for the entire engineering org. Covers the full product roadmap, a 45-min architecture walkthrough, a frank post-mortem on the December outage (RCA attached), a team retro, and discussion of headcount plans for 2025. Remote-friendly with live captioning.',
            startTime: new Date('2025-02-10T09:00:00'),
            type: MeetingType.video,
            status: MeetingStatus.scheduled,
            meetingUrl: 'https://zoom.us/j/9876543210',
            agenda: [
                'Welcome & logistics',
                'Product roadmap 2025',
                'Architecture deep-dive',
                'December incident post-mortem',
                'Q4 retro',
                '2025 hiring plan',
                'Open Q&A',
            ],
            isRecurring: false,
            reminderMinutes: 60,
            organizerId: evgeny.id,
            teamspaceId: tsOps.id,
            participants: { connect: [{ id: alice.id }, { id: bob.id }, { id: carolina.id }, { id: evgeny.id }] },
        },
    })

    console.log('✓ meetings')

    // ─── Tags ─────────────────────────────────────────────────────────────────
    await prisma.tag.createMany({
        data: [
            { name: 'backend' },
            { name: 'frontend' },
            { name: 'bug' },
            { name: 'infra' },
            { name: 'docs' },
            { name: 'urgent' },
        ],
    })

    console.log('✓ tags')

    // ─── Comments ─────────────────────────────────────────────────────────────
    await prisma.comment.createMany({
        data: [
            {
                text: 'ok',
                authorId: alice.id,
                projectId: projectApi.id,
            },
            {
                text: 'Needs review before merge.',
                authorId: bob.id,
                taskId: taskAuth.id,
            },
            {
                text: "I had a look at this and I think we should consider breaking it into two separate tasks — the OT spike and the prototype are quite different in scope and it would help with estimation and planning if they were tracked independently. Happy to pair on the spike next week if that helps.",
                authorId: carolina.id,
                taskId: taskCollab.id,
            },
        ],
    })

    console.log('✓ comments')
    console.log('✅ Done')
}

main()
    .catch((e) => { console.error(e); process.exit(1) })
    .finally(() => prisma.$disconnect())
