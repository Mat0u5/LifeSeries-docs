# Final Life

## Overview

Final Life is the eighth season of the Life Series.

The main twists of Final Life are:
 - Final Life Boogeyman
 - The In-Between

## Final Life Boogeyman

The Boogeyman in final life is quite different from other seasons, however there are some similarities, such as them being able to attack anyone.

They do not get cured when they kill another player.

They are an anonymous player without a name tag, and they do not appear on the tab list. Their armor is fully invisible.

You can choose who the Boogeyman is with the [`/boogeyman finalLife add`](/commands/detailed/boogeyman-finallife) command.

The Boogeyman starts the session in spectator. Once 15 minutes of the session have passed (configurable), they can press a keybind (by default "C") to spawn in at their current location.

Players near the Boogeyman also hear a heartbeat sound, which gets faster and louder the closer they are to the boogeyman. The Boogeyman can turn this on or off with `/boogeyman heartbeat` (on by default).

Upon death, they lose a life and "leave" the server, returning next session.

:::tip Boogeyman Skin
You can change the Boogeyman skin in `config/lifeseries/finallife/boogeyman.png`

If the skin uses the slim model, name it `boogeyman_slim.png` instead.
:::

:::tip Configurable
In the [Config](/config/overview), you can change the Boogeyman's username, name color, spawn time and heartbeat range, whether they are hidden in the tab list, whether their armor is hidden, and whether their items are unbreakable.
:::

## In-Between

Upon death, you are sent to the In-Between realm.

In the In-Between, you can see into your past through windows, and after walking far enough, you meet a Watcher, giving you a choice between two Abilities.


:::tip Configurable
More info here: [In-Between Config](/config/inbetween)
:::

### Trivia

On your third death in the In-Between, Trivia Bot comes to visit you and gives you a question.

:::tip Configurable
More info here: [Final Life Trivia](/config/final-life-trivia)
:::


## Abilities

You can view your current abilities by pressing a keybind (by default "J").

Abilities get progressively more pvp-related and less passive the more deaths you're on.

Each ability also gives you extra hearts.

### Ability Types

Every ability has a type, which decides on which deaths it can show up.

| Type     | Deaths | Abilities per player |
|----------|--------|----------------------|
| Green    | 1-3    | 2                    |
| Yellow   | 2-4    | 1                    |
| Red      | 3-5    | 1                    |
| Dark Red | 4-5    | 1                    |

### Ability Keybinds

Some abilities are triggered by a keybind. Those are: Ground Pound, Invisibility, Parry, Ride Ravager, Smoke Screen, Summon, Summon Vexes and Throw End Crystals.

Each of them is assigned to the first free ability slot when you get it. The default keys for slots 1 to 5 are `C`, `X`, `Z`, `U` and `I`. By default, you can only get one keybindable ability though.

### Ability List

These are the default values.

