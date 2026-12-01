/* ✏️ YOUR BOOKSHELF
   add a book by copying a line. fields:
     title, author
     shelf  -> "favorites" | "reading" | "to read"  (or make up a new shelf name!)
     stars  -> 0–5 (optional)
     note   -> a little thought about it (optional)
     color  -> spine color (optional, picks a cute one if you leave it out)
*/
window.BOOKS = [
  // all-time favorites
  { title: "elon musk", author: "walter isaacson", shelf: "favorites", stars: 5, note: "good framework for engineering thinking and motivation for studying more physics." },
  { title: "wonder", author: "r.j. palacio", shelf: "favorites", stars: 5, note: "emphasizes the importance of kindness and treating people with respect." },
  { title: "almond", author: "sohn won-pyung", shelf: "favorites", stars: 5, note: "story of a boy who cannot experience emotion; opened up my mind to a new perspective." },

  // currently reading
  { title: "zero to one", author: "peter thiel", shelf: "reading", note: "trying to better understand mental models behind scaling successful startups." },
  { title: "a brief history of intelligence", author: "max solomon bennett", shelf: "reading", note: "incredibly interesting insights into human evolution with (still) relevant insights into ai development." },
  { title: "siddhartha", author: "hermann hesse", shelf: "reading", note: "quite dense." },

  // to read
  { title: "poor charlie's almanack", author: "charlie munger", shelf: "to read" },
  { title: "benjamin franklin", author: "walter isaacson", shelf: "to read" },
  { title: "poor economics", author: "abhijit banerjee", shelf: "to read" },
];
