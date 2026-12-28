import type { MatchList, CompetitionDetails } from './types';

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
    const pageSize = 11;
    const url = new URL(
      `${CometAPI.baseUrl}/competition/${competitionId}/matches/paginated/past/${utcOffset}`,
    );
    url.searchParams.set('page', page.toString(10));
    url.searchParams.set('pageSize', pageSize.toString(10));
    url.searchParams.set('organizationIdFilter', CometAPI.cometOrganizationId);

    const response = await fetch(url, {
      method: 'GET',
      headers: {
        API_KEY: this.apiKey,
      },
    });

    const data: MatchList = await response.json();
    return {
      matches: data.result.map((match) => ({
        ...match,
        dateTimeUTC: new Date(match.dateTimeUTC).toLocaleString('en-ca', {
          weekday: 'short',
          month: 'short',
          day: 'numeric',
          hour: 'numeric',
          minute: '2-digit',
        }),
      })),
      nextCursor: data.size / pageSize > page ? page + 1 : null,
    };
  }

  async getCompetitionDetails(competitionId: string) {
    const url = new URL(`${CometAPI.baseUrl}/competition/${competitionId}`);
    url.searchParams.set('organizationIdFilter', CometAPI.cometOrganizationId);

    const response = await fetch(url, {
      method: 'GET',
      headers: {
        API_KEY: this.apiKey,
      },
    });

    const data: CompetitionDetails = await response.json();

    return { name: data.name, picture: data.picture };
  }
}
