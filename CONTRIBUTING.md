# Contributing to Prism

A single counterexample can improve an investigation. Start with a fictional claim, the smallest set of CSV rows that demonstrates it, and what you expected Prism to conclude.

## Before opening a pull request

1. Fork Prism and create a branch from main. Keep one change per pull request.
2. Open index.html locally. Keep the application self-contained and usable offline. The web demo must accept only built-in examples.
3. Run **node test.cjs** with Node.js 24. Add a regression test for any changed rule. Keep the event dictionary, README and sample consistent.
4. Check both modes, keyboard controls, narrow screens, the selected group's JSON and print preview. Edit one row to verify that old results disappear.
5. Describe the user problem and your checks. Include a screenshot for visible changes with synthetic data only.

## Training contributions

Introduce one concept, ask a question before revealing the answer, explain why a tempting answer fails, and give the learner one fact to change. Include a sample handover. Plain English and Telugu written in Latin script are welcome.

Use only original or appropriately licensed content. Never submit customer data, proprietary training material, live samples or credentials. See [SECURITY.md](SECURITY.md) for private reporting.
