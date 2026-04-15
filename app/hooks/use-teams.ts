import { useState, useEffect } from 'react';

export interface Team {
  id: string;
  name: string;
  code: string;
  hrName: string;
  branch: string;
  companyId: string;
  createdAt: string;
}

const STORAGE_KEY = 'omnipayroll_teams';

function load(): Team[] {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
  } catch {
    return [];
  }
}

function save(items: Team[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

export function useTeams(companyId?: string) {
  const [teams, setTeams] = useState<Team[]>([]);

  useEffect(() => {
    const all = load();
    setTeams(companyId ? all.filter((t) => t.companyId === companyId) : all);
  }, [companyId]);

  function addTeam(team: Team) {
    const all = load();
    all.push(team);
    save(all);
    setTeams(companyId ? all.filter((t) => t.companyId === companyId) : all);
  }

  function removeTeam(id: string) {
    const all = load().filter((t) => t.id !== id);
    save(all);
    setTeams(companyId ? all.filter((t) => t.companyId === companyId) : all);
  }

  return { teams, addTeam, removeTeam };
}
