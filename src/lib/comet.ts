import type { MatchList } from './types';

type Competition = {
  id: number;
  name: string;
  picture?: string;
  showStandings?: boolean;
  showGoalDifference?: boolean;
  showStats?: boolean;
  hasChildren: boolean;
  active: true;
};

export default class CometAPI {
  private static readonly baseUrl = process.env.COMET_LIVE_URL;
  private readonly apiKey: string;
  private static readonly cometOrganizationId =
    process.env.COMET_ORGANIZATION_ID || '';

  constructor(key: string) {
    this.apiKey = key;
  }

  async listCompetitions() {
    const url = new URL(`${CometAPI.baseUrl}/competition/list/active`);
    url.searchParams.set('organizationIdFilter', CometAPI.cometOrganizationId);
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        API_KEY: this.apiKey,
      },
    });

    const data: Competition[] = await response.json();
    return data
      .filter((competition) => !competition.hasChildren)
      .map((competition) => ({
        id: competition.id,
        name: competition.name,
      }));
  }

  async listCompetitionMatches(
    competitionId: string,
    utcOffset: number,
    page: number,
  ) {
    const url = new URL(
      `${CometAPI.baseUrl}/competition/${competitionId}/matches/paginated/past/${utcOffset}`,
    );
    url.searchParams.set('page', page.toString(10));
    url.searchParams.set('pageSize', '12');
    url.searchParams.set('organizationIdFilter', CometAPI.cometOrganizationId);

    const response = await fetch(url, {
      method: 'GET',
      headers: {
        API_KEY: this.apiKey,
      },
    });

    const data: MatchList = await response.json();
    return data;
  }
}

/*
export const getPostsPage = createServerFn({ method: 'GET' })
  .validator((data: unknown) => pageInput.parse(data))
  .handler(async ({ data }) => {
    // Replace with your DB query (e.g., cursor/offset + limit)
    const rows = await db.posts.findMany({
      skip: data.cursor,
      take: data.limit,
      orderBy: { createdAt: 'desc' },
    })

    const nextCursor =
      rows.length === data.limit ? data.cursor + rows.length : undefined

    return { items: rows, nextCursor }
  })
*/
