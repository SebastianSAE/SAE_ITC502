import { createContext, ReactNode, useContext, useState } from 'react';
import { ImageSourcePropType } from 'react-native';

export type Job = {
  id: string;
  title: string;
  company: string;
  jobtype: string;
  location: string;
  salary: string;
  description: string;
  icon: ImageSourcePropType;
};

type SavedJobsContextType = {
  savedJobs: Job[];
  toggleSavedJob: (job: Job) => void;
  isJobSaved: (id: string) => boolean;
};

const SavedJobsContext = createContext<SavedJobsContextType | undefined>(
  undefined
);

export function SavedJobsProvider({ children }: { children: ReactNode }) {
  const [savedJobs, setSavedJobs] = useState<Job[]>([]);

  const toggleSavedJob = (job: Job) => {
    setSavedJobs((currentJobs) => {
      const alreadySaved = currentJobs.some(
        (savedJob) => savedJob.id === job.id
      );

      if (alreadySaved) {
        return currentJobs.filter((savedJob) => savedJob.id !== job.id);
      }

      return [...currentJobs, job];
    });
  };

  const isJobSaved = (id: string) => {
    return savedJobs.some((job) => job.id === id);
  };

  return (
    <SavedJobsContext.Provider
      value={{ savedJobs, toggleSavedJob, isJobSaved }}
    >
      {children}
    </SavedJobsContext.Provider>
  );
}

export function useSavedJobs() {
  const context = useContext(SavedJobsContext);

  if (!context) {
    throw new Error('useSavedJobs must be used inside SavedJobsProvider');
  }

  return context;
}
