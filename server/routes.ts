import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // Contact Form
  app.post(api.messages.create.path, async (req, res) => {
    try {
      const input = api.messages.create.input.parse(req.body);
      const message = await storage.createMessage(input);
      res.status(201).json(message);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  // Projects
  app.get(api.projects.list.path, async (req, res) => {
    const projects = await storage.getProjects();
    res.json(projects);
  });

  // Skills
  app.get(api.skills.list.path, async (req, res) => {
    const skills = await storage.getSkills();
    res.json(skills);
  });

  // Seed Data function
  await seedDatabase();

  return httpServer;
}

async function seedDatabase() {
  const existingProjects = await storage.getProjects();
  if (existingProjects.length === 0) {
    await storage.createProject({
      title: "Driver Fatigue Detection System",
      description: "AI system using computer vision to detect drowsy drivers and alert them in real time.",
      techStack: ["Python", "OpenCV", "Machine Learning"],
      category: "AI/ML",
      link: "#"
    });
    await storage.createProject({
      title: "Personal Portfolio Website",
      description: "Full stack React + Node portfolio with modern UI/UX.",
      techStack: ["React.js", "Node.js", "Express", "Tailwind CSS"],
      category: "Web Dev",
      link: "#"
    });
    await storage.createProject({
      title: "UI/UX Design Projects",
      description: "Mobile app designs created in Figma focusing on user-centric design.",
      techStack: ["Figma", "UI/UX"],
      category: "Design",
      link: "#"
    });
  }

  const existingSkills = await storage.getSkills();
  if (existingSkills.length === 0) {
    // Web
    await storage.createSkill({ name: "HTML/CSS/JS", category: "Web Development" });
    await storage.createSkill({ name: "React.js", category: "Web Development" });
    await storage.createSkill({ name: "Node.js & Express", category: "Web Development" });
    await storage.createSkill({ name: "MongoDB & MySQL", category: "Web Development" });
    
    // AI/ML & Languages
    await storage.createSkill({ name: "Python", category: "Languages" });
    await storage.createSkill({ name: "Machine Learning Basics", category: "AI/ML" });
    await storage.createSkill({ name: "OpenCV", category: "AI/ML" });
    
    // Design
    await storage.createSkill({ name: "UI/UX Design (Figma)", category: "Design" });
  }
}
