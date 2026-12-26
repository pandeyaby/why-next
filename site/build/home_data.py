"""Home page data: the age picker, its first labs and the subject columns.
Titles, ages, counts and "leads to" names come from the lessons and the map, so they can't drift from the lessons.
Only the short "what you do" and "why it matters" lines below are written by hand."""
import glob, html, json, os

e = lambda s: html.escape(str(s), quote=True)
ages = lambda t: f"age {t['ageRangeStart']}" if t['ageRangeStart'] == t['ageRangeEnd'] else f"ages {t['ageRangeStart']}–{t['ageRangeEnd']}"

# The three things every age practises, one lab each.
STRANDS = {'how': 'See how it works', 'true': 'Check if it’s true', 'own': 'Make it yours'}

# age group -> (note for whoever is choosing, [(strand, topic, what you do, why it matters)])
PICKS = {
    '2-4': ('Sit together. You read, they tap.', [
        ('how', 'mt_Vw2uPbCosk', 'Look after a droopy plant and find out what it needs.', 'They see that one thing causes another.'),
        ('true', 'mt_Auhb0IEFGd', 'Guess how many are in the jar, then count to check.', 'A guess is fine, and checking it is better.'),
        ('own', 'mt_jm8Dviv3Bh', 'Copy a tower, then build one nobody has seen before.', 'Their own idea counts, even when it wobbles.')]),
    '5-7': ('Do the first one side by side, then let them show you the next.', [
        ('how', 'mt_1JFUNQDwAJ', 'Heat the ice, tilt the jar, lift the lid. Watch what moves.', 'It explains puddles, steam and frozen windows.'),
        ('true', 'mt_obF-6VYRya', 'Test “big things sink” in a tank, then decide what to believe.', 'Changing your mind because of evidence is a strength.'),
        ('own', 'mt_hi8cVycbwn', 'Try out roofs, wheels and cups, then pick the sketch that works.', 'A drawing lets you test an idea before you build it.')]),
    '7-11': ('They can do these alone. Ask them to teach you one afterwards.', [
        ('how', 'mt_wQ89AEXhz3', 'Double the 2s to get the 4s, and climb up to 8 × 7.', 'If you forget a fact, you can work it out again.'),
        ('true', 'mt_X0Tr8IYaEd', 'Ice cream and sunburn rise together. Find out what’s really going on.', 'Plenty of claims in the news fall for this trap.'),
        ('own', 'mt_RhntJz7p_6', 'Stop at your first idea, find three more, then choose one and say why.', 'The first idea is rarely the only one.')]),
    '11-14': ('Made for working through on your own. Start with the one you’d argue about.', [
        ('how', 'mt_Jvg_r4yWaY', 'Let the skater go and watch the energy move, while the total stays put.', 'One idea that explains engines, food and falling.'),
        ('true', 'mt_JiZ3H90Xg8', 'Watch the news inflate a fear, then work out the real risk.', 'Your brain takes shortcuts. You can learn to catch them.'),
        ('own', 'mt_NCrbQe0LdB', 'Turn “you always do that” into something a friend can hear.', 'No app can repair a friendship for you.')]),
    '14-16': ('For you, not your teacher. Pick one and try to break it.', [
        ('how', 'mt_dx_t8RtPt5', 'Tap two atoms to share electrons and build real molecules.', 'Most of what you touch is held together this way.'),
        ('true', 'mt_oVa6O3-Vck', 'Chart how sure you are against how often you’re right.', 'Sounding certain and being right are different things.'),
        ('own', 'mt_JbsNfWnYQT', 'Make the other side’s case so well that they’d agree with it.', 'You can’t answer a view you haven’t understood.')]),
    '16-18': ('Short enough for a free period, and useful well after the exams.', [
        ('how', 'mt_Y5xC--f9Eh', 'Drop a phone, shrink the time gap and catch its speed at one instant.', 'This is where calculus starts.'),
        ('true', 'mt_8uFvTbk7EA', 'Catch a confident AI’s algebra slip, then choose a check that works.', 'You’ll be handed fluent wrong answers all your life.'),
        ('own', 'mt_3sQ7ndzhV0', 'Watch interest grow, then escape the minimum-payment trap.', 'It’s your money, so it should be your decision.')]),
}
# subject column -> (heading, finder id, dataset subject, line, link text, topics)
SUBJECTS = [
    ('Maths', 'maths', 'Mathematics', 'From counting to the unit circle.', 'All {n} maths labs', ['mt_Kr3IyA6m-O', 'mt_hCVPYlF-7Y', 'mt_1VmTUxBrNd']),
    ('Science', 'science', 'Science', 'Look closely, then ask why.', 'All {n} science labs', ['mt_Vw2uPbCosk', 'mt_UKmtuAsSLN', 'mt_dx_t8RtPt5']),
    ('English', 'english', 'English', 'Say it, then write it.', 'All {n} English labs', ['mt_N8CpN1EJrP', 'mt_0QJoKWABdC', 'mt_Pns7r9fFS6']),
    ('People', 'people', 'Personal & Social Development', 'Feelings, friends and choices.', 'All {n} labs about people', ['mt_RhntJz7p_6', 'mt_NCrbQe0LdB', 'mt_JbsNfWnYQT']),
]


