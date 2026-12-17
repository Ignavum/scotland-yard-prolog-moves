# scotland-yard-prolog-moves
This repository aims to create a Prolog (SWI-Prolog) file with all possible moves in the Scotland Yard boardgame.

- `scotland-yard-map.json`: the board as data, and the only place to change it. Station positions are pixels on `ScottlandYardField.jpg`.
- `scotland-yard-moves.pl`: the Prolog module to load. It adds the rules to the generated facts in `scotland-yard-facts.pl`.
- `tools/`: two small TypeScript scripts, one to try the moves and one to generate the facts. The Prolog files work without them.

## Try it
The scripts need Node 22.18 or newer. SWI-Prolog doesn't have to be installed, it comes with `npm install`.

```
cd tools
npm install
node prolog.ts
```

Example: all stations that can be reached from station 1 by cab, cab and bus.

```prolog
?- setof(C, A^B^(scotlandYardMoveBi(1,A,cab), scotlandYardMoveBi(A,B,cab), scotlandYardMoveBi(B,C,bus)), Cs).
Cs = [46, 58].
```

The transports are `cab`, `bus`, `underground` and `ferry`. In the game only Mr. X can take the ferry, so leave those moves out for the detectives.

With an installed SWI-Prolog, load the module first with `use_module('scotland-yard-moves.pl').`

## Change the map
Edit `scotland-yard-map.json`, then run `node generate.ts` in `tools`. It checks the map and writes `scotland-yard-facts.pl`.

Each connection is listed once, with the smaller station as `from`.
