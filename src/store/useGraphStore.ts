import { create } from 'zustand';
import { Part, PartRelation, SelectionState, CompatibilityResult, D3PartNode } from '../types';
import { initialParts } from '../data/parts';
import { initialRelations } from '../data/relations';
import { checkAllCompatibility } from '../utils/compatibility';

interface GraphState {
  nodes: Part[];
  links: PartRelation[];
  selectedPart: Part | null;
  selection: SelectionState;
  searchQuery: string;
  collapsedChipsets: Set<string>;
  compatibilityResults: Map<string, CompatibilityResult>;
  highlightedNodeIds: Set<string>;
  d3Nodes: D3PartNode[];
  setD3Nodes: (nodes: D3PartNode[]) => void;
  setSelectedPart: (part: Part | null) => void;
  setSearchQuery: (query: string) => void;
  selectPart: (part: Part) => void;
  clearSelection: () => void;
  toggleChipsetCollapse: (chipsetId: string) => void;
  highlightNodes: (nodeIds: string[]) => void;
  clearHighlight: () => void;
  getVisibleNodes: () => Part[];
  getVisibleLinks: () => PartRelation[];
  recalculateCompatibility: () => void;
}

export const useGraphStore = create<GraphState>((set, get) => ({
  nodes: initialParts,
  links: initialRelations,
  selectedPart: null,
  selection: { cpu: null, motherboard: null },
  searchQuery: '',
  collapsedChipsets: new Set(),
  compatibilityResults: new Map(),
  highlightedNodeIds: new Set(),
  d3Nodes: [],

  setD3Nodes: (nodes) => set({ d3Nodes: nodes }),

  setSelectedPart: (part) => set({ selectedPart: part }),

  setSearchQuery: (query) => set({ searchQuery: query }),

  selectPart: (part) => {
    const state = get();
    const newSelection = { ...state.selection };
    
    if (part.category === 'cpu') {
      newSelection.cpu = state.selection.cpu?.id === part.id ? null : part;
    } else if (part.category === 'motherboard') {
      newSelection.motherboard = state.selection.motherboard?.id === part.id ? null : part;
    }
    
    set({ selection: newSelection });
    
    setTimeout(() => {
      get().recalculateCompatibility();
    }, 0);
  },

  clearSelection: () => set({ 
    selection: { cpu: null, motherboard: null },
    compatibilityResults: new Map()
  }),

  toggleChipsetCollapse: (chipsetId) => {
    const state = get();
    const newCollapsed = new Set(state.collapsedChipsets);
    if (newCollapsed.has(chipsetId)) {
      newCollapsed.delete(chipsetId);
    } else {
      newCollapsed.add(chipsetId);
    }
    set({ collapsedChipsets: newCollapsed });
  },

  highlightNodes: (nodeIds) => set({ 
    highlightedNodeIds: new Set(nodeIds) 
  }),

  clearHighlight: () => set({ highlightedNodeIds: new Set() }),

  getVisibleNodes: () => {
    const state = get();
    return state.nodes.filter(node => {
      if (node.chipsetId && state.collapsedChipsets.has(node.chipsetId)) {
        return false;
      }
      return true;
    });
  },

  getVisibleLinks: () => {
    const state = get();
    const visibleNodeIds = new Set(state.getVisibleNodes().map(n => n.id));
    return state.links.filter(link => 
      visibleNodeIds.has(link.source) && visibleNodeIds.has(link.target)
    );
  },

  recalculateCompatibility: () => {
    const state = get();
    const results = checkAllCompatibility(
      state.selection.cpu,
      state.selection.motherboard,
      state.nodes
    );
    set({ compatibilityResults: results });
  },
}));
