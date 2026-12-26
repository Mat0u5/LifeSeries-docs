#  `/ability` Command

Manage abilities in Final Life.

::: info Availability
This command is only available in **Final Life**.
:::

---

::: info List of Abilities (values for `<ability>`)
`air_jump`, `blast_resistance`, `dash`, `extra_reach`, `feather_falling`, `fire_resistance`, `grappling_crossbow`, `ground_pound`, `haste`, `health_vision`, `invisibility`, `knockback_resistance`, `more_drops`, `parry`, `projectile_protection`, `resistance`, `ride_ravager`, `saturation`, `second_wind`, `shield_bash`, `smaller`, `smoke_screen`, `snail_protect`, `speed`, `summon`, `summon_vexes`, `throw_axes`, `throw_end_crystals`, `throw_swords`, `trident`

See what each one does in the [Ability List](/seasons/final-life#ability-list).

`extra_reach` and `smaller` are only available in 1.20.5+.
:::

## Commands

<div class="command-block">

### `/ability add`

Adds an ability to targets.

```
/ability add <player/s> <ability>
```

**Arguments:**
- `<player/s>` - Target player or players
- `<ability>` - The ability to add (see the list above)

**Permissions:** Operator

</div>

<div class="command-block">

### `/ability remove`

Removes an ability from targets.

```
/ability remove <player/s> <ability>
```

**Arguments:**
- `<player/s>` - Target player or players
- `<ability>` - The ability to remove (see the list above)

**Permissions:** Operator

</div>

<div class="command-block">

### `/ability clear`

Removes all abilities from targets.

```
/ability clear <player/s>
```

**Arguments:**
- `<player/s>` - Target player or players

**Permissions:** Operator

</div>

<div class="command-block">

### `/ability get`

Shows current abilities.

```
/ability get
/ability get <player>
```

**Arguments:**
- `<player>` - Target player

**Permissions:** Operator

</div>

## Summon Ability

The summon ability is special in that it cannot be found in the in-between, unless you set up a player which is waiting to be summoned and is online.

These players waiting to be summoned are not visible in the tab list, and are in spectator.

You can add, remove or view these players with the `/ability options summon` command:

<div class="command-block">

### `/ability options summon add`

Adds a player to the summon waiting list.

```
/ability options summon add <player>
/ability options summon add <player> [<animation>] - selects a specific animation for the player spawn.
```

**Arguments:**
- `<player>` - Target player, does not need to be online.
- `[<animation>]` - One of `warden`, `sun` or `cherry`. If not specified, the least used animation is picked.

**Permissions:** Operator

</div>

<div class="command-block">

### `/ability options summon remove`

Removes a player from the summon waiting list.

```
/ability options summon remove <player>
```

**Arguments:**
- `<player>` - Target player, does not need to be online.

**Permissions:** Operator

</div>

<div class="command-block">

### `/ability options summon list`

Shows all currently waiting players in the summon list.

```
/ability options summon list
```

**Permissions:** Operator

</div>

<div class="command-block">

### `/ability options summon clear`

Clears all currently waiting players in the summon list.

```
/ability options summon clear
```

**Permissions:** Operator

</div>



---

## Related Pages

- [Final Life Guide](/seasons/final-life) - Full Final Life mechanics
- [Config Overview](/config/overview) - Configure hunger wildcard settings

---

::: details Command Permissions Summary

| Command            | Permission Required |
|--------------------|---------------------|
| `/ability add`     | Operator            |
| `/ability remove`  | Operator            |
| `/ability clear`   | Operator            |
| `/ability get`     | Operator            |
| `/ability options` | Operator            |
:::

<style scoped>
.command-block {
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  padding: 1.5rem;
  margin: 1.5rem 0;
}

.command-block h3 {
  margin-top: 0;
  color: var(--vp-c-brand-1);
  font-family: var(--vp-font-family-mono);
}

.command-block > *:last-child {
  margin-bottom: 0;
}
</style>