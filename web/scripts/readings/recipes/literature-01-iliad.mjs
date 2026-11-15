// Literature, Homer: Iliad Book 1 in Murray's translation (as modernized by Perseus).
// Perseus marks every fifth line; parts that start between them cut at a phrase and give their line number.

export default {
  "iliad-1": [
    {
      source: "homer-iliad",
      from: "1.1",
      to: "2",
      parts: [
        [1, "1.1"],
        [2, { text: "Who then of the gods was it" }, "8"],
        [3, { text: "For nine days the missiles of the god" }, "53"],
        [4, { text: "So he spoke. Grief came upon the son of Peleus" }, "188"],
        [5, { text: "The son of Peleus went his way to his huts" }, "306"],
        [6, "1.428", "428"],
        [7, "1.493", "493"],
      ],
      // Slips in the Perseus text, checked against Murray's 1924 edition.
      fixes: [
        ["tears by your arrows”", "tears by your arrows.”"],
        ["so that your yourself may keep", "so that you yourself may keep"],
        ["if you will obey, The goddess", "if you will obey. The goddess"],
        ["for is it better so", "for it is better so"],
        ["to you who knows all", "to you who know all"],
        ["that thou may be certain", "that you may be certain"],
      ],
    },
  ],
};
