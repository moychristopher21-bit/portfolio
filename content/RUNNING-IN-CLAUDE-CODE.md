# Running the master prompt in Claude Code

1. **Fill the gaps first.** Open `content/cv.md` and `content/projects.md` and replace the `[PLACEHOLDER]` items you can (at minimum: LinkedIn URL, Figma link, lacrosse line). Anything left will show up in Claude's placeholder report.
2. **Pick your choices.** In `content/master-prompt.md`, change the accent color, fonts, or target roles if you don't like the proposals.
3. **Get the files locally.** Merge the content PR, then in a terminal:
   ```bash
   git clone https://github.com/moychristopher21-bit/portfolio.git   # or: cd portfolio && git pull
   cd portfolio
   git checkout -b site-rebuild
   ```
4. **Start Claude Code** in that folder: run `claude` (or open the folder in the Claude desktop app / claude.ai/code).
5. **Switch to plan mode** by pressing Shift+Tab until the footer says "plan mode".
6. **Paste the prompt.** Copy everything inside the code block in `content/master-prompt.md` and paste it. (Or type: `Follow the instructions in content/master-prompt.md`.)
7. **Review the plan.** Check that it says Next.js on Vercel with an `/api/chat` route, the file list looks sane, and it asks before installing packages. Answer its open questions, then approve.
8. **Phase 1, one page at a time.** When it pauses, run `npm run dev`, open http://localhost:3000, and check it at phone width (375px, browser dev tools) and desktop (1440px). Ask for fixes in plain words.
9. **Deploy.** At vercel.com: Add New → Project → import `moychristopher21-bit/portfolio` → Deploy. Each push gives you a preview link. Turn off GitHub Pages in the repo settings once Vercel is live.
10. **Phase 2.** Tell Claude "Phase 1 approved, start Phase 2." Before testing, create an API key at console.anthropic.com, set a monthly spend limit under Billing/Limits there, then in Vercel add `ANTHROPIC_API_KEY` (and `ANTHROPIC_MODEL` if you want a different model) under Project → Settings → Environment Variables, and redeploy.
11. **Check the tests.** Make sure the 10-question test report shows the bot saying "I don't know", redirecting salary, and refusing the injection before you share the link.
