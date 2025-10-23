import { PrismaClient } from "@prisma/client";
import * as bcrypt from 'bcryptjs';
import { v4 as uuidv4 } from "uuid";

const prisma = new PrismaClient();

async function main() {
  // Use a new UUID for each user
  const user1UUID = uuidv4();
  const user2UUID = uuidv4();
  const user3UUID = uuidv4();
  const user4UUID = uuidv4();

  const salt = await bcrypt.genSalt(10);
  const hash = await bcrypt.hash("Dev@1234", salt);

  const user1 = await prisma.user.upsert({
    where: { id: user1UUID },
    update: {},
    create: {
      firstName: "AA",
      middleName: "BB",
      lastName: "CC",
      email: "dev1@gmail.com",
      password: hash,
      mobilePhone: "+923333333333",
      whatsapp: "+923333333333",
      role: "USER",
      socialAccounts: true,
      profile: {
        create: {
          bio: "Hello, I am AA BB",
          avatar: "https://cdn-icons-png.flaticon.com/512/2961/2961321.png",
          cover:
            "https://img3.stockfresh.com/files/a/andreypopov/m/79/8372704_stock-photo-female-hands-typing-on-laptop-keypad.jpg",
        },
      },
    },
  });

  const user2 = await prisma.user.upsert({
    where: { id: user2UUID },
    update: {},
    create: {
      firstName: "DD",
      middleName: "EE",
      lastName: "FF",
      email: "dev2@gmail.com",
      password: hash,
      mobilePhone: "+923333333333",
      whatsapp: "+923333333333",
      role: "USER",
      profile: {
        create: {
          bio: "Hello, I am DD EE",
          avatar: "https://cdn-icons-png.flaticon.com/512/2961/2961321.png",
          cover:
            "https://img3.stockfresh.com/files/a/andreypopov/m/79/8372704_stock-photo-female-hands-typing-on-laptop-keypad.jpg",
        },
      },
    },
  });

  const user3 = await prisma.user.upsert({
    where: { id: user3UUID },
    update: {},
    create: {
      firstName: "GG",
      middleName: "HH",
      lastName: "II",
      email: "dev3@gmail.com",
      password: hash,
      mobilePhone: "+923333333333",
      whatsapp: "+923333333333",
      role: "USER",
      profile: {
        create: {
          bio: "Hello, I am GG II",
          avatar: "https://cdn-icons-png.flaticon.com/512/2961/2961321.png",
          cover:
            "https://img3.stockfresh.com/files/a/andreypopov/m/79/8372704_stock-photo-female-hands-typing-on-laptop-keypad.jpg",
        },
      },
    },
  });

  const user4 = await prisma.user.upsert({
    where: { id: user4UUID },
    update: {},
    create: {
      firstName: "JJ",
      middleName: "KK",
      lastName: "LL",
      email: "dev4@gmail.com",
      password: hash,
      mobilePhone: "+923333333333",
      whatsapp: "+923333333333",
      role: "USER",
      socialAccounts: true,
      profile: {
        create: {
          bio: "Hello, I am JJ KK",
          avatar: "https://cdn-icons-png.flaticon.com/512/2961/2961321.png",
          cover:
            "https://img3.stockfresh.com/files/a/andreypopov/m/79/8372704_stock-photo-female-hands-typing-on-laptop-keypad.jpg",
        },
      },
    },
  });
  // const job1 = await prisma.job.upsert({
  //   where: { id: newUUID },
  //   update: {},
  //   create: {
  //     title: "Software Engineer",
  //     company: "Example Company 1",
  //     description: "This is a software engineer job description.",
  //     location: "New York",
  //     experience: "E2_E3",
  //     languages: "Spanish",
  //     skills: ["Node.js", "React", "Django"],
  //     jobType: "FULLTIME",
  //     workPlaceType: "REMOTE",
  //     currency: "USD",
  //     amount: 100000,
  //     validity: new Date("2023-12-31"),
  //   },
  // });

  // const job2 = await prisma.job.upsert({
  //   where: { id: newUUID },
  //   update: {},
  //   create: {
  //     title: "Data Analyst",
  //     company: "Example Company 2",
  //     description: "This is a data analyst job description.",
  //     location: "San Francisco",
  //     experience: "E1_E2",
  //     languages: "English",
  //     skills: ["Data Analysis", "Data Visualization"],
  //     jobType: "FULLTIME",
  //     workPlaceType: "ONSITE",
  //     currency: "USD",
  //     amount: 80000,
  //     validity: new Date("2023-12-31"),
  //   },
  // });

  // const job3 = await prisma.job.upsert({
  //   where: { id: newUUID },
  //   update: {},
  //   create: {
  //     title: "UI/UX Designer",
  //     company: "Example Company 3",
  //     description: "This is a UI/UX designer job description.",
  //     location: "Los Angeles",
  //     experience: "E0_E1",
  //     languages: "English",
  //     skills: ["UI Design", "UX Design"],
  //     jobType: "FULLTIME",
  //     workPlaceType: "HYBRID",
  //     currency: "USD",
  //     amount: 90000,
  //     validity: new Date("2023-12-31"),
  //   },
  // });

  // const appliedJob1 = await prisma.appliedJob.upsert({
  //   where: { id: newUUID },
  //   update: {},
  //   create: {
  //     firstName: "John",
  //     lastName: "Doe",
  //     email: "john@example.com",
  //     mobilePhone: "123-456-7890",
  //     resume: "john_resume.pdf",
  //     User: {
  //       connect: { id: user1.id },
  //     },
  //     Job: {
  //       connect: { id: job1.id },
  //     },
  //   },
  // });

  // const appliedJob2 = await prisma.appliedJob.upsert({
  //   where: { id: newUUID },
  //   update: {},
  //   create: {
  //     firstName: "Alice",
  //     lastName: "Smith",
  //     email: "alice@example.com",
  //     mobilePhone: "987-654-3210",
  //     resume: "alice_resume.pdf",
  //     User: {
  //       connect: { id: user2.id },
  //     },
  //     Job: {
  //       connect: { id: job2.id },
  //     },
  //   },
  // });

  // const appliedJob3 = await prisma.appliedJob.upsert({
  //   where: { id: newUUID },
  //   update: {},
  //   create: {
  //     firstName: "Dev",
  //     lastName: "user",
  //     email: "devuser@example.com",
  //     mobilePhone: "987-654-3210",
  //     resume: "dev_resume.pdf",
  //     User: {
  //       connect: { id: user3.id },
  //     },
  //     Job: {
  //       connect: { id: job3.id },
  //     },
  //   },
  // });

  // const appliedJob4 = await prisma.appliedJob.upsert({
  //   where: { id: newUUID },
  //   update: {},
  //   create: {
  //     firstName: "Dev",
  //     lastName: "user",
  //     email: "devuser1@example.com",
  //     mobilePhone: "987-654-3210",
  //     resume: "devuser_resume.pdf",
  //     User: {
  //       connect: { id: user3.id },
  //     },
  //     Job: {
  //       connect: { id: job3.id },
  //     },
  //   },
  // });
  console.log("Seed data created");
}

main()
  .catch((error) => {
    console.log(error.message);
    console.error(error);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
