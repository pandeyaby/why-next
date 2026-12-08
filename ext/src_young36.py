"""Wave 36 (1 Dec 2026): one new young Mathematics topic and one new young Learning to Learn topic, because the last
four lessons were Personal & Social, Maths 15-17, English 3-4 and Science 9-11, so young Learning to Learn and young
Maths were due, and every young v1 Maths topic without a lesson overlaps an existing lesson (checked on 1 Dec 2026:
'2-D shapes (age 7+)' ~ 3-D shapes, Building with 3-D shapes and Drawing 2-D shapes accurately; 'Right Angles & Turns'
~ Types of angles and Turns and Directions; 'Describing Movements' ~ Transformations on a grid; 'Bar graphs' ~ Picture
& Bar Graphs and Line graphs; a counting board-game idea ~ Counting on to add and Counting back to subtract; making
marks to show how many ~ Pictograms and tally charts and Recording data). Both fill gaps, checked against lesson
titles, key ideas, kid text and labs on 1 Dec 2026:
- Finding the way: landmarks on a route (Mathematics, Geometry 4-5). 'Turns and Directions' (5) is quarter and half
  turns; 'Prepositions' (English 5-7) is position words; 'Looking from above' (4-5) is top views and reading a plan;
  'Remembering where things are' (3-4) is where a hidden thing is. No lesson teaches a route: the landmarks you pass in
  order, choosing landmarks that stay put and stand at the turns, and that the way back passes them in reverse order.
  Development Matters (DfE 2021), 3- and 4-year-olds, Mathematics: 'Describe a familiar route' and 'Discuss routes and
  locations, using words like "in front of" and "behind"'. Siegel and White (1975): landmark, then route, then survey
  knowledge. Cornell, Heth and Broda (1989), Developmental Psychology 25(5): 6-year-olds retraced a route better when
  told to notice landmarks at the turns. Cornell, Heth and Rowat (1992): routes are often not reversed exactly.
- Remembering to do something later (Learning to Learn 6-7): prospective memory, remembering to do a thing at the
  right moment in the future, such as handing in a letter or taking a library book. 'Remembering what comes next' (3-4)
  is daily routines; 'Remembering where things are' (3-4) is where things were put; 'Jot it down' (8-10) is holding
  facts while solving a problem; 'Organising homework and deadlines' (11-12) is a planner. No lesson teaches a
  when-then plan, a reminder put where you will be at the right moment, or why being busy makes you forget.
  Kvavilashvili, Messer and Ebdon (2001), Developmental Psychology 37(3): children aged 4 to 7 forgot more often when
  they had to stop an activity they were busy with; Gollwitzer and Sheeran (2006): if-then (implementation intention)
  plans help people act on intentions; Mahy, Moses and Kliegel (2014), Developmental Review: prospective memory
  improves through childhood and children benefit from cues."""
from dsl import T, U, C, P

GE, LL = "Geometry", "Learning to Learn"

# ---------------------------------------------------------------- Mathematics, ages 4-5 (routes and landmarks)
T("y36_route", C, GE, "Finding the way: landmarks on a route", "4-5",
  "Describe and follow a familiar route, such as the way to the park, by the landmarks you pass in order (the red door, then the big tree, then the postbox); use words like past, next to, in front of and behind to say where you go; choose landmarks that stay put and are easy to spot, not a cat or a parked car that can move away; notice the landmarks at the turns, where you must choose which way to go; and know that the way back passes the same landmarks in the opposite order, so the last one you passed is the first one you see on the way home",
  ["Names the landmarks on a familiar route in the order they are passed",
   "Says the landmarks in the opposite order for the way back",
   "Picks a tree or a postbox, not a cat or a parked car, as a landmark to remember",
   "Uses the landmark at a turn to choose which way to go"],
  "On your next walk to the shops or the park, let {{name}} be the guide: 'What do we pass first? What comes next? Which way do we go at the postbox?' On the way home, ask which landmark they will see first.",
  [], [("y17_above", "s", "Reading a simple plan from above helps to picture a route"),
       ("ey_routines", "s", "Remembering things in order, like the steps of a routine, comes before remembering landmarks in order")])

# ---------------------------------------------------------------- Learning to Learn, ages 6-7 (prospective memory)
T("y36_remember_later", P, LL, "Remembering to do something later", "6-7",
  "Remember to do something later, at the right moment, such as giving a letter to your teacher or taking your library book back: 'I will just remember' often fails, because when you are busy with something fun you forget; make a when-then plan that joins the job to something you will see at the right moment ('When I see the classroom door, then I give Mrs Lee the letter'); put a reminder where you will be at that moment, such as the library book by the front door or a note on your shoes, not where you will not look; set a reminder for the moment you can do the job, not hours before; and when the job is done, take the reminder away",
  ["Says why 'I will just remember' often fails when you are busy",
   "Makes a when-then plan that joins a job to something they will see at the right moment",
   "Puts a reminder where they will be when the job needs doing",
   "Chooses a reminder time when the job can be done"],
  "Tonight, ask {{name}} to remember one job for tomorrow, such as taking a book back. Help them make a when-then plan ('When I put my shoes on, then I pick up the book') and choose where the reminder goes. Tomorrow, see if it worked.",
  [], [("ey_routines", "s", "Remembering what comes next in a routine comes before planning a job for later"),
       ("y28_where_memory", "s", "Remembering where things are is memory for the past; this is memory for something still to do"),
       ("mt_LE7nFEwS12", "s", "Stopping to plan before starting a task comes before planning a job for later")])

# ---------------------------------------------------------------- foundation edge: a v1 topic that builds on it
U("y36_route", "mt_Y9XKzLrUAZ", "s", "Following a route past landmarks comes before describing it with quarter and half turns")
