import { MatchRecord } from 'shared/store/game/GameStore'

export const buildCumulativeWinsChart = (
   playerId: number, 
   matchHistory: MatchRecord[]
): Array<{ match: string; wins: number }> => {
   if (matchHistory.length === 0) {
      return [
         { match: '0', wins: 0 },
         { match: '1', wins: 0 },
      ]
   }

   return matchHistory.reduce(
      (acc, record, idx) => {
         const prevWins = acc[acc.length - 1].wins
         const newWins = record.winnerId === playerId ? prevWins + 1 : prevWins
         acc.push({ match: String(idx + 1), wins: newWins })
         return acc
      },
      [{ match: '0', wins: 0 }] as Array<{ match: string; wins: number }>
   )
}
