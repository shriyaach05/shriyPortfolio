import type { Project } from "../types";

export const projects: Project[] = [
  {
    title: "WnM (Weather & Movies)",
    description:
      "A two-in-one web app built on live API data. Get current weather with hourly and 7-day forecasts for any city, save favourite locations for quick access, and search movies to see posters, cast, plot and runtime.",
    tech: ["HTML", "CSS", "JavaScript", "OpenWeatherMap API", "OMDb API"],
    githubUrl: "https://github.com/shriyaach05/wnm-web",
    liveUrl: "https://wnm-web.netlify.app/",
  },

  {
    title: "Daybook",
    description:
      "A React app that combines a task manager and a notes app. Add, edit and complete tasks with due dates and filters, and write notes with categories, search and creation dates. Includes light and dark mode, and data is saved in the browser with Local Storage.",
    tech: ["React", "JavaScript", "Vite", "CSS", "Local Storage"],
    githubUrl: "https://github.com/shriyaach05/daybook",
    liveUrl: "https://daybook-mu-vert.vercel.app/",
  },
];