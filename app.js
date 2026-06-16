// THE BURROW — two-mode sample player + portrait loader
// Mode A ("the man")  : anxious, recursive, self-cancelling epistolary voice.
// Mode B ("the work") : affectless bureaucratic-dread fiction register.
// Samples are saved demonstration outputs, freely invented, representative
// of each register — clearly framed as model output, not a live prompt.
// Offline/file:// safe: portrait fetch falls back silently to the inline pre.

(function () {
  'use strict';

  // ---- Mode A — "the man" --------------------------------------------
  // Frame: "Franz Kafka, in a letter written late at night... sets down
  //         what he thinks about {slot}:"
  var MAN = [
    {
      slot: "the question of whether to send this at all",
      prompt: "on whether to send this at all",
      text: "I have written this letter four times now, and each version was more honest than the last, which is to say more cowardly, since honesty in my hand becomes only a finer instrument for postponing the thing it pretends to confront. You will read it, or you will not; in either case I will have failed, for if you read it I will have burdened you, and if you do not I will have written into the dark, which is, I confess, the only correspondent I have ever fully trusted. Do not trouble to answer. An answer would oblige me to write again, and I am not certain the desk, or the night, or what little remains of my resolve, would survive a second attempt."
    },
    {
      slot: "the office, and sleep, and the hours that are left",
      prompt: "on the office, and sleep, and the hours that are left",
      text: "The office does not take much of the day — only the part of it in which I might have lived. I tell myself the evenings are mine, and they are, in the way a borrowed room is yours: you may sit in it, but you must not change anything, and the owner may return at any hour. I lie down meaning to write and instead conduct, in the dark, the long administrative review of everything I have not done, a proceeding for which I am at once the accused, the clerk who files the charges, and the only witness who will not be believed. By the time I am acquitted of one day the next has already opened its case."
    },
    {
      slot: "what I am afraid the silence between us means",
      prompt: "on what I am afraid the silence between us means",
      text: "When you do not write, I do not conclude that you are busy, or tired, or simply elsewhere among the living; I conclude, with the thoroughness I bring to nothing else, that the silence is a verdict, fairly arrived at, against which there is no appeal because I have already conceded every point. And then your letter comes, and is kind, and I am ashamed — not relieved, ashamed — to have built so vast a prosecution on a delayed post. Forgive the smallness of a man who can turn even your tenderness into evidence. I do it without wanting to. I would stop if stopping were a thing one could decide."
    }
  ];

  // ---- Mode B — "the work" -------------------------------------------
  // Frame: "The following is recovered from an unfinished manuscript. It
  //         concerns {slot} — though, as with all such matters, it proves
  //         on examination to be not so simple as it first appeared."
  var WORK = [
    {
      slot: "the matter of the permit",
      prompt: "on the matter of the permit",
      text: "K. had been told the permit would be ready, and so he came to collect it, which was reasonable, and was informed that the permit could not be issued until the prior permit had been surrendered, which was also reasonable, except that the prior permit was the one he had come to collect. The clerk did not find this remarkable. He explained, with the patience reserved for those who will not be helped, that the office did not issue permits but only confirmed them, and that confirmation required the document being confirmed, and that the document being confirmed was, by the nature of the procedure, the document not yet issued. K. asked when, then, the procedure had ever produced a permit. The clerk replied that this was precisely the question the office existed to study, and stamped a form to record that the question had been asked."
    },
    {
      slot: "the door that was always meant to be open",
      prompt: "on the door that was always meant to be open",
      text: "The door stood open, as it always had, and the man waited before it, as he always had, for the official whose duty it was to admit him. He had been assured, in writing, that the door was open; the writing was genuine; the door was, by every observation he could make, open. Only no one came to admit him, and he did not enter, because to enter without being admitted was a separate matter, governed by separate rules, of which he had never been able to obtain a copy. In time he grew old before the open door, and was content, in the manner of those who have mistaken a waiting room for a destination, that at least the door had never once been closed against him — until, on the last day, without explanation, it was."
    },
    {
      slot: "the report submitted on the worker's condition",
      prompt: "on the report submitted on the worker's condition",
      text: "It was determined that the worker had, in the night, undergone a change, and that the change was such that he could no longer report to the institute, and a report was accordingly opened on the failure to report. The report noted that the worker had not requested leave, had not filed the prescribed notice of incapacity, and had not, in any recognized form, ceased to be an employee; he had merely ceased to be the kind of thing an employee is. The committee found no provision for this. After deliberation it resolved that the matter be classified under irregularities of attendance, that the worker's salary be suspended pending clarification, and that clarification, given the difficulty of obtaining a statement from him, be indefinitely deferred. The file was marked complete."
    }
  ];

  // ---- generic terminal wiring ---------------------------------------
  function escapeHtml(s) {
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;')
            .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function wireMode(cfg) {
    var data       = cfg.data;
    var slotEl     = document.getElementById(cfg.slot);
    var promptEl   = document.getElementById(cfg.prompt);
    var textEl     = document.getElementById(cfg.text);
    var counterEl  = document.getElementById(cfg.counter);
    var prevBtn    = document.getElementById(cfg.prev);
    var nextBtn    = document.getElementById(cfg.next);
    var current    = 0;
    var busy       = false;

    function render(idx, animate) {
      var s = data[idx];
      function paint() {
        if (slotEl)   slotEl.textContent = s.slot;
        if (promptEl) promptEl.textContent = s.prompt;
        if (textEl) {
          textEl.innerHTML = escapeHtml(s.text) +
            '<span class="mode-cursor" aria-hidden="true"></span>';
          textEl.classList.remove('fading');
        }
        if (counterEl) counterEl.textContent = (idx + 1) + ' / ' + data.length;
        busy = false;
      }
      if (animate && textEl) {
        busy = true;
        textEl.classList.add('fading');
        setTimeout(paint, 230);
      } else {
        paint();
      }
    }

    function step(delta) {
      if (busy) return;
      current = (current + delta + data.length) % data.length;
      render(current, true);
    }

    if (nextBtn) nextBtn.addEventListener('click', function () { step(1); });
    if (prevBtn) prevBtn.addEventListener('click', function () { step(-1); });

    render(0, false);
  }

  wireMode({
    data: MAN, slot: 'manSlot', prompt: 'manPrompt', text: 'manText',
    counter: 'manCounter', prev: 'manPrev', next: 'manNext'
  });
  wireMode({
    data: WORK, slot: 'workSlot', prompt: 'workPrompt', text: 'workText',
    counter: 'workCounter', prev: 'workPrev', next: 'workNext'
  });

  // The ASCII portrait is inlined in the markup (offline/file:// safe) —
  // no fetch needed. assets/kafka-ascii.txt is kept as the source of truth.

}());
