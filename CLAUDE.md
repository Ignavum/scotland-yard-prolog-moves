# Scotland Yard moves in Prolog

A small hobby project. The README explains the files and how to run them.

## Checks
Run all three in `tools/` before calling a change done:
- `npm run typecheck`
- `node generate.ts`: checks the map, then rewrites `scotland-yard-facts.pl`. Commit that file together with the map change.
- `echo halt. | node prolog.ts`: loads the Prolog files and exits with 1 if that fails.

There is no ESLint on purpose: the setup should stay minimal for two short scripts. The other TypeScript rules apply.

## The map
- `scotland-yard-map.json` describes the board on `ScottlandYardField.jpg`, and that photo decides. The connections were read from it first and only then compared with 13 published lists.
  They are in these GitHub repos: AlexElvers/scotland-yard-data, ZikZhao/Scotland-Yard-2024, anyc/londonlaw, inejc/scotland-yard, tim-koehler/ScotlandYard, geeksam/Scotland-Yard, azharkhan/scotland-yard, frog32/scotland-yard, shogo54/scotland-yard-game, AaronWang04/Scotland-Yard, banagg/ScotlandYard, Bebo457/Cyber-Yard and ettoremodina/ShadowChase.
- Don't add a connection because other lists have it. 13-14 by cab is in most of them, but that street shows only bus and underground on this board.
- Where cab lines meet without a station, every pair of stations they join is connected: 58/74/75, 60/61/76 and 129/142/143.
