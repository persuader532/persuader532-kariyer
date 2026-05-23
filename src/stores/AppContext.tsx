import React, { createContext, useContext, useState, ReactNode } from 'react';
import { mockCandidates, mockFirms, mockProjects } from '../data/mock';
import { toast } from 'sonner';

type Notification = {
  id: string;
  type: 'success' | 'info' | 'warning';
  title: string;
  message: string;
  time: string;
};

type AppContextType = {
  candidates: typeof mockCandidates;
  firms: typeof mockFirms;
  projects: typeof mockProjects;
  notifications: Notification[];
  requests: string[]; // Store ids of requested connections
  userMode: 'candidate' | 'firm';
  setUserMode: (mode: 'candidate' | 'firm') => void;
  sendRequest: (targetId: string, targetName: string) => void;
  likeProject: (projectId: string) => void;
  addNotification: (notification: Omit<Notification, 'id' | 'time'>) => void;
  clearNotifications: () => void;
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [candidates] = useState(mockCandidates);
  const [firms] = useState(mockFirms);
  const [projects] = useState(mockProjects);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [requests, setRequests] = useState<string[]>([]);
  const [userMode, setUserMode] = useState<'candidate' | 'firm'>('candidate');

  const addNotification = (notif: Omit<Notification, 'id' | 'time'>) => {
    const newNotif = {
      ...notif,
      id: Math.random().toString(36).substr(2, 9),
      time: 'Şimdi'
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const clearNotifications = () => setNotifications([]);

  const sendRequest = (targetId: string, targetName: string) => {
    if (requests.includes(targetId)) {
      toast.error('Zaten talep gönderildi.');
      return;
    }
    setRequests(prev => [...prev, targetId]);
    toast.success(`Talep Başarılı: ${targetName}`, {
      description: 'Sistem üzerinden karşı tarafa iletildi.'
    });
    addNotification({
      type: 'success',
      title: 'Talep Gönderildi',
      message: `${targetName} adlı kullanıcıya iletişim talebiniz başarıyla ulaştırıldı.`
    });
  };

  const likeProject = (projectId: string) => {
    toast.success('Proje Beğenildi', {
      description: 'Bu proje kişisel kütüphanenize eklendi.'
    });
  };

  return (
    <AppContext.Provider value={{
      candidates,
      firms,
      projects,
      notifications,
      requests,
      userMode,
      setUserMode,
      sendRequest,
      likeProject,
      addNotification,
      clearNotifications
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
