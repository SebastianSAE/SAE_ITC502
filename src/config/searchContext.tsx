import { createContext, ReactNode, useContext, useState } from 'react';

type SearchContextType = {
  searchText: string;
  setSearchText: (text: string) => void;

  selectedType: 'On-site' | 'Remote' | 'Hybrid' | null;
  setSelectedType: (type: 'On-site' | 'Remote' | 'Hybrid' | null) => void;

  salary: number;
  setSalary: (amount: number) => void;

  selectedCategory: string | null;
  setSelectedCategory: (category: string | null) => void;

  selectedLocation: string | null;
  setSelectedLocation: (location: string | null) => void;
};

const SearchContext = createContext<SearchContextType | undefined>(undefined);

export function SearchProvider({ children }: { children: ReactNode }) {
  const [searchText, setSearchText] = useState('');
  const [selectedType, setSelectedType] = useState<
    'On-site' | 'Remote' | 'Hybrid' | null
    >(null);
  const [salary, setSalary] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedLocation, setSelectedLocation] = useState<string | null>(null);

  return (
    <SearchContext.Provider
      value={{
        searchText,
        setSearchText,
        selectedType,
        setSelectedType,
        salary,
        setSalary,
        selectedCategory,
        setSelectedCategory,
        selectedLocation,
        setSelectedLocation,
      }}
    >
      {children}
    </SearchContext.Provider>
  );
}

export function useSearch() {
  const context = useContext(SearchContext);

  if (!context) {
    throw new Error('useSearch must be used inside SearchProvider');
  }

  return context;
}
