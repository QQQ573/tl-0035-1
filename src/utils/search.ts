import { Part } from '../types';

export const searchParts = (parts: Part[], query: string): Part[] => {
  if (!query.trim()) return [];
  
  const lowerQuery = query.toLowerCase().trim();
  return parts.filter(part => 
    part.name.toLowerCase().includes(lowerQuery) ||
    part.brand.toLowerCase().includes(lowerQuery) ||
    part.id.toLowerCase().includes(lowerQuery) ||
    Object.values(part.specs).some(spec => 
      String(spec).toLowerCase().includes(lowerQuery)
    )
  );
};

export const isPartMatch = (part: Part, query: string): boolean => {
  if (!query.trim()) return false;
  
  const lowerQuery = query.toLowerCase().trim();
  return (
    part.name.toLowerCase().includes(lowerQuery) ||
    part.brand.toLowerCase().includes(lowerQuery) ||
    part.id.toLowerCase().includes(lowerQuery) ||
    Object.values(part.specs).some(spec => 
      String(spec).toLowerCase().includes(lowerQuery)
    )
  );
};
