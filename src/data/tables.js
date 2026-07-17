// Dynamic table generator — supports any count, not hardcoded.
const STATUS_PATTERN = [
  'available', 'occupied', 'available', 'available', 'reserved', 'available',
  'occupied', 'available', 'available', 'occupied', 'available', 'reserved',
  'available', 'available', 'occupied', 'available', 'available', 'occupied',
  'available', 'occupied', 'available', 'occupied', 'available', 'available',
]

const AREAS = ['indoor', 'outdoor', 'vip', 'family']

export function generateTables(count = 24) {
  return Array.from({ length: count }, (_, i) => {
    const num = i + 1
    const status = STATUS_PATTERN[i % STATUS_PATTERN.length]
    return {
      id: `t${num}`,
      number: num,
      name: `طاولة ${num}`,
      area: AREAS[i % AREAS.length],
      status,
      total: status === 'occupied' ? Math.floor(Math.random() * 300) + 40 : 0,
      orderId: status === 'occupied' ? `#${1040 + num}` : null,
      seats: [2, 4, 4, 6][i % 4],
    }
  })
}

export const tables = generateTables(24)