| Ability               | Type      | Hearts | Description                                                                                                                                     |
|-----------------------|-----------|--------|-------------------------------------------------------------------------------------------------------------------------------------------------|
| Blast Resistance      | Green     | +1     | Take 75% less explosion damage.                                                                                                                 |
| Extra Reach           | Green     | +1     | +0.5 blocks of attack reach. (1.20.5+ only)                                                                                                     |
| Feather Falling       | Green     | +1     | Permanent Feather Falling IV, in addition to your armor enchantments.                                                                           |
| Fire Resistance       | Green     | +2     | Take 50% less fire damage.                                                                                                                      |
| Haste                 | Green     | +3     | Permanent Haste II.                                                                                                                             |
| Knockback Resistance  | Green     | +3     | Take 75% less knockback.                                                                                                                        |
| More Drops            | Green     | +3     | One extra level of Looting and Fortune.                                                                                                         |
| Projectile Protection | Green     | +2     | Take 50% less projectile damage.                                                                                                                |
| Resistance            | Green     | +1     | Permanent Resistance I.                                                                                                                         |
| Saturation            | Green     | +1     | Regenerate health twice as fast when your hunger bar is nearly full.                                                                            |
| Smaller               | Green     | +3     | Your model and hitbox are slightly smaller. (1.20.5+ only)                                                                                      |
| Speed                 | Green     | +3     | Permanent Speed I.                                                                                                                              |
| Air Jump              | Yellow    | +1     | Double jump in mid-air. Up to 3 charges.                                                                                                        |
| Dash                  | Yellow    | +1     | Double-tap a movement key to dash 4 blocks in that direction. Up to 3 charges.                                                                  |
| Health Vision         | Yellow    | +4     | See other players' health underneath their name tags.                                                                                           |
| Second Wind           | Yellow    | +3     | When you drop below 5 hearts, quickly heal back up to 12.                                                                                       |
| Shield Bash           | Yellow    | +3     | Attack while blocking with a shield to launch back nearby players.                                                                              |
| Grappling Crossbow    | Red       | +2     | Left-click with a crossbow to fire a grappling hook, left-click again to pull yourself after it. Up to 3 charges.                               |
| Snail Protect         | Red       | +1     | A snail on your shoulder blocks a hit from a player, then goes after the attacker.                                                              |
| Summon                | Red       | +10    | Summons a waiting player, who then shares your health and lives. See [`/ability options summon`](/commands/detailed/ability#summon-ability).    |
| Throw Axes            | Red       | +2     | Hold right-click with an axe to charge, then left-click to throw it.                                                                            |
| Throw Swords          | Red       | +2     | Hold right-click with a sword to charge, then left-click to throw it.                                                                           |
| Trident               | Red       | +1     | Right-click after throwing the trident to pull yourself to it. Left-click to spin it, blocking arrows and pushing back players in front of you. |
| Ground Pound          | Dark Red  | +2     | Slam down from mid-air, and levitate everyone within 6 blocks. Also deals damage when slamming from 5 blocks or higher.                         |
| Invisibility          | Dark Red  | +2     | Turn fully invisible with Speed I for 7 seconds. Hitting a player or getting hit ends it early.                                                 |
| Parry                 | Dark Red  | +2     | Counter the next attack while holding a weapon. The attacker takes damage, is knocked back and stunned.                                         |
| Ride Ravager          | Dark Red  | +3     | Summon a ravager and ride it. Hold jump to charge, and press the key again to switch to mining mode, which breaks blocks in the way.            |
| Smoke Screen          | Dark Red  | +2     | Throw a smoke bomb that blinds other players within 6 blocks for 5 seconds.                                                                     |
| Summon Vexes          | Dark Red  | +2     | Summon 3 vexes that attack whoever you hit, or whoever hits you. Press the key again to dismiss them.                                           |
| Throw End Crystals    | Dark Red  | +1     | Summon an end crystal above your head, then press the key again to throw it.                                                                    |

:::tip Configurable
In the [Config](/config/overview), you can disable any ability, change its type and hearts, and tweak its cooldown, range, and more. You can also change on which deaths each ability type shows up.
:::

## Final Death

When you lose your last life, you enter the In-Between one last time, where the credits play and reveal who the Boogeyman was.

Once only one player remains, the world border closes in on the winner, and after a minute they die as well, so that they can see the credits too.

:::tip Configurable
The automatic death of the winner can be turned off with the `Automatic Final Death` option in the [Config](/config/overview).
:::

While in the original series, the players also go to the room with the CRT screens, this is not a feature in the mod because any sort of video files take up an insane amount of storage space, so only a couple of them would be larger than the entire mod currently is. To get an idea of how much the original was, BreadLoaf, one of the original developers has confirmed the modpack was over 40GB.

This mod also does not recreate the room with the couch where you can see the gameplay of others. This is mainly because since it records players' screens, it would be a breach of privacy -  and I am definitely not comfortable adding anything like that to my mod. Not to mention the strain it would have on the server's networking and the players' as well.

## Commands
- [`/inbetween`](/commands/detailed/inbetween)
- [`/ability`](/commands/detailed/ability)
- [`/boogeyman`](/commands/detailed/boogeyman-finallife)
- [`/trivia`](/commands/detailed/trivia-finallife)
- [`/snail`](/commands/detailed/snail) - Names and textures for the Snail Protect ability

## Lives
All players are given 6 lives at the beginning of the first session.

:::info Life Colors
- Dark Green = 6 lives
- Green = 5 lives
- Yellow = 4 lives (hostile towards greens)
- Orange = 3 lives (hostile towards greens)
- Red = 2 lives (hostile towards yellows and greens)
- Dark Red = 1 life (hostile towards everyone)
:::

Players are not allowed to *initiate combat* unless they are hostile towards that life color (see above), unless in self defence from a player that *initiated combat* against them.

:::info Initiate Combat
Initiate Combat = causing any unlawful act, such as: attacking, griefing, stealing, trapping,...<br>
Combat stops once both parties flee or once a peace agreement is reached.
:::

---

## Related Pages

- [Selecting a Season](/guide/selecting-season) - A guide to selecting a season
- [Config Overview](/config/overview) - Configure the mod settings
- [Feature Overview](/features/overview) - More info about all the features of the mod