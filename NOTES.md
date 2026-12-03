To run Tauri project:
`cd JPsOverlay`
`npm install`
`npm run tauri dev`

Screens:
1. InGame
2. Full camera
3. Hero Ban?
4. Map screen
5. Map pool?
    - List every map and have checkboxes
6. Starting soon
7. Roster
8. Winner screen
9. Individual player screen
    - Preferred hero, name, information, MVP

- Music widget
- Ability to flip caster camera

- Cool wipe transition for the screens
- Make the in game overlays transition in when the scene changes to ingame

Team Setup
```
{
  type: "TEAM_SETUP",
  payload: {
    team1: {
      name: "University of Nottingham",
      shortName: "UoN", // Maybe
      logo: "/assets/logos/uon.png",
      colors: { main: "#198a59", text: "#065434" }
    },
    team2: {
      name: "Nottingham Trent",
      shortName: "NTU", // Maybe
      logo: "/assets/logos/ntu.png",
      colors: { main: "#5b2c6f", text: "#28b463" }
    }
  }
}
```
Triggers:
```
{
    type: "TRIGGERS",
    payload: {
        screen: "MAP_POOL",
        listenin: { team1: false, team2: false },
        screenPopUp: { active: false, msg: "" },
        swapSides: false
    }
}
```

Match State:
```
{
  type: "MATCH_STATE",
  payload: {
    GameSpecificPayload
  }
}
```

OverwatchPayload:
```
{
    ft: 3,
    scores: { team1: 1, team2: 0 },
    currentMapIndex: 1,
    curr: { map: "", team1Ban: "", team2Ban: "" }
    prev: [
        { map: "Suravasa", team1Ban: "JetpackCat", team2Ban: "Tracer", winner: 1 },
        ...
    ]
}
```
