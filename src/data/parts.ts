import { Part } from '../types';

export const initialParts: Part[] = [
  { id: 'chipset-lga1700', name: 'LGA1700', brand: 'Intel', category: 'chipset', price: 0, specs: { socket: 'LGA1700' }, interfaceDiagram: '', isChipset: true, socket: 'LGA1700', memoryType: ['DDR5', 'DDR4'] },
  { id: 'chipset-am5', name: 'AM5', brand: 'AMD', category: 'chipset', price: 0, specs: { socket: 'AM5' }, interfaceDiagram: '', isChipset: true, socket: 'AM5', memoryType: ['DDR5'] },
  
  { id: 'cpu-i7-13700k', name: 'i7-13700K', brand: 'Intel', category: 'cpu', price: 3299, specs: { cores: 16, threads: 24, baseClock: '3.4GHz', boostClock: '5.4GHz', tdp: 125 }, interfaceDiagram: '/diagrams/lga1700-cpu.svg', chipsetId: 'chipset-lga1700', socket: 'LGA1700', memoryType: ['DDR5', 'DDR4'], tdp: 125 },
  { id: 'cpu-i5-13400f', name: 'i5-13400F', brand: 'Intel', category: 'cpu', price: 1499, specs: { cores: 10, threads: 16, baseClock: '2.5GHz', boostClock: '4.6GHz', tdp: 65 }, interfaceDiagram: '/diagrams/lga1700-cpu.svg', chipsetId: 'chipset-lga1700', socket: 'LGA1700', memoryType: ['DDR5', 'DDR4'], tdp: 65 },
  { id: 'cpu-ryzen7-7700x', name: 'Ryzen 7 7700X', brand: 'AMD', category: 'cpu', price: 2999, specs: { cores: 8, threads: 16, baseClock: '4.5GHz', boostClock: '5.4GHz', tdp: 105 }, interfaceDiagram: '/diagrams/am5-cpu.svg', chipsetId: 'chipset-am5', socket: 'AM5', memoryType: ['DDR5'], tdp: 105 },
  { id: 'cpu-ryzen5-7600x', name: 'Ryzen 5 7600X', brand: 'AMD', category: 'cpu', price: 1999, specs: { cores: 6, threads: 12, baseClock: '4.7GHz', boostClock: '5.3GHz', tdp: 105 }, interfaceDiagram: '/diagrams/am5-cpu.svg', chipsetId: 'chipset-am5', socket: 'AM5', memoryType: ['DDR5'], tdp: 105 },
  
  { id: 'mb-b760m', name: 'B760M 迫击炮', brand: 'MSI', category: 'motherboard', price: 1299, specs: { socket: 'LGA1700', memorySlots: 4, maxMemory: '128GB', formFactor: 'mATX' }, interfaceDiagram: '/diagrams/b760-motherboard.svg', socket: 'LGA1700', memoryType: ['DDR5'] },
  { id: 'mb-z790', name: 'Z790-A 吹雪', brand: 'ASUS', category: 'motherboard', price: 2499, specs: { socket: 'LGA1700', memorySlots: 4, maxMemory: '128GB', formFactor: 'ATX' }, interfaceDiagram: '/diagrams/z790-motherboard.svg', socket: 'LGA1700', memoryType: ['DDR5'] },
  { id: 'mb-b650', name: 'B650 钢铁传奇', brand: 'ASRock', category: 'motherboard', price: 1599, specs: { socket: 'AM5', memorySlots: 4, maxMemory: '128GB', formFactor: 'ATX' }, interfaceDiagram: '/diagrams/b650-motherboard.svg', socket: 'AM5', memoryType: ['DDR5'] },
  
  { id: 'mem-ddr5-6000', name: 'DDR5 6000MHz 32GB', brand: 'G.Skill', category: 'memory', price: 899, specs: { type: 'DDR5', frequency: '6000MHz', capacity: '32GB', timing: 'CL30' }, interfaceDiagram: '/diagrams/ddr5-memory.svg' },
  { id: 'mem-ddr5-6400', name: 'DDR5 6400MHz 32GB', brand: 'Corsair', category: 'memory', price: 1299, specs: { type: 'DDR5', frequency: '6400MHz', capacity: '32GB', timing: 'CL32' }, interfaceDiagram: '/diagrams/ddr5-memory.svg' },
  { id: 'mem-ddr4-3600', name: 'DDR4 3600MHz 32GB', brand: 'Team', category: 'memory', price: 599, specs: { type: 'DDR4', frequency: '3600MHz', capacity: '32GB', timing: 'CL18' }, interfaceDiagram: '/diagrams/ddr4-memory.svg' },
  
  { id: 'psu-750w', name: 'RM750e 金牌全模', brand: 'Corsair', category: 'psu', price: 799, specs: { wattage: 750, efficiency: '80+ Gold', modular: true, formFactor: 'ATX' }, interfaceDiagram: '/diagrams/psu-750w.svg', tdp: 750 },
  { id: 'psu-850w', name: 'HX850i 白金全模', brand: 'Corsair', category: 'psu', price: 1299, specs: { wattage: 850, efficiency: '80+ Platinum', modular: true, formFactor: 'ATX' }, interfaceDiagram: '/diagrams/psu-850w.svg', tdp: 850 },
  
  { id: 'cooler-aio360', name: '龙神360 ARGB', brand: 'NZXT', category: 'cooler', price: 1499, specs: { type: 'AIO', size: '360mm', tdpRating: 300, socketSupport: ['LGA1700', 'AM5'] }, interfaceDiagram: '/diagrams/aio-360.svg' },
  { id: 'cooler-air120', name: '玄冰400 V5', brand: 'DeepCool', category: 'cooler', price: 129, specs: { type: 'Air', size: '120mm', tdpRating: 130, socketSupport: ['LGA1700', 'AM4'] }, interfaceDiagram: '/diagrams/air-cooler.svg' }
];
