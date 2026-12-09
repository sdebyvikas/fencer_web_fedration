import { after, before, test } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "vite";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

let server;
let domain;
let storage;
let samples;
let CreatedTournamentsTable;
let MeritCertificate;
let ParticipationCertificate;

before(async () => {
  server = await createServer({
    server: { middlewareMode: true },
    appType: "custom",
  });
  domain = await server.ssrLoadModule(
    "/src/features/tournaments/static-view/domain.ts",
  );
  storage = await server.ssrLoadModule(
    "/src/features/tournaments/static-view/storage.ts",
  );
  samples = await server.ssrLoadModule(
    "/src/features/tournaments/static-view/mock-data.ts",
  );
  ({ CreatedTournamentsTable } = await server.ssrLoadModule(
    "/src/features/tournaments/static-view/components/created-tournaments-table.tsx",
  ));
  ({ MeritCertificate } = await server.ssrLoadModule(
    "/src/features/tournaments/static-view/components/merit-certificate.tsx",
  ));
  ({ ParticipationCertificate } = await server.ssrLoadModule(
    "/src/features/tournaments/static-view/components/participation-certificate.tsx",
  ));
});

after(async () => {
  await server?.close();
});

function draft(overrides = {}) {
  return {
    name: "  Historical Open  ",
    sport: "Badminton",
    level: "National",
    gender: "Mixed",
    category: "Senior",
    conductedDate: "2025-11-20",
    venue: "  Delhi Arena  ",
    ...overrides,
  };
}

function memoryStorage() {
  const data = new Map();
  return {
    getItem: (key) => data.get(key) ?? null,
    setItem: (key, value) => data.set(key, value),
  };
}

test("new historical events preserve basic details and start completed with no results", () => {
  const tournament = domain.createStaticTournament(draft());
  assert.equal(tournament.name, "Historical Open");
  assert.equal(tournament.venue, "Delhi Arena");
  for (const field of ["sport", "level", "gender", "category", "conductedDate"])
    assert.equal(tournament[field], draft()[field]);
  assert.equal(tournament.status, "COMPLETED");
  assert.deepEqual(tournament.participants, []);
  assert.deepEqual(tournament.winners, []);
  assert.ok(tournament.id);
  assert.notEqual(tournament.id, domain.createStaticTournament(draft()).id);
});

test("empty names, impossible dates and future completed events are rejected", () => {
  for (const overrides of [
    { name: " " },
    { conductedDate: "2025-02-30" },
    { conductedDate: "invalid" },
    { conductedDate: "2999-01-01" },
  ]) {
    assert.throws(() => domain.createStaticTournament(draft(overrides)));
  }
});

test("participants are unique and match event gender", () => {
  const tournament = domain.createStaticTournament(draft());
  const [male, female] = samples.STATIC_PARTICIPANTS;
  assert.equal(
    domain.updateParticipants(tournament, [male, female]).participants.length,
    2,
  );
  assert.throws(
    () => domain.updateParticipants(tournament, [male, male]),
    /only be added once/,
  );
  assert.throws(
    () =>
      domain.updateParticipants({ ...tournament, gender: "Male" }, [female]),
    /gender/,
  );
  assert.deepEqual(tournament.participants, []);
});

test("winner selection rejects duplicate athletes, duplicate places, outsiders and skipped positions", () => {
  const tournament = domain.updateParticipants(
    domain.createStaticTournament(draft()),
    samples.STATIC_PARTICIPANTS.slice(0, 4),
  );
  const [first, second] = tournament.participants;
  for (const winners of [
    [
      { participantId: first.id, position: 1 },
      { participantId: first.id, position: 2 },
    ],
    [
      { participantId: first.id, position: 1 },
      { participantId: second.id, position: 1 },
    ],
    [{ participantId: "outsider", position: 1 }],
    [{ participantId: first.id, position: 2 }],
    [
      { participantId: first.id, position: 1 },
      { participantId: second.id, position: 3 },
    ],
  ])
    assert.throws(() => domain.updateWinners(tournament, winners));
});

test("placed participants cannot be removed until results are changed or cleared", () => {
  const tournament = structuredClone(samples.INITIAL_STATIC_TOURNAMENTS[0]);
  assert.throws(
    () =>
      domain.updateParticipants(tournament, tournament.participants.slice(1)),
    /before removing/,
  );
  const cleared = domain.updateWinners(tournament, []);
  assert.equal(
    domain.updateParticipants(cleared, cleared.participants.slice(1))
      .participants.length,
    7,
  );
  assert.equal(tournament.winners.length, 4);
});

