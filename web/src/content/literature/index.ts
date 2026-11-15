import type { Track } from "../types";
import { iliad } from "./01-iliad";

export const literature: Track = {
  id: "literature",
  discipline: "literature",
  title: "Literature",
  tagline: "Close reading, period by period, from Homer to the moderns.",
  description:
    "The works the great-books courses share, in the order they were written, each read slowly: what happens, how the language works and what the work has meant to its readers. The roadmap begins with Homer's Iliad. Later topics follow the shared reading list through Greek tragedy, Virgil, Dante and Shakespeare to the moderns.",
  columns: 3,
  nodes: [iliad],
};
