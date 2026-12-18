# Review guide for LuxuryRetailDesign

Check mobile navigation, keyboard access, enquiry delivery with a test inbox, canonical URLs, redirects and prices.

Read the trusted base branch guide. Inspect the diff independently of the author’s summary. Look for data loss, permission changes, exposed credentials and weakened tests. Check that failures are observable and reversible. Reproduce findings and cite the file, impact and missing test. Turn recurring defects into regression tests.

Run the commands in the agent checks workflow from a clean checkout. Record the result, any skipped checks, remaining risk and rollback steps. A failed or missing check needs investigation before merge. Never supply production credentials to a pull request.