test("create, add participants, assign winners, save and reload preserve results and certificates", () => {
  const browser = memoryStorage();
  const key = storage.staticStorageKey("federation-a");
  let tournament = domain.createStaticTournament(draft());
  tournament = domain.updateParticipants(
    tournament,
    samples.STATIC_PARTICIPANTS.slice(0, 6),
  );
  tournament = domain.updateWinners(
    tournament,
    tournament.participants.slice(0, 4).map((participant, index) => ({
      participantId: participant.id,
      position: index + 1,
    })),
  );
  storage.saveStaticTournaments(browser, key, [tournament]);
  const [restored] = storage.readStaticTournaments(browser, key);
  assert.deepEqual(restored, tournament);
  const expected = ["Gold", "Silver", "Bronze", null];
  for (let index = 0; index < 4; index++) {
    const award = domain.getCertificateAward(
      restored,
      restored.participants[index].id,
    );
    assert.equal(award.kind, "MERIT");
    assert.equal(award.position, index + 1);
    assert.equal(award.medal, expected[index]);
  }
  assert.equal(
    domain.getCertificateAward(restored, restored.participants[4].id).kind,
    "PARTICIPATION",
  );
  assert.equal(
    new Set(
      restored.participants.map((participant) =>
        domain.certificateNumber(restored, participant),
      ),
    ).size,
    6,
  );
  assert.notEqual(key, storage.staticStorageKey("federation-b"));
  assert.equal(
    storage.readStaticTournaments(
      browser,
      storage.staticStorageKey("federation-b"),
    ).length,
    2,
  );
});

test("certificates require saved results and registered participants", () => {
  const tournament = samples.INITIAL_STATIC_TOURNAMENTS[1];
  assert.throws(
    () => domain.getCertificateAward(tournament, tournament.participants[0].id),
    /Save the tournament results/,
  );
  assert.throws(
    () =>
      domain.getCertificateAward(
        samples.INITIAL_STATIC_TOURNAMENTS[0],
        "outsider",
      ),
    /not registered/,
  );
});

test("invalid or corrupted saved data cannot silently become valid records", () => {
  const browser = memoryStorage();
  const key = storage.staticStorageKey("test");
  for (const value of [
    "broken-json",
    "{}",
    JSON.stringify([
      {
        ...samples.INITIAL_STATIC_TOURNAMENTS[0],
        winners: [{ participantId: "outsider", position: 1 }],
      },
    ]),
  ]) {
    browser.setItem(key, value);
    assert.throws(() => storage.readStaticTournaments(browser, key));
    assert.equal(browser.getItem(key), value);
  }
  assert.throws(
    () =>
      storage.saveStaticTournaments(
        {
          setItem() {
            throw new Error("Storage is full");
          },
        },
        key,
        samples.INITIAL_STATIC_TOURNAMENTS,
      ),
    /Storage is full/,
  );
});

test("Create List renders grouped details and an actions menu for each tournament", () => {
  const html = renderToStaticMarkup(
    createElement(CreatedTournamentsTable, {
      records: samples.INITIAL_STATIC_TOURNAMENTS,
      onAction() {},
    }),
  );
  for (const text of [
    "Demo Senior Open Championship 2026",
    "Demo State U17 Championship 2026",
    "Badminton",
    "Open Championship",
    "Mixed",
    "Senior",
    "Indoor Sports Arena, Delhi",
    "4 places recorded",
    "Pending",
    "Search created tournaments",
  ])
    assert.ok(html.includes(text), text);
  assert.equal((html.match(/>Completed<\/span>/g) || []).length, 2);
  assert.equal((html.match(/aria-haspopup="menu"/g) || []).length, 2);
  assert.equal((html.match(/<th\s/g) || []).length, 6);
  for (const tournament of samples.INITIAL_STATIC_TOURNAMENTS) {
    assert.ok(html.includes(`aria-label="Actions for ${tournament.name}"`));
  }
});

test("merit and participation templates personalize every certificate including fourth place", () => {
  const tournament = samples.INITIAL_STATIC_TOURNAMENTS[0];
  for (let index = 0; index < 5; index++) {
    const participant = tournament.participants[index];
    const html = renderToStaticMarkup(
      createElement(index < 4 ? MeritCertificate : ParticipationCertificate, {
        tournament,
        participant,
      }),
    );
    for (const text of [
      participant.name,
      tournament.name,
      tournament.sport,
      tournament.category,
      tournament.level,
      tournament.gender,
      tournament.venue,
      domain.certificateNumber(tournament, participant),
    ])
      assert.ok(html.includes(text), text);
    assert.ok(html.includes(index < 4 ? "MERIT" : "PARTICIPATION"));
    if (index === 3) assert.ok(html.includes("Fourth Place"));
  }
});
