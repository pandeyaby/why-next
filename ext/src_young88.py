"""Wave 88 (16 Dec 2026, ~midnight run): one new young topic, Science 3-4. The last six lessons were 4-6, 6-7, 3-4,
9-10, 6-7 and 13-14; the 6 PM run named Learning to Learn, Maths and Science, and ages 2-4, 7-11 and 14-16, as due
next. Every young v1 Science topic without a lesson is skipped as an overlap.
Checked against lesson titles, key ideas, kid text and labs on 16 Dec 2026:
- Wet things dry: where does the water go? (Science 3-4): 'Exploring sand and water' (477, flagsand, 2-3) uses the
  words wet and dry for sand but never dries anything; 'Melting and freezing' (366, flagmelt, 4-5) is ice to water and
  back; 'Hot, warm and cold' (460) and 'Weather and what to wear' (315) never dry anything; 'Looking closely and
  noticing changes' (250) names fast and slow changes (ice, a banana); 'Evaporation and the Water Cycle' (515, 8-9)
  is the first lesson where water evaporates, and it starts from the water cycle. No lesson for ages 2-7 teaches
  drying itself: wet washing, a wet painting or a puddle gets dry because the water goes into the air, in bits too
  small to see; it dries faster in the sun (warm), in the wind, and spread out flat than in the shade, in still air or
  bunched up in a heap, and it does not dry at all shut in a bag or a box with a lid; the water level in an open dish
  goes down day by day while a dish with a lid keeps its water; and the water is still there in the air, because a
  cold lid over warm water gets covered in little drops. DfE Development Matters 2021 (3 and 4-year-olds, Understanding
  the World: 'Talk about the differences between materials and changes they notice'); Russell, Harlen and Watt 1989,
  International Journal of Science Education 11(5): 566-576, and Bar and Galili 1994, International Journal of Science
  Education 16(2): 157-174 (young children say the water just disappears, or soaks in, before they say it goes into the
  air)."""
from dsl import T, U, C

MM = "Matter & Materials"

# ---------------------------------------------------------------- Science, ages 3-4 (drying)
T("y88_dry", C, MM, "Wet things dry: where does the water go?", "3-4",
  "Notice that wet things get dry (washing on a line, a painting, a puddle, wet hair) because the water goes into the air, in bits too small to see, and does not just disappear; find that wet things dry faster in the sun than in the shade, faster on a windy day than in still air, and faster spread out flat than bunched up in a heap; find that a wet thing shut in a bag or a box with a lid stays wet; watch the water in an open dish go down day by day while a dish with a lid keeps its water; and see that the water is still in the air, because a cold lid held over warm water gets covered in little drops (drying, early evaporation; DfE Development Matters 2021; Russell, Harlen and Watt 1989; Bar and Galili 1994).",
  ["Says that wet washing gets dry because the water goes into the air",
   "Predicts that a wet thing in the sun or the wind dries faster than one in the shade or in still air",
   "Spreads a wet towel out flat to dry it, and says that a heap or a closed bag dries slowly or not at all",
   "Says where the drops on a cold lid over warm water came from"],
  "Paint a wet water picture on a sunny wall or path with {{name}}, using a brush and a cup of water, and watch it fade. Then hang two wet socks: one in the sun, one in a shady spot. Check them together later: 'Which one is dry? Where did the water go?' Put a lid on a cup of warm water and look at the drops underneath.",
  [], [("ey_sand_water", "h", "Using the words wet and dry while playing with sand and water comes before noticing that wet things get dry and asking where the water went"),
       ("ey_hot_cold", "s", "Telling hot, warm and cold apart comes before finding that wet things dry faster in the warm sun than in the cool shade")])

# ---------------------------------------------------------------- foundation edge: the v1 topic that builds on it
U("y88_dry", "mt_Qkewo5M3_c", "s", "Seeing wet washing and puddles dry because the water goes into the air comes before naming that change evaporation and following it round the water cycle")
