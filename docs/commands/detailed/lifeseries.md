#  `/lifeseries` Command

The main command for managing the Life Series mod.

::: info Availability
This command is **always available**, regardless of whether a series has been selected.<br>
You can also use the shorter `/ls` alias, for example `/ls config`.
:::


---

## Series Selection Commands

<div class="command-block">

### `/lifeseries chooseSeries`

Opens an interactive GUI menu to select a Life Series season.

```
/lifeseries chooseSeries
```

**Requirements:** Life Series mod client-side

**Permissions:** Operator

::: warning Client-side required
This command only works when you have the mod installed client-side.<br>
You can use the `/lifeseries setSeries` command if you do not (see below).
:::

</div>

<div class="command-block">

### `/lifeseries setSeries`

Sets the current Life Series season using a command.

```
/lifeseries setSeries <series>
/lifeseries setSeries <series> confirm
/lifeseries setSeries <series> confirm [<args>]
```

**Arguments:**
- `<series>` - The season to select (see table below)
- `confirm` - Optional flag to override existing series selection
- `[<args>]` - Optional arguments from the following list: `-noGui`, `-noChatFeedback`, `-keepLives`, `-keepSession`.

**Available Series:**

| Season                    | `<series>`    |
|---------------------------|---------------|
| Third Life                | `thirdlife`   |
| Last Life                 | `lastlife`    |
| Double Life               | `doublelife`  |
| Limited Life              | `limitedlife` |
| Secret Life               | `secretlife`  |
| Wild Life                 | `wildlife`    |
| Past Life                 | `pastlife`    |
| Nice Life                 | `nicelife`    |
| Final Life                | `finallife`   |
| Real Life  (April Fools)  | `reallife`    |
| Simple Life (April Fools) | `simplelife`  |

**Examples:**
```
# Select Secret Life
/lifeseries setSeries secretlife

# Change to Wild Life (overriding current selection)
/lifeseries setSeries wildlife confirm
```

**Permissions:** Operator

::: info Using `confirm`
The `confirm` flag is **required** when you have already selected a season.<br>
This is done to prevent accidental season changes - (and losing data, such as lives).
:::

</div>

---

## Information Commands

Quick commands to check your current setup and mod details.

<div class="command-block">

### `/lifeseries getSeries`

Displays which Life Series season is currently active.

```
/lifeseries getSeries
```

**Permissions:** None required

</div>

<div class="command-block">

### `/lifeseries version`

Shows the installed version of the Life Series mod.

```
/lifeseries version
```

**Permissions:** None required

</div>

<div class="command-block">

### `/lifeseries credits`

Displays mod credits.

```
/lifeseries credits
```

**Permissions:** None required

</div>

<div class="command-block">

### `/lifeseries wiki`

Gives you a link to this wiki.

```
/lifeseries wiki
/lifeseries help
```

**Permissions:** None required

</div>

<div class="command-block">

### `/lifeseries discord`

Gives you a link to the mod Discord server.

```
/lifeseries discord
```

**Permissions:** None required

</div>

<div class="command-block">

### `/lifeseries worlds`

Gives you a link to download the pre-made worlds, which have the seeds of the original worlds.

```
/lifeseries worlds
```

**Permissions:** Operator

</div>

---

## Config Commands

<div class="command-block">

### `/lifeseries config`

Opens the mod's config GUI.

```
/lifeseries config
/lifeseries config set <key> <value>
/lifeseries config setEvent <key> <canceled> <value>
/lifeseries config get <key>
/lifeseries config reset <season>
```

**Arguments:**
- `set <key> <value>` - This modifies the config via commands, does not require the mod client side.
- `setEvent <key> <canceled> <value>` - This modifies the config **events* via commands, does not require the mod client side.
- `get <key>` - Shows you the value of a key. In case of an integer value, the command return value is set to match.
- `reset <seaoson>` - Fully resets the config of a given season.

**Requirements:** Life Series mod client-side

**Permissions:** None required for the default, Operator for the set/get variants.

::: info Permissions
Even though anyone can use this command, those **without operator permissions** will only be able to modify the client-side config, meaning that they will not be able to alter gameplay in any way.<br>
You must have operator permissions to access the server-side config.
:::

::: warning Client-side required
This command only works when you have the mod installed client-side.
:::

::: tip Manual Editing Config
You can also edit config files directly in `config/lifeseries/` in the running directory.
:::

</div>

<div class="command-block">

### `/lifeseries config reset`

Resets the entire config of a given season.

```
/lifeseries config reset <series>
/lifeseries config reset <series> confirm
```

**Arguments:**
- `<series>` - The season to reset
- `confirm` - Acknowledges the warning and proceeds.3

**Permissions:** Operator

::: info Using `confirm`
The `confirm` flag is **required**.<br>
This is done to prevent accidental deletions.
:::

::: tip Backups
The old files are not lost, they get moved to `config/lifeseries/_deleted/<date>`.
:::

</div>

<div class="command-block">

### `/lifeseries reload`

Reloads all Life Series config files.

```
/lifeseries reload
```

**Alternative:** You can also use `/reload` (vanilla Minecraft command)

**Permissions:** Operator

</div>

---

## Mod Control Commands

<div class="command-block">

### `/lifeseries disable`

Temporarily disables all Life Series mod functionality.

```
/lifeseries disable
```

**Permissions:** Operator

::: info Note
This disables almost all features without removing the mod. Use `/lifeseries enable` to turn them back on.
:::

</div>

<div class="command-block">

### `/lifeseries enable`

Re-enables the Life Series mod functionality if it was previously disabled with `/lifeseries disable`.

```
/lifeseries enable
```

**Permissions:** Operator

</div>


---

## Related Pages

- [Selecting a Season](/guide/selecting-season) - A guide to selecting a season
- [Config Overview](/config/overview) - All available settings

---

::: details Command Permissions Summary

| Command                    | Permission Required |
|----------------------------|---------------------|
| `/lifeseries chooseSeries` | Operator            |
| `/lifeseries setSeries`    | Operator            |
| `/lifeseries getSeries`    | None                |
| `/lifeseries version`      | None                |
| `/lifeseries credits`      | None                |
| `/lifeseries wiki`         | None                |
| `/lifeseries discord`      | None                |
| `/lifeseries worlds`       | Operator            |
| `/lifeseries config`       | Variable            |
| `/lifeseries reload`       | Operator            |
| `/lifeseries disable`      | Operator            |
| `/lifeseries enable`       | Operator            |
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