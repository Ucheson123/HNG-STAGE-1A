**HNG Stage 1a - Advanced Todo Card**

This is my submission for the Stage 1a interactive todo card.

**What changed from Stage 0:**
I originally built Stage 0 using React, but since Stage 1a required plain HTML, CSS, and JS, I completely rewrote the project from scratch without any frameworks. I added a functional edit mode, a status dropdown that perfectly syncs with the checkbox, dynamic priority indicators, and an expand/collapse toggle for the description. The time engine is also fully dynamic now, calculating exact days, hours, and minutes based on the due date.

**New design decisions:**
I built a custom state-driven architecture in Vanilla JS to mimic how React manages state. I also relied heavily on CSS data attributes. Instead of writing messy JavaScript to change colors or cross out text, the JS just updates a single data attribute on the main container, and the CSS automatically handles all the visual changes like the green border or the strikethrough for completed tasks.

**Any known limitations:**
There is no backend or local storage attached to this component yet. Because everything is running on the client side in local state, any edits you make or statuses you toggle will reset back to the default hardcoded values if you refresh the browser window.

**Accessibility notes:**
I made sure the entire card is fully navigable by keyboard following the strict tab flow requirements. The live time display uses aria-live polite so screen readers know it updates. The status dropdown uses an sr-only label so it remains visually clean but readable by assistive tech. Finally, I used JavaScript to manually trap and guide focus, so when you close the edit form, your cursor is safely returned to the Edit button instead of getting lost on the page.

**Live Demo:** https://hng-stage-1-a.vercel.app/