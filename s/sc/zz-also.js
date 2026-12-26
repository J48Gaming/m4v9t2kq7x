// the same song on another of his CDs shows the same scene
[["come-as-you-are", "nirvana-mtv-unplugged-in-new-york"], ["comfortably-numb", "pink-floyd-delicate-sound-of-thunder"], ["run-like-hell", "pink-floyd-delicate-sound-of-thunder"]].forEach(([id, cd]) => { if (SC[id]) SC[id + "-2"] = Object.assign({}, SC[id], { cd }); });
