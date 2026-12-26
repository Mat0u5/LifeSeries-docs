#  `/trivia` Command

Manage the Trivia wildcard in Wild Life.

::: info Availability
This command is only available in **Wild Life**.
:::

---

## Commands

<div class="command-block">

### `/trivia resetUsed`

Resets the stored trivia questions marked as used. Recommended to run before the first session (if any prior testing was done), to prevent any circumstances with duplicate questions.

```
/trivia resetUsed
```

**Permissions:** Operator

</div>

<div class="command-block">

### `/trivia assign`

This command allows you to pre-assign what someone's trivia question will be.

```
/trivia assign <player/s> <difficulty> <question>
/trivia assign <player/s> reset
```

**Arguments:**
- `<player/s>` - Target player or players
- `<difficulty>` - The task difficulty - `easy`, `normal` or `hard`
- `<question>` - The trivia question you want to assign - command suggestions show all possibilities

- `reset` - Resets any pre-assigned trivia, so it will be random again

**Permissions:** Operator

:::info
You can only assign existing trivia (those in the files).
:::

</div>

<div class="command-block">

### `/trivia bot`

Spawns the trivia bot for a player/s

```
/trivia bot spawn <player/s>
```

**Arguments:**
- `<player/s>` - Target player or players

**Permissions:** Operator

</div>

<div class="command-block">

### `/trivia punishment`

Sets / clears the trivia punishment for players.

```
/trivia punishment clear <player/s>
/trivia punishment set <player/s> <punishment>
```

**Arguments:**
- `<player/s>` - Target player or players
- `<punishment>` - one of: `random`, `slippery_ground`, `hunger`, `beeswarm`, `moonjump`, `robotic_voice`, `binding_armor`, `ravager`, `hearts`, `infestation`, `gigantification`

**Permissions:** Operator

</div>

<div class="command-block">

### `/trivia resetUsed`

Resets which trivia questions have already been used, so they can all show up again.

```
/trivia resetUsed
```

**Permissions:** Operator

</div>

---

## Trivia Textures

<div class="command-block">

### `/trivia textures list`

Shows a list of uploaded trivia textures.

```
/trivia textures list
```

**Permissions:** Operator

</div>

<div class="command-block">

### `/trivia textures info`

Shows information on how to create and add trivia textures.

```
/trivia textures info
```

**Permissions:** Operator

::: tip Custom Textures
This command provides instructions for creating custom trivia skins to personalize each player's trivia bot.
:::

</div>

<div class="command-block">

### `/trivia textures reload`

Reloads the trivia bot textures from the config files.

```
/trivia textures reload
```

**Permissions:** Operator

::: info When to Use
Use this after adding / editing trivia texture files to apply them without restarting the server.
:::

</div>

---

## Configuration

::: tip Custom Trivia Questions
You can add custom trivia questions, read more in [Wild Life Trivia](/config/wild-life-trivia)
:::

---

## Related Pages

- [Wildcard Command](/commands/detailed/wildcard) - Managing wildcards
- [Wild Life Guide](/seasons/wild-life) - Full Wild Life mechanics
- [Wild Life Trivia](/config/wild-life-trivia) - Custom trivia questions
- [Config Overview](/config/overview) - Configure settings

---

::: details Command Permissions Summary

| Command              | Permission Required |
|----------------------|---------------------|
| `/trivia assign`     | Operator            |
| `/trivia bot`        | Operator            |
| `/trivia punishment` | Operator            |
| `/trivia resetUsed`  | Operator            |
| `/trivia texture`    | Operator            |
| `/trivia resetUsed` | Operator            |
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