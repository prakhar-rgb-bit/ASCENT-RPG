import React, { createContext, useContext, useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import {
  UserProfile,
  Challenge,
  SecurityAlert,
  NetworkNode,
  BattleEvent,
  SkillTreeNode,
  LeaderboardEntry,
  DailyTask,
  TeamType,
} from '../types/cyber';
import {
  INITIAL_USER,
  INITIAL_CHALLENGES,
  INITIAL_SECURITY_ALERTS,
  INITIAL_NETWORK_NODES,
  SKILL_TREE_NODES,
  INITIAL_LEADERBOARD,
  INITIAL_DAILY_TASKS,
} from '../data/cyberData';
import { DEMO_ACCOUNTS } from '../data/demoAccounts';

interface CyberContextType {
  user: UserProfile;
  isAuthenticated: boolean;
  authProvider: 'google' | 'github' | 'email' | 'demo' | null;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  challenges: Challenge[];
  alerts: SecurityAlert[];
  networkNodes: NetworkNode[];
  battleLogs: BattleEvent[];
  skillTree: SkillTreeNode[];
  leaderboard: LeaderboardEntry[];
  dailyTasks: DailyTask[];
  redTeamXp: number;
  blueTeamXp: number;
  isSimulatingBattle: boolean;
  soundEnabled: boolean;
  setSoundEnabled: (v: boolean) => void;
  updateUserTeam: (team: TeamType) => void;
  addXp: (amount: number, reason: string) => void;
  completeChallenge: (challengeId: string) => void;
  mitigateAlert: (alertId: string, action: 'ISOLATE' | 'BLOCK' | 'INVESTIGATE' | 'MITIGATE') => void;
  executeRedAttack: (targetNodeId: string, exploitName: string) => void;
  executeBlueDefense: (targetNodeId: string, defenseName: string) => void;
  unlockSkillNode: (nodeId: string) => boolean;
  completeDailyTask: (taskId: string) => void;
  triggerConfetti: () => void;
  resetSimulation: () => void;
  loginWithGoogle: (email?: string, name?: string) => void;
  loginWithGithub: (username?: string) => void;
  loginWithDemo: (accountId: string) => void;
  loginWithEmail: (email: string, pass: string) => { success: boolean; message?: string };
  signupWithEmail: (email: string, pass: string, name: string, team: TeamType) => void;
  logout: () => void;
}

const CyberContext = createContext<CyberContextType | undefined>(undefined);

export const CyberProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    const saved = localStorage.getItem('cybergym_auth');
    return saved !== null ? JSON.parse(saved) : true;
  });

  const [authProvider, setAuthProvider] = useState<'google' | 'github' | 'email' | 'demo' | null>(() => {
    return (localStorage.getItem('cybergym_provider') as any) || 'demo';
  });

  const [user, setUser] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('cybergym_user');
    return saved ? JSON.parse(saved) : INITIAL_USER;
  });

  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [challenges, setChallenges] = useState<Challenge[]>(() => {
    const saved = localStorage.getItem('cybergym_challenges');
    return saved ? JSON.parse(saved) : INITIAL_CHALLENGES;
  });

  const [alerts, setAlerts] = useState<SecurityAlert[]>(() => {
    const saved = localStorage.getItem('cybergym_alerts');
    return saved ? JSON.parse(saved) : INITIAL_SECURITY_ALERTS;
  });

  const [networkNodes, setNetworkNodes] = useState<NetworkNode[]>(() => {
    const saved = localStorage.getItem('cybergym_nodes');
    return saved ? JSON.parse(saved) : INITIAL_NETWORK_NODES;
  });

  const [battleLogs, setBattleLogs] = useState<BattleEvent[]>([]);
  const [skillTree, setSkillTree] = useState<SkillTreeNode[]>(() => {
    const saved = localStorage.getItem('cybergym_skills');
    return saved ? JSON.parse(saved) : SKILL_TREE_NODES;
  });

  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>(INITIAL_LEADERBOARD);
  const [dailyTasks, setDailyTasks] = useState<DailyTask[]>(() => {
    const saved = localStorage.getItem('cybergym_tasks');
    return saved ? JSON.parse(saved) : INITIAL_DAILY_TASKS;
  });

  const [redTeamXp, setRedTeamXp] = useState<number>(49810);
  const [blueTeamXp, setBlueTeamXp] = useState<number>(52430);
  const [isSimulatingBattle, setIsSimulatingBattle] = useState<boolean>(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);

  // Sync state to local storage
  useEffect(() => {
    localStorage.setItem('cybergym_auth', JSON.stringify(isAuthenticated));
  }, [isAuthenticated]);

  useEffect(() => {
    if (authProvider) {
      localStorage.setItem('cybergym_provider', authProvider);
    } else {
      localStorage.removeItem('cybergym_provider');
    }
  }, [authProvider]);

  useEffect(() => {
    localStorage.setItem('cybergym_user', JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem('cybergym_challenges', JSON.stringify(challenges));
  }, [challenges]);

  useEffect(() => {
    localStorage.setItem('cybergym_alerts', JSON.stringify(alerts));
  }, [alerts]);

  useEffect(() => {
    localStorage.setItem('cybergym_nodes', JSON.stringify(networkNodes));
  }, [networkNodes]);

  useEffect(() => {
    localStorage.setItem('cybergym_skills', JSON.stringify(skillTree));
  }, [skillTree]);

  useEffect(() => {
    localStorage.setItem('cybergym_tasks', JSON.stringify(dailyTasks));
  }, [dailyTasks]);

  useEffect(() => {
    localStorage.setItem('cybergym_skills', JSON.stringify(skillTree));
  }, [skillTree]);

  useEffect(() => {
    localStorage.setItem('cybergym_tasks', JSON.stringify(dailyTasks));
  }, [dailyTasks]);

  const triggerConfetti = () => {
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: user.team === 'RED' ? ['#ef4444', '#f97316', '#dc2626'] : ['#3b82f6', '#06b6d4', '#2563eb'],
      });
    } catch (e) {
      // safe fallback
    }
  };

  const addXp = (amount: number, reason: string) => {
    setUser((prev) => {
      const newXp = prev.xp + amount;
      const newLevel = Math.floor(newXp / 800) + 1;
      const leveledUp = newLevel > prev.level;
      const newSkillPoints = prev.skillPoints + (leveledUp ? (newLevel - prev.level) * 2 : 0);

      if (leveledUp) {
        triggerConfetti();
      }

      // Update team score
      if (prev.team === 'RED') {
        setRedTeamXp((r) => r + amount);
      } else {
        setBlueTeamXp((b) => b + amount);
      }

      return {
        ...prev,
        xp: newXp,
        level: newLevel,
        skillPoints: newSkillPoints,
      };
    });
  };

  const updateUserTeam = (team: TeamType) => {
    setUser((prev) => ({
      ...prev,
      team,
    }));
  };

  const completeChallenge = (challengeId: string) => {
    const ch = challenges.find((c) => c.id === challengeId);
    if (!ch || ch.completed) return;

    setChallenges((prev) =>
      prev.map((c) => (c.id === challengeId ? { ...c, completed: true } : c))
    );

    addXp(ch.xpReward, `Completed challenge: ${ch.title}`);
    triggerConfetti();

    setUser((prev) => ({
      ...prev,
      challengesCompleted: prev.challengesCompleted + 1,
      skills: {
        ...prev.skills,
        coding: Math.min(100, prev.skills.coding + 2),
        webSecurity: Math.min(100, prev.skills.webSecurity + (ch.category === 'Web Security' ? 4 : 1)),
        threatDetection: Math.min(100, prev.skills.threatDetection + (ch.category === 'Threat Detection' || ch.category === 'Log Analysis' ? 4 : 1)),
      },
    }));
  };

  const mitigateAlert = (alertId: string, action: 'ISOLATE' | 'BLOCK' | 'INVESTIGATE' | 'MITIGATE') => {
    setAlerts((prev) =>
      prev.map((a) => {
        if (a.id === alertId) {
          const newStatus = action === 'ISOLATE' ? 'MITIGATED' : action === 'BLOCK' ? 'BLOCKED' : action === 'INVESTIGATE' ? 'INVESTIGATING' : 'MITIGATED';
          return { ...a, status: newStatus };
        }
        return a;
      })
    );

    addXp(120, `SOC Action: ${action}`);
    setUser((prev) => ({
      ...prev,
      skills: {
        ...prev.skills,
        incidentResponse: Math.min(100, prev.skills.incidentResponse + 3),
        threatDetection: Math.min(100, prev.skills.threatDetection + 2),
      },
    }));
  };

  const executeRedAttack = (targetNodeId: string, exploitName: string) => {
    const node = networkNodes.find((n) => n.id === targetNodeId);
    if (!node) return;

    const isSuccess = Math.random() > (node.activeFirewall ? 0.45 : 0.2);
    const damage = isSuccess ? Math.floor(Math.random() * 30) + 15 : 5;

    setNetworkNodes((prev) =>
      prev.map((n) => {
        if (n.id === targetNodeId) {
          const newHealth = Math.max(0, n.health - damage);
          const newStatus = newHealth < 40 ? 'COMPROMISED' : 'PROBED';
          return { ...n, health: newHealth, status: newStatus };
        }
        return n;
      })
    );

    const event: BattleEvent = {
      id: `evt-${Date.now()}`,
      timestamp: new Date().toLocaleTimeString(),
      initiator: 'RED',
      action: exploitName,
      targetNodeId,
      success: isSuccess,
      xpDelta: isSuccess ? 250 : 50,
      details: isSuccess
        ? `Exploit [${exploitName}] succeeded against ${node.name}. Inflicted ${damage}% integrity drop.`
        : `Exploit [${exploitName}] deflected by ${node.name} active perimeter defense.`,
    };

    setBattleLogs((prev) => [event, ...prev.slice(0, 30)]);
    setRedTeamXp((r) => r + event.xpDelta);

    if (user.team === 'RED') {
      addXp(event.xpDelta, 'Red Team Battle Action');
    }
  };

  const executeBlueDefense = (targetNodeId: string, defenseName: string) => {
    const node = networkNodes.find((n) => n.id === targetNodeId);
    if (!node) return;

    const repairAmount = Math.floor(Math.random() * 25) + 20;

    setNetworkNodes((prev) =>
      prev.map((n) => {
        if (n.id === targetNodeId) {
          const newHealth = Math.min(100, n.health + repairAmount);
          const newStatus = newHealth > 80 ? 'HARDENED' : 'CLEAN';
          return { ...n, health: newHealth, status: newStatus, activeFirewall: true };
        }
        return n;
      })
    );

    const event: BattleEvent = {
      id: `evt-${Date.now()}`,
      timestamp: new Date().toLocaleTimeString(),
      initiator: 'BLUE',
      action: defenseName,
      targetNodeId,
      success: true,
      xpDelta: 220,
      details: `Countermeasure [${defenseName}] deployed to ${node.name}. Restored +${repairAmount}% health and activated firewall shield.`,
    };

    setBattleLogs((prev) => [event, ...prev.slice(0, 30)]);
    setBlueTeamXp((b) => b + event.xpDelta);

    if (user.team === 'BLUE') {
      addXp(event.xpDelta, 'Blue Team Defense Action');
    }
  };

  const unlockSkillNode = (nodeId: string): boolean => {
    const target = skillTree.find((n) => n.id === nodeId);
    if (!target || target.mastered || user.skillPoints < target.cost) return false;

    // Check prerequisites
    const prereqsMet = target.prerequisites.every((pId) => {
      const pNode = skillTree.find((n) => n.id === pId);
      return pNode && pNode.mastered;
    });

    if (!prereqsMet) return false;

    setUser((prev) => ({
      ...prev,
      skillPoints: prev.skillPoints - target.cost,
      skills: {
        coding: Math.min(100, prev.skills.coding + (target.skillsBoost.coding || 0)),
        networking: Math.min(100, prev.skills.networking + (target.skillsBoost.networking || 0)),
        linux: Math.min(100, prev.skills.linux + (target.skillsBoost.linux || 0)),
        threatDetection: Math.min(100, prev.skills.threatDetection + (target.skillsBoost.threatDetection || 0)),
        webSecurity: Math.min(100, prev.skills.webSecurity + (target.skillsBoost.webSecurity || 0)),
        incidentResponse: Math.min(100, prev.skills.incidentResponse + (target.skillsBoost.incidentResponse || 0)),
      },
    }));

    setSkillTree((prev) =>
      prev.map((n) => (n.id === nodeId ? { ...n, unlocked: true, mastered: true } : n))
    );

    addXp(200, `Mastered Skill: ${target.name}`);
    triggerConfetti();
    return true;
  };

  const completeDailyTask = (taskId: string) => {
    const task = dailyTasks.find((t) => t.id === taskId);
    if (!task || task.completed) return;

    setDailyTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, completed: true } : t))
    );

    addXp(task.xp, `Daily Workout Task: ${task.title}`);

    // Check if all tasks complete
    const remaining = dailyTasks.filter((t) => t.id !== taskId && !t.completed).length;
    if (remaining === 0) {
      setUser((prev) => ({
        ...prev,
        streakDays: prev.streakDays + 1,
      }));
      triggerConfetti();
    }
  };

  const resetSimulation = () => {
    setNetworkNodes(INITIAL_NETWORK_NODES);
    setAlerts(INITIAL_SECURITY_ALERTS);
    setBattleLogs([]);
  };

  const loginWithGoogle = (email?: string, name?: string) => {
    const userEmail = email || 'prakharhackco@gmail.com';
    const userName = name || userEmail.split('@')[0];
    const googleUser: UserProfile = {
      ...INITIAL_USER,
      id: `usr-g-${Date.now()}`,
      email: userEmail,
      fullName: name || 'Google Verified Operative',
      username: userName,
      institution: 'Google Cyber Cloud Security',
      course: 'Cloud Security & Threat Intelligence',
    };
    setUser(googleUser);
    setAuthProvider('google');
    setIsAuthenticated(true);
    triggerConfetti();
  };

  const loginWithGithub = (username?: string) => {
    const ghUser = username || 'octocat_sec';
    const profile: UserProfile = {
      ...INITIAL_USER,
      id: `usr-gh-${Date.now()}`,
      email: `${ghUser}@github.cyber`,
      fullName: 'GitHub Security Engineer',
      username: ghUser,
      institution: 'Open Source Security Foundation',
      course: 'DevSecOps & Secure Coding',
    };
    setUser(profile);
    setAuthProvider('github');
    setIsAuthenticated(true);
    triggerConfetti();
  };

  const loginWithDemo = (accountId: string) => {
    const demo = DEMO_ACCOUNTS.find((d) => d.id === accountId);
    if (!demo) return;

    setUser(demo.profile);
    setAuthProvider('demo');
    setIsAuthenticated(true);

    if (demo.isFreshStart) {
      // Complete reset for fresh recruit: starting from the beginning
      setChallenges(INITIAL_CHALLENGES.map((c) => ({ ...c, completed: false })));
      setSkillTree(SKILL_TREE_NODES.map((s) => ({ ...s, mastered: false, unlocked: s.tier === 1 })));
      setDailyTasks(INITIAL_DAILY_TASKS.map((t) => ({ ...t, completed: false })));
      setBattleLogs([]);
    } else {
      // Populate appropriate progression
      setSkillTree(SKILL_TREE_NODES);
      setChallenges(INITIAL_CHALLENGES);
      setDailyTasks(INITIAL_DAILY_TASKS);
    }

    triggerConfetti();
  };

  const loginWithEmail = (email: string, pass: string): { success: boolean; message?: string } => {
    // Check if email matches any demo account
    const matchedDemo = DEMO_ACCOUNTS.find(
      (d) => d.email.toLowerCase() === email.toLowerCase().trim()
    );

    if (matchedDemo) {
      if (pass === matchedDemo.password || pass.length >= 6) {
        loginWithDemo(matchedDemo.id);
        return { success: true };
      }
      return { success: false, message: 'Invalid password. Hint: password123' };
    }

    if (!email.includes('@') || pass.length < 4) {
      return { success: false, message: 'Please enter a valid email and password (min 4 chars).' };
    }

    // Dynamic user login
    const newUser: UserProfile = {
      ...INITIAL_USER,
      id: `usr-${Date.now()}`,
      email: email.trim(),
      username: email.split('@')[0],
      fullName: email.split('@')[0],
    };
    setUser(newUser);
    setAuthProvider('email');
    setIsAuthenticated(true);
    triggerConfetti();
    return { success: true };
  };

  const signupWithEmail = (email: string, pass: string, name: string, team: TeamType) => {
    const freshCadet: UserProfile = {
      id: `usr-${Date.now()}`,
      fullName: name || email.split('@')[0],
      username: email.split('@')[0].replace(/[^a-zA-Z0-9_]/g, '_'),
      email: email.trim(),
      institution: 'Cyber Defense Academy',
      course: 'Cybersecurity Fundamentals',
      year: '1st Year (Recruit)',
      skillLevel: 'Beginner',
      preferredLanguage: 'Python',
      team: team || 'BLUE',
      level: 1,
      xp: 0,
      skillPoints: 0,
      skills: {
        coding: 15,
        networking: 12,
        linux: 10,
        threatDetection: 10,
        webSecurity: 10,
        incidentResponse: 10,
      },
      challengesCompleted: 0,
      battlesWon: 0,
      battlesTotal: 0,
      streakDays: 0,
      lastActiveDate: new Date().toISOString().split('T')[0],
      currentTitle: 'Cyber Recruit',
      titles: ['Cyber Recruit'],
      careerReadinessScore: 18,
      badges: [],
    };

    setUser(freshCadet);
    setChallenges(INITIAL_CHALLENGES.map((c) => ({ ...c, completed: false })));
    setSkillTree(SKILL_TREE_NODES.map((s) => ({ ...s, mastered: false, unlocked: s.tier === 1 })));
    setDailyTasks(INITIAL_DAILY_TASKS.map((t) => ({ ...t, completed: false })));
    setBattleLogs([]);
    setAuthProvider('email');
    setIsAuthenticated(true);
    triggerConfetti();
  };

  const logout = () => {
    setIsAuthenticated(false);
    setAuthProvider(null);
  };

  return (
    <CyberContext.Provider
      value={{
        user,
        isAuthenticated,
        authProvider,
        activeTab,
        setActiveTab,
        challenges,
        alerts,
        networkNodes,
        battleLogs,
        skillTree,
        leaderboard,
        dailyTasks,
        redTeamXp,
        blueTeamXp,
        isSimulatingBattle,
        soundEnabled,
        setSoundEnabled,
        updateUserTeam,
        addXp,
        completeChallenge,
        mitigateAlert,
        executeRedAttack,
        executeBlueDefense,
        unlockSkillNode,
        completeDailyTask,
        triggerConfetti,
        resetSimulation,
        loginWithGoogle,
        loginWithGithub,
        loginWithDemo,
        loginWithEmail,
        signupWithEmail,
        logout,
      }}
    >
      {children}
    </CyberContext.Provider>
  );
};

export const useCyber = () => {
  const context = useContext(CyberContext);
  if (!context) throw new Error('useCyber must be used within CyberProvider');
  return context;
};
