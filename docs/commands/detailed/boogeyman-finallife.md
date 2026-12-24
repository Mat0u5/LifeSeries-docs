#  `/boogeyman finalLife` Command

Manage the Final Life Boogeyman.

::: info Availability
This command is only available in **Final Life**.
:::


---

## Commands

<div class="command-block">

### `/boogeyman finalLife add`

Adds a player as the boogeyman.

They are put into spectator, and can spawn themselves in during the session via a keybind (see [Final Life Boogeyman](/seasons/final-life#final-life-boogeyman)).

```
/boogeyman finalLife add <player>
```

**Arguments:**
- `<player>` - Target player, does not need to be online

**Permissions:** Operator

</div>

<div class="command-block">

### `/boogeyman finalLife remove`

Removes a player as the boogeyman.

```
/boogeyman finalLife remove <player>
```

**Arguments:**
- `<player>` - Target player, does not need to be online

**Permissions:** Operator

</div>

<div class="command-block">

### `/boogeyman finalLife spawn`

Spawns in a boogeyman at their current location, without waiting for the spawn time. This can also be used to respawn them after a death in the same session.

```
/boogeyman finalLife spawn <player>
```

**Arguments:**
- `<player>` - Target player

**Permissions:** Operator

</div>

<div class="command-block">

### `/boogeyman finalLife despawn`

Despawns a player as the boogeyman (acts as if they died).

```
/boogeyman finalLife despawn <player>
```

**Arguments:**
- `<player>` - Target player

**Permissions:** Operator

</div>

<div class="command-block">

### `/boogeyman finalLife list`

Shows a list of all current boogeymen.

```
/boogeyman finalLife list
```

**Permissions:** Operator

</div>

<div class="command-block">

### `/boogeyman finalLife clear`

Clears all boogeymen.

```
/boogeyman finalLife clear
```

**Permissions:** Operator

</div>

<div class="command-block">

### `/boogeyman heartbeat`

Toggles your boogeyman heartbeat on/off. While it is on, players near you can hear their heartbeat.

```
/boogeyman heartbeat
```

**Permissions:** Can only be used by a boogeyman.

</div>

---

## Related Pages

- [Final Life Guide](/seasons/final-life) - Full Final Life mechanics
- [Config Overview](/config/overview) - Configure hunger wildcard settings

---

::: details Command Permissions Summary

| Command                | Permission Required |
|------------------------|---------------------|
| `/boogeyman finalLife` | Operator            |
| `/boogeyman heartbeat` | Boogeyman only      |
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