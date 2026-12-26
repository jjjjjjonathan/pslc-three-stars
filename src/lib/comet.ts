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
    process.env.COMET_ORGANIZATION_ID;

  constructor(key: string) {
    this.apiKey = key;
  }

  async listCompetitions() {
    const response = await fetch(
      `${CometAPI.baseUrl}/competition/list/active?organizationIdFilter=${CometAPI.cometOrganizationId}`,
      {
        method: 'GET',
        headers: {
          API_KEY: this.apiKey,
        },
      },
    );

    const data: Competition[] = await response.json();
    return data
      .filter((competition) => !competition.hasChildren)
      .map((competition) => ({
        id: competition.id,
        name: competition.name,
      }));
  }
}
