import { Injectable, ForbiddenException } from '@nestjs/common';
import { DatabaseService } from '@/database/database.service';
import { UserRole, CourseLevel, CourseType } from '@prisma/client';
import * as bcrypt from 'bcrypt';

@Injectable()
export class SeedService {
  constructor(private readonly databaseService: DatabaseService) {}

  async seedDatabase(password: string | undefined): Promise<{
    success: boolean;
    message: string;
    data: {
      usersCreated: number;
      coursesCreated: number;
      likesCreated: number;
    };
  }> {
    // Validate the seed password
    if (!password || password !== 'QAcart@2026!') {
      throw new ForbiddenException('Invalid seed password');
    }

    // Clear existing data
    await this.databaseService.courseLike.deleteMany();
    await this.databaseService.course.deleteMany();
    await this.databaseService.user.deleteMany();

    // Hash password for all users
    const hashedPassword = await bcrypt.hash('SuperSecret#1', 10);

    // Create test users
    const users = await Promise.all([
      this.databaseService.user.create({
        data: {
          fullName: 'Regular User',
          email: 'user@example.com',
          passwordHash: hashedPassword,
          role: UserRole.USER,
        },
      }),
      this.databaseService.user.create({
        data: {
          fullName: 'Courses Administrator',
          email: 'courses@example.com',
          passwordHash: hashedPassword,
          role: UserRole.COURSES_ADMIN,
        },
      }),
      this.databaseService.user.create({
        data: {
          fullName: 'System Administrator',
          email: 'admin@example.com',
          passwordHash: hashedPassword,
          role: UserRole.ADMIN,
        },
      }),
    ]);

    // Create 30 diverse courses
    const coursesData = [
      // Manual Testing Courses - Beginner
      {
        name: 'Introduction to Software Testing',
        level: CourseLevel.BEGINNER,
        type: CourseType.MANUAL,
        price: 99.99,
        description: 'Learn the fundamentals of software testing, including test planning, test case design, and basic testing techniques.',
      },
      {
        name: 'Manual Testing Basics',
        level: CourseLevel.BEGINNER,
        type: CourseType.MANUAL,
        price: 89.99,
        description: 'Master the essentials of manual testing with hands-on exercises and real-world examples.',
      },
      {
        name: 'Test Case Design Fundamentals',
        level: CourseLevel.BEGINNER,
        type: CourseType.MANUAL,
        price: 79.99,
        description: 'Learn how to write effective test cases using boundary value analysis, equivalence partitioning, and more.',
      },
      {
        name: 'Bug Reporting and Management',
        level: CourseLevel.BEGINNER,
        type: CourseType.MANUAL,
        price: 69.99,
        description: 'Understand how to identify, document, and manage software defects effectively.',
      },
      {
        name: 'Quality Assurance Principles',
        level: CourseLevel.BEGINNER,
        type: CourseType.MANUAL,
        price: 109.99,
        description: 'Explore quality assurance methodologies and best practices for software development.',
      },

      // Manual Testing Courses - Intermediate
      {
        name: 'Advanced Manual Testing Techniques',
        level: CourseLevel.INTERMEDIATE,
        type: CourseType.MANUAL,
        price: 149.99,
        description: 'Dive deeper into manual testing with exploratory testing, session-based testing, and advanced techniques.',
      },
      {
        name: 'API Testing with Postman',
        level: CourseLevel.INTERMEDIATE,
        type: CourseType.MANUAL,
        price: 159.99,
        description: 'Learn comprehensive API testing using Postman, including authentication, data validation, and automation.',
      },
      {
        name: 'Database Testing Essentials',
        level: CourseLevel.INTERMEDIATE,
        type: CourseType.MANUAL,
        price: 139.99,
        description: 'Master database testing techniques including SQL queries, data integrity, and performance validation.',
      },
      {
        name: 'Mobile Application Testing',
        level: CourseLevel.INTERMEDIATE,
        type: CourseType.MANUAL,
        price: 169.99,
        description: 'Comprehensive guide to testing mobile applications across different platforms and devices.',
      },
      {
        name: 'Web Application Security Testing',
        level: CourseLevel.INTERMEDIATE,
        type: CourseType.MANUAL,
        price: 179.99,
        description: 'Learn to identify and test for common web application security vulnerabilities.',
      },

      // Manual Testing Courses - Advanced
      {
        name: 'Performance Testing Strategies',
        level: CourseLevel.ADVANCED,
        type: CourseType.MANUAL,
        price: 199.99,
        description: 'Advanced performance testing methodologies including load, stress, and volume testing.',
      },
      {
        name: 'Test Management and Leadership',
        level: CourseLevel.ADVANCED,
        type: CourseType.MANUAL,
        price: 229.99,
        description: 'Develop skills in test planning, team management, and quality leadership.',
      },
      {
        name: 'Accessibility Testing Mastery',
        level: CourseLevel.ADVANCED,
        type: CourseType.MANUAL,
        price: 189.99,
        description: 'Comprehensive accessibility testing including WCAG guidelines and assistive technologies.',
      },
      {
        name: 'Usability Testing Expert',
        level: CourseLevel.ADVANCED,
        type: CourseType.MANUAL,
        price: 209.99,
        description: 'Master user experience testing, user journey analysis, and usability evaluation techniques.',
      },

      // Automation Testing Courses - Beginner
      {
        name: 'Test Automation Fundamentals',
        level: CourseLevel.BEGINNER,
        type: CourseType.AUTOMATION,
        price: 119.99,
        description: 'Introduction to test automation concepts, tools, and basic scripting techniques.',
      },
      {
        name: 'Selenium WebDriver Basics',
        level: CourseLevel.BEGINNER,
        type: CourseType.AUTOMATION,
        price: 129.99,
        description: 'Get started with Selenium WebDriver for web application automation testing.',
      },
      {
        name: 'Python for Test Automation',
        level: CourseLevel.BEGINNER,
        type: CourseType.AUTOMATION,
        price: 109.99,
        description: 'Learn Python programming specifically for test automation with practical examples.',
      },
      {
        name: 'JavaScript Testing Fundamentals',
        level: CourseLevel.BEGINNER,
        type: CourseType.AUTOMATION,
        price: 99.99,
        description: 'Introduction to JavaScript testing frameworks and basic automation concepts.',
      },
      {
        name: 'Test Automation Planning',
        level: CourseLevel.BEGINNER,
        type: CourseType.AUTOMATION,
        price: 89.99,
        description: 'Learn how to plan and design effective test automation strategies.',
      },

      // Automation Testing Courses - Intermediate
      {
        name: 'Advanced Selenium Techniques',
        level: CourseLevel.INTERMEDIATE,
        type: CourseType.AUTOMATION,
        price: 179.99,
        description: 'Master advanced Selenium features including Page Object Model, explicit waits, and cross-browser testing.',
      },
      {
        name: 'Cypress End-to-End Testing',
        level: CourseLevel.INTERMEDIATE,
        type: CourseType.AUTOMATION,
        price: 169.99,
        description: 'Comprehensive Cypress framework for modern web application testing.',
      },
      {
        name: 'API Test Automation',
        level: CourseLevel.INTERMEDIATE,
        type: CourseType.AUTOMATION,
        price: 159.99,
        description: 'Automate API testing using REST Assured, Newman, and other powerful tools.',
      },
      {
        name: 'Mobile Test Automation',
        level: CourseLevel.INTERMEDIATE,
        type: CourseType.AUTOMATION,
        price: 189.99,
        description: 'Automate mobile application testing using Appium and cloud testing platforms.',
      },
      {
        name: 'CI/CD for Test Automation',
        level: CourseLevel.INTERMEDIATE,
        type: CourseType.AUTOMATION,
        price: 149.99,
        description: 'Integrate test automation into CI/CD pipelines using Jenkins, GitHub Actions, and more.',
      },

      // Automation Testing Courses - Advanced
      {
        name: 'Test Framework Architecture',
        level: CourseLevel.ADVANCED,
        type: CourseType.AUTOMATION,
        price: 249.99,
        description: 'Design and build robust, scalable test automation frameworks from scratch.',
      },
      {
        name: 'AI-Powered Test Automation',
        level: CourseLevel.ADVANCED,
        type: CourseType.AUTOMATION,
        price: 279.99,
        description: 'Leverage artificial intelligence and machine learning for intelligent test automation.',
      },
      {
        name: 'Performance Test Automation',
        level: CourseLevel.ADVANCED,
        type: CourseType.AUTOMATION,
        price: 219.99,
        description: 'Automate performance testing using JMeter, K6, and cloud-based solutions.',
      },
      {
        name: 'Test Automation at Scale',
        level: CourseLevel.ADVANCED,
        type: CourseType.AUTOMATION,
        price: 259.99,
        description: 'Enterprise-level test automation strategies for large-scale applications.',
      },
      {
        name: 'Advanced Testing Tools Mastery',
        level: CourseLevel.ADVANCED,
        type: CourseType.AUTOMATION,
        price: 239.99,
        description: 'Master cutting-edge testing tools including Playwright, TestCafe, and Puppeteer.',
      },

      // Mixed Level Courses
      {
        name: 'Agile Testing Methodology',
        level: CourseLevel.INTERMEDIATE,
        type: CourseType.MANUAL,
        price: 134.99,
        description: 'Learn testing practices in Agile environments including sprint testing and continuous testing.',
      },
      {
        name: 'DevOps Testing Integration',
        level: CourseLevel.ADVANCED,
        type: CourseType.AUTOMATION,
        price: 199.99,
        description: 'Integrate testing practices into DevOps workflows for continuous delivery.',
      },
    ];

    const courses = [];
    for (const courseData of coursesData) {
      const course = await this.databaseService.course.create({
        data: courseData,
      });
      courses.push(course);
    }

    // Create some sample course likes
    const regularUser = users[0];
    const coursesAdmin = users[1];

    // Regular user likes some courses
    const regularUserLikes = [
      courses[0], courses[2], courses[5], courses[10], courses[15], courses[20]
    ];

    // Courses admin likes different courses
    const coursesAdminLikes = [
      courses[1], courses[3], courses[7], courses[12], courses[18], courses[25]
    ];

    const likes = [];

    for (const course of regularUserLikes) {
      const like = await this.databaseService.courseLike.create({
        data: {
          userId: regularUser.id,
          courseId: course.id,
        },
      });
      likes.push(like);
    }

    for (const course of coursesAdminLikes) {
      const like = await this.databaseService.courseLike.create({
        data: {
          userId: coursesAdmin.id,
          courseId: course.id,
        },
      });
      likes.push(like);
    }

    return {
      success: true,
      message: 'Database seeded successfully',
      data: {
        usersCreated: users.length,
        coursesCreated: courses.length,
        likesCreated: likes.length,
      },
    };
  }
}
