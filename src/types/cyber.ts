export type TeamType = 'RED' | 'BLUE';

export interface UserSkills {
  coding: number;
  networking: number;
  linux: number;
  threatDetection: number;
  webSecurity: number;
  incidentResponse: number;
}

export interface UserProfile {
  id: string;
  fullName: string;
  username: string;
  email: string;
  institution: string;
  course: string;
  year: string;
  skillLevel: 'Beginner' | 'Intermediate' | 'Advanced' | 'Elite';
  preferredLanguage: string;
  team: TeamType;
  level: number;
  xp: number;
  skillPoints: number;
  skills: UserSkills;
  challengesCompleted: number;
  battlesWon: number;
  battlesTotal: number;
  streakDays: number;
  lastActiveDate: string;
  badges: Badge[];
  titles: string[];
  currentTitle: string;
  careerReadinessScore: number;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlockedAt?: string;
  rarity: 'Common' | 'Rare' | 'Epic' | 'Legendary';
  category: 'Offensive' | 'Defensive' | 'General' | 'Career';
}

export interface Challenge {
  id: string;
  title: string;
  description: string;
  category: 'Web Security' | 'Network Security' | 'Log Analysis' | 'Threat Detection' | 'Secure Coding' | 'Cryptography' | 'Linux Security' | 'Incident Response';
  type: 'Coding' | 'MCQ' | 'Log Analysis' | 'Simulation' | 'PoC';
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
  teamAffiliation?: 'RED' | 'BLUE' | 'NEUTRAL';
  xpReward: number;
  timeLimitMinutes?: number;
  objective: string;
  targetEnvironment?: string;
  starterCode?: string;
  solutionTemplate?: string;
  testCases?: Array<{
    input: string;
    expectedOutput: string;
    description: string;
  }>;
  mcqOptions?: Array<{
    id: string;
    text: string;
    isCorrect: boolean;
  }>;
  simulatedLogs?: string[];
  hints: string[];
  explanation: string;
  completed?: boolean;
}

export interface SecurityAlert {
  id: string;
  timestamp: string;
  host: string;
  sourceIp: string;
  targetPort: number;
  severity: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
  threatType: string;
  anomalyScore: number;
  description: string;
  status: 'ACTIVE' | 'INVESTIGATING' | 'MITIGATED' | 'BLOCKED';
  rawLog: string;
}

export interface NetworkNode {
  id: string;
  name: string;
  type: 'Gateway' | 'Web Server' | 'Auth Service' | 'Database' | 'SOC Monitor';
  ip: string;
  health: number; // 0-100
  status: 'CLEAN' | 'PROBED' | 'COMPROMISED' | 'HARDENED';
  activeFirewall: boolean;
  vulnerabilityScore: number;
  connections: string[];
}

export interface BattleEvent {
  id: string;
  timestamp: string;
  initiator: 'RED' | 'BLUE' | 'AI_ATTACKER' | 'AI_DEFENDER';
  action: string;
  targetNodeId: string;
  success: boolean;
  xpDelta: number;
  details: string;
}

export interface DailyTask {
  id: string;
  title: string;
  category: string;
  xp: number;
  completed: boolean;
  challengeId: string;
}

export interface SkillTreeNode {
  id: string;
  name: string;
  branch: 'CORE' | 'OFFENSIVE' | 'DEFENSIVE';
  level: number;
  tier: number;
  unlocked: boolean;
  mastered: boolean;
  cost: number;
  description: string;
  prerequisites: string[];
  skillsBoost: Partial<UserSkills>;
  icon: string;
}

export interface LeaderboardEntry {
  rank: number;
  username: string;
  team: TeamType;
  institution: string;
  xp: number;
  battlesWon: number;
  threatsDefended: number;
  readinessScore: number;
  isCurrentUser?: boolean;
}
