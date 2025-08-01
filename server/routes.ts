import type { Express } from "express";
import { createServer, type Server } from "http";
import path from "path";
import fs from "fs";

export async function registerRoutes(app: Express): Promise<Server> {
  // Resume download endpoint
  app.get("/api/resume/download", (req, res) => {
    try {
      // In a real application, you would serve the actual resume file
      // For now, we'll create a simple text response indicating the resume would be downloaded
      const resumeContent = `
AYUSHI JIGNESHKUMAR MODI
Dallas, TX | +1(682)-240-5090 | ayushimodi818@gmail.com | linkedin.com/in/modi-ayushi

EDUCATION
Master of Computer Science - The University of Texas at Arlington (Aug 2024 – May 2026)
CGPA: 3.67/4.00

Bachelor of Engineering in Computer Engineering - Gujarat Technological University (Aug 2020 – May 2024)
CGPA: 3.9/4.00

WORK EXPERIENCE
Software Engineer Intern - SPECTRICS SOLUTIONS (Nov 2023 – Jun 2024)
• Worked on the server-side backend of a travel and accommodation system using Java, Spring Boot, and Gradle
• Implemented a modular Search API leveraging the Strategy Pattern and Dijkstra's Algorithm
• Unit tested components with JUnit; improved traffic by 15%

Software Engineering Intern - WEBNYS TECHNOLOGIES (Aug 2023 – Oct 2023)
• Developed an AI assistant offering personalized recommendations using NER and Logistic Regression
• Built scalable backend APIs with Flask/Django and integrated spaCy and Scikit-learn
• Deployed the application using Docker and GitHub Actions, achieving 15% increase in user engagement

PROJECTS
Data Pipeline Development
• Engineered robust data pipeline to ingest and process complex datasets into MySQL using AWS Lambda, S3, and IAM
• Designed and implemented Microservice architecture with RESTful APIs using Spring Boot

Scalable Image Detection System
• Designed low-latency image detection platform using Python and Raspberry Pi
• Architected asynchronous, fault-tolerant data pipelines using AWS SQS, Lambda, S3, DynamoDB

Netflix Ratings Analysis Using Apache Spark
• Designed and executed large-scale data analytics pipeline on EXPANSE SDSC using Apache Spark
• Processed millions of Netflix ratings and metadata from CSV/JSON files

TECHNICAL SKILLS
Programming Languages: Java, Python, JavaScript, C++, C
Cloud Platforms: Microsoft Azure, AWS (Lambda, S3, EC2, IAM)
AI/ML & Data Analytics: Azure AI, OpenAI APIs, Scikit-learn, spaCy, NumPy, Pandas
Distributed Systems & Infrastructure: Microservices, REST APIs, Serverless Architectures, Docker, Kubernetes, Terraform
Development Methodologies: Agile/Scrum, SDLC, CI/CD, Test-Driven Development (TDD)
Monitoring & DevOps: GitHub Actions (CI/CD), Prometheus, Grafana, Git
      `;

      res.setHeader('Content-Type', 'text/plain');
      res.setHeader('Content-Disposition', 'attachment; filename="Ayushi_Modi_Resume.txt"');
      res.send(resumeContent);
    } catch (error) {
      console.error('Error serving resume:', error);
      res.status(500).json({ message: 'Error downloading resume' });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
