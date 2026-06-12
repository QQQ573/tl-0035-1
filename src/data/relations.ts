import { PartRelation } from '../types';

export const initialRelations: PartRelation[] = [
  { id: 'r1', source: 'chipset-lga1700', target: 'cpu-i7-13700k', type: 'physical', compatible: true },
  { id: 'r2', source: 'chipset-lga1700', target: 'cpu-i5-13400f', type: 'physical', compatible: true },
  { id: 'r3', source: 'chipset-am5', target: 'cpu-ryzen7-7700x', type: 'physical', compatible: true },
  { id: 'r4', source: 'chipset-am5', target: 'cpu-ryzen5-7600x', type: 'physical', compatible: true },
  
  { id: 'r5', source: 'cpu-i7-13700k', target: 'mb-b760m', type: 'physical', compatible: true },
  { id: 'r6', source: 'cpu-i7-13700k', target: 'mb-z790', type: 'physical', compatible: true },
  { id: 'r7', source: 'cpu-i7-13700k', target: 'mb-b650', type: 'physical', compatible: false, conflictReason: 'CPU 插槽 LGA1700 与主板插槽 AM5 不匹配' },
  { id: 'r8', source: 'cpu-i5-13400f', target: 'mb-b760m', type: 'physical', compatible: true },
  { id: 'r9', source: 'cpu-i5-13400f', target: 'mb-z790', type: 'physical', compatible: true },
  { id: 'r10', source: 'cpu-i5-13400f', target: 'mb-b650', type: 'physical', compatible: false, conflictReason: 'CPU 插槽 LGA1700 与主板插槽 AM5 不匹配' },
  
  { id: 'r11', source: 'cpu-ryzen7-7700x', target: 'mb-b650', type: 'physical', compatible: true },
  { id: 'r12', source: 'cpu-ryzen7-7700x', target: 'mb-b760m', type: 'physical', compatible: false, conflictReason: 'CPU 插槽 AM5 与主板插槽 LGA1700 不匹配' },
  { id: 'r13', source: 'cpu-ryzen7-7700x', target: 'mb-z790', type: 'physical', compatible: false, conflictReason: 'CPU 插槽 AM5 与主板插槽 LGA1700 不匹配' },
  { id: 'r14', source: 'cpu-ryzen5-7600x', target: 'mb-b650', type: 'physical', compatible: true },
  { id: 'r15', source: 'cpu-ryzen5-7600x', target: 'mb-b760m', type: 'physical', compatible: false, conflictReason: 'CPU 插槽 AM5 与主板插槽 LGA1700 不匹配' },
  { id: 'r16', source: 'cpu-ryzen5-7600x', target: 'mb-z790', type: 'physical', compatible: false, conflictReason: 'CPU 插槽 AM5 与主板插槽 LGA1700 不匹配' },
  
  { id: 'r17', source: 'cpu-i7-13700k', target: 'mem-ddr5-6000', type: 'electrical', compatible: true },
  { id: 'r18', source: 'cpu-i7-13700k', target: 'mem-ddr5-6400', type: 'electrical', compatible: true },
  { id: 'r19', source: 'cpu-i7-13700k', target: 'mem-ddr4-3600', type: 'electrical', compatible: false, conflictReason: '该 CPU 仅支持 DDR5/DDR4 内存' },
  
  { id: 'r20', source: 'cpu-i5-13400f', target: 'mem-ddr5-6000', type: 'electrical', compatible: true },
  { id: 'r21', source: 'cpu-i5-13400f', target: 'mem-ddr5-6400', type: 'electrical', compatible: true },
  { id: 'r22', source: 'cpu-i5-13400f', target: 'mem-ddr4-3600', type: 'electrical', compatible: false, conflictReason: '该 CPU 仅支持 DDR5/DDR4 内存' },
  
  { id: 'r23', source: 'cpu-ryzen7-7700x', target: 'mem-ddr5-6000', type: 'electrical', compatible: true },
  { id: 'r24', source: 'cpu-ryzen7-7700x', target: 'mem-ddr5-6400', type: 'electrical', compatible: true },
  { id: 'r25', source: 'cpu-ryzen7-7700x', target: 'mem-ddr4-3600', type: 'electrical', compatible: false, conflictReason: '该 CPU 仅支持 DDR5 内存' },
  
  { id: 'r26', source: 'cpu-ryzen5-7600x', target: 'mem-ddr5-6000', type: 'electrical', compatible: true },
  { id: 'r27', source: 'cpu-ryzen5-7600x', target: 'mem-ddr5-6400', type: 'electrical', compatible: true },
  { id: 'r28', source: 'cpu-ryzen5-7600x', target: 'mem-ddr4-3600', type: 'electrical', compatible: false, conflictReason: '该 CPU 仅支持 DDR5 内存' },
  
  { id: 'r29', source: 'mb-b760m', target: 'mem-ddr5-6000', type: 'electrical', compatible: true },
  { id: 'r30', source: 'mb-b760m', target: 'mem-ddr5-6400', type: 'electrical', compatible: true },
  { id: 'r31', source: 'mb-b760m', target: 'mem-ddr4-3600', type: 'electrical', compatible: false, conflictReason: '该主板仅支持 DDR5 内存' },
  
  { id: 'r32', source: 'mb-z790', target: 'mem-ddr5-6000', type: 'electrical', compatible: true },
  { id: 'r33', source: 'mb-z790', target: 'mem-ddr5-6400', type: 'electrical', compatible: true },
  { id: 'r34', source: 'mb-z790', target: 'mem-ddr4-3600', type: 'electrical', compatible: false, conflictReason: '该主板仅支持 DDR5 内存' },
  
  { id: 'r35', source: 'mb-b650', target: 'mem-ddr5-6000', type: 'electrical', compatible: true },
  { id: 'r36', source: 'mb-b650', target: 'mem-ddr5-6400', type: 'electrical', compatible: true },
  { id: 'r37', source: 'mb-b650', target: 'mem-ddr4-3600', type: 'electrical', compatible: false, conflictReason: '该主板仅支持 DDR5 内存' },
  
  { id: 'r38', source: 'cpu-i7-13700k', target: 'cooler-aio360', type: 'physical', compatible: true },
  { id: 'r39', source: 'cpu-i7-13700k', target: 'cooler-air120', type: 'physical', compatible: false, conflictReason: '散热器 TDP(130W) 不足以压制 CPU TDP(125W)' },
  { id: 'r40', source: 'cpu-i5-13400f', target: 'cooler-aio360', type: 'physical', compatible: true },
  { id: 'r41', source: 'cpu-i5-13400f', target: 'cooler-air120', type: 'physical', compatible: true },
  
  { id: 'r42', source: 'cpu-ryzen7-7700x', target: 'cooler-aio360', type: 'physical', compatible: true },
  { id: 'r43', source: 'cpu-ryzen7-7700x', target: 'cooler-air120', type: 'physical', compatible: false, conflictReason: '散热器不支持 AM5 插槽' },
  { id: 'r44', source: 'cpu-ryzen5-7600x', target: 'cooler-aio360', type: 'physical', compatible: true },
  { id: 'r45', source: 'cpu-ryzen5-7600x', target: 'cooler-air120', type: 'physical', compatible: false, conflictReason: '散热器不支持 AM5 插槽' },
  
  { id: 'r46', source: 'cpu-i7-13700k', target: 'psu-750w', type: 'electrical', compatible: true },
  { id: 'r47', source: 'cpu-i7-13700k', target: 'psu-850w', type: 'electrical', compatible: true },
  { id: 'r48', source: 'cpu-i5-13400f', target: 'psu-750w', type: 'electrical', compatible: true },
  { id: 'r49', source: 'cpu-i5-13400f', target: 'psu-850w', type: 'electrical', compatible: true },
  
  { id: 'r50', source: 'cpu-ryzen7-7700x', target: 'psu-750w', type: 'electrical', compatible: true },
  { id: 'r51', source: 'cpu-ryzen7-7700x', target: 'psu-850w', type: 'electrical', compatible: true },
  { id: 'r52', source: 'cpu-ryzen5-7600x', target: 'psu-750w', type: 'electrical', compatible: true },
  { id: 'r53', source: 'cpu-ryzen5-7600x', target: 'psu-850w', type: 'electrical', compatible: true },
];
