"""Wave 78 (12 Dec 2026, ~11:52 PM run): one new young Science topic and one new Personal & Social topic. The last
three lessons were Science 9-10, English 4-6 and Maths 17-18, so both of this run's lessons had to be aged 2-11, and
Science and Personal & Social were next by rotation, with ages 2-5 due. Every young Science and Personal & Social
topic in the ranker queue is skipped or overlaps an existing lesson (Ocean Food Webs, Classifying living things,
The Eight Planets, Ice & States of Matter, What Plants Need to Thrive and others), so these are ext topics in
domains whose ext summary exists (Waves, Light & Sound 4; Responsible Decision-Making 8). Checked against lesson
titles, key ideas, kid text and labs on 12 Dec 2026:
- Rainbows: the sun behind you, the rain in front (Science 4-6): 'Light, dark and shadows' (4-5) is light sources
  and shadows; 'White light and colour' (11-12) splits white light with a prism and explains coloured objects and
  filters, but never a rainbow in the sky; 'Day, night and the seasons' and 'Types of weather' name weather, not
  rainbows; 'Transparent, translucent and opaque' is materials. No lesson teaches when and where a rainbow appears.
  Met Office ('Rainbows: optical wonders'; 'I can make a rainbow', Met Office for Schools): a rainbow needs sunshine
  and drops of water at the same time, the sun behind you and the drops in front; sunlight bends as it goes into a
  drop, bounces off the back and bends again on the way out, which splits white sunlight into its colours. Royal
  Meteorological Society (MetMatters, 2020) and Bureau of Meteorology (Ask BOM, 2016/2019): the sun must be lower
  than about 42 degrees, so rainbows are seen in the morning or late afternoon; every viewer sees their own rainbow,
  so you can never reach its end. Primary bow: red on the outside (top), violet on the inside (Stull, Practical
  Meteorology 22.2), always in the same order, red, orange, yellow, green, blue, indigo, violet; a fainter second bow
  outside it has the colours the other way round. Spray from a hose, a fountain or a waterfall works too.
- Is it an advert? Spotting ads online (Personal & Social 8-9): 'Basic digital citizenship' (7-9) is kindness,
  privacy and passwords; 'Stop and ask before you tap' (4-5) is pop-ups, buying gems and messages; 'Strong
  passwords' (8-9) and 'Gambling, loot boxes and the house edge' (12-13) are not about recognising adverts; the Life
  Skills starter topic 'Advertising & Spending' (7-9) is persuasion and value for money, not how to tell an advert
  from other content online. No lesson teaches how to recognise an online advert: an advert is paid for by a company
  to make you want to buy something; online adverts are labelled 'Ad', 'Sponsored', 'Promoted', '#ad' or 'Paid
  partnership' (CAP Code rule 2.1, ads must be obviously identifiable; ASA/CMA 'Influencers' guide to making clear
  that ads are ads', 2020), the top results in a search are often paid for, not the best or most popular (Ofcom,
  Children's Media Lives / Children and Parents: Media Use and Attitudes 2024: only 29% of 8-11s who use search
  engines identified sponsored results as adverts and nothing else), an influencer who is paid or gifted a product
  must say so, and 'Watch an ad for coins' in a game is an advert too. PSHE Association Programme of Study (2020) KS2
  L13 ('the different ways information and data is shared and used online, including for commercial purposes') and
  DfE 'Teaching online safety in schools' (2019, updated 2023): techniques companies use to persuade people to buy,
  and that adverts at the top of searches and feeds have often been paid for."""
from dsl import T, U, C

WLS = "Waves, Light & Sound"
RDM = "Responsible Decision-Making"

# ---------------------------------------------------------------- Science, ages 4-6 (when and where a rainbow appears)
T("y78_rainbow", C, WLS, "Rainbows: the sun behind you, the rain in front", "4-6",
  "Explain when and where a rainbow appears: a rainbow needs sunshine and drops of water at the same time, with the sun behind you and the rain (or spray from a hose or a waterfall) in front of you; sunlight looks white but is made of many colours, and each drop bends the light, bounces it off its back and bends it again, which spreads the colours out; the colours are always in the same order, red on the outside (top) and then orange, yellow, green, blue, indigo and violet on the inside; rainbows are seen in the morning or late afternoon when the sun is low, not at midday when it is high; a rainbow is light, not a thing, so it moves when you move and you can never reach its end (Met Office 'Rainbows: optical wonders' and 'I can make a rainbow'; Royal Meteorological Society 2020; Bureau of Meteorology 2016).",
  ["Says that a rainbow needs sunshine and rain (or spray) at the same time",
   "Says that to see a rainbow the sun must be behind you and the rain in front of you",
   "Names the colours of a rainbow in order, with red on the outside and violet on the inside",
   "Explains that a rainbow is light, so it moves when you move and you cannot reach its end"],
  "On a sunny morning or late afternoon, stand with {{name}} with your backs to the sun and spray a fine mist from a hose or a spray bottle in front of you. Ask: 'Where is the sun? Where is the water? Which colour is at the top?' Then turn round to face the sun and look for the rainbow again.",
  [], [("ey_light_shadow", "h", "Knowing that the sun is a light source and that light makes shadows comes before working out where the sun must be to see a rainbow"),
       ("ey_weather", "s", "Naming sunny and rainy weather comes before knowing that a rainbow needs both at the same time")])

# ---------------------------------------------------------------- Personal & Social, ages 8-9 (recognising online adverts)
T("y78_spot_ads", C, RDM, "Is it an advert? Spotting ads online", "8-9",
  "Recognise adverts online: an advert is paid for by a company to make you want to buy or use something; online adverts are often marked with a small label such as 'Ad', 'Sponsored', 'Promoted', '#ad' or 'Paid partnership', so look for the label before you trust or tap; the top results in a search are often adverts that a company paid to put there, not the best or most popular answers; when an influencer or video star is paid, or given a product for free, they must say so, and the video is then an advert even if it feels like a chat with a friend; 'Watch an ad for 50 coins' in a game is an advert too; once you spot an advert, ask who paid for it, what it wants you to do and whether you really need it (CAP Code rule 2.1; ASA and CMA influencer guidance 2020; Ofcom 2024: only 29% of 8-11s who use search engines spotted the paid results as adverts; PSHE Association KS2 L13).",
  ["Says what an advert is: something a company pays for to make people want to buy or use something",
   "Finds the label that marks an online advert (Ad, Sponsored, Promoted, #ad, Paid partnership)",
   "Explains that the top search results can be paid adverts, not the best or most popular answers",
   "Says that a video star who is paid or given something free must say so, which makes the video an advert"],
  "Search together on a phone or tablet for a toy {{name}} likes. Ask them to point to every result or post with a small 'Ad' or 'Sponsored' label, then ask: 'Who paid for this one, and what does it want you to do?'",
  [], [("mt_zIzJGkaj0Q", "h", "Knowing how to behave safely and kindly online comes before telling adverts apart from other things online"),
       ("y71_ask_tap", "s", "Stopping to ask before tapping a pop-up or a buy button comes before checking whether something on screen is an advert")])

# ---------------------------------------------------------------- foundation edge: the v1 topic that builds on it
U("y78_rainbow", "mt_gLy3ZgZWiN", "s", "Seeing that sunlight bounces off the back of each raindrop to make a rainbow comes before noticing how other surfaces reflect light")
