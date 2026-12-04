import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { Account } from "./resources/account.js";
import { Combos } from "./resources/combos.js";
import { Content } from "./resources/content.js";
import { Events } from "./resources/events.js";
import { Games } from "./resources/games.js";
import { InsiderRadar } from "./resources/insider-radar.js";
import { LargePositions } from "./resources/large-positions.js";
import { LargeTrades } from "./resources/large-trades.js";
import { Leaderboard } from "./resources/leaderboard.js";
import { Markets } from "./resources/markets.js";
import { Mcp } from "./resources/mcp.js";
import { Onboarding } from "./resources/onboarding.js";
import { PickOfTheDayApi } from "./resources/pick-of-the-day-api.js";
import { Positions } from "./resources/positions.js";
import { Reports } from "./resources/reports.js";
import { Streaming } from "./resources/streaming.js";
import { SuspiciousTrades } from "./resources/suspicious-trades.js";
import { System } from "./resources/system.js";
import { Traders } from "./resources/traders.js";
import { UsageApi } from "./resources/usage-api.js";
import { Webhooks } from "./resources/webhooks.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * Operations tagged Account across 2 of this provider's published API definitions:
 * 0xinsider-com-openapi.json, 0xinsider-com-openapi.json. Each path carries the servers of the
 * definition it was published in.
 */
export class XinsiderCom0Client {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #account?: Account;
  #combos?: Combos;
  #content?: Content;
  #events?: Events;
  #games?: Games;
  #insiderRadar?: InsiderRadar;
  #largePositions?: LargePositions;
  #largeTrades?: LargeTrades;
  #leaderboard?: Leaderboard;
  #markets?: Markets;
  #mcp?: Mcp;
  #onboarding?: Onboarding;
  #pickOfTheDayApi?: PickOfTheDayApi;
  #positions?: Positions;
  #reports?: Reports;
  #streaming?: Streaming;
  #suspiciousTrades?: SuspiciousTrades;
  #system?: System;
  #traders?: Traders;
  #usageApi?: UsageApi;
  #webhooks?: Webhooks;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "XINSIDER_COM0_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "XinsiderCom0Client/1.0.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "1.0.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options, this.#servers, this.#rawClient);
  }

  /**
   * Identify the account and credential authenticated for a paid API request.
   */
  get account(): Account {
    return (this.#account ??= new Account(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Polymarket multi-leg combo fills, details, and live counts.
   */
  get combos(): Combos {
    return (this.#combos ??= new Combos(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Search across 0xinsider editorial content.
   */
  get content(): Content {
    return (this.#content ??= new Content(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Durable public event replay streams.
   */
  get events(): Events {
    return (this.#events ??= new Events(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Sports and esports games: both sides, schedules, provider status and the Polymarket markets
   * linked to each game.
   */
  get games(): Games {
    return (this.#games ??= new Games(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Deprecated spelling of Suspicious trades; both operations stay live as aliases until their
   * 2027-02-01 sunset (#29351).
   */
  get insiderRadar(): InsiderRadar {
    return (this.#insiderRadar ??= new InsiderRadar(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Largest current open positions from graded traders (Polymarket-only).
   */
  get largePositions(): LargePositions {
    return (this.#largePositions ??= new LargePositions(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Recent and historical large trades.
   */
  get largeTrades(): LargeTrades {
    return (this.#largeTrades ??= new LargeTrades(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Ranked trader discovery and category/strategy leaderboards.
   */
  get leaderboard(): Leaderboard {
    return (this.#leaderboard ??= new Leaderboard(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Market search, discovery, snapshots, and sharp-money flow.
   */
  get markets(): Markets {
    return (this.#markets ??= new Markets(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Remote Model Context Protocol transport.
   */
  get mcp(): Mcp {
    return (this.#mcp ??= new Mcp(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Self-serve agent registration: a sandbox key with no account, and the path to live access.
   */
  get onboarding(): Onboarding {
    return (this.#onboarding ??= new Onboarding(this.#rawClient, this.#servers));
  }

  /**
   * One sourced sharp-money call a day: the side profitable wallets are backing, with pre-game
   * odds, the holders, and the track record.
   */
  get pickOfTheDayApi(): PickOfTheDayApi {
    return (this.#pickOfTheDayApi ??= new PickOfTheDayApi(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Current prediction-market position snapshots from backend-owned mirrors.
   */
  get positions(): Positions {
    return (this.#positions ??= new Positions(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Daily, weekly, monthly, and trader export report snapshots.
   */
  get reports(): Reports {
    return (this.#reports ??= new Reports(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Resumable real-time Server-Sent Events stream of live feed envelopes.
   */
  get streaming(): Streaming {
    return (this.#streaming ??= new Streaming(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Trades whose recorded suspicion score meets the live flag threshold.
   */
  get suspiciousTrades(): SuspiciousTrades {
    return (this.#suspiciousTrades ??= new SuspiciousTrades(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Health and operational status checks.
   */
  get system(): System {
    return (this.#system ??= new System(this.#rawClient, this.#servers));
  }

  /**
   * Traders, batch lookups, timelines, and export readiness.
   */
  get traders(): Traders {
    return (this.#traders ??= new Traders(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Developer API budget and usage introspection.
   */
  get usageApi(): UsageApi {
    return (this.#usageApi ??= new UsageApi(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Signed builder webhook destinations and delivery controls.
   */
  get webhooks(): Webhooks {
    return (this.#webhooks ??= new Webhooks(this.#rawClient, this.#servers, this.#auth));
  }
}
