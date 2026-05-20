import { Project } from '@/types';

export const projects: Project[] = [
    {
        id: '1',
        title: 'PEERS',
        description: 'Project and Employee management: tracking projects and  employee tasks',
        longDescription: 'A practice project built using MEVN stack, as a copy of Asana. This was used as the propreitary application by the startup for tracking the employee data, project data, leave tracking, task tracking, communication between employees, and group chats for each project.',
        year: 2019,
        category: 'FullStack',
        tags: ['VueJS', 'Node', 'Socket.io'],
        isHighlighted: false,
        liveUrl: '',
        githubUrl: ''
    },
    {
        id:'2',
        title:'Food Delivery App',
        description: 'Full-stack food delivery platform with restaurant, admin, and delivery management features built using the MEAN stack.',
        longDescription: 'Developed a full-stack food delivery platform similar to Swiggy/Zomato using the MEAN stack. Built frontend and backend modules for restaurant management, order handling, promotions, admin controls, and delivery partner management. Designed and exposed REST APIs for Android and iOS applications with role-based access and scalable backend architecture.',
        year:2020,
        category:'FullStack',
        tags:['Angular','NodeJS', 'MongoDB', 'rxJs','REST API', 'GoogleMaps', 'API Integration', 'Express.JS','Role based access control'],
        isHighlighted:true,
        liveUrl:'',
        githubUrl:''
    },
    {
        id: '3',
        title: 'EBook Reading Platform',
        description: 'Digital ebook platform with subscription management, content administration, and backend API support for Android and iOS applications.',
        longDescription: 'This project is a digital ebook reading platform designed to provide users with access to ebooks through free, rental, and paid subscription models. The application supported multiple user roles including Admins and End Users, with mobile applications available for both Android and iOS platforms. I primarily worked on backend development and API integration, building scalable REST APIs that powered the mobile applications. In addition, I developed the admin dashboard used for managing users, ebooks, subscriptions, and platform analytics. The admin panel included complete user management functionality, allowing administrators to add, update, and monitor user accounts. The ebook management system enabled admins to upload and manage ebooks, including details such as author information, cover images, ebook files, pricing models, and availability types such as free access, rentals, or purchases. The platform also provided management modules for genres, subscription plans, authors, and publications, making it easier to organize and maintain the digital library. A centralized analytics dashboard displayed important platform statistics including total user registrations, free-tier users, and subscription counts for each available plan. Additionally, I implemented an email communication module that allowed administrators to send emails to all users, selected users, or only subscribed users for notifications, promotions, and updates. The project involved backend architecture design, secure API development, content management workflows, subscription-based access control, and admin analytics features to support a scalable ebook ecosystem.',
        year: 2020,
        category: 'FullStack',
        tags: [
            'Node.js',
            'Express.js',
            'MongoDB',
            'REST API',
            'Admin Dashboard',
            'Subscription Management',
            'Email Integration',
            'Backend Development',
            'Mobile API Support'
        ],
        isHighlighted: true,
        liveUrl: '',
        githubUrl: ''
    },
    {
        id: '4',
        title: 'Banking Operations Platform',
        description: 'Enterprise banking platform with ADA-compliant reusable UI component library developed using Angular.',
        longDescription: 'This project was an enterprise-level banking operations platform developed for internal banking agents to manage and access customer-related financial operations, including wire transaction workflows and other banking services. Due to client confidentiality and proprietary policies, specific business functionalities and implementation details cannot be disclosed. I worked as an Angular Developer on the frontend application, contributing to the development and maintenance of secure, scalable, and highly reusable UI modules. A significant part of my contribution involved designing and developing a custom shared component library that was used consistently across multiple modules of the application. The shared library included reusable and configurable UI components such as dropdowns, buttons, select inputs, chips, data tables, form controls, popups, notifications, modal dialogs, and various input components. These components were built with a focus on maintainability, scalability, and consistent design standards across the platform. An important aspect of the project was ensuring ADA (Americans with Disabilities Act) compliance and accessibility support throughout the application. The reusable components were developed with accessibility best practices including keyboard navigation support, screen-reader compatibility, focus management, semantic HTML structures, and accessible interaction patterns. The project required close collaboration with frontend teams, UI/UX designers, and enterprise development standards to ensure performance, usability, and accessibility within a large-scale banking ecosystem.',
        year: 2024,
        category: 'Angular',
        tags: [
            'Angular',
            'TypeScript',
            'Reusable Component Library',
            'ADA Compliance',
            'Accessibility',
            'Enterprise Application',
            'Frontend Development',
            'UI Components',
            'SCSS'
        ],
        isHighlighted: true,
        liveUrl: '',
        githubUrl: ''
    },
    {
        id: '5',
        title: 'Logistics Management Platform',
        description: 'Enterprise logistics dashboard application for managing booking and customer data with advanced filtering, sorting, and custom reusable UI components.',
        longDescription: 'This project is an enterprise logistics management platform developed for handling large-scale booking and customer data operations. The application provides users with interactive dashboards and data management tools to efficiently analyze and manage logistics-related information. I worked as an Angular Developer on the frontend application, focusing on building scalable and reusable UI components, advanced table management features, and high-performance data handling for large datasets. One of the core modules of the application was the bookings dashboard, where users could view booking-related information through a highly customizable data table. Users were able to create, edit, and manage bookmarks, which acted as predefined filter configurations for frequently used search criteria such as destination, origin, geographical trade, booking name, commodity type, trade quantity, vessel type, and several other logistics-related parameters. The application also included a dedicated filter panel that allowed users to dynamically apply multiple filters to the booking data. Another major module was the customers dashboard, which displayed customer-related records in a similar tabular structure with advanced filtering and sorting capabilities. Both dashboards handled datasets containing approximately 500,000 records, requiring optimized frontend performance and efficient data rendering techniques. Features such as pagination, configurable rows-per-page selection, column-based sorting, and reusable filtering mechanisms were implemented to improve usability and performance. A significant part of my contribution involved building and maintaining a custom component library using PrimeNG as the foundation. The reusable components included modal popups, filter panels, advanced data tables, tree select components, search inputs, date inputs, and other form controls. These components were designed to ensure consistency, scalability, and maintainability across the application. The project required developing performant enterprise-grade frontend architecture, reusable UI systems, and complex data interaction workflows for large-scale logistics operations.',
        year: 2025,
        category: 'Angular',
        tags: [
            'Angular',
            'TypeScript',
            'PrimeNG',
            'Enterprise Dashboard',
            'Reusable Components',
            'Data Tables',
            'Frontend Development',
            'Performance Optimization',
            'Pagination',
            'Filtering',
            'Sorting',
            'SCSS'
        ],
        isHighlighted: true,
        liveUrl: '',
        githubUrl: ''
    }
]