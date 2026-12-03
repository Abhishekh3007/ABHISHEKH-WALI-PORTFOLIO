export const PROJECT_STORIES: Record<
  string,
  {
    name: string;
    category: string;
    headline: string;
    summary: string;
    flow: [string, string, string];
    flowNotes: [string, string, string];
  }
> = {
  codeclarity: {
    name: "CodeClarity",
    category: "Developer tooling",
    headline: "A second perspective on every pull request",
    summary:
      "Repository analysis and automated code reviews, connected to GitHub through OAuth and built with OpenAI and Claude APIs.",
    flow: ["Repository", "Analysis", "Review"],
    flowNotes: ["GitHub OAuth", "OpenAI + Claude", "Pull requests"],
  },
  smartdine: {
    name: "SmartDine",
    category: "Full-stack application",
    headline: "From the table to the kitchen, connected",
    summary:
      "A QR-based digital menu and ordering platform that connects restaurant guests with real-time menu updates and management tools.",
    flow: ["Scan", "Explore", "Order"],
    flowNotes: ["QR code", "Digital menu", "Restaurant dashboard"],
  },
  "seed-germination-yolo": {
    name: "Seed Germination",
    category: "Computer vision research",
    headline: "A closer look at how things grow",
    summary:
      "Using YOLO object detection to identify seed germination and automate quality grading for agricultural research.",
    flow: ["Observe", "Detect", "Grade"],
    flowNotes: ["Seed imagery", "YOLO", "Germination quality"],
  },
};
