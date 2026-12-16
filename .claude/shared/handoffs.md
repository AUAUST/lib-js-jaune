<!-- @reference @auaust/engrenage/metalbrain/shared/handoffs.md -->

# Resume prompts and handoffs

Transfer texts the main session writes for a later session, held as Writing › Transfer texts states.

- **Resume prompt**, the transfer text the user sends after compacting the session: a chat reply in a Markdown code block holding pointers to sources, facts and leads known only in the session or hard to re-derive, and the approach and steps the session settled, which the resume takes over; never reflection or search history.
- **Handoff**, a resume prompt deferred to a later session, ending one whose goal the user considers reached while work stays open: a file, `.ai/handoffs/<topic>.md`, unless the user asks for it in chat, deleted by the session taking it over. In place of approach and steps, it holds the session's findings: each one done or handled as a gist with a pointer to where it lives, never restating what was implemented; each one leaving work open with the work it makes necessary. Split per role when the user asks: a `<topic>-<role>.md` file per role it holds work for, carrying what that role can handle and the gists of handled findings bearing on its work, and, when something fits no role, one for it.

<!-- @end -->
