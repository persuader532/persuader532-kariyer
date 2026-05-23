export type CandidateStatus = 'new' | 'testing' | 'analyzing' | 'ready';

export interface CandidateProfile {
  id: string;
  name: string;
  email: string;
  status: CandidateStatus;
  avatar?: string;
  
  // AI Analyzed from LinkedIn/Social
  socialAnalysis?: {
    summary: string;
    traits: string[];
    communicationStyle: string;
    interests: string[];
  };

  // Test Results
  tests?: {
    iqScore?: number;
    characterProfile?: string; // e.g. INTJ
    psychologicalTraits?: string[];
    expertiseScore?: number;
  };

  // Portfolio & Tools (AI Extracted)
  skills?: {
    software: Array<{ name: string; score: number }>;
    strengths: string[];
    weaknesses: string[];
  };

  // Preferences
  preferences?: {
    disciplines: string[];
    workStyles: string[]; // Freelance, Full-time, Project-based, Intern
    comfortZones: string[];
    ideals: string[];
    expectations: string[];
    eventParticipation: boolean;
  };
}

export interface FirmProfile {
  id: string;
  name: string;
  description: string;
  logo?: string;
  
  culture: {
    workStyle: string;
    intolerances: string[];
    teamStructure: string;
    values: string[];
  };
  
  lookingFor: {
    disciplines: string[];
    software: string[];
    workStyles: string[];
  };
}

export interface MatchScore {
  firmId: string;
  candidateId: string;
  overallFit: number; // 0-100
  cultureFit: number;
  skillFit: number;
  psychologicalFit: number;
  insights: string[]; // AI generated reasons for the match
}

export interface Project {
  id: string;
  title: string;
  architectName: string;
  avatar: string;
  image: string;
  scale: string; // Small, Medium, Large, Masterplan
  discipline: string; // Residential, Commercial, Landscape, etc.
  software: string[];
  sustainabilityScore: number; // 0-100
  level: string; // Student, Junior, Senior, Professional
  likes: number;
  featured?: boolean;
}
