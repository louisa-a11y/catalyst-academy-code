// Catalyst Academy: Week 2 guided activities
// Replaces a marker line in a lesson (for example [[LISTENING_PRACTICE_TOOL]])
// with an interactive activity. Nothing is saved or submitted.

(function () {
  if (window.__caWeek2Activities) return;
  window.__caWeek2Activities = true;

  const SECTION = /\/sections\/1263534\/lessons\//;

  const ACTIVITIES = [
    {
      marker: '[[LISTENING_PRACTICE_TOOL]]',
      id: 'ca-w2-listening',
      color: '#2B0047',
      eyebrow: 'Guided activity',
      title: 'What would you say next?',
      intro: 'Imagine speaking with someone who has direct experience of the challenge you are exploring. Choose a response and notice what it opens up, or closes off. This is practice, not a test.',
      finish: 'Stay curious and give the other person room to describe what matters. Which response felt natural? Share below.',
      steps: [
        {
          title: 'Scenario 1 of 2',
          quote: '“People have come to ask us about this issue before. They take notes, but we never hear what happens next.”',
          prompt: 'What would you say next?',
          options: [
            ['“Why didn’t you follow up with them?”', 'This can sound blaming. Invite them to describe what happened.'],
            ['“Can you tell me about one of those conversations and what happened afterward?”', 'This invites a specific example in their own words.'],
            ['“Would it help if people gave you updates?”', 'This jumps to a solution before learning more.']
          ]
        },
        {
          title: 'Scenario 2 of 2',
          quote: '“Some people are comfortable speaking at those meetings, but others stay quiet.”',
          prompt: 'What would you say next?',
          options: [
            ['“Why don’t the others speak up?”', 'This can sound blaming. Explore the conditions around the conversation.'],
            ['“What makes it easier or harder for people to share their views?”', 'This explores the experience without assuming why people stay quiet.'],
            ['“Should we hold separate meetings for quieter people?”', 'This suggests a solution before learning what people prefer.']
          ]
        }
      ]
    },
    {
      marker: '[[WEEK2_READING_COMPANION]]',
      id: 'ca-w2-reading',
      color: '#2B0047',
      eyebrow: 'Guided activity',
      title: 'From assumption to a better question',
      intro: 'Empathy means learning from people’s experiences and context rather than assuming we know what they feel or need. Practice the ideas from the reading.',
      finish: 'Listen and observe before defining the challenge or addressing it. Keep your question in mind for Deep Dive and your community conversations in Apply.',
      steps: [
        {
          title: 'Assumption or evidence?',
          prompt: 'The health center is rarely used. Which statement is something we know?',
          options: [
            ['People don’t know what services are available.', 'That is an assumption; we have not asked what people know.'],
            ['People aren’t interested in their health.', 'That assumes people’s motivations. We need to learn from them.'],
            ['The health center is rarely used.', 'That is what we know so far. We still need to understand why.']
          ]
        },
        {
          title: 'Choose how to learn',
          prompt: 'What could help you understand people’s experiences before suggesting a solution?',
          options: [
            ['Ask about the last time they needed care.', 'An open question lets someone describe their experience in their own words.'],
            ['Observe how people find information and get to the center.', 'Observation may reveal barriers people do not mention.'],
            ['Create posters about the services.', 'That assumes information is the problem. Learn more first.']
          ]
        },
        {
          title: 'Context and immersion',
          prompt: 'What might shape people’s experience of the health center?',
          options: [
            ['Cost', 'Ask people how affordability affects their experience.'],
            ['Trust and past experiences', 'These shape how people engage with services.'],
            ['Opening hours or transport', 'Access and timing may matter. Learn in the community context.']
          ]
        },
        {
          title: 'Frame the challenge',
          prompt: 'Write an open question to help you learn more before choosing a solution.',
          input: {
            hint: 'Frame the challenge without choosing a solution yet.',
            example: 'For example: “How might we better understand what shapes people’s experiences when seeking care?”',
            placeholder: 'Write your own open “How might we…” question',
            label: 'Your draft question'
          }
        }
      ]
    }
  ];

  const CSS = `
    * { box-sizing: border-box; }
    :host { display: block; }
    .box {
      max-width: 760px; margin: 0 auto;
      background: #FFFFFF; color: #292333; color-scheme: light;
      white-space: normal; letter-spacing: normal;
      font: 15px/1.5 Arial, sans-serif;
      border: 1px solid #DEDBE3; border-radius: 16px; overflow: hidden;
    }
    header { background: var(--brand); color: #FFFFFF; padding: 22px 26px; }
    .eyebrow { margin: 0; font-size: 11px; font-weight: 800; letter-spacing: 1.3px; text-transform: uppercase; color: #FFB431; }
    h2 { margin: 6px 0 8px; font-size: 24px; line-height: 1.25; }
    .intro { margin: 0; }
    main { padding: 22px 26px; }
    .count { font-size: 13px; font-weight: 700; color: #45414A; }
    .track { height: 7px; margin: 8px 0 18px; background: #ECE9EF; border-radius: 4px; overflow: hidden; }
    .fill { height: 100%; background: #FFB431; transition: width .25s; }
    h3 { margin: 0 0 12px; font-size: 18px; }
    h3:focus { outline: none; }
    blockquote { margin: 0 0 14px; padding: 14px 16px; background: #F6F5F7; border-left: 4px solid #FFB431; font-weight: 600; }
    .prompt { margin: 0 0 12px; font-weight: 700; }
    .choices { display: grid; gap: 10px; }
    button { font: inherit; cursor: pointer; }
    .choice {
      width: 100%; text-align: left; padding: 12px 14px;
      background: #FFFFFF; color: #292333;
      border: 1px solid #BDB9C4; border-radius: 10px;
    }
    .choice:hover { background: #F6F5F7; }
    .choice[aria-pressed="true"] { border: 2px solid var(--brand); background: #F3F0F7; padding: 11px 13px; }
    .fb { margin: 14px 0 0; padding: 12px 14px; background: #FFF6E0; border: 1px solid #F2C16B; border-radius: 10px; }
    .primary { margin-top: 16px; padding: 11px 20px; border: 0; border-radius: 8px; background: #FFB431; color: #2B0047; font-weight: 700; }
    .quiet { margin-top: 16px; padding: 10px 18px; border: 1px solid #BDB9C4; border-radius: 8px; background: #FFFFFF; color: #292333; font-weight: 700; }
    .draft p { margin: 0 0 8px; }
    textarea { width: 100%; min-height: 96px; padding: 10px; font: inherit; color: #292333; background: #FFFFFF; border: 1px solid #BDB9C4; border-radius: 8px; resize: vertical; white-space: pre-wrap; }
    .done { padding: 16px; background: #F6F5F7; border-radius: 10px; }
    .done h3 { margin-bottom: 8px; }
    .answer { margin: 12px 0 0; padding: 12px; background: #FFFFFF; border: 1px solid #DEDBE3; border-radius: 8px; white-space: pre-wrap; }
    .row { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
    .status { margin-top: 16px; font-size: 13px; font-weight: 700; color: #176B39; }
    .note { margin: 14px 0 0; font-size: 12px; color: #45414A; }
    button:focus-visible, textarea:focus-visible { outline: 3px solid #2B0047; outline-offset: 2px; }
    [hidden] { display: none !important; }
    @media (max-width: 600px) { header, main { padding: 16px; } h2 { font-size: 21px; } }
  `;

  function build(def) {
    const host = document.createElement('div');
    host.id = def.id;
    host.style.cssText = 'display:block;width:100%;margin:12px 0;white-space:normal;line-height:normal';

    const root = host.attachShadow({ mode: 'open' });
    root.innerHTML = `
      <style>${CSS}</style>
      <section class="box" style="--brand:${def.color}" aria-label="${def.title}">
        <header>
          <p class="eyebrow"></p>
          <h2></h2>
          <p class="intro"></p>
        </header>
        <main>
          <div class="play">
            <div class="count"></div>
            <div class="track"><div class="fill"></div></div>
            <h3 class="title" tabindex="-1"></h3>
            <blockquote hidden></blockquote>
            <p class="prompt"></p>
            <div class="choices"></div>
            <div class="fb" role="status" hidden></div>
            <div class="draft" hidden>
              <p class="hint"><strong></strong></p>
              <p class="example"></p>
              <textarea aria-label="Your draft question"></textarea>
            </div>
            <button type="button" class="primary next" hidden>Continue</button>
          </div>
          <div class="done" hidden>
            <h3>Take this into your conversations</h3>
            <p class="finish"></p>
            <div class="answer" hidden></div>
            <div class="row">
              <button type="button" class="primary copy" hidden>Copy my question</button>
              <button type="button" class="quiet again">Try again</button>
              <span class="status" role="status"></span>
            </div>
            <p class="note">Nothing here is saved or submitted.</p>
          </div>
        </main>
      </section>
    `;

    // Remove stray line breaks between the shadow root's top-level nodes.
    Array.from(root.childNodes).forEach(node => { if (node.nodeType === 3) node.remove(); });

    const $ = selector => root.querySelector(selector);

    $('.eyebrow').textContent = def.eyebrow;
    $('h2').textContent = def.title;
    $('.intro').textContent = def.intro;

    const play = $('.play');
    const done = $('.done');
    const choices = $('.choices');
    const feedback = $('.fb');
    const draft = $('.draft');
    const area = $('textarea');
    const next = $('.next');
    const copy = $('.copy');
    const status = $('.status');
    const answer = $('.answer');
    const quote = $('blockquote');
    const title = $('.title');
    let index = 0;
    let timer;

    function say(message) {
      status.textContent = message;
      clearTimeout(timer);
      timer = setTimeout(() => { status.textContent = ''; }, 3000);
    }

    function render(moveFocus) {
      status.textContent = '';

      if (index >= def.steps.length) {
        play.hidden = true;
        done.hidden = false;
        $('.finish').textContent = def.finish;

        const last = def.steps[def.steps.length - 1];
        const text = area.value.trim();

        if (last.input && text) {
          answer.hidden = false;
          answer.textContent = last.input.label + ': ' + text;
          copy.hidden = false;
        } else {
          answer.hidden = true;
          copy.hidden = true;
        }
        return;
      }

      const step = def.steps[index];

      play.hidden = false;
      done.hidden = true;
      $('.count').textContent = 'Step ' + (index + 1) + ' of ' + def.steps.length;
      $('.fill').style.width = ((index + 1) / def.steps.length * 100) + '%';
      title.textContent = step.title;
      quote.hidden = !step.quote;
      quote.textContent = step.quote || '';
      $('.prompt').textContent = step.prompt;
      choices.replaceChildren();
      feedback.hidden = true;
      next.hidden = true;
      next.textContent = index === def.steps.length - 1 ? 'Finish' : 'Continue';
      draft.hidden = !step.input;

      if (step.options) {
        const buttons = step.options.map(option => {
          const button = document.createElement('button');
          button.type = 'button';
          button.className = 'choice';
          button.textContent = option[0];
          button.setAttribute('aria-pressed', 'false');
          button.addEventListener('click', () => {
            buttons.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
            feedback.textContent = option[1];
            feedback.hidden = false;
            next.hidden = false;
          });
          choices.appendChild(button);
          return button;
        });
      } else if (step.input) {
        $('.hint strong').textContent = step.input.hint;
        $('.example').textContent = step.input.example;
        area.placeholder = step.input.placeholder;
        next.hidden = !area.value.trim();
      }

      if (moveFocus) title.focus();
    }

    area.addEventListener('input', () => { next.hidden = !area.value.trim(); });

    next.addEventListener('click', () => {
      const step = def.steps[index];
      if (step.input && !area.value.trim()) return;
      index += 1;
      render(true);
    });

    $('.again').addEventListener('click', () => {
      index = 0;
      area.value = '';
      render(true);
    });

    copy.addEventListener('click', () => {
      const text = area.value.trim();

      const fallback = () => {
        const temp = document.createElement('textarea');
        temp.value = text;
        temp.style.cssText = 'position:fixed;opacity:0';
        document.body.appendChild(temp);
        temp.select();
        let ok = false;
        try { ok = document.execCommand('copy'); } catch (error) {}
        temp.remove();
        say(ok ? 'Copied' : 'Could not copy. Select the text and copy it yourself.');
      };

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => say('Copied'), fallback);
      } else {
        fallback();
      }
    });

    render(false);
    return host;
  }

  // Find a paragraph or list item whose whole text is the marker.
  function findMarker(marker) {
    const candidates = document.querySelectorAll('p, li, div, span');

    for (const element of candidates) {
      if (element.children.length > 0 && element.textContent.trim() !== marker) continue;
      if (element.textContent.trim() !== marker) continue;

      // Choose the outermost element that still holds only the marker.
      let target = element;
      while (
        target.parentElement &&
        target.parentElement !== document.body &&
        target.parentElement.textContent.trim() === marker
      ) {
        target = target.parentElement;
      }

      return target;
    }

    return null;
  }

  function update() {
    ACTIVITIES.forEach(def => {
      if (document.getElementById(def.id)) return;

      const spot = findMarker(def.marker);
      if (!spot) return;

      const host = build(def);
      spot.replaceWith(host);
      closeGaps(host);
    });
  }

  // Circle's editor often leaves blank paragraphs around a line of text.
  // Hide the empty ones next to the activity so it sits close to the text.
  function isBlank(element) {
    if (!element || element.id === 'ca-w2-listening' || element.id === 'ca-w2-reading') return false;
    if (element.textContent.trim() !== '') return false;
    return !element.querySelector('img, video, iframe, svg, canvas, audio, input, button, textarea');
  }

  function closeGaps(host) {
    ['previousElementSibling', 'nextElementSibling'].forEach(side => {
      let neighbor = host[side];

      while (isBlank(neighbor)) {
        const following = neighbor[side];
        neighbor.style.display = 'none';
        neighbor = following;
      }
    });
  }

  window.CAHub.add(update, path => SECTION.test(path + '/'));
})();
