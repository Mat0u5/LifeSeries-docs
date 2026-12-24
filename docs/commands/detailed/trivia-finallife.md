#  `/trivia` Command

Manage the In-Between trivia in Final Life.

::: info Availability
This command is only available in **Final Life**.
:::

---

## Commands

<div class="command-block">

### `/trivia preassign`

This command allows you to pre-assign what someone's next trivia question will be.

```
/trivia preassign <player/s> <question>
/trivia preassign <player/s> reset
```

**Arguments:**
- `<player/s>` - Target player or players
- `<question>` - The trivia question you want to assign - command suggestions show all possibilities
- `reset` - Resets any pre-assigned trivia, so it will be random again

**Permissions:** Operator

:::info
You can only assign existing trivia (those in the files).
:::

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

## Configuration

::: tip Custom Trivia Questions
You can add custom trivia questions, read more in [Final Life Trivia](/config/final-life-trivia)
:::

---

## Related Pages

- [Final Life Guide](/seasons/final-life) - Full Final Life mechanics
- [Final Life Trivia](/config/final-life-trivia) - Custom trivia questions
- [Config Overview](/config/overview) - Configure settings

---

::: details Command Permissions Summary

| Command              | Permission Required |
|----------------------|---------------------|
| `/trivia preassign`  | Operator            |
| `/trivia resetUsed`  | Operator            |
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