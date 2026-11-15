import type { RoadmapNode } from "../types";

export const iliad: RoadmapNode = {
  id: "iliad",
  title: "Homer: The Iliad",
  era: "c. 750–650 BC",
  summary:
    "The poem every great-books course reads: a quarrel over honor between the best fighter of the Greeks and their king, and the gods who take sides.",
  position: { x: 1, y: 0 },
  requires: [],
  lessons: [
    {
      id: "iliad-1",
      title: "Book 1: The Wrath of Achilles",
      minutes: 60,
      access: "free",
      intro: [
        "The *Iliad* is the oldest work of Greek literature, and every great-books program reads it. St. John's College starts with it; Columbia and Yale now read the older *Epic of Gilgamesh* first, then Homer. It is a poem of some 15,700 lines about fifty days in the tenth year of the Trojan War. It does not tell the whole war. There is no judgment of Paris, no wooden horse and no fall of Troy. Its subject is announced in its first word, *mēnis*, wrath: the anger of Achilles, the best fighter of the Greeks, after a quarrel over honor with their commander, Agamemnon, and the deaths that anger causes.",
        "Nobody knows who Homer was. The Greeks imagined a blind poet from Ionia, on the coast of what is now Turkey. Modern scholars think the poem grew out of centuries of oral performance by singers who composed as they sang, and was written down in the late eighth or the seventh century BC. In the 1920s and 1930s Milman Parry showed how such poetry was made. It is built from stock phrases, such as 'swift-footed Achilles' and 'rosy-fingered Dawn', that fit the six-beat line of the meter, the dactylic hexameter, and let a singer compose at speed. You will meet these phrases again and again. They are not padding; they are the language the poem thinks in.",
        "For the Greeks, Homer was simply 'the poet'. Children learned to read from him. Plato reports that his admirers called him the educator of Greece (*Republic* 606e), and then banishes him from the ideal city. If you have taken the Greek Philosophy roadmap, you have met Homer's gods through their critics: Xenophanes attacked them and the *Republic* censors them. Here you meet them first-hand.",
        "Book 1 is the whole poem in small: a quarrel, an appeal to the gods, and a decision on Olympus that will cost thousands of lives. Read it as a story first; it moves fast. The text below is A. T. Murray's prose translation for the Loeb Classical Library (1924), in the lightly modernized version published by the Perseus Digital Library. Murray is literal, which makes him good for close reading. The *Iliad* is cited by book and line of the Greek, so *Iliad* 1.1 is Book 1, line 1. The numbers in the margin and the breakdown below use those lines, so they work with any translation.",
      ],
      reading: {
        author: "Homer",
        work: "*Iliad*, Book 1",
        date: "c. 750–650 BC",
        selection: "The whole of Book 1 (lines 1–611)",
        locatorSystem: "Line numbers of the Greek text",
        translations: [
          {
            translator: "A. T. Murray",
            title: "Homer, The Iliad (Loeb Classical Library)",
            year: 1924,
            publicDomain: true,
          },
          {
            translator: "Alexander Pope",
            title: "The Iliad of Homer",
            year: 1715,
            publicDomain: true,
          },
          {
            translator: "Richmond Lattimore",
            title: "The Iliad of Homer",
            year: 1951,
            publicDomain: false,
          },
          {
            translator: "Robert Fagles",
            title: "The Iliad",
            year: 1990,
            publicDomain: false,
          },
          {
            translator: "Emily Wilson",
            title: "The Iliad",
            year: 2023,
            publicDomain: false,
          },
        ],
      },
      breakdown: [
        {
          locator: "1–7",
          title: "The first seven lines",
          summary:
            "The poet asks the goddess, the Muse, to sing the wrath of Achilles, which sent the souls of many heroes down to Hades and left their bodies for dogs and birds, as the plan of Zeus was fulfilled. The song is to begin at the moment when Agamemnon, 'son of Atreus, king of men', and Achilles first quarreled.",
          points: [
            "Read these lines slowly: they are the poem's table of contents. The first word in the Greek is *mēnin*, 'wrath', a word Homer otherwise uses almost only for the anger of gods. Translators disagree about how to render it: Murray has 'wrath', Lattimore 'anger', Fagles 'rage'.",
            "Notice who 'they themselves' are in line 4. The souls go to Hades, but the men themselves, their bodies, are left for the dogs. In Homer a person is their body, and the soul (*psychē*) is a shadow. Compare the soul in Plato's *Phaedo*, which is the real self.",
            "The audience already knew the story, so the question is where to begin. 'From the time when first they parted in strife' starts in the middle of the war, *in medias res*, as the Roman poet Horace later put it.",
            "'The plan of Zeus' (line 5) hangs over everything. By the end of the book you will see what it is.",
          ],
        },
        {
          locator: "8–52",
          title: "The priest, the king and the god",
          summary:
            "Chryses, a priest of Apollo, comes to the Greek camp to ransom his daughter, whom Agamemnon has taken as a prize of war. The army shouts its approval, but Agamemnon sends the old man away with threats. Chryses prays to Apollo, who comes down from Olympus 'like the night' and shoots plague into the camp, first at the mules and dogs, then at the men.",
          points: [
            "The poem answers its own question, 'Who of the gods brought these two together?', with a chain of causes: a god's anger, a priest's prayer, a king's insult. Throughout the poem, human choices and divine will work together.",
            "Gods and men alike deal in exchange. Chryses offers ransom to Agamemnon; to Apollo he recalls the temples and thigh-bones he has given, and asks for a return.",
            "Watch for scenes that happen twice. Achilles retells this one to his mother at 370–379, almost word for word. Repetition is how oral poetry builds.",
          ],
        },
        {
          locator: "53–187",
          title: "The quarrel",
          summary:
            "After nine days of plague, Achilles calls an assembly. The seer Calchas, once Achilles promises to protect him, names the cause: Agamemnon must give the girl back. Agamemnon agrees but demands another prize at once. Achilles calls him greedy; Agamemnon threatens to take someone else's prize; Achilles threatens to sail home. Agamemnon ends it: he will take Achilles' own prize, the woman Briseis, 'so that you will understand how much mightier I am than you'.",
          points: [
            "Neither man is simply right. Agamemnon is king, and a king left without a prize is shamed. Achilles is the best fighter, and his prize is the army's public acknowledgment of it. A prize (*geras*) stands for honor (*timē*), which is why neither can give way.",
            "Each speech raises the stakes. Track the insults: 'most covetous of all' (122), 'clothed in shamelessness' (149), 'dog-face' (159).",
            "Achilles says the Trojans never wronged him (152–157); he came to win honor for Agamemnon and Menelaus. Remember this when he refuses to fight.",
            "Achilles threatens to go home to Phthia (169). In Plato's *Crito* (44b), Socrates, waiting in prison to be executed, dreams of a line Achilles speaks later in the poem: 'on the third day you will come to fertile Phthia'.",
          ],
        },
        {
          locator: "188–305",
          title: "Athena, the staff and Nestor",
          summary:
            "Achilles begins to draw his sword. Athena, sent by Hera, seizes him by the hair, visible to him alone, and tells him to fight with words instead; one day he will receive three times as many gifts. He obeys, but insults Agamemnon to his face, swears by the speaker's staff that the Greeks will long for him when Hector is killing them, and throws the staff to the ground. Old Nestor tries to make peace and fails. The assembly breaks up.",
          points: [
            "Athena's arrival is a divine act and also a picture of a man stopping himself. Homer often gives a decision two causes, one human and one divine, without choosing between them. Scholars call this 'double motivation'.",
            "The staff that 'shall never more put forth leaves or shoots' (234–237) is a small poem inside the speech: cut from its tree, it now stands for the law. Achilles makes it witness his oath, and then throws it down.",
            "Nestor (254–284) tells the poem's first story about the past, about the better men he fought beside in his youth. His advice to both men is sensible, and neither takes it.",
            "Achilles agrees to give up Briseis (297–303), but not because he accepts Agamemnon's right to her. He will not fight 'for the girl's sake'; touch anything else of his, and blood will flow.",
          ],
        },
        {
          locator: "306–427",
          title: "Briseis is taken, and Achilles calls his mother",
          summary:
            "Odysseus sails to return Chryseis to her father. Agamemnon sends two heralds to take Briseis. Achilles greets them courteously, since the fault is not theirs, and Patroclus hands her over; she goes 'all unwilling'. Then Achilles weeps on the shore and calls his mother, the sea goddess Thetis. He asks her to go to Zeus and make him help the Trojans, so that the Greeks, dying by their ships, will learn what he is worth. Thetis weeps too, because his life will be short. She promises to go when Zeus returns from a feast with the Ethiopians, in twelve days.",
          points: [
            "Patroclus appears for the first time, as 'the son of Menoetius' (307). Keep him in mind: his death, in Book 16, turns the poem.",
            "Briseis is given one phrase: she went 'all unwilling' (348). She speaks for herself only in Book 19, in a lament for Patroclus.",
            "The hardest man in the poem weeps, and nobody in it thinks that unmanly.",
            "Thetis knows that Achilles will die young (415–418), and so does he. His request is extraordinary: for his own side to be slaughtered, so that his honor is restored.",
          ],
        },
        {
          locator: "428–492",
          title: "Chryseis comes home",
          summary:
            "Odysseus brings Chryseis home and places her in her father's arms. Chryses prays to Apollo again, this time to end the plague, and Apollo hears him. The Greeks sacrifice, feast and sing to the god all day, and at dawn they sail back to camp on a fair wind. Achilles, meanwhile, sits by his ships, going neither to the assembly nor to war, and longs for the battle cry.",
          points: [
            "This part answers part 2 point for point: the priest prays, and 'Phoebus Apollo heard him' (457 repeats 43 word for word in the Greek). One quarrel is settled; the other is not.",
            "The sacrifice (458–474) is told step by step: barley, throats, thigh-bones wrapped in fat, the feast, the song. Scenes like this, called type scenes, recur across the poem, and a singer had them ready to use.",
            "'He wasted away his own heart ... and he longed for the war-cry and the battle' (491–492). The man who refuses to fight is the one who most wants to.",
          ],
        },
        {
          locator: "493–611",
          title: "Zeus nods, and the gods quarrel and laugh",
          summary:
            "Twelve days later the gods return to Olympus. Thetis clasps Zeus' knees and touches his chin, the gestures of a suppliant, and asks him to honor her son by giving the Trojans the upper hand. Zeus sits silent for a long time, since he knows Hera will make trouble. Then he bows his head, and Olympus shakes. Hera, who saw Thetis, accuses him, and he threatens her with violence. Her son Hephaestus calms them and pours nectar for the gods, who burst into 'unquenchable laughter' at his limping. They feast to Apollo's lyre and the Muses' song, and go to bed.",
          points: [
            "Zeus' nod (528–530) puts the 'plan of Zeus' from line 5 into action. The ancient Greeks said that Phidias modeled his great statue of Zeus at Olympia on these lines.",
            "The gods' quarrel copies the human one, from the threat of force to the old hand who tries to make peace. But Hephaestus succeeds where Nestor failed, and the gods' quarrel ends in laughter. For the gods, nothing is at stake.",
            "Hephaestus' story of being thrown out of heaven (590–594) is comic, but it reminds Hera of what Zeus' threats mean.",
          ],
        },
      ],
      questions: [
        "By the end of Book 1, is Achilles right to be angry? Is Agamemnon wrong? Point to the lines that decide it for you.",
        "Only Achilles sees Athena (197–198). Reread 188–222 as if she were not there. What changes, and what doesn't?",
        "Chryseis and Briseis are taken, traded and returned, and neither is asked what she wants. What does each man think a prize is for?",
        "Book 1 ends with the gods laughing and going to bed while the Greeks are about to die by their ships. Why end it on Olympus?",
        "Compare Murray's first sentence with the opening of one of the verse translations listed. What does each make you notice first?",
      ],
    },
  ],
};
