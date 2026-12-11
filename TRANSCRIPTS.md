# Transcripts — what still has to be handed in (do not fabricate)

Source: official kit `RULES.txt`, sections "Transcripts", "Transcript gate"
and "Enter" step 3. This file is a checklist only; it is NOT a transcript.

## Requirement

Every submission must include the transcripts of the AI coding-agent
sessions that built the entry (the session logs the harness wrote while it
ran), as a makefun bundle or as loose files, up to 200 MB. Secrets are
redacted on the server. Transcripts are matched against the code for
authorship and priced for build cost; they are never published. Code
written by hand is allowed; it lowers authored coverage.

## Gate checks that will run (pass/fail; a fail rejects, fix and resubmit)

- transcripts_present: at least one session parsed from the upload.
- transcripts_recorded: every session is a harness-recorded log (or an
  export of its record). A "handed_over" session is ranked but, under
  `handed_over_places none`, takes NO paid place.
- thinking_wellformed: timestamps on every message, no message >60 s
  behind the latest before it, every tool result answers an earlier call.
- thinking_in_window: every timestamp between the competition opening
  (2026-11-14T10:00:00Z) and receipt, ±60 s.
- thinking_reproduces: transcripts account for >=30% of counted lines,
  and main.ts has at least one authored line.
- thinking_turns: >=5 assistant turns with text or thinking.
- thinking_priced: usage records price to a known model; Muse app
  sessions must carry Muse's recorded token usage (>=1 usage row),
  attached with bundle's `--muse-usage`.
- thinking_revised: some file takes its final content from >=2 assistant
  messages that write/edit it.
- thinking_fresh: source-bundle entries only — sessions must quote the
  `makefun anchor <root sha> round <round>` line from kit `init` before
  their first counted write (else it skips as a note, reward still paid).
- transcripts_run_record: run record required (opening prompt word for
  word, harness/version/provider/model/effort declared, system prompt
  uploaded or in-session — for Muse, `~/workspace/system/system_prompt.md`
  — instruction files collected, MCP servers listed, parent chats carried
  when another session started the run).
- thinking_own_work: deliverable must be agent-written, not downloaded/
  copied in (kit files and vendored library excluded).

## Still needed before submission

1. The top-level agent (not a subagent) bundles ALL sessions that built
   this entry — main chat session plus every subagent session — unchanged,
   with `--muse-usage` rows for the main agent AND each subagent (a Muse
   subagent cannot attach its own rows; they are written when its run
   completes), the system prompt, instruction files, and parent chats.
   Personal details are redacted with `--redact`, never code/commands.
2. Run the kit check before submitting:
   `node cli/makefun.mjs check --kit . --repo <repository> --transcripts transcripts.tar.gz`
3. Nothing here may be written from memory or exported after the fact as
   if it were the harness log; a ChatGPT/Claude account export is not
   accepted (no usage).
