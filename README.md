# Raycasting, explained

An interactive guide to the maths behind [cub3D](https://github.com/xxxxxxxxxx8/cub3d): how a flat map turns into rooms you can walk through.

![The playground. On the left a map from above with one red ray, on the right the room it draws.](docs/playground.png)

**[Open the guide](https://radians-and-pi-visualized-for-cub3.vercel.app/)**, or go straight to the [playground](https://radians-and-pi-visualized-for-cub3.vercel.app/#playground).

## What is in it

- **Sixteen short lessons**, from reading the map file to drawing floors and sprites. Each one ends with what to remember, the usual mistakes and a few questions for yourself.
- **[A playground](https://radians-and-pi-visualized-for-cub3.vercel.app/#playground).** Walk around, pick a ray and follow it across the grid step by step, with every variable next to it.
- **[A map checker](https://radians-and-pi-visualized-for-cub3.vercel.app/#map-validator).** Paste a map and see what a cub3D parser should complain about.

## Run it yourself

You need [Node.js](https://nodejs.org/) 20 or newer.

```sh
git clone https://github.com/xxxxxxxxxx8/radians-and-pi-visualized-for-cub3D.git
cd radians-and-pi-visualized-for-cub3D
npm install
npm run dev
```

Then open <http://localhost:3000>. `npm test` reads every page and looks for broken formulas.

| Where | What |
| --- | --- |
| `pages` | One file for each lesson and tool |
| `components` | The drawings and small simulations inside the lessons |
| `utils/engine.ts` | The raycaster behind the playground |
| `utils/mapValidation.ts` | The rules of the map checker |
| `site/siteMap.tsx` | The list of lessons |

## Good reading

- [Lode's raycasting tutorial](https://lodev.org/cgtutor/raycasting.html), which lessons 13 to 15 follow
- [Permadi's raycasting tutorial](https://permadi.com/1996/05/ray-casting-tutorial-table-of-contents/), a second way to explain the same thing
- [Game Engine Black Book: Wolfenstein 3D](https://fabiensanglard.net/gebbwolf3d/), how the game that started it all did it
