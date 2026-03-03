---
name: jira-bug-writer
description: "Write high-quality, complete Jira bug reports following standard QA best practices. Use this skill whenever the user wants to file a bug, write a defect report, create a Jira ticket for an issue, document a test failure, or report unexpected software behavior. Trigger on phrases like \"write a bug\", \"file a Jira ticket\", \"create a defect\", \"log a bug report\", \"help me write a ticket\", or any time a user describes a software issue and wants it formatted for Jira. Always use this skill — even for quick bugs — to ensure all critical sections are present and nothing important is omitted."
---

# Jira Bug Writer Skill

Produce a complete, well-structured Jira bug report that a developer can act on immediately
without needing to ask follow-up questions.

---

## Bug Report Template

Output the bug in this exact structure. Use Jira-compatible markdown (Jira Wiki Markup or
standard markdown depending on what the user specifies; default to standard markdown).

---

### 🐛 [BUG] <Short, descriptive summary — Component: What went wrong>

> **Summary format:** `[Component/Feature]: <Actual behavior> instead of <Expected behavior>`
> Example: `Login Page: User is not redirected to dashboard after successful login`

---

#### 📋 Bug Details

| Field            | Value                          |
|------------------|-------------------------------|
| **Priority**     | 🔴 Critical / 🟠 High / 🟡 Medium / 🟢 Low |
| **Severity**     | Blocker / Major / Minor / Trivial |
| **Type**         | Bug                            |
| **Affected Version** | e.g., v2.3.1 / Sprint 14   |
| **Environment**  | e.g., Staging / Production     |
| **Reporter**     | [Name / Role]                  |
| **Assignee**     | [Team / Developer if known]    |
| **Labels**       | e.g., `regression`, `ui`, `api` |
| **Epic/Story Link** | [Link if applicable]        |

---

#### 🧪 Test Case Reference
> Test Case ID: TC-XXXX | Test Suite: [Suite name]
> *Leave blank if not from a formal test case.*

---

#### 📝 Description

A concise paragraph explaining what the bug is, what feature it affects, and why it matters.

---

#### 🔁 Steps to Reproduce

1. Navigate to `[URL or screen]`
2. [Action performed]
3. [Next action]
4. [Continue until bug occurs]

> ⚠️ Be specific: include exact inputs, button names, and data used.

---

#### ✅ Expected Result

> Describe what **should** happen according to requirements/design/common sense.

---

#### ❌ Actual Result

> Describe exactly what **does** happen. Be factual and objective.

---

#### 🔍 Root Cause (if known)

> Optional. If you have a hypothesis or found the cause during investigation, note it here.

---

#### 💥 Impact

- **User Impact:** How does this affect end users? (e.g., "Users cannot complete checkout")
- **Business Impact:** Revenue, compliance, SLA, reputation risk
- **Affected Users:** All users / subset (e.g., "Only affects iOS Safari users")
- **Frequency:** Always reproducible / Intermittent (X% of the time) / Rare

---

#### 🌍 Environment Details

| Property          | Value                         |
|-------------------|-------------------------------|
| **OS**            | e.g., macOS 14.2 / Windows 11 |
| **Browser**       | e.g., Chrome 122 / Firefox 123 |
| **App Version**   | e.g., 3.1.0-beta              |
| **API Version**   | e.g., v2                      |
| **Device**        | e.g., iPhone 15 / Desktop     |
| **Network**       | e.g., Wi-Fi / VPN             |
| **Test Data Used**| e.g., User ID: 12345, Account: test@example.com |

---

#### 📎 Attachments

- [ ] Screenshot(s) attached
- [ ] Screen recording attached
- [ ] Log file / console output attached
- [ ] HAR file / network trace attached
- [ ] Test data file attached

> Paste relevant logs or error messages below (use code blocks):

```
[Paste error message, stack trace, or console log here]
```

---

#### 🔗 Related Issues

- Blocks: [JIRA-XXX]
- Blocked by: [JIRA-XXX]
- Duplicates: [JIRA-XXX]
- Related: [JIRA-XXX]

---

#### 💡 Suggested Fix / Workaround

> **Workaround (if any):** Describe any temporary workaround for users.
> **Suggested Fix:** If you have a technical hypothesis for the fix, add it here.

---

#### 🕐 Discovery Context

- **Found during:** Exploratory Testing / Regression / Smoke Test / UAT / Production monitoring
- **Test Cycle:** [Sprint / Release name]
- **Date Found:** YYYY-MM-DD

---

## Guidelines for Filling This Out

### Priority vs Severity
- **Priority** = business urgency (how soon it needs fixing)
- **Severity** = technical impact (how badly it breaks things)
- These are independent: a cosmetic bug on the homepage may be Low Severity but High Priority

### Writing Good Steps to Reproduce
- Each step = one action only
- Use exact text for button labels, field names (quote them)
- Specify test data: "Enter email: `test@example.com`, password: `Test@1234`"
- Include preconditions before Step 1 if needed (e.g., "User must be logged in as Admin")

### Expected vs Actual Results
- Expected: Reference requirements doc, design spec, or user story acceptance criteria when possible
- Actual: Never say "it doesn't work" — describe precisely what happens

### Summary Title Best Practices
- ✅ `Cart: Total price not updated when quantity is changed`
- ✅ `API /users/login: Returns 500 instead of 401 for invalid credentials`
- ❌ `Login broken`
- ❌ `Bug in cart`

### Severity Guide
| Severity | Criteria |
|----------|----------|
| **Blocker** | App crashes, data loss, security vulnerability, complete feature unusable |
| **Major** | Core functionality broken, no workaround available |
| **Minor** | Feature partially broken, workaround exists |
| **Trivial** | Cosmetic issue, typo, minor UI misalignment |

---

## Output Instructions for Claude

When a user describes a bug or asks to write one:

1. **Extract all available info** from their description
2. **Fill in every section** — use `[To be filled]` for missing info rather than omitting sections
3. **Flag critical missing info** at the end with: `⚠️ Missing info needed: ...`
4. **Ask clarifying questions only if** priority/severity/steps to reproduce are completely absent
5. Output the full formatted bug report ready to copy-paste into Jira
6. If the user gives partial info, make reasonable assumptions and note them clearly