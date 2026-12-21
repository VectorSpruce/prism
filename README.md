# Prism · VectorSpruce

**Does a sandbox run prove the file executed on a user's laptop?** Prism keeps those observations separate. Review five phishing claims against a small, normalized evidence table and export a JSON report with source IDs and row numbers.

Version 0.1.0 • MIT • Single HTML file • No server, packages or API keys required

## Try the synthetic case

1. Select **Code → Download ZIP**, extract the archive and open **index.html** locally. Or download only [index.html](https://github.com/VectorSpruce/prism/raw/refs/heads/main/index.html).
2. In A01, observe that delivery and a firewall allow are supported. The scanner fetch, proxy request and sandbox execution leave human click, completed download and endpoint execution unresolved.
3. Select A02. The execution and prevention records conflict. Expand **Evidence trail** to find E07 and E08.
4. Add a new row `E09,A01,PC-07,endpoint_execution` to the sample. Click **Review evidence**. A01 now has three supported claims. A02 is unchanged.
5. **Export JSON** saves only the selected group. Check the evidence before using the report in a ticket.

## Input contract

Use [example.csv](example.csv) as a template. This is a strict subset of CSV with a fixed header, UTF-8, no quoted fields and one observation per row. File limit 500,000 bytes. Pasted text limit 500,000 characters. Maximum 2,000 observations.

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

## Boundaries and privacy

Prism applies deterministic rules to analyst-supplied labels. It cannot authenticate an event, assign events to attempts, parse raw SIEM exports, identify malware or execute samples. It does not infer causality. Review time alignment, sensor coverage, attribution and file identity independently. Unresolved means neither supporting nor contrary evidence was supplied. Both kinds produce a conflict.

The app makes no network requests and has no persistent app storage. Browser settings, extensions and downloaded JSON can retain data. Use authorized, pseudonymized inputs only. Never post real logs or samples in issues.

## Development

Run `node test.cjs` with Node.js 24 from the extracted folder. Expect PASS. The tests exercise the engine embedded in the HTML. For a browser smoke test, repeat the example above, edit an ID to duplicate another, and verify the export becomes unavailable until the input is corrected and reviewed.

Contributions are welcome. Include synthetic rows, the expected result and an explanation of any ambiguous evidence. For a rule change, update tests and this table together. [MIT license](LICENSE).
