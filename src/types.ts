export interface Skill {
  name: string;
  category: 'programming' | 'web' | 'database' | 'tools';
  proficiency: number; // 0 to 100
  experienceLevel: 'Proficient' | 'Intermediate' | 'Familiar';
  description: string;
  icon: string;
  tags: string[];
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  problemStatement: string;
  solution: string;
  technologies: string[];
  keyFeatures: string[];
  colorGradient: string;
  stats: { label: string; value: string }[];
  demoType: 'movie-ticket' | 'ipl-ticket' | 'assignment-submission';
}

export interface LearningGoal {
  id: string;
  title: string;
  category: string;
  status: 'In Progress' | 'Up Next' | 'Mastered';
  progress: number;
  description: string;
  milestones: { title: string; completed: boolean }[];
  keyTopics: string[];
}
