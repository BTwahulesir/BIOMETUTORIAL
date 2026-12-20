/* Builders for NEET-style question formats. Each returns a bank row:
 * [question, optA, optB, optC, optD, correctIndex, meta]
 * meta.t = type: "st2" two statements, "st3" multi-statement, "match" match the pairs,
 *          "app" application based, "img" diagram based. Rows with meta.fix keep option order. */
var ST2_OPTS = [
  "Both Statement I and Statement II are correct",
  "Both Statement I and Statement II are incorrect",
  "Statement I is correct but Statement II is incorrect",
  "Statement I is incorrect but Statement II is correct"
];
/* k: 0 both true, 1 both false, 2 only I true, 3 only II true */
function ST2(s1, s2, k) {
  return ["Given below are two statements:\nStatement I: " + s1 + "\nStatement II: " + s2 + "\nChoose the correct answer.",
    ST2_OPTS[0], ST2_OPTS[1], ST2_OPTS[2], ST2_OPTS[3], k, { t: "st2", fix: 1 }];
}
/* stmts: array of statement strings labelled A, B, C...; opts: 4 option strings; k: correct index */
function ST3(intro, stmts, opts, k) {
  var q = intro + "\n" + stmts.map(function (s, i) { return String.fromCharCode(65 + i) + ". " + s; }).join("\n");
  return [q, opts[0], opts[1], opts[2], opts[3], k, { t: "st3", fix: 1 }];
}
/* l1, l2: arrays for List-I (A,B,C,D) and List-II (i,ii,iii,iv); opts like "A-ii, B-iv, C-i, D-iii" */
function MATCH(intro, l1, l2, opts, k) {
  return [intro || "Match List-I with List-II and choose the correct option.", opts[0], opts[1], opts[2], opts[3], k, { t: "match", fix: 1, l1: l1, l2: l2 }];
}
function APP(q, a, b, c, d, k) { return [q, a, b, c, d, k, { t: "app" }]; }
/* img: path to an image (SVG/PNG) inside the site */
function IMG(q, img, a, b, c, d, k, fix) { return [q, a, b, c, d, k, { t: "img", img: img, fix: fix ? 1 : 0 }]; }
