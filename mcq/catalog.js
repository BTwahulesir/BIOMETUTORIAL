/* Biometutorial – course catalogue (NCERT rationalised syllabus / NEET (UG) 2026)
 * Single source of truth used by Homepage.html and quiz.html.
 * To add a link: put {t:"Title", u:"https://..."} in notes / videos / tests of a chapter.
 */
var BT_CATALOG = (function () {
  var TEST = "https://btwahulesir.github.io/TEST/";
  var EXTRA = { t: "Extra Practice Test", u: TEST + "ExtraTest.html" };
  function drive(id, t) { return { t: t, u: "https://drive.google.com/file/d/" + id + "/view" }; }

  var class11 = [
    { n: 1,  title: "The Living World", notes: [drive("1DbMINdTeoufBYCnNiX-OOZs-ZoIxyBlZ", "The Living World – NCERT")], tests: [EXTRA] },
    { n: 2,  title: "Biological Classification", notes: [drive("122Dx8P9kjuERprIHu4WAMLcC20jzK2oi", "Biological Classification – NCERT")], tests: [EXTRA] },
    { n: 3,  title: "Plant Kingdom", notes: [drive("118-oIdxY4qmBl6pUJ1_WTGK6zbPkonQY", "Plant Kingdom – Notes PDF")], tests: [{ t: "Plant Kingdom Quiz (old)", u: TEST + "Plant%20Kingdom.html" }, EXTRA] },
    { n: 4,  title: "Animal Kingdom", notes: [drive("1_yBc2GecPpnyrlJYMILPBO5UgedugNPM", "Animal Kingdom – NCERT")], tests: [{ t: "Animal Kingdom Quiz (old)", u: TEST + "Animal.html" }, EXTRA] },
    { n: 5,  title: "Morphology of Flowering Plants", notes: [drive("10NiXlEH5Sk6lSSOpg69X9i9FyKc6ob_n", "Morphology of Flowering Plants – NCERT")], tests: [{ t: "Morphology Quiz (old)", u: TEST + "Morphology.html" }, EXTRA] },
    { n: 6,  title: "Anatomy of Flowering Plants", notes: [drive("1137AeR9yzWntb88u0ECaSiG5LpADM5Ai", "Anatomy of Flowering Plants – NCERT")], tests: [EXTRA] },
    { n: 7,  title: "Structural Organisation in Animals", notes: [drive("1JIe28NKMfeDMIU6Frci-4Nawi8SU0ps_", "Structural Organisation in Animals – NCERT")], tests: [{ t: "Structural Organisation Quiz (old)", u: TEST + "StructuralOrganisation.html" }, EXTRA] },
    { n: 8,  title: "Cell: The Unit of Life", notes: [drive("1bvE-DJQ6lgz3FlCWISTExCuUpKGDY61S", "Cell: The Unit of Life – NCERT")], tests: [EXTRA] },
    { n: 9,  title: "Biomolecules", notes: [drive("16aJUG4OBArZj_RPJUNi2posOKnJIFvOu", "Biomolecules – NCERT")], tests: [{ t: "Biomolecules Quiz (Jan 2026)", u: TEST + "Biomoleculesjan2026.html" }, EXTRA] },
    { n: 10, title: "Cell Cycle and Cell Division", notes: [drive("1VTnQWEfzSKRoI97CB4kS7gKxAD-IixAk", "Cell Cycle and Cell Division – NCERT")], tests: [EXTRA] },
    { n: 11, title: "Photosynthesis in Higher Plants", notes: [drive("1xL432w_jNmy22XZeRmUo7xIXEXwfO0M0", "Photosynthesis in Higher Plants – NCERT")], tests: [{ t: "Photosynthesis Quiz (old)", u: TEST + "Mobileviewfilephotosynthesis.html" }, EXTRA] },
    { n: 12, title: "Respiration in Plants", notes: [drive("1o1IrFc5KSBaJRFqkFTYl8f3gYLdC1oR9", "Respiration in Plants – Notes")], tests: [EXTRA] },
    { n: 13, title: "Plant Growth and Development", notes: [drive("1huB9HR3OAFMqirv9EnZ6xpMpzonsgRrn", "Plant Growth and Development – NCERT")], tests: [EXTRA] },
    { n: 14, title: "Breathing and Exchange of Gases", notes: [drive("1CMjOU80KB6pfHv8CYwyQKgcWfH-twAsN", "Breathing and Exchange of Gases – NCERT")], tests: [EXTRA] },
    { n: 15, title: "Body Fluids and Circulation", notes: [drive("1Jbd-6tf4lqM3reBRY67-CU7ANwgdom8y", "Body Fluids and Circulation – NCERT")], videos: [{ t: "01 Classification of Blood", u: "https://youtu.be/fl0M3Zh4bL8" }], tests: [{ t: "Body Fluids Quiz (old)", u: TEST + "body%20fluids.html" }, EXTRA] },
    { n: 16, title: "Excretory Products and their Elimination", notes: [drive("1BbbZN7qagH6SBppEr5vuFJyJdZeHqpGN", "Excretory Products – Notes PDF")], tests: [{ t: "Excretion Quiz (old)", u: TEST + "Excretory%20products%20and%20their%20elimination.html" }, EXTRA] },
    { n: 17, title: "Locomotion and Movement", notes: [drive("1OMFQOgUEoREyIHZ0P9LE4CqEDxp8rgbj", "Locomotion and Movement – Notes PDF")], tests: [{ t: "Locomotion Quiz (old)", u: TEST + "Locomotion&movement.html" }, EXTRA] },
    { n: 18, title: "Neural Control and Coordination", notes: [drive("1ohxdZjuQPg1udB7wlWRqshfsmqAkyk5z", "Neural Control and Coordination – NCERT")], tests: [EXTRA] },
    { n: 19, title: "Chemical Coordination and Integration", notes: [drive("1yndcOnTeRv0PQGVT9F0ZnfM1xaJjxXo6", "Chemical Coordination and Integration – Notes")], tests: [EXTRA] }
  ];

  var class12 = [
    { n: 1,  title: "Sexual Reproduction in Flowering Plants" },
    { n: 2,  title: "Human Reproduction" },
    { n: 3,  title: "Reproductive Health" },
    { n: 4,  title: "Principles of Inheritance and Variation" },
    { n: 5,  title: "Molecular Basis of Inheritance" },
    { n: 6,  title: "Evolution" },
    { n: 7,  title: "Human Health and Disease" },
    { n: 8,  title: "Microbes in Human Welfare" },
    { n: 9,  title: "Biotechnology: Principles and Processes" },
    { n: 10, title: "Biotechnology and its Applications" },
    { n: 11, title: "Organisms and Populations" },
    { n: 12, title: "Ecosystem" },
    { n: 13, title: "Biodiversity and Conservation" }
  ];

  function pad(n) { return (n < 10 ? "0" : "") + n; }
  class11.forEach(function (c) { c.id = "c11-" + pad(c.n); c.file = "mcq/class11/ch" + pad(c.n) + ".js"; c.cls = 11; });
  class12.forEach(function (c) { c.id = "c12-" + pad(c.n); c.file = "mcq/class12/ch" + pad(c.n) + ".js"; c.cls = 12; });

  /* NEET Repeater batch – units of the NEET (UG) 2026 syllabus.
   * Each unit test draws 100 MCQs from the chapter banks listed in `from`. */
  var repeater = [
    { id: "r01", title: "Diversity in Living World", from: ["c11-01", "c11-02", "c11-03", "c11-04"] },
    { id: "r02", title: "Structural Organisation in Plants & Animals", from: ["c11-05", "c11-06", "c11-07"] },
    { id: "r03", title: "Cell Structure and Function", from: ["c11-08", "c11-09", "c11-10"] },
    { id: "r04", title: "Plant Physiology", from: ["c11-11", "c11-12", "c11-13"] },
    { id: "r05", title: "Human Physiology", from: ["c11-14", "c11-15", "c11-16", "c11-17", "c11-18", "c11-19"] },
    { id: "r06", title: "Reproduction", from: ["c12-01", "c12-02", "c12-03"] },
    { id: "r07", title: "Genetics and Evolution", from: ["c12-04", "c12-05", "c12-06"] },
    { id: "r08", title: "Biology and Human Welfare", from: ["c12-07", "c12-08"] },
    { id: "r09", title: "Biotechnology and its Applications", from: ["c12-09", "c12-10"] },
    { id: "r10", title: "Ecology and Environment", from: ["c12-11", "c12-12", "c12-13"] },
    { id: "r11", title: "Full Class 11 Revision Test", from: class11.map(function (c) { return c.id; }) },
    { id: "r12", title: "Full Class 12 Revision Test", from: class12.map(function (c) { return c.id; }) }
  ];

  /* Chapters whose 100-MCQ bank file exists. Add an id here after creating its mcq/classXX/chYY.js file. */
  var READY = ["c11-01","c11-02","c11-03","c11-04","c11-05","c11-06","c11-07","c11-08","c11-09","c11-10","c11-11","c11-12","c11-13","c11-14","c11-15","c11-16","c11-17","c11-18","c11-19","c12-01","c12-02","c12-03","c12-04","c12-05","c12-06","c12-07","c12-08","c12-09","c12-10","c12-11","c12-12","c12-13"];

  var all = class11.concat(class12);
  all.forEach(function (c) { c.ready = READY.indexOf(c.id) >= 0; });
  var byId = {};
  all.forEach(function (c) { byId[c.id] = c; });

  return {
    year: 2026,
    class11: class11,
    class12: class12,
    repeater: repeater,
    chapter: function (id) { return byId[id]; },
    unit: function (id) { for (var i = 0; i < repeater.length; i++) if (repeater[i].id === id) return repeater[i]; },
    allIds: all.map(function (c) { return c.id; }),
    readyIds: READY.slice()
  };
})();
