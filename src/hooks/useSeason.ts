/**
 * useSeason — Detecta la estación actual basándose en el mes del año
 * para activar los efectos estacionales correspondientes.
 */
const useSeason = (): 'winter' | 'autumn' | 'spring' | 'summer' => {
  const month = new Date().getMonth() + 1

  if (month >= 3 && month <= 5) return 'spring'
  if (month >= 6 && month <= 8) return 'summer'
  if (month >= 9 && month <= 11) return 'autumn'
  return 'winter'
}

export default useSeason