def load(root):
    read = lambda p: json.load(open(os.path.join(root, p), encoding='utf-8'))
    topics = {t['id']: t for t in read('out/merged/data/topics.json')['topics']}
    lessons = {}
    for f in sorted(glob.glob(os.path.join(root, 'learn/lessons/*.json'))):
        les = json.load(open(f, encoding='utf-8'))
        lessons[les['topicId']] = les
    opens = {}
    for d in read('out/merged/data/dependencies.json')['dependencies']:
        opens.setdefault(d['prerequisiteId'], []).append(d)
    return topics, lessons, opens, read('learn/goals.json')['ageGroups']


def leads_to(tid, topics, lessons, opens):
    """The main topic this one leads to, in the same order as unlocks() in learn/finder.js."""
    def rank(d):
        t = topics[d['topicId']]
        return (d['strength'] != 'hard', t['id'] not in lessons, t['ageRangeStart'], -t['centrality'], t['name'])
    nxt = sorted(opens.get(tid, []), key=rank)
    if not nxt: return ''
    first = nxt[0]['topicId']
    return lessons[first]['title'] if first in lessons else topics[first]['name']


def pick_card(pick, topics, lessons, opens):
    strand, tid, do, why = pick
    assert lessons[tid].get('lab'), f'{tid}: a home page pick needs a lab'
    nxt = leads_to(tid, topics, lessons, opens)
    return (f'<li><a class="pick" data-strand="{strand}" href="%%VIEWER%%#t={e(tid)}&amp;go=lab"><span class="pick-k">{STRANDS[strand]}</span>'
            f'<span class="pick-h">{e(lessons[tid]["title"])}</span><span class="pick-do">{e(do)}</span>'
            f'<span class="pick-why"><b>Why it matters:</b> {e(why)}' + (f' Next comes “{e(nxt)}”.' if nxt else '') + '</span>'
            f'<span class="pick-f"><span class="pick-go">Start this lab <span aria-hidden="true">→</span></span><span class="pick-a">{ages(topics[tid])}</span></span></a></li>')


def tokens(root):
    topics, lessons, opens, groups = load(root)
    labs = [topics[i] for i, les in lessons.items() if les.get('lab')]
    assert [g['id'] for g in groups] == list(PICKS), 'learn/goals.json ageGroups and the home page picks must match'
    tabs, panels = '', ''
    for g in groups:
        note, picks = PICKS[g['id']]
        for p in picks: assert g['from'] <= topics[p[1]]['ageRangeStart'] <= g['to'], f"{p[1]} is not a {g['id']} topic"
        n = sum(g['from'] <= t['ageRangeStart'] <= g['to'] for t in labs)
        tabs += f'<a class="age-b" id="tab-{g["id"]}" href="#ages-{g["id"]}"><span class="vh">Ages </span>{g["label"]}</a>'
        panels += (f'<section class="picks" id="ages-{g["id"]}" aria-labelledby="ah-{g["id"]}"><div class="picks-top"><h2 id="ah-{g["id"]}">Ages {g["label"]}: three good first labs</h2><p>{e(note)}</p></div>'
                   f'<ul>{"".join(pick_card(p, topics, lessons, opens) for p in picks)}</ul>'
                   f'<p class="picks-all"><a href="%%VIEWER%%#age={g["id"]}">See all {n} labs for ages {g["label"]}</a></p></section>\n')
    cols = ''
    for name, sid, subject, line, all_labs, ids in SUBJECTS:
        n = sum(t['subject'] == subject for t in labs)
        items = ''.join(f'<li><a href="%%VIEWER%%#t={e(i)}">{e(lessons[i]["title"])}</a><em>{topics[i]["ageRangeStart"]}–{topics[i]["ageRangeEnd"]}</em></li>' for i in ids)
        cols += (f'<section id="subj-{sid}" aria-labelledby="sh-{sid}"><h2 id="sh-{sid}"><span class="sdot s-{sid}" aria-hidden="true"></span>{name}</h2><p>{e(line)}</p>'
                 f'<ul>{items}</ul><p class="subj-all"><a href="%%VIEWER%%#subject={sid}">{all_labs.format(n=n)}</a></p></section>\n')
    return {'ageTabs': tabs, 'agePanels': panels.rstrip(), 'subjectCols': cols.rstrip(), 'labs': f'{len(labs):,}',
            'countTitle': e(lessons['mt_WcfaSfVT33']['title']), 'claimTitle': e(lessons['mt_pyMD_SIiYO']['title'])}
