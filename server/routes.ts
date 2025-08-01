import type { Express } from "express";
import { createServer, type Server } from "http";
import path from "path";
import fs from "fs";

export async function registerRoutes(app: Express): Promise<Server> {
  // Resume download endpoint
  app.get("/api/resume/download", (req, res) => {
    try {
      const resumePath = path.resolve('./server/assets/resume.pdf');
      
      if (fs.existsSync(resumePath)) {
        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', 'attachment; filename="Ayushi_Jigneshkumar_Modi_Resume.pdf"');
        res.sendFile(resumePath);
      } else {
        console.error('Resume file not found at:', resumePath);
        res.status(404).json({ message: 'Resume file not found' });
      }
    } catch (error) {
      console.error('Error serving resume:', error);
      res.status(500).json({ message: 'Error downloading resume' });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
