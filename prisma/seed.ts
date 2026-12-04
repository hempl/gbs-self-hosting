import { hash } from "@node-rs/argon2"
import { PrismaPg } from "@prisma/adapter-pg"
import { PrismaClient } from "@prisma/client"

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
})
const prisma = new PrismaClient({ adapter })

const users = [
  {
    username: "admin",
    email: "admin@admin.com",
    emailVerified: true,
  },
  {
    username: "Helmut",
    email: "h.empl@me.com",
    emailVerified: true,
  },
  {
    username: "Manja",
    email: "helmut.empl@gmail.com",
    emailVerified: true,
  },
]

const bookings = [{}, {}, {}]

const seed = async () => {
  const t0 = performance.now()
  console.log("DB Seed: Started ...")

  const deleteObjects = true

  if (deleteObjects) {
    console.log("DB Seed: reset db, delete all data objects.")
    // await prisma.booking.deleteMany()
    await prisma.slot.deleteMany()
    await prisma.course.deleteMany()
    await prisma.roleSet.deleteMany()
    await prisma.membership.deleteMany()
    await prisma.user.deleteMany()
    await prisma.instructor.deleteMany()
    await prisma.location.deleteMany()
    await prisma.organization.deleteMany()
  }

  const createObjects = false
  if (createObjects) {
    const passwordHash = await hash("thiswillbechanged")

    const dbUsers = await prisma.user.createManyAndReturn({
      data: users.map((user) => ({ ...user, passwordHash })),
    })

    const dbOrganization = await prisma.organization.create({
      data: {
        name: "Ganeshyoga.org",
      },
    })

    const dbInstructor1 = await prisma.instructor.create({
      data: {
        nickName: "Ganesh",
        longName: "Ganesh Puri (Sebastian Jung)",
        organizationId: dbOrganization.id,
      },
    })

    const dbInstructor2 = await prisma.instructor.create({
      data: {
        nickName: "Helmut",
        longName: "Helmut Empl",
        organizationId: dbOrganization.id,
      },
    })

    const dbLocation1 = await prisma.location.create({
      data: {
        shortName: "Schiegg-Ashram",
        address: "Schieggstraße 18, 81479 München",
        room: "Raum 01",
        organizationId: dbOrganization.id,
      },
    })

    const dbLocation2 = await prisma.location.create({
      data: {
        shortName: "Schiegg-Ashram-Garten",
        address: "Schieggstraße 18, 81479 München",
        room: "Raum 02: großer Garten hinter dem Haus",
        organizationId: dbOrganization.id,
      },
    })

    const memberships = dbUsers.map((user) => ({
      userId: user.id,
      organizationId: dbOrganization.id,
      isActive: true,
      roleSet: {
        create: { memberRole: true },
      },
    }))

    await prisma.membership.createManyAndReturn({
      data: memberships.map((membership) => ({ ...membership })),
    })

    await prisma.membership.update({
      where: { membershipId: { userId: dbUsers[0].id, organizationId: dbOrganization.id } },
      data: {
        roleSet: {
          create: { memberRole: true, adminRole: true, plannerRole: true },
        },
      },
    })

    await prisma.membership.update({
      where: { membershipId: { userId: dbUsers[1].id, organizationId: dbOrganization.id } },
      data: {
        roleSet: {
          create: { memberRole: true, adminRole: true, plannerRole: true },
        },
      },
    })

    const courses = [
      {
        title: "Hatha Yoga mit Vinyasa Elementen",
        content:
          "Abhängig von den Teilnehmern passen wir unsere offenen Yogastunden an und es wird je nach Kenntnisstand mehr erklärt und langsamer geübt oder intensiver geübt.",
        description: `Abhängig von den **Teilnehmern** passen wir unsere offenen Yogastunden an und es wird je nach Kenntnisstand mehr erklärt und langsamer geübt oder intensiver geübt. 
      
      Der grundsätzliche Ablauf ist jedoch immer gleich.
      
      - Zu Anfang der Stunde üben wir Pranayama,
      - gefolgt von Sonnengruß,
      - Asanas und
      - Endentspannung.
      
      Zwischen den Asanas entspannen wir uns kurz.`,
        status: "ACTIVE" as const,
      },
      {
        title: "Hatha Yoga plus (Meditation)",
        content:
          "Hatha Yoga plus ist für Anfänger und Fortgeschrittene geeignet. Durch die längere Übungszeit haben wir sogar mehr Zeit für ausführliche Erklärungen.",
        description: `Hatha Yoga plus ist für **Anfänger und Fortgeschrittene** geeignet. 
        
        Durch die längere Übungszeit haben wir sogar mehr Zeit für ausführliche Erklärungen. Die zusätzliche Zeit verbringen wir nicht mit noch mehr Asanas, sondern vor allem sitzend und hier zeigt sich auch der eigentliche Zweck der Yoga Asanas, denn dem geübten Körper ist es leichter möglich, sitzend tiefer in die Yogaerlebnisse einzutauchen.
        
        #### Ablauf
        
        - Wir beginnen mit einer halbstündigen Mantrapraxis.
        - Der Endentspannung schließt sich wieder eine längere Phase des Sitzens an, in der wir meditieren und singen.
        
        Wir erwarten für die Teilnahme am **Hatha Yoga plus** keine besondere Beweglichkeit oder Erfahrung mit Yoga Übungen.
        
        >Der Wunsch nach echter Transzendez und die Bemühung darum reichen aus.`,
        status: "ACTIVE" as const,
        // deadline: new Date().toISOString().split("T")[0],
        // bounty: 399,
      },
      {
        title: "Yoga WE mit Ganga Puri",
        content: "Ganga Puri ist der Lead Trainer des Sri Santosh Puri Ashrams in Haridwar yoganga.org/.",
        description: `Ganga Puri ist der Lead Trainer des Sri Santosh Puri Ashrams in Haridwar https://yoganga.org/.`,
        status: "ACTIVE" as const,
      },
      {
        title: "Yogalehrer Ausbildung",
        content:
          "Authentische Yogaerfahrung mit Hatha und Vinyasa Elementen, Meditations- und Kirtanpraxis und vollwertiger vegetarischer Ernährung. Yogalehrer Ausbildung in familiärer Atmosphäre. Geleitet von Ganesh mit 35 Jahren Yogaerfahrung umfasst die Ausbildung Hatha- und Vinyasayoga Asanas für Kraft, Flexibilität und Harmonie, sowie fundierten Anatomieunterricht. Täglich werden Meditation und Mantras praktiziert, ergänzt durch Kirtan zur Herzöffnung. Eine vollwertige, vegetarische Ernährung unterstützt die Transformation in der Jugendstilvilla des Ashrams.",
        description: `Authentische Yogaerfahrung mit Hatha und Vinyasa Elementen, Meditations- und Kirtanpraxis und vollwertiger vegetarischer Ernährung. Yogalehrer Ausbildung in familiärer Atmosphäre. Geleitet von Ganesh mit 35 Jahren Yogaerfahrung umfasst die Ausbildung Hatha- und Vinyasayoga Asanas für Kraft, Flexibilität und Harmonie, sowie fundierten Anatomieunterricht. Täglich werden Meditation und Mantras praktiziert, ergänzt durch Kirtan zur Herzöffnung. Eine vollwertige, vegetarische Ernährung unterstützt die Transformation in der Jugendstilvilla des Ashrams. Der Lehrplan beinhaltet umfassende Yogatheorie:
        
        24 Ausbildungstage, Sonntags ist Regenerationszeit
        70 Asanastunden
        46 Meditations-und Kirtanstunden
        30 Anatomiestunden
        30 Yoga-Theoriestunden
        24 Asana Workshopstunden
        Abschlussprüfungen
        Leckere, vollwertige und vegetarische Verpflegung
        26 Übernachtungen im 4-Bett Zimmer mit Duschen auf dem Gang`,
      },
    ]

    const dbCourses = await prisma.course.createManyAndReturn({
      data: courses.map((course) => ({
        ...course,
        userId: dbUsers[0].id,
        organizationId: dbOrganization.id,
      })),
    })

    const slots = [
      {
        occurDate: new Date(2027, 2, 21, 17, 30),
        endDate: new Date(2027, 2, 21, 18, 45),
        content: "",
        lengthInMinutes: 75,
        totalCapacity: 8,
        totalBooked: 0,
        userId: dbUsers[1].id,
        courseId: dbCourses[0].id,
      },
      {
        occurDate: new Date(2027, 2, 23, 18, 30),
        endDate: new Date(2027, 2, 23, 19, 50),
        content: "Bei geeignetem Wetter im Garten",
        lengthInMinutes: 80,
        totalCapacity: 10,
        totalBooked: 0,
        instructorId: dbInstructor1.id,
        locationId: dbLocation1.id,
        userId: dbUsers[1].id,
        courseId: dbCourses[0].id,
      },
      {
        occurDate: new Date(2027, 2, 7, 19, 30),
        endDate: new Date(2027, 2, 7, 20, 55),
        content: "Mika freut sich auf Euch!",
        lengthInMinutes: 85,
        totalCapacity: 12,
        totalBooked: 0,
        instructorId: dbInstructor1.id,
        locationId: dbLocation2.id,
        userId: dbUsers[1].id,
        courseId: dbCourses[1].id,
      },
      {
        occurDate: new Date(2027, 3, 31, 20, 30),
        endDate: new Date(2027, 3, 31, 22, 0),
        content: "Decke mitbringen",
        lengthInMinutes: 90,
        totalCapacity: 14,
        totalBooked: 0,
        instructorId: dbInstructor2.id,
        locationId: dbLocation1.id,
        userId: dbUsers[1].id,
        courseId: dbCourses[1].id,
      },
    ]

    const dbSlots = await prisma.slot.createManyAndReturn({
      data: slots.map((slot) => ({
        ...slot,
      })),
    })
    /*
    await prisma.booking.createManyAndReturn({
      data: bookings.map((booking) => ({
        ...booking,
        organizationId: dbOrganization.id,
        slotId: dbSlots[0].id,
        userId: dbUsers[1].id,
      })),
    })
    */
  }

  const t1 = performance.now()
  console.log(`DB Seed: Finished (${t1 - t0}ms)`)
}

seed()
