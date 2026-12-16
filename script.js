// The talk, split at every tap. Shared by the deck (index.html) and the phone remote (remote/).
// Beat n is what's on screen after the n-th tap. `say` = the words for that beat. Tap for beat n as you start its first words.
window.ROOM = 'gcgo-sc-7k2vq9xw4m';
window.RELAYS = ['https://ntfy.sh/', 'https://ntfy.envs.net/'];   // the second is only used when the first refuses a message
window.SCRIPT = [
  { id: 'title', shows: 'Title. The phone is ringing.',
    say: ['Hi Terese, hi Aine. Thank you both for making the time.', 'I’m Ryan, I’m a senior, and I’m one of the student callers at the Hub. I’d love to show you something I built for us, called GC GO Shortcuts.'] },
  { id: 'answer', shows: 'Maya picks up.',
    say: ['This is my favorite part of working at the Hub. Somebody picks up, and I get to talk with an alum about Babson.'] },
  { id: 'shift', shows: 'A whole shift in small pieces. Only one of them is talking.',
    say: ['The problem is that it’s a really small part of my shift. Most of my time goes to clicking, waiting, listening to voicemails, and logging calls that nobody answered.'] },
  { id: 'promise', shows: '“It does the clicking. We do the talking.”',
    say: ['So I built GC GO Shortcuts. It does the clicking, so that we can do the talking.'] },

  // ---------- today ----------
  { id: 'page', shows: 'The GiveCampus task page rises up.',
    say: ['Let me start with what one call looks like today. This is the task page in GiveCampus. Maya is a made-up alum, so there’s no real donor information anywhere in this demo.'] },
  { id: 'dial-today', shows: 'Click the number, confirm the call.', wait: 'Let the two clicks land.',
    say: ['I click on her number, and then GiveCampus asks me to confirm that I want to call.'] },
  { id: 'listen-today', shows: 'A new tab, the greeting, hang up, go back.', wait: 'The greeting plays out for a few seconds.',
    say: ['The call opens in a separate tab. I listen to the rings, I listen to the greeting, I figure out that it’s a voicemail, I hang up, and I go back to the first tab.'] },
  { id: 'title-today', shows: 'Typing the 80-character report title.', wait: 'Keep talking while it types.',
    say: ['Now I have to log it. Every contact report needs the exact title of the task, and this one is 80 characters long.'] },
  { id: 'template-today', shows: 'Picking the template, then Finalize.',
    say: ['Then I pick the right template out of a long list where a lot of the names look the same, and I finalize the report.'] },
  { id: 'count-today', shows: '“8 clicks. 80 characters. Nobody picked up.”',
    say: ['So that was eight clicks and 80 characters of typing for a call that nobody answered. And then I do it all over again for the next person.'] },

  // ---------- where it breaks ----------
  { id: 'flaw-repeat', shows: 'Two phone numbers turn out to be the same one.',
    say: ['It’s also really easy to make small mistakes. Here, Maya’s preferred number and her cell are actually the same number, so it’s easy to call her twice.'] },
  { id: 'flaw-template', shows: 'An email template sitting on a phone call.',
    say: ['The template from my last report can carry over, so an email template ends up on a phone call.'] },
  { id: 'flaw-gift', shows: 'Maya gives online, but the asks are still lined up.',
    say: ['And if Maya makes a gift online, her next text, email, and call are still sitting on my list until I go in and close out her cadence by hand.'] },

  // ---------- the reveal ----------
  { id: 'layer', shows: 'The extension lands on top of GiveCampus.',
    say: ['So this is GC GO Shortcuts. It’s a Chrome extension that sits right on top of the GiveCampus page we already use. There’s no new system to learn, and all of our records stay in GiveCampus.'] },
  { id: 'gold-green', shows: 'Gold is the student. Green is the extension.',
    say: ['Here’s the easiest way to think about it. Everything in gold is the student, and everything in green is the extension.', 'The student dials, talks, and writes up the real conversations. The extension handles everything around that.'] },

  // ---------- with shortcuts ----------
  { id: 'ready', shows: 'Same page, with one big Dial button.',
    say: ['So here’s Maya again. It already found her number, it noticed that the second one is a repeat, and it skipped it. All I see is one big Dial button.'] },
  { id: 'press', shows: 'The click.',
    say: ['Nothing dials until I click it. One click, one call.'] },
  { id: 'detect', shows: 'It listens and sorts the call five ways.', wait: 'Each answer lights up as you name it.',
    say: ['Then it figures out what picked up. It could be a voicemail, a number that’s not in service, one of those call screeners that asks who’s calling, nobody at all, or a real person.'] },
  { id: 'voicemail', shows: 'It’s a voicemail, so it hangs up.',
    say: ['This one’s a voicemail, so it hangs up for me. And on the steps where we’re supposed to leave a voicemail, it waits for the beep and I leave the message myself, in my own voice.'] },
  { id: 'report', shows: 'The report fills itself in and finalizes.', wait: 'Let it finish. This is the fun part.',
    say: ['Then it does the contact report. It fills in the exact title, it finds the matching template, even when GiveCampus spells “building” two different ways, and it finalizes it.'] },
  { id: 'next-person', shows: 'Priya is up next. Dial is ready.',
    say: ['And the next person is already up, with the Dial button ready to go. For me, that whole call was one click.'] },

  // ---------- a person ----------
  { id: 'person', shows: 'A real person. The green clears out.',
    say: ['Now, this is the part that matters the most. When a real person answers, it gets out of the way. It chimes to let me know, it stops listening within a few seconds, and then it’s just me and Priya.'] },
  { id: 'own-report', shows: 'Ryan writes this report himself.',
    say: ['After we hang up, I write that contact report myself, because that was a real conversation. Once I click Finalize, it picks right back up with the next task.'] },

  // ---------- texts, emails, gifts ----------
  { id: 'text', shows: 'The text fills in, sends, and gets logged.',
    say: ['Texts and emails work the same way. It fills in my name and my class year, sends the message, and files the contact report.'] },
  { id: 'skip', shows: 'Priya’s follow-up text gets skipped.',
    say: ['It also pays attention. I already talked with Priya, so it skips her follow-up text. She never gets a message that ignores the conversation we just had.'] },
  { id: 'gift', shows: 'Maya gives, and the rest of her asks fold away.',
    say: ['And remember Maya? When she makes her gift, it sees that on her page, and it stops. No more calls, no more texts, no more emails asking her to give. It marks her cadence as Made a Gift and moves on.'] },

  // ---------- side by side ----------
  { id: 'race-set', shows: 'The same five tasks, side by side.',
    say: ['So let me put them side by side. These are the same five tasks on both sides: three calls that nobody answers, one text, and one email.'] },
  { id: 'race', shows: 'Both sides run.', wait: 'Say the lines, then let it finish (about 9 seconds).',
    say: ['On the left, I’m doing every step by hand. On the right, I’m clicking Dial.'] },
  { id: 'race-end', shows: '38 clicks against 3.',
    say: ['That’s 38 clicks on the left, and three on the right. And the same work got done.'] },
  { id: 'estimate', shows: '“2 to 3×”, marked as Ryan’s estimate.',
    say: ['From my own shifts, I’d estimate that I’m getting through two to three times as much as I was before. That’s my estimate, and I haven’t formally measured it, which is a big part of why I wanted to talk with you.'] },

  // ---------- trust ----------
  { id: 'trust', shows: 'Three safeguards.',
    say: ['I also wanted this to be something the Hub can trust. The call audio is only processed on that computer. It stops listening once a person is on the line. And Alt P pauses everything, at any time.'] },
  { id: 'limits', shows: 'When it’s wrong, one click corrects it.',
    say: ['It’s not perfect. Every once in a while it thinks a recording is a person. When that happens, I click Not Live, and it learns from it. And if it runs into something it doesn’t recognize, it stops and asks me instead of guessing.'] },
  { id: 'practice', shows: 'Practice mode.',
    say: ['There’s also a practice mode. It fills everything in, but it never calls, sends, or finalizes anything. That’s how I’d have every new caller start.'] },

  // ---------- the beta ----------
  { id: 'beta', shows: 'Four callers, two weeks, both ways.',
    say: ['So what I’d love to do is beta test this at the Hub. I’m picturing four callers for two weeks, early in the spring semester. Each caller would work half of their shifts the regular way and half with the shortcuts, so we’d be comparing the same people.'] },
  { id: 'measure', shows: 'What we’d compare. The columns are empty on purpose.',
    say: ['Then we’d compare calls per hour, real conversations, mistakes in the contact reports, gifts, and what the callers actually think of it. It already keeps a log of every shift that we can export to a spreadsheet, so most of the counting is done for us.'] },
  { id: 'ask', shows: 'Three asks.',
    say: ['So I have three asks. First, a yes to try this with four callers. Second, help connecting with whoever should look it over first, like IT. And third, one person I can send updates to during the test.', 'If it works, we can give it to more callers. And if it doesn’t, we’ll know exactly what to fix.'] },
  { id: 'close', shows: 'The phone rings again. Maya picks up.',
    say: ['At the end of the day, this is what I want more of. Somebody picks up, and we get to talk with them about Babson.'] },
  { id: 'questions', shows: 'Questions. Hold here.', end: true,
    say: ['Thank you both so much. I’d love to hear your questions, and what you’d want to see in a test.'],
    qa: [
      ['Does it dial by itself?', 'No. A student clicks Dial for every call.'],
      ['Do the texts and emails send by themselves?', 'Yes, using the Hub’s own templates on the steps that are already assigned. Alt P stops it at any point, and practice mode never sends.'],
      ['Does it record calls?', 'No. It listens to the first few seconds on that computer to tell a voicemail from a person, and it stops once a person is on the line.'],
      ['Where does donor information go?', 'It stays in GiveCampus and on that computer. There’s an optional setting that shares what it learns between computers as scrambled codes, and I’d leave that off for the beta.'],
      ['Is GiveCampus okay with it?', 'I haven’t asked them yet. That’s part of my second ask. I’d want IT, and GiveCampus if needed, to look it over first.'],
      ['What if it makes a mistake?', 'It stops and asks when it isn’t sure. Every action is in its log, and we could spot-check reports during the beta.'],
      ['Who keeps it running after you graduate?', 'That’s a fair question. I’d write a short guide and hand it to a Hub leader. I’d also love for GiveCampus to build some of this in.'],
      ['How long does it take to set up?', 'A few minutes per computer: add it to Chrome, enter a first name and class year, and allow pop-ups for GiveCampus.']
    ] },

  // ---------- backup (not part of the talk; jump from the phone's list) ----------
  { id: 'b-privacy', backup: true, shows: 'Backup: what happens to the audio.',
    say: ['Here’s exactly what happens with the audio. It’s processed on the computer itself, it’s only used to work out who picked up, and it turns off once a person is on the line.'] },
  { id: 'b-keys', backup: true, shows: 'Backup: the keyboard shortcuts.',
    say: ['These are the shortcuts. Alt P pauses, Alt E hangs up, Alt S skips a task, and Alt G marks that somebody gave.'] },
  { id: 'b-setup', backup: true, shows: 'Backup: how a computer gets set up.',
    say: ['Setup takes a few minutes. You add it to Chrome, enter your first name and class year, allow pop-ups for GiveCampus, and start in practice mode.'] }
];
