# Team

Owner: _to be assigned_

## What it does
Faculty, organizers and five teams with a click-to-open tree.

## Files
team.css, team.data.js, team.js, team.md

## How to edit
Names, leads and members: team.data.js. Layout and member photo display (`object-fit: contain` on a black circle): team.css. Behaviour: team.js.
For a lead/member photo use `{ name: "Full Name", image: "assets/images/members/full-name.jpeg" }` (or `{ name }` only to auto-load `assets/images/members/<name-slug>.jpeg`); missing images fall back to initials.

## Watch out
Faculty, lead and member names are placeholders. Each tree is laid out for 3 members.
View-transition animation for opening a card is disabled at 760px and below (it caused overlapping/ghost cards on phones).
An opened team card sits below the row of closed cards (not above), and on desktop the page only scrolls if the opened card starts low in the viewport, so team buttons stay visible for switching.
