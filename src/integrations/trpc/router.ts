import { createTRPCRouter, publicProcedure } from './init';
import CometAPI from '#/lib/comet';
import type { TRPCRouterRecord } from '@trpc/server';
import z from 'zod';

const comet = new CometAPI(process.env.COMET_API_KEY || '');

const cometRouter = {
  listCompetitions: publicProcedure.query(async () => {
    const data = await comet.listCompetitions();
    return data;
  }),

  listMatches: publicProcedure
    .input(
      z.object({
        competitionId: z.string(),
        cursor: z.number().min(1).default(1),
      }),
    )
    .query(async ({ input }) => {
      const data = await comet.listCompetitionMatches(
        input.competitionId,
        -5,
        input.cursor,
      );
      return {
        matches: data.matches,
        nextCursor: data.nextCursor,
      };
    }),

  getCompetitionDetails: publicProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ input }) => {
      const data = await comet.getCompetitionDetails(input.id);
      return data;
    }),
} satisfies TRPCRouterRecord;

export const trpcRouter = createTRPCRouter({
  comet: cometRouter,
});
export type TRPCRouter = typeof trpcRouter;
