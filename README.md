# VectorSpruce Prism

**Offline evidence review for phishing investigations**

A mail scanner fetched a link. The firewall allowed a connection. A sandbox ran the attachment. Can you tell the incident commander that a user clicked the link and ran the file?

Prism helps SOC analysts check five claims before writing a case note. It groups observations by attempt and host, shows which records support or contradict each claim, and flags what remains unresolved. Every finding can be traced back to the supplied evidence.

**v0.1.0** · [MIT](LICENSE) · One HTML file · No server, installation or API key

[Try the synthetic demo](https://vectorspruce.github.io/prism/) · [Download Prism](https://github.com/VectorSpruce/prism/raw/refs/heads/main/index.html) · [Sample CSV](example.csv) · [Practice case](#practice-case) · [Roadmap](#six-month-roadmap) · [Contribute](#contributing)

![Guided mode showing why a sandbox run cannot establish endpoint execution](guided.png)

## Quick start

**Try it in your browser.** The hosted demo uses synthetic data only. Answer the **Guided** question, then switch to **Analyst** and select A02. Expand **Explain my result** to compare the two opposing observations. The controls below describe the offline edition.

<details>
<summary>See Analyst mode with conflicting evidence</summary>

![Analyst view with E07 and E08 in conflict](analyst.png)

</details>


1. Download [index.html](index.html) using **Download raw file**, or select **Code → Download ZIP** and extract the archive.
2. Open `index.html` in a browser. The built-in demo uses the same eight synthetic observations as [example.csv](example.csv).
3. Choose an attempt and host under **Claim review**. Expand **Evidence trail** to inspect IDs and input line numbers.
4. Select **Export JSON** to save the selected group's observations, claim statuses, evidence references and suggested checks.

Select **Print / PDF** and choose **Save as PDF** in your browser for a printable report of the selected group. Disable browser headers and footers to omit local paths. Review the output before sharing.

To review your own example, paste normalized rows or choose **Open CSV**. After editing, select **Review evidence**. Edits invalidate the previous report so you cannot export stale results.

> [!IMPORTANT]
> Prism relies on the labels and groupings you supply. It does not read raw SIEM exports, verify source authenticity, run suspicious files or determine whether a host is compromised. Use it to review reasoning before an analyst makes a decision.

## Practice case

**Your shift is ending.** A colleague wants to close attempt `A01 / PC-07` as confirmed endpoint execution. Open the demo and decide what you would write in the handover. Which event would change your decision?

<details>
<summary>Compare your reasoning with the evidence</summary>

| Claim | Result | Reason |
| --- | --- | --- |
| Message delivered | Supported | M01 records delivery. |
| Human clicked | Unresolved | G02 identifies a scanner fetch. P04 records a proxy request without human attribution. |
| Firewall permitted | Supported | F03 records an allow decision. |
| Download completed | Unresolved | Neither the allow decision nor the request records a completed transfer. |
| Endpoint executed file | Unresolved | S05 describes a sandbox run. T06 flags a telemetry gap. |

**Example handover**

> The mail system recorded delivery and the firewall permitted a connection. The available records do not establish a human click, a completed download or execution on PC-07. Check endpoint coverage for the incident window and request process-start evidence matching the file.

</details>

**Change one fact.** Add the following synthetic row on a new line and select **Review evidence**.

```csv
E09,A01,PC-07,endpoint_execution
```

A01 now has three supported claims. Human click and download remain unresolved. The coverage warning remains visible. Switch to `A02 / PC-08` and compare E07 with E08. Before resolving the conflict, check whether the records actually describe the same execution attempt.

## How to read the results

| Status | What the supplied records show |
| --- | --- |
| Supported | At least one supporting event and no counterevidence. |
| Contrary evidence | At least one counterevent and no supporting event. |
| Conflict | Both kinds of evidence for this attempt and host. |
| Unresolved | Neither kind of evidence. Missing telemetry cannot rule out activity. |

The rules do not assign probability or severity. Verify timing, sensor coverage, user attribution and file identity independently.

<details>
<summary><strong>CSV format and event dictionary</strong></summary>

```csv
id,attempt,host,event
```

**Optional UTC timeline.** Without times the timeline preserves source order. To sort by event time, add the fifth column to every row as shown below. Supply valid UTC timestamps to the second. Ties retain source order and line references always refer to the original file.

```csv
id,attempt,host,event,utc
P02,A03,PC-09,proxy_request,2026-01-03T09:15:04Z
M01,A03,PC-09,mail_delivered,2026-01-03T09:15:00Z
```

Use [example.csv](example.csv) as a template. This is a strict subset of CSV with one of two supported headers, UTF-8, no quoted fields and one observation per row. File limit 500,000 bytes. Pasted text limit 500,000 characters. Maximum 2,000 observations.

| Field | Meaning |
| --- | --- |
| id | Unique reference back to the original event |
| attempt | Analyst-assigned ID for one action chain within one incident and time window |
| host | Pseudonym for the affected endpoint, including on context rows |
| event | One exact label from the table below |

IDs and hosts are case-sensitive, 1–64 ASCII characters, starting with a letter or digit. Later characters may include dots, underscores and hyphens. Whitespace around fields is trimmed. Separate different users, messages, files and retries with distinct attempt IDs. Never merge unrelated events based on a shared host alone.

| Claim | Supporting event | Counterevidence |
| --- | --- | --- |
| Delivery | mail_delivered | mail_rejected |
| Human click | human_click | human_click_ruled_out |
| Firewall permission | firewall_allow | firewall_deny |
| Completed download | download_complete | download_failed |
| Endpoint execution | endpoint_execution | execution_prevented |

Context labels are `scanner_fetch`, `proxy_request`, `file_present`, `sandbox_execution` and `telemetry_gap`. A coverage gap adds a warning. None of these events establishes a claim. Use counterevidence only when a record explicitly supports that interpretation. A prevention event must describe a prevented start, not a process terminated after execution.

</details>

## Privacy and safe use

The offline file processes records in the browser with no network requests or persistent app storage. Browser settings, extensions and exported reports can retain information. Use authorized, pseudonymized inputs and handle exported reports as case data. Keep real logs, customer identifiers, credentials and samples out of public issues and pull requests.

## VectorSpruce Academy

Our goal is to make hands-on security training free for learners who have never worked in a SOC. The practice case above is the first exercise available in this repository. **Academy integration is planned.**

Each proposed lesson starts with a plain-language explanation and an illustrated example. Learners predict what happened, inspect synthetic evidence in Prism, then defend their conclusion in a short incident note. Instructor notes will explain common mistakes and what new evidence would change the answer.

| Planned lab | Student task |
| --- | --- |
| Who opened the link? | Distinguish an automated scanner from a human using mail and browser records. |
| Did the file arrive? | Compare a firewall decision, a proxy response and a completed transfer. |
| Where did it run? | Separate sandbox findings from endpoint observations and assess missing coverage. |

We plan to start with English lessons and optional Tinglish explanations (Telugu written in English letters). The exercises will use fictional organizations and synthetic records.

## Six-month roadmap

These are proposed milestones, subject to testing and contributor feedback. Only the features described above as available ship in v0.1.0.

| Target | Deliverable | How we will check it |
| --- | --- | --- |
| Month 1 | Evidence quality and automated regression tests | Test retries, duplicate IDs, conflicting observations and missing coverage on every proposed change. |
| Month 2 | Guided CSV mapping for QRadar exports | Preview mappings, preserve source IDs and flag unrecognized rows. |
| Month 3 | Email and sandbox report imports | Trace each extracted observation to its source and keep sandbox events separate from endpoint events. |
| Month 4 | Cross-source timeline and incident-note review | Link conclusions to records and flag claims that need more evidence. |
| Month 5 | Academy training pack | Pilot the three labs with learners and revise unclear steps based on feedback. |
| Month 6 | Distribution and accessibility | Verify offline use on Windows and Linux, test keyboard navigation and publish a self-hosting guide. |

Longer term, we want to evaluate desktop packages, additional SIEM and EDR formats and community-authored training cases.

## Contributing

Read the [contribution guide](CONTRIBUTING.md) and [security policy](SECURITY.md).

A useful first contribution is a case where two analysts might disagree. [Open an issue](https://github.com/VectorSpruce/prism/issues/new) with a few synthetic rows, the expected status, the actual result and your reasoning. Training feedback and accessibility reports are welcome.

For a rule change, include a regression test and update the event dictionary. Explain which conclusion changes and which should remain unresolved.

### Run the tests

From the extracted project folder with Node.js 24 installed, run

```sh
node test.cjs
```

Expect `PASS`. The [test suite](test.cjs) checks the rules embedded in [index.html](index.html), including evidence references, conflicts, group isolation and input validation. Node.js is needed only for these tests.

For a browser check, duplicate an evidence ID and run the review. Verify that Prism identifies the line and disables export. Correct the ID, review again and inspect the exported JSON.

## License

[MIT License](LICENSE) · VectorSpruce contributors
