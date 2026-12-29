// Made by tools/sakura/duel/site.py from tools/sakura/duel/fight/: change it there, not here.
(()=>{
'use strict';
const IMG={"clouds": "scene/clouds.webp", "far": "scene/far.webp", "ground": "scene/ground.webp", "peak": "scene/peak.webp", "tree": "scene/tree.webp", "wind": "scene/wind.png"},SKIN=(id,side)=>id+'-'+side+'.webp',RIGS={"ronin": {"front34": {"joints": {"waist": [552, 640], "chest": [552, 545], "neck": [512, 225], "hat": [492, 130], "L": [[500, 760], [470, 1095], [452, 1440]], "R": [[612, 760], [636, 1095], [652, 1446]], "knees": [1, 1], "sword": [[430, 300], [400, 525], [368, 778]], "near": [[655, 300], [710, 500], [592, 660]], "hold": 2.75, "holdN": -2.443, "saya": [600, 668], "grip": [514.6, 595.3], "angle": 0.698}, "pieces": {"neck": {"rect": [468, 196, 104, 196], "b": "CHEST"}, "chest": {"rect": [398, 200, 308, 384], "b": "CHEST"}, "capS": {"rect": [398, 250, 92, 100], "b": "CHEST"}, "belly": {"rect": [446, 480, 216, 180], "b": "BELLY"}, "obi": {"rect": [438, 492, 236, 152], "b": "BELLY"}, "band": {"rect": [436, 600, 240, 156], "b": "BELLY"}, "yoke": {"rect": [404, 600, 304, 152], "b": "HIPS"}, "head": {"rect": [420, 92, 160, 204], "b": "HEAD"}, "headShout": {"rect": [420, 92, 160, 208], "b": "HEAD"}, "headHurt": {"rect": [420, 92, 160, 204], "b": "HEAD"}, "headClosed": {"rect": [420, 92, 160, 204], "b": "HEAD"}, "hatU": {"rect": [256, 114, 468, 88], "b": "HAT"}, "hatF": {"rect": [258, 14, 464, 160], "b": "HAT"}, "upperS": {"rect": [330, 254, 144, 336], "b": "S1"}, "foreS": {"rect": [338, 486, 104, 284], "b": "S2"}, "handS": {"rect": [330, 742, 88, 88], "b": "SH"}, "handSOpen": {"rect": [326, 732, 84, 132], "b": "SH"}, "handSFist": {"rect": [330, 742, 88, 88], "b": "SH"}, "upperN": {"rect": [616, 252, 144, 300], "b": "N1"}, "foreN": {"rect": [582, 464, 164, 200], "b": "N2"}, "handN": {"rect": [544, 616, 104, 88], "b": "NH"}, "handNOpen": {"rect": [532, 616, 104, 116], "b": "NH"}, "handNGrip": {"rect": [542, 626, 96, 84], "b": "NH"}, "thighL": {"rect": [414, 692, 160, 456], "b": "L1"}, "shinL": {"rect": [402, 1048, 120, 432], "b": "L2"}, "footL": {"rect": [310, 1402, 204, 132], "b": "LF"}, "footLToe": {"rect": [322, 1402, 196, 160], "b": "LF"}, "thighR": {"rect": [538, 692, 156, 456], "b": "R1"}, "shinR": {"rect": [588, 1048, 116, 440], "b": "R2"}, "footR": {"rect": [522, 1408, 196, 132], "b": "RF"}, "footRToe": {"rect": [522, 1408, 200, 160], "b": "RF"}, "saya": {"rect": [544, 616, 472, 400], "b": "SAYA"}, "waki": {"rect": [450, 622, 336, 340], "b": "SAYA"}, "knot": {"rect": [684, 724, 56, 52], "b": "SAYA"}, "hilt": {"rect": [410, 502, 172, 160], "b": "HILT"}, "pony": {"rect": [544, 146, 132, 108], "chain": "pony"}, "bangs": {"rect": [426, 104, 128, 116], "chain": "bangs"}, "bagS": {"rect": [288, 458, 188, 284], "chain": "bagS"}, "bagN": {"rect": [600, 448, 212, 336], "chain": "bagN"}, "cordA": {"rect": [694, 750, 64, 184], "chain": "cordA"}, "cordB": {"rect": [698, 748, 132, 132], "chain": "cordB"}, "gore1": {"rect": [290, 718, 164, 600], "chain": "gore1"}, "gore2": {"rect": [300, 712, 196, 632], "chain": "gore2"}, "gore3": {"rect": [332, 706, 244, 640], "chain": "gore3"}, "gore4": {"rect": [438, 706, 196, 628], "chain": "gore4"}, "gore5": {"rect": [534, 712, 132, 620], "chain": "gore5"}, "gore6": {"rect": [520, 706, 228, 600], "chain": "gore6"}, "gore7": {"rect": [564, 700, 264, 588], "chain": "gore7"}, "backL": {"rect": [324, 684, 264, 676], "chain": "backL"}, "backM": {"rect": [464, 684, 224, 676], "chain": "backM"}, "backR": {"rect": [554, 684, 256, 668], "chain": "backR"}, "backU": {"rect": [584, 974, 272, 372], "chain": "backU"}, "pan1": {"rect": [564, 644, 436, 312], "chain": "pan1"}, "pan2": {"rect": [564, 714, 432, 416], "chain": "pan2"}, "pan3": {"rect": [614, 920, 360, 312], "chain": "pan3"}}, "chains": {"pony": {"on": "HEAD", "pts": [[562, 166], [596, 178], [632, 194], [664, 214]], "k": 0.35}, "bangs": {"on": "HEAD", "pts": [[490, 116], [486, 152], [480, 200]], "k": 0.9}, "bagS": {"on": "S2", "pts": [[400, 525], [388, 625], [376, 725]], "k": 0.35}, "bagN": {"on": "N2", "pts": [[710, 500], [712, 630], [716, 765]], "k": 0.3}, "cordA": {"on": "SAYA", "pts": [[707, 757], [708, 826], [722, 884], [738, 940]], "k": 0.15}, "cordB": {"on": "SAYA", "pts": [[707, 757], [752, 818], [786, 846], [826, 880]], "k": 0.15}, "gore1": {"on": "HIPS", "pts": [[428, 745], [388, 1040], [350, 1320]], "k": 0.8, "legs": 0}, "gore2": {"on": "HIPS", "pts": [[462, 745], [434, 1050], [404, 1325]], "k": 0.8, "legs": 0.1}, "gore3": {"on": "HIPS", "pts": [[508, 745], [508, 1055], [510, 1325]], "k": 0.8, "legs": 0.3}, "gore4": {"on": "HIPS", "pts": [[556, 745], [576, 1055], [594, 1315]], "k": 0.8, "legs": 0.48}, "gore5": {"on": "HIPS", "pts": [[566, 745], [612, 1050], [638, 1300]], "k": 0.8, "legs": 0.55}, "gore6": {"on": "HIPS", "pts": [[610, 745], [664, 1040], [698, 1275]], "k": 0.8, "legs": 0.8}, "gore7": {"on": "HIPS", "pts": [[662, 745], [716, 1030], [778, 1260]], "k": 0.8, "legs": 1}, "backL": {"on": "HIPS", "pts": [[492, 745], [464, 1050], [448, 1330]], "k": 0.8, "legs": 0.15}, "backM": {"on": "HIPS", "pts": [[560, 745], [568, 1050], [578, 1330]], "k": 0.8, "legs": 0.5}, "backR": {"on": "HIPS", "pts": [[622, 745], [674, 1040], [716, 1290]], "k": 0.8, "legs": 0.85}, "backU": {"on": "HIPS", "pts": [[650, 745], [716, 1040], [770, 1290]], "k": 0.7, "legs": 0.95}, "pan1": {"on": "R1", "pts": [[772, 830], [846, 842], [918, 858], [986, 850]], "k": 0.3}, "pan2": {"on": "R1", "pts": [[790, 960], [858, 976], [918, 992], [974, 1000]], "k": 0.3}, "pan3": {"on": "R1", "pts": [[640, 960], [724, 1078], [820, 1142], [950, 1190]], "k": 0.35}}, "order": {"sheathed": ["pony", "hatU", "handSOpen", "foreS", "bagS", "upperS", "backL", "backM", "backR", "footL", "shinL", "thighL", "footR", "shinR", "thighR", "backU", "pan3", "pan1", "pan2", "gore4", "gore3", "gore2", "gore1", "gore7", "gore6", "gore5", "yoke", "neck", "belly", "chest", "obi", "band", "waki", "saya", "cordA", "cordB", "knot", "hilt", "handN", "foreN", "bagN", "upperN", "head", "bangs", "hatF"], "drawn": ["pony", "hatU", "backL", "backM", "backR", "footL", "shinL", "thighL", "footR", "shinR", "thighR", "backU", "pan3", "pan1", "pan2", "gore4", "gore3", "gore2", "gore1", "gore7", "gore6", "gore5", "yoke", "neck", "belly", "chest", "obi", "band", "blade", "hilt", "handS", "foreS", "bagS", "upperS", "capS", "waki", "saya", "cordA", "cordB", "knot", "handN", "foreN", "bagN", "upperN", "head", "bangs", "hatF"]}, "swaps": {"face": {"calm": "head", "shout": "headShout", "hurt": "headHurt", "closed": "headClosed"}, "handS": {"grip": "handS", "open": "handSOpen", "fist": "handSFist"}, "handN": {"rest": "handN", "open": "handNOpen", "grip": "handNGrip"}, "footL": {"flat": "footL", "toe": "footLToe"}, "footR": {"flat": "footR", "toe": "footRToe"}}}}, "tetsu": {"front34": {"joints": {"waist": [555, 736], "chest": [555, 610], "neck": [530, 330], "hat": [592, 246], "L": [[486, 828], [448, 1118], [422, 1390]], "R": [[630, 828], [676, 1118], [704, 1392]], "sword": [[394, 434], [328, 676], [206, 860]], "near": [[724, 434], [784, 676], [716, 892]], "grip": [175.05, 906.67], "gripN": [699.18, 945.42], "angle": 0, "sole": {"L": [92, 56, 88], "R": [94, 60, 86]}}, "pieces": {"back": {"rect": [340, 344, 444, 368], "b": "CHEST"}, "neck": {"rect": [488, 240, 148, 232], "b": "CHEST"}, "chest": {"rect": [336, 274, 448, 284], "b": "CHEST"}, "belly": {"rect": [404, 374, 292, 504], "b": "BELLY"}, "sash": {"rect": [390, 758, 336, 96], "b": "HIPS"}, "tie": {"rect": [476, 782, 88, 72], "b": "HIPS"}, "belt": {"rect": [398, 724, 320, 92], "b": "HIPS"}, "head": {"rect": [428, 156, 160, 260], "b": "HEAD"}, "headShout": {"rect": [428, 156, 160, 288], "b": "HEAD"}, "headHurt": {"rect": [428, 156, 160, 264], "b": "HEAD"}, "headClosed": {"rect": [428, 156, 160, 260], "b": "HEAD"}, "headband": {"rect": [434, 206, 160, 60], "b": "HEAD"}, "knot": {"rect": [574, 224, 40, 44], "b": "HEAD"}, "hairTop": {"rect": [426, 92, 268, 156], "b": "HEAD"}, "armS": {"rect": [276, 354, 200, 376], "b": "S1"}, "foreS": {"rect": [158, 618, 220, 292], "b": "S2"}, "fistS": {"rect": [104, 818, 144, 152], "b": "SH"}, "openS": {"rect": [84, 818, 164, 188], "b": "SH"}, "gripS": {"rect": [104, 818, 144, 152], "b": "SH"}, "armN": {"rect": [644, 354, 196, 376], "b": "N1"}, "foreN": {"rect": [666, 626, 172, 316], "b": "N2"}, "fistN": {"rect": [626, 848, 136, 160], "b": "NH"}, "openN": {"rect": [598, 848, 164, 196], "b": "NH"}, "gripN": {"rect": [626, 848, 136, 160], "b": "NH"}, "thighL": {"rect": [352, 744, 236, 464], "b": "L1"}, "shinL": {"rect": [366, 1238, 128, 200], "b": "L2"}, "bagL": {"rect": [318, 1024, 244, 292], "b": "L2"}, "footL": {"rect": [318, 1348, 176, 140], "b": "LF"}, "footLToe": {"rect": [318, 1348, 176, 140], "b": "LF"}, "thighR": {"rect": [538, 744, 244, 464], "b": "R1"}, "shinR": {"rect": [636, 1240, 124, 200], "b": "R2"}, "bagR": {"rect": [570, 1024, 244, 292], "b": "R2"}, "footR": {"rect": [590, 1350, 184, 140], "b": "RF"}, "footRToe": {"rect": [590, 1350, 184, 140], "b": "RF"}, "tailA": {"rect": [584, 220, 260, 64], "chain": "tailA"}, "tailB": {"rect": [578, 238, 220, 132], "chain": "tailB"}, "maneA": {"rect": [540, 142, 216, 128], "chain": "maneA"}, "maneB": {"rect": [556, 206, 176, 192], "chain": "maneB"}, "maneC": {"rect": [522, 258, 112, 168], "chain": "maneC"}, "bangs": {"rect": [434, 188, 136, 96], "chain": "bangs"}, "beads": {"rect": [436, 336, 208, 252], "chain": "beads"}, "panA": {"rect": [600, 766, 416, 276], "chain": "panA"}, "panB": {"rect": [574, 770, 360, 508], "chain": "panB"}, "panC": {"rect": [464, 774, 268, 484], "chain": "panC"}, "skirtN": {"rect": [590, 764, 192, 364], "chain": "skirtN"}, "skirtS": {"rect": [366, 762, 128, 288], "chain": "skirtS"}, "sleeveA": {"rect": [440, 800, 92, 200], "chain": "sleeveA"}, "sleeveB": {"rect": [506, 800, 104, 240], "chain": "sleeveB"}, "paperA": {"rect": [414, 782, 56, 148], "chain": "paperA"}, "paperB": {"rect": [578, 790, 64, 160], "chain": "paperB"}, "paperC": {"rect": [680, 774, 60, 144], "chain": "paperC"}, "ropeA": {"rect": [618, 792, 56, 176], "chain": "ropeA"}, "ropeB": {"rect": [640, 790, 76, 164], "chain": "ropeB"}}, "chains": {"tailA": {"on": "HEAD", "pts": [[594, 246], [676, 250], [756, 257], [834, 251]], "k": 0.12}, "tailB": {"on": "HEAD", "pts": [[592, 252], [648, 292], [716, 322], [780, 356]], "k": 0.12}, "maneA": {"on": "HEAD", "pts": [[556, 208], [624, 194], [690, 200], [748, 240]], "k": 0.45}, "maneB": {"on": "HEAD", "pts": [[560, 244], [620, 266], [668, 312], [704, 376]], "k": 0.4}, "maneC": {"on": "HEAD", "pts": [[548, 276], [582, 322], [602, 374], [606, 424]], "k": 0.4}, "bangs": {"on": "HEAD", "pts": [[500, 198], [496, 226], [490, 268]], "k": 0.92}, "beads": {"on": "CHEST", "pts": [[536, 352], [535, 428], [534, 506], [535, 582]], "k": 0.9}, "panA": {"on": "HIPS", "pts": [[636, 806], [742, 872], [852, 896], [960, 956]], "k": 0.22}, "panB": {"on": "HIPS", "pts": [[628, 806], [704, 948], [782, 1068], [862, 1200]], "k": 0.22}, "panC": {"on": "HIPS", "pts": [[566, 800], [590, 940], [614, 1080], [640, 1214]], "k": 0.4}, "skirtN": {"on": "HIPS", "pts": [[656, 790], [676, 890], [688, 980], [700, 1070]], "k": 0.6, "legs": 1}, "skirtS": {"on": "HIPS", "pts": [[444, 788], [438, 862], [429, 938], [418, 1010]], "k": 0.6, "legs": 0}, "sleeveA": {"on": "HIPS", "pts": [[506, 818], [496, 870], [484, 924], [470, 980]], "k": 0.4}, "sleeveB": {"on": "HIPS", "pts": [[534, 818], [549, 882], [562, 948], [574, 1016]], "k": 0.4}, "paperA": {"on": "HIPS", "pts": [[436, 792], [442, 856], [448, 918]], "k": 0.25}, "paperB": {"on": "HIPS", "pts": [[596, 800], [606, 868], [614, 940]], "k": 0.25}, "paperC": {"on": "HIPS", "pts": [[694, 784], [704, 848], [716, 910]], "k": 0.25}, "ropeA": {"on": "HIPS", "pts": [[640, 800], [636, 876], [652, 956]], "k": 0.25}, "ropeB": {"on": "HIPS", "pts": [[656, 798], [672, 872], [694, 944]], "k": 0.25}}, "swaps": {"face": {"calm": "head", "shout": "headShout", "hurt": "headHurt", "closed": "headClosed"}, "handS": {"fist": "fistS", "open": "openS", "grip": "gripS"}, "handN": {"fist": "fistN", "open": "openN", "grip": "gripN"}, "footL": {"flat": "footL", "toe": "footLToe"}, "footR": {"flat": "footR", "toe": "footRToe"}}, "order": {"main": ["tailB", "tailA", "maneA", "maneB", "maneC", "panC", "panB", "panA", "back", "neck", "belly", "chest", "beads", "footL", "footLToe", "shinL", "bagL", "thighL", "footR", "footRToe", "shinR", "bagR", "thighR", "skirtS", "skirtN", "sash", "sleeveA", "sleeveB", "tie", "paperA", "paperB", "paperC", "ropeA", "ropeB", "belt", "head", "headShout", "headHurt", "headClosed", "headband", "knot", "hairTop", "bangs", "armS", "foreS", "fistS", "openS", "gripS", "armN", "foreN", "fistN", "openN", "gripN"], "far": ["armS", "foreS", "fistS", "openS", "gripS", "tailB", "tailA", "maneA", "maneB", "maneC", "panC", "panB", "panA", "back", "neck", "belly", "chest", "beads", "footL", "footLToe", "shinL", "bagL", "thighL", "footR", "footRToe", "shinR", "bagR", "thighR", "skirtS", "skirtN", "sash", "sleeveA", "sleeveB", "tie", "paperA", "paperB", "paperC", "ropeA", "ropeB", "belt", "head", "headShout", "headHurt", "headClosed", "headband", "knot", "hairTop", "bangs", "armN", "foreN", "fistN", "openN", "gripN"], "face": ["tailB", "tailA", "maneA", "maneB", "maneC", "panC", "panB", "panA", "back", "neck", "belly", "chest", "beads", "footL", "footLToe", "shinL", "bagL", "thighL", "footR", "footRToe", "shinR", "bagR", "thighR", "skirtS", "skirtN", "sash", "sleeveA", "sleeveB", "tie", "paperA", "paperB", "paperC", "ropeA", "ropeB", "belt", "armS", "foreS", "fistS", "openS", "gripS", "head", "headShout", "headHurt", "headClosed", "headband", "knot", "hairTop", "bangs", "armN", "foreN", "fistN", "openN", "gripN"], "back": ["armN", "foreN", "fistN", "openN", "gripN", "tailB", "tailA", "maneA", "maneB", "maneC", "panC", "panB", "panA", "back", "neck", "belly", "chest", "beads", "footL", "footLToe", "shinL", "bagL", "thighL", "footR", "footRToe", "shinR", "bagR", "thighR", "skirtS", "skirtN", "sash", "sleeveA", "sleeveB", "tie", "paperA", "paperB", "paperC", "ropeA", "ropeB", "belt", "head", "headShout", "headHurt", "headClosed", "headband", "knot", "hairTop", "bangs", "armS", "foreS", "fistS", "openS", "gripS"]}}}, "kage": {"front34": {"joints": {"waist": [552, 738], "chest": [550, 640], "neck": [540, 452], "hat": [596, 296], "L": [[506, 815], [446, 1095], [431, 1400]], "R": [[592, 818], [622, 1104], [690, 1402]], "sword": [[456, 507], [393, 704], [314, 870]], "near": [[632, 510], [706, 702], [672, 884]], "grip": [289.08, 922.37], "gripN": [661.35, 941.01], "angle": 3.5858, "butt": [-132, 0], "sole": {"L": [114, 36, 86], "R": [114, 36, 84]}}, "pieces": {"head": {"rect": [442, 257, 189, 199], "b": "HEAD"}, "headShout": {"rect": [442, 257, 189, 209], "b": "HEAD"}, "headHurt": {"rect": [442, 257, 189, 201], "b": "HEAD"}, "headClosed": {"rect": [442, 257, 189, 199], "b": "HEAD"}, "tie": {"rect": [563, 231, 140, 108], "b": "HAT"}, "neck": {"rect": [497, 394, 113, 121], "b": "CHEST"}, "chest": {"rect": [409, 435, 271, 292], "b": "CHEST"}, "scarf": {"rect": [465, 403, 180, 131], "b": "CHEST"}, "belly": {"rect": [454, 625, 191, 186], "b": "BELLY"}, "hips": {"rect": [446, 729, 210, 179], "b": "HIPS"}, "obi": {"rect": [459, 711, 184, 97], "b": "HIPS"}, "upperS": {"rect": [356, 452, 155, 291], "b": "S1"}, "foreS": {"rect": [281, 664, 153, 237], "b": "S2"}, "handS": {"rect": [243, 843, 98, 114], "b": "SH"}, "handSFist": {"rect": [245, 843, 96, 110], "b": "SH"}, "handSOpen": {"rect": [213, 843, 127, 146], "b": "SH"}, "upperN": {"rect": [584, 462, 159, 280], "b": "N1"}, "shoulderN": {"rect": [563, 442, 161, 207], "b": "N1"}, "foreN": {"rect": [636, 655, 142, 260], "b": "N2"}, "handN": {"rect": [607, 858, 96, 116], "b": "NH"}, "handNFist": {"rect": [607, 858, 96, 113], "b": "NH"}, "handNOpen": {"rect": [585, 858, 121, 153], "b": "NH"}, "thighL": {"rect": [404, 756, 162, 383], "b": "L1"}, "shinL": {"rect": [395, 1046, 101, 385], "b": "L2"}, "footL": {"rect": [305, 1361, 173, 139], "b": "LF"}, "footLToe": {"rect": [302, 1361, 171, 160], "b": "LF"}, "thighR": {"rect": [532, 760, 137, 388], "b": "R1"}, "shinR": {"rect": [571, 1057, 148, 375], "b": "R2"}, "footR": {"rect": [564, 1363, 173, 139], "b": "RF"}, "footRToe": {"rect": [561, 1363, 171, 160], "b": "RF"}, "bangs": {"rect": [452, 261, 144, 194], "chain": "bangs"}, "pony": {"rect": [579, 253, 301, 491], "chain": "pony"}, "scarf1": {"rect": [595, 428, 593, 211], "chain": "scarf1"}, "scarf2": {"rect": [581, 456, 443, 404], "chain": "scarf2"}, "panL": {"rect": [375, 747, 170, 256], "chain": "panL"}, "panC": {"rect": [461, 751, 130, 354], "chain": "panC"}, "panR": {"rect": [557, 743, 168, 204], "chain": "panR"}, "panB": {"rect": [527, 758, 284, 478], "chain": "panB"}, "panA": {"rect": [571, 749, 331, 398], "chain": "panA"}}, "chains": {"bangs": {"on": "HEAD", "pts": [[540, 276], [528, 332], [520, 400]], "k": 0.92}, "pony": {"on": "HAT", "pts": [[598, 297], [700, 296], [784, 386], [812, 524], [788, 668]], "k": 0.3}, "scarf1": {"on": "CHEST", "pts": [[604, 462], [744, 480], [884, 548], [1022, 584], [1166, 548]], "k": 0.18}, "scarf2": {"on": "CHEST", "pts": [[600, 474], [690, 574], [772, 686], [874, 774], [1004, 806]], "k": 0.15}, "panL": {"on": "HIPS", "pts": [[494, 772], [468, 872], [438, 968]], "k": 0.7, "legs": 0}, "panC": {"on": "HIPS", "pts": [[540, 776], [528, 912], [510, 1052]], "k": 0.6, "legs": 0.35}, "panR": {"on": "HIPS", "pts": [[610, 772], [634, 842], [660, 916]], "k": 0.7, "legs": 1}, "panB": {"on": "HIPS", "pts": [[574, 776], [612, 932], [672, 1076], [756, 1196]], "k": 0.35}, "panA": {"on": "HIPS", "pts": [[610, 772], [674, 904], [756, 1016], [862, 1100]], "k": 0.3}}, "swaps": {"face": {"calm": "head", "shout": "headShout", "hurt": "headHurt", "closed": "headClosed"}, "handS": {"grip": "handS", "fist": "handSFist", "open": "handSOpen"}, "handN": {"rest": "handN", "grip": "handN", "fist": "handNFist", "open": "handNOpen"}, "footL": {"flat": "footL", "toe": "footLToe"}, "footR": {"flat": "footR", "toe": "footRToe"}}, "order": {"main": ["panA", "panB", "pony", "scarf2", "scarf1", "thighL", "shinL", "footL", "footLToe", "hips", "thighR", "shinR", "footR", "footRToe", "panL", "panC", "panR", "neck", "chest", "belly", "obi", "blade", "handS", "handSFist", "handSOpen", "upperS", "foreS", "tie", "head", "headShout", "headHurt", "headClosed", "bangs", "scarf", "handN", "handNFist", "handNOpen", "upperN", "foreN", "shoulderN"], "face": ["panA", "panB", "pony", "scarf2", "scarf1", "thighL", "shinL", "footL", "footLToe", "hips", "thighR", "shinR", "footR", "footRToe", "panL", "panC", "panR", "neck", "chest", "belly", "obi", "tie", "head", "headShout", "headHurt", "headClosed", "bangs", "scarf", "blade", "handS", "handSFist", "handSOpen", "upperS", "foreS", "handN", "handNFist", "handNOpen", "upperN", "foreN", "shoulderN"], "back": ["panA", "panB", "pony", "scarf2", "scarf1", "handN", "handNFist", "handNOpen", "upperN", "foreN", "shoulderN", "thighL", "shinL", "footL", "footLToe", "hips", "thighR", "shinR", "footR", "footRToe", "panL", "panC", "panR", "neck", "chest", "belly", "obi", "blade", "handS", "handSFist", "handSOpen", "upperS", "foreS", "tie", "head", "headShout", "headHurt", "headClosed", "bangs", "scarf"], "far": ["panA", "panB", "pony", "scarf2", "scarf1", "blade", "handS", "handSFist", "handSOpen", "upperS", "foreS", "thighL", "shinL", "footL", "footLToe", "hips", "thighR", "shinR", "footR", "footRToe", "panL", "panC", "panR", "neck", "chest", "belly", "obi", "tie", "head", "headShout", "headHurt", "headClosed", "bangs", "scarf", "handN", "handNFist", "handNOpen", "upperN", "foreN", "shoulderN"]}}}, "goriki": {"front34": {"joints": {"waist": [560, 800], "chest": [570, 540], "neck": [470, 130], "L": [[440, 985], [404, 1215], [404, 1402]], "R": [[690, 985], [738, 1215], [748, 1402]], "sole": {"L": [150, 88, 80], "R": [150, 88, 80]}, "sword": [[222, 268], [138, 600], [156, 904]], "near": [[842, 246], [964, 580], [932, 892]], "grip": [160, 1022], "gripN": [928, 1010], "angle": 3, "two": -300}, "chains": {"maneA": {"on": "HEAD", "pts": [[470, -70], [590, -150], [730, -150], [850, -90], [960, 0]], "k": 0.3}, "maneB": {"on": "HEAD", "pts": [[500, -40], [660, -80], [800, -10], [900, 120], [1010, 240]], "k": 0.22}, "maneC": {"on": "CHEST", "pts": [[640, -40], [840, 50], [990, 200], [1090, 380], [1210, 500]], "k": 0.2}, "maneD": {"on": "CHEST", "pts": [[660, 40], [850, 220], [970, 420], [1060, 620], [1170, 780]], "k": 0.2}, "maneN": {"on": "HEAD", "pts": [[488, -40], [560, 90], [570, 240], [540, 390]], "k": 0.35}, "maneF": {"on": "HEAD", "pts": [[288, -60], [226, 30], [206, 150], [226, 290]], "k": 0.35}, "beard": {"on": "HEAD", "pts": [[366, 170], [372, 290], [410, 410]], "k": 0.4}, "peltL": {"on": "HIPS", "pts": [[318, 985], [306, 1100], [296, 1216]], "k": 0.8, "legs": 0}, "peltM": {"on": "HIPS", "pts": [[510, 1000], [500, 1130], [486, 1262]], "k": 0.7, "legs": 0.4}, "peltR": {"on": "HIPS", "pts": [[760, 985], [786, 1100], [806, 1212]], "k": 0.8, "legs": 1}, "peltB": {"on": "HIPS", "pts": [[560, 970], [560, 1080], [560, 1200]], "k": 0.8, "legs": 0.5}, "tail": {"on": "HIPS", "pts": [[850, 980], [950, 1050], [1020, 1150], [1090, 1230], [1180, 1250]], "k": 0.2}, "rope": {"on": "HIPS", "pts": [[640, 1036], [646, 1130], [662, 1230]], "k": 0.1}, "bellA": {"on": "HIPS", "pts": [[268, 1010], [262, 1050], [258, 1106]], "k": -0.4286}, "bellB": {"on": "HIPS", "pts": [[430, 1054], [430, 1094], [428, 1152]], "k": -0.4286}, "bellC": {"on": "HIPS", "pts": [[800, 1000], [808, 1040], [814, 1098]], "k": -0.4286}, "sode": {"on": "N1", "pts": [[852, 196], [890, 310], [930, 432]], "k": 0.86}, "linkS": {"on": "S2", "pts": [[170, 884], [168, 960], [166, 1032]], "k": -0.4286}, "linkN": {"on": "N2", "pts": [[944, 884], [944, 990], [944, 1100], [944, 1190]], "k": -0.4286}, "cord": {"on": "BLADE", "pts": [[-466, 20], [-466, 110], [-466, 210], [-466, 300]], "k": -0.4286}}, "pieces": {"chest": {"rect": [115, -135, 832, 704], "b": "CHEST"}, "belly": {"rect": [151, 305, 760, 736], "b": "BELLY"}, "pelt": {"rect": [199, 883, 704, 236], "b": "HIPS"}, "belt": {"rect": [151, 871, 772, 216], "b": "HIPS"}, "knot": {"rect": [557, 961, 168, 136], "b": "HIPS"}, "head": {"rect": [229, -113, 328, 380], "b": "HEAD"}, "headShout": {"rect": [201, -131, 384, 488], "b": "HEAD"}, "headHurt": {"rect": [233, -119, 324, 424], "b": "HEAD"}, "headClosed": {"rect": [231, -115, 324, 396], "b": "HEAD"}, "horns": {"rect": [217, -249, 352, 212], "b": "HEAD"}, "crest": {"rect": [315, -201, 172, 184], "b": "HEAD"}, "upperS": {"rect": [53, 131, 308, 556], "b": "S1"}, "foreS": {"rect": [23, 511, 248, 420], "b": "S2"}, "handS": {"rect": [31, 859, 264, 292], "b": "SH"}, "handSOpen": {"rect": [-47, 859, 376, 432], "b": "SH"}, "upperN": {"rect": [703, 111, 352, 556], "b": "N1"}, "cap": {"rect": [677, 89, 340, 256], "b": "N1"}, "foreN": {"rect": [831, 489, 248, 432], "b": "N2"}, "handN": {"rect": [777, 847, 280, 304], "b": "NH"}, "handNOpen": {"rect": [721, 847, 376, 432], "b": "NH"}, "handNRest": {"rect": [749, 847, 308, 380], "b": "NH"}, "thighL": {"rect": [297, 849, 280, 464], "b": "L1"}, "shinL": {"rect": [291, 1117, 236, 368], "b": "L2"}, "footL": {"rect": [179, 1337, 332, 156], "b": "LF"}, "footLToe": {"rect": [195, 1337, 316, 156], "b": "LF"}, "thighR": {"rect": [557, 847, 288, 468], "b": "R1"}, "shinR": {"rect": [629, 1117, 236, 368], "b": "R2"}, "footR": {"rect": [523, 1337, 332, 156], "b": "RF"}, "footRToe": {"rect": [539, 1337, 316, 156], "b": "RF"}, "maneA": {"rect": [431, -253, 516, 240], "chain": "maneA"}, "maneB": {"rect": [475, -179, 504, 388], "chain": "maneB"}, "maneC": {"rect": [605, -121, 612, 620], "chain": "maneC"}, "maneD": {"rect": [615, -23, 532, 776], "chain": "maneD"}, "maneN": {"rect": [449, -69, 188, 460], "chain": "maneN"}, "maneF": {"rect": [155, -85, 168, 328], "chain": "maneF"}, "beard": {"rect": [295, 163, 148, 248], "chain": "beard"}, "peltL": {"rect": [183, 943, 264, 308], "chain": "peltL"}, "peltM": {"rect": [365, 973, 296, 332], "chain": "peltM"}, "peltR": {"rect": [601, 927, 344, 332], "chain": "peltR"}, "peltB": {"rect": [209, 953, 704, 256], "chain": "peltB"}, "tail": {"rect": [827, 943, 420, 356], "chain": "tail"}, "rope": {"rect": [613, 1027, 100, 300], "chain": "rope"}, "bellA": {"rect": [215, 1003, 92, 148], "chain": "bellA"}, "bellB": {"rect": [381, 1049, 96, 152], "chain": "bellB"}, "bellC": {"rect": [769, 993, 96, 148], "chain": "bellC"}, "sode": {"rect": [719, 161, 372, 372], "chain": "sode"}, "linkS": {"rect": [141, 875, 56, 172], "chain": "linkS"}, "linkN": {"rect": [919, 875, 52, 328], "chain": "linkN"}, "cord": {"rect": [-503, 13, 80, 388], "chain": "cord"}}, "swaps": {"face": {"calm": "head", "shout": "headShout", "hurt": "headHurt", "closed": "headClosed"}, "handS": {"grip": "handS", "fist": "handS", "open": "handSOpen"}, "handN": {"rest": "handNRest", "grip": "handN", "fist": "handN", "open": "handNOpen"}, "footL": {"flat": "footL", "toe": "footLToe"}, "footR": {"flat": "footR", "toe": "footRToe"}}, "order": {"main": ["maneC", "maneD", "tail", "peltB", "footR", "footRToe", "shinR", "thighR", "footL", "footLToe", "shinL", "thighL", "pelt", "peltR", "peltL", "peltM", "belt", "bellC", "bellA", "bellB", "belly", "rope", "knot", "chest", "cord", "blade", "linkS", "handS", "handSOpen", "foreS", "upperS", "maneB", "maneA", "maneF", "maneN", "beard", "horns", "head", "headShout", "headHurt", "headClosed", "crest", "linkN", "handN", "handNOpen", "handNRest", "foreN", "upperN", "sode", "cap"], "front": ["maneC", "maneD", "tail", "peltB", "footR", "footRToe", "shinR", "thighR", "footL", "footLToe", "shinL", "thighL", "pelt", "peltR", "peltL", "peltM", "belt", "bellC", "bellA", "bellB", "belly", "rope", "knot", "chest", "maneB", "maneA", "maneF", "maneN", "beard", "horns", "head", "headShout", "headHurt", "headClosed", "crest", "cord", "blade", "linkS", "handS", "handSOpen", "foreS", "upperS", "linkN", "handN", "handNOpen", "handNRest", "foreN", "upperN", "sode", "cap"], "back": ["maneC", "maneD", "tail", "peltB", "cord", "blade", "linkS", "handS", "handSOpen", "foreS", "upperS", "footR", "footRToe", "shinR", "thighR", "footL", "footLToe", "shinL", "thighL", "pelt", "peltR", "peltL", "peltM", "belt", "bellC", "bellA", "bellB", "belly", "rope", "knot", "chest", "maneB", "maneA", "maneF", "maneN", "beard", "horns", "head", "headShout", "headHurt", "headClosed", "crest", "linkN", "handN", "handNOpen", "handNRest", "foreN", "upperN", "sode", "cap"], "bare": ["maneC", "maneD", "tail", "peltB", "footR", "footRToe", "shinR", "thighR", "footL", "footLToe", "shinL", "thighL", "pelt", "peltR", "peltL", "peltM", "belt", "bellC", "bellA", "bellB", "belly", "rope", "knot", "chest", "maneB", "maneA", "maneF", "maneN", "beard", "horns", "head", "headShout", "headHurt", "headClosed", "crest", "linkS", "handS", "handSOpen", "foreS", "upperS", "linkN", "handN", "handNOpen", "handNRest", "foreN", "upperN", "sode", "cap"], "kick": ["maneC", "maneD", "tail", "peltB", "footL", "footLToe", "shinL", "thighL", "pelt", "peltR", "peltL", "peltM", "belly", "chest", "footR", "footRToe", "shinR", "thighR", "belt", "bellC", "bellA", "bellB", "rope", "knot", "cord", "blade", "linkS", "handS", "handSOpen", "foreS", "upperS", "maneB", "maneA", "maneF", "maneN", "beard", "horns", "head", "headShout", "headHurt", "headClosed", "crest", "linkN", "handN", "handNOpen", "handNRest", "foreN", "upperN", "sode", "cap"], "kickBare": ["maneC", "maneD", "tail", "peltB", "footL", "footLToe", "shinL", "thighL", "pelt", "peltR", "peltL", "peltM", "belly", "chest", "footR", "footRToe", "shinR", "thighR", "belt", "bellC", "bellA", "bellB", "rope", "knot", "maneB", "maneA", "maneF", "maneN", "beard", "horns", "head", "headShout", "headHurt", "headClosed", "crest", "linkS", "handS", "handSOpen", "foreS", "upperS", "linkN", "handN", "handNOpen", "handNRest", "foreN", "upperN", "sode", "cap"]}}}, "tick": {"front34": {"joints": {"waist": [558, 784], "chest": [556, 716], "neck": [554, 566], "hat": [556, 362], "L": [[519, 904], [480, 1166], [486, 1428]], "R": [[593, 906], [604, 1168], [662, 1428]], "sole": {"L": [86, 34, 52], "R": [86, 34, 52]}, "sword": [[446, 652], [394, 830], [326, 996]], "near": [[668, 648], [722, 822], [698, 1002]], "grip": [302.16, 1048.91], "gripN": [688.35, 1059.23], "angle": -3.0146}, "pieces": {"hat": {"rect": [425, 126, 256, 255], "b": "HAT"}, "feather": {"rect": [571, 137, 155, 212], "b": "HAT"}, "brim": {"rect": [361, 282, 380, 137], "b": "HAT"}, "head": {"rect": [320, 366, 386, 247], "b": "HEAD"}, "headShout": {"rect": [344, 366, 362, 278], "b": "HEAD"}, "headHurt": {"rect": [336, 366, 370, 268], "b": "HEAD"}, "headClosed": {"rect": [321, 366, 385, 247], "b": "HEAD"}, "chest": {"rect": [436, 570, 266, 218], "b": "CHEST"}, "belly": {"rect": [490, 716, 136, 136], "b": "BELLY"}, "hips": {"rect": [456, 790, 202, 116], "b": "HIPS"}, "thighL": {"rect": [448, 859, 116, 321], "b": "L1"}, "shinL": {"rect": [445, 1132, 77, 307], "b": "L2"}, "thighR": {"rect": [549, 863, 94, 316], "b": "R1"}, "shinR": {"rect": [570, 1134, 128, 311], "b": "R2"}, "footL": {"rect": [314, 1395, 216, 95], "b": "LF"}, "footLToe": {"rect": [339, 1387, 191, 103], "b": "LF"}, "footR": {"rect": [490, 1395, 216, 95], "b": "RF"}, "footRToe": {"rect": [515, 1387, 191, 103], "b": "RF"}, "upperS": {"rect": [363, 608, 127, 238], "b": "S1"}, "foreS": {"rect": [285, 798, 141, 220], "b": "S2"}, "upperN": {"rect": [618, 598, 135, 241], "b": "N1"}, "foreN": {"rect": [654, 790, 100, 227], "b": "N2"}, "handSOpen": {"rect": [185, 961, 176, 219], "b": "SH"}, "handSFist": {"rect": [226, 961, 141, 159], "b": "SH"}, "handSGrip": {"rect": [214, 961, 153, 162], "b": "SH"}, "handSPoint": {"rect": [194, 961, 173, 201], "b": "SH"}, "handNOpen": {"rect": [567, 967, 178, 228], "b": "NH"}, "handNFist": {"rect": [611, 967, 140, 162], "b": "NH"}, "handNGrip": {"rect": [601, 967, 150, 162], "b": "NH"}, "handNPoint": {"rect": [592, 967, 159, 226], "b": "NH"}, "tailA1": {"rect": [618, 814, 163, 160], "chain": "tailA", "link": 0}, "tailA2": {"rect": [706, 898, 171, 158], "chain": "tailA", "link": 1}, "tailA3": {"rect": [815, 991, 175, 131], "chain": "tailA", "link": 2}, "tailB1": {"rect": [590, 836, 137, 173], "chain": "tailB", "link": 0}, "tailB2": {"rect": [650, 944, 133, 183], "chain": "tailB", "link": 1}, "tailB3": {"rect": [719, 1073, 121, 177], "chain": "tailB", "link": 2}, "wind0": {"rect": [662, 531, 244, 243], "b": "CHEST"}, "wind1": {"rect": [662, 575, 229, 168], "b": "CHEST"}, "wind2": {"rect": [662, 615, 214, 128], "b": "CHEST"}, "windOff": {"rect": [661, 682, 58, 55], "b": "CHEST"}, "propHammer": {"rect": [-179, -194, 769, 362], "b": "BLADE"}, "propUmbrella": {"rect": [-162, -53, 812, 146], "b": "BLADE"}, "propOpen": {"rect": [-162, -326, 762, 652], "b": "BLADE"}, "propAlarm": {"rect": [72, -163, 403, 326], "b": "BLADE"}, "propPan": {"rect": [-130, -152, 612, 304], "b": "BLADE"}, "propFan": {"rect": [-88, -348, 464, 696], "b": "BLADE"}, "propWeight": {"rect": [-442, -146, 912, 292], "b": "BLADE"}, "propCane": {"rect": [-129, -37, 785, 74], "b": "BLADE"}, "propBell": {"rect": [-121, -153, 524, 306], "b": "BLADE"}, "propBomb": {"rect": [76, -136, 442, 272], "b": "BLADE"}, "propKey": {"rect": [-144, -216, 610, 432], "b": "BLADE"}}, "chains": {"tailA": {"on": "HIPS", "pts": [[656, 852], [748, 940], [850, 1026], [980, 1112]], "k": 0.42}, "tailB": {"on": "HIPS", "pts": [[626, 872], [690, 984], [752, 1106], [830, 1240]], "k": 0.36}}, "tips": {"hammer": [476, -184], "umbrella": [640, 0], "open": [532, 0], "alarm": [452, 0], "pan": [472, 0], "fan": [366, 0], "weight": [460, 0], "cane": [646, 0], "bell": [340, -120], "bomb": [338, 0], "key": [456, -118]}, "swaps": {"face": {"calm": "head", "shout": "headShout", "hurt": "headHurt", "closed": "headClosed"}, "handS": {"open": "handSOpen", "fist": "handSFist", "grip": "handSGrip", "point": "handSPoint"}, "handN": {"open": "handNOpen", "fist": "handNFist", "grip": "handNGrip", "point": "handNPoint"}, "footL": {"flat": "footL", "toe": "footLToe"}, "footR": {"flat": "footR", "toe": "footRToe"}, "wind": {"a": "wind0", "b": "wind1", "c": "wind2", "off": "windOff"}, "prop": {"hammer": "propHammer", "umbrella": "propUmbrella", "open": "propOpen", "alarm": "propAlarm", "pan": "propPan", "fan": "propFan", "weight": "propWeight", "cane": "propCane", "bell": "propBell", "bomb": "propBomb", "key": "propKey"}}, "order": {"main": ["tailB3", "tailB2", "tailB1", "tailA3", "tailA2", "tailA1", "wind0", "wind1", "wind2", "windOff", "upperN", "foreN", "handNOpen", "handNFist", "handNGrip", "handNPoint", "thighR", "shinR", "footR", "footRToe", "thighL", "shinL", "footL", "footLToe", "hips", "belly", "chest", "head", "headShout", "headHurt", "headClosed", "hat", "feather", "brim", "upperS", "foreS", "propHammer", "propUmbrella", "propOpen", "propAlarm", "propPan", "propFan", "propWeight", "propCane", "propBell", "propBomb", "propKey", "handSOpen", "handSFist", "handSGrip", "handSPoint"], "front": ["tailB3", "tailB2", "tailB1", "tailA3", "tailA2", "tailA1", "wind0", "wind1", "wind2", "windOff", "thighR", "shinR", "footR", "footRToe", "thighL", "shinL", "footL", "footLToe", "hips", "belly", "chest", "head", "headShout", "headHurt", "headClosed", "hat", "feather", "brim", "upperN", "foreN", "handNOpen", "handNFist", "handNGrip", "handNPoint", "upperS", "foreS", "propHammer", "propUmbrella", "propOpen", "propAlarm", "propPan", "propFan", "propWeight", "propCane", "propBell", "propBomb", "propKey", "handSOpen", "handSFist", "handSGrip", "handSPoint"], "up": ["tailB3", "tailB2", "tailB1", "tailA3", "tailA2", "tailA1", "wind0", "wind1", "wind2", "windOff", "upperN", "foreN", "handNOpen", "handNFist", "handNGrip", "handNPoint", "thighR", "shinR", "footR", "footRToe", "thighL", "shinL", "footL", "footLToe", "hips", "belly", "chest", "upperS", "foreS", "propHammer", "propUmbrella", "propOpen", "propAlarm", "propPan", "propFan", "propWeight", "propCane", "propBell", "propBomb", "propKey", "handSOpen", "handSFist", "handSGrip", "handSPoint", "head", "headShout", "headHurt", "headClosed", "hat", "feather", "brim"], "back": ["tailB3", "tailB2", "tailB1", "tailA3", "tailA2", "tailA1", "wind0", "wind1", "wind2", "windOff", "upperN", "foreN", "handNOpen", "handNFist", "handNGrip", "handNPoint", "upperS", "foreS", "propHammer", "propUmbrella", "propOpen", "propAlarm", "propPan", "propFan", "propWeight", "propCane", "propBell", "propBomb", "propKey", "handSOpen", "handSFist", "handSGrip", "handSPoint", "thighR", "shinR", "footR", "footRToe", "thighL", "shinL", "footL", "footLToe", "hips", "belly", "chest", "head", "headShout", "headHurt", "headClosed", "hat", "feather", "brim"]}}}, "utsubo": {"front34": {"joints": {"waist": [554, 700], "chest": [552, 604], "neck": [543, 398], "hat": [604, 129], "L": [[516, 806], [474, 1108], [458, 1404]], "R": [[598, 808], [622, 1110], [672, 1404]], "sword": [[464, 476], [394, 682], [322, 872]], "near": [[638, 480], [712, 684], [688, 886]], "grip": [305.7, 915.02], "gripN": [682.57, 931.68], "angle": 1.933, "sole": {"L": [122, 66, 76], "R": [122, 66, 76]}}, "pieces": {"head": {"rect": [390, 51, 271, 375], "b": "HEAD"}, "headShout": {"rect": [400, -173, 264, 599], "b": "HEAD"}, "headHurt": {"rect": [433, 56, 228, 370], "b": "HEAD"}, "headClosed": {"rect": [393, 56, 268, 370], "b": "HEAD"}, "neck": {"rect": [432, 314, 246, 199], "b": "CHEST"}, "chest": {"rect": [423, 437, 250, 314], "b": "CHEST"}, "collar": {"rect": [435, 445, 227, 137], "b": "CHEST"}, "belly": {"rect": [498, 587, 120, 206], "b": "BELLY"}, "hips": {"rect": [468, 689, 177, 220], "b": "HIPS"}, "obi": {"rect": [477, 682, 169, 210], "b": "HIPS"}, "calyx": {"rect": [430, 748, 270, 192], "b": "HIPS"}, "knot": {"rect": [570, 602, 211, 335], "b": "HIPS"}, "upperS": {"rect": [362, 437, 142, 279], "b": "S1"}, "shoulderS": {"rect": [372, 400, 157, 295], "b": "S1"}, "foreS": {"rect": [253, 638, 184, 258], "b": "S2"}, "handS": {"rect": [231, 842, 128, 177], "b": "SH"}, "handSFist": {"rect": [244, 842, 106, 193], "b": "SH"}, "handSOpen": {"rect": [188, 842, 211, 164], "b": "SH"}, "upperN": {"rect": [599, 441, 145, 277], "b": "N1"}, "shoulderN": {"rect": [572, 405, 167, 280], "b": "N1"}, "foreN": {"rect": [610, 641, 164, 269], "b": "N2"}, "handN": {"rect": [621, 857, 117, 190], "b": "NH"}, "handNFist": {"rect": [642, 857, 74, 197], "b": "NH"}, "handNOpen": {"rect": [574, 857, 206, 152], "b": "NH"}, "thighL": {"rect": [421, 745, 156, 405], "b": "L1"}, "shinL": {"rect": [408, 1053, 130, 380], "b": "L2"}, "footL": {"rect": [274, 1348, 330, 147], "b": "LF"}, "footLToe": {"rect": [326, 1348, 201, 177], "b": "LF"}, "thighR": {"rect": [529, 747, 160, 405], "b": "R1"}, "shinR": {"rect": [578, 1057, 141, 376], "b": "R2"}, "footR": {"rect": [488, 1348, 330, 147], "b": "RF"}, "footRToe": {"rect": [540, 1348, 201, 177], "b": "RF"}, "maneA": {"rect": [586, -27, 432, 215], "chain": "maneA"}, "maneB": {"rect": [594, 87, 408, 293], "chain": "maneB"}, "maneC": {"rect": [594, 142, 280, 412], "chain": "maneC"}, "maneD": {"rect": [584, 157, 160, 417], "chain": "maneD"}, "sleeveS": {"rect": [272, 765, 145, 446], "chain": "sleeveS"}, "sleeveN": {"rect": [620, 776, 145, 446], "chain": "sleeveN"}, "skirtL": {"rect": [374, 745, 184, 629], "chain": "skirtL"}, "skirtC": {"rect": [441, 753, 180, 653], "chain": "skirtC"}, "skirtR": {"rect": [559, 745, 203, 628], "chain": "skirtR"}, "lining": {"rect": [431, 755, 281, 640], "chain": "lining"}, "trainB": {"rect": [570, 737, 481, 714], "chain": "trainB"}, "trainA": {"rect": [584, 730, 597, 567], "chain": "trainA"}}, "chains": {"maneA": {"on": "HAT", "pts": [[598.44, 132.24], [656.52, 54.8], [753.32, 10.8], [864.2, 28.4], [957.48, 98.8]], "k": 0.34}, "maneB": {"on": "HAT", "pts": [[603.72, 142.8], [700.52, 102.32], [802.6, 132.24], [881.8, 216.72], [931.08, 325.84]], "k": 0.26}, "maneC": {"on": "HAT", "pts": [[603.72, 155.12], [682.92, 181.52], [742.76, 264.24], [774.44, 373.36], [788.52, 494.8]], "k": 0.2}, "maneD": {"on": "HAT", "pts": [[596.68, 167.44], [642.44, 236.08], [663.56, 334.64], [663.56, 436.72], [682.92, 540.56]], "k": 0.24}, "sleeveS": {"on": "S2", "pts": [[343.03, 799.57], [347.03, 929.57], [341.03, 1055.57], [331.03, 1175.57]], "k": -0.4286}, "sleeveN": {"on": "N2", "pts": [[690.94, 810.4], [694.94, 940.4], [688.94, 1066.4], [678.94, 1186.4]], "k": -0.4286}, "skirtL": {"on": "HIPS", "pts": [[512, 772], [480, 940], [446, 1140], [404, 1366]], "k": 0.7, "legs": 0.24}, "skirtC": {"on": "HIPS", "pts": [[552, 778], [540, 950], [520, 1156], [486, 1398]], "k": 0.6, "legs": 0.5}, "skirtR": {"on": "HIPS", "pts": [[602, 772], [632, 940], [670, 1140], [718, 1366]], "k": 0.7, "legs": 0.78}, "lining": {"on": "HIPS", "pts": [[560, 780], [568, 950], [580, 1150], [592, 1388]], "k": 0.6, "legs": 0.5}, "trainB": {"on": "HIPS", "pts": [[596, 768], [668, 940], [764, 1116], [890, 1290], [1056, 1428]], "k": 0.34}, "trainA": {"on": "HIPS", "pts": [[604, 764], [716, 890], [848, 1024], [1000, 1158], [1172, 1268]], "k": 0.3}}, "swaps": {"face": {"calm": "head", "shout": "headShout", "hurt": "headHurt", "closed": "headClosed"}, "handS": {"grip": "handS", "fist": "handSFist", "open": "handSOpen"}, "handN": {"rest": "handN", "grip": "handN", "fist": "handNFist", "open": "handNOpen"}, "footL": {"flat": "footL", "toe": "footLToe"}, "footR": {"flat": "footR", "toe": "footRToe"}}, "order": {"main": ["trainA", "trainB", "maneA", "maneB", "maneC", "knot", "lining", "hips", "thighL", "shinL", "footL", "footLToe", "thighR", "shinR", "footR", "footRToe", "skirtL", "skirtR", "skirtC", "neck", "belly", "chest", "calyx", "obi", "collar", "sleeveS", "blade", "handS", "handSFist", "handSOpen", "upperS", "foreS", "shoulderS", "head", "headShout", "headHurt", "headClosed", "maneD", "sleeveN", "handN", "handNFist", "handNOpen", "upperN", "foreN", "shoulderN"], "front": ["trainA", "trainB", "maneA", "maneB", "maneC", "knot", "lining", "hips", "thighL", "shinL", "footL", "footLToe", "thighR", "shinR", "footR", "footRToe", "skirtL", "skirtR", "skirtC", "neck", "belly", "chest", "calyx", "obi", "collar", "head", "headShout", "headHurt", "headClosed", "maneD", "sleeveS", "blade", "handS", "handSFist", "handSOpen", "upperS", "foreS", "shoulderS", "sleeveN", "handN", "handNFist", "handNOpen", "upperN", "foreN", "shoulderN"], "up": ["trainA", "trainB", "maneA", "maneB", "maneC", "knot", "lining", "hips", "thighL", "shinL", "footL", "footLToe", "thighR", "shinR", "footR", "footRToe", "skirtL", "skirtR", "skirtC", "neck", "belly", "chest", "calyx", "obi", "collar", "sleeveS", "blade", "handS", "handSFist", "handSOpen", "upperS", "foreS", "shoulderS", "sleeveN", "handN", "handNFist", "handNOpen", "upperN", "foreN", "shoulderN", "head", "headShout", "headHurt", "headClosed", "maneD"], "back": ["trainA", "trainB", "maneA", "maneB", "maneC", "knot", "sleeveN", "handN", "handNFist", "handNOpen", "upperN", "foreN", "shoulderN", "lining", "hips", "thighL", "shinL", "footL", "footLToe", "thighR", "shinR", "footR", "footRToe", "skirtL", "skirtR", "skirtC", "neck", "belly", "chest", "calyx", "obi", "collar", "sleeveS", "blade", "handS", "handSFist", "handSOpen", "upperS", "foreS", "shoulderS", "head", "headShout", "headHurt", "headClosed", "maneD"], "far": ["trainA", "trainB", "maneA", "maneB", "maneC", "knot", "sleeveS", "blade", "handS", "handSFist", "handSOpen", "upperS", "foreS", "shoulderS", "lining", "hips", "thighL", "shinL", "footL", "footLToe", "thighR", "shinR", "footR", "footRToe", "skirtL", "skirtR", "skirtC", "neck", "belly", "chest", "calyx", "obi", "collar", "head", "headShout", "headHurt", "headClosed", "maneD", "sleeveN", "handN", "handNFist", "handNOpen", "upperN", "foreN", "shoulderN"], "kick": ["trainA", "trainB", "maneA", "maneB", "maneC", "knot", "lining", "hips", "skirtL", "skirtR", "skirtC", "thighL", "shinL", "footL", "footLToe", "thighR", "shinR", "footR", "footRToe", "neck", "belly", "chest", "calyx", "obi", "collar", "sleeveS", "blade", "handS", "handSFist", "handSOpen", "upperS", "foreS", "shoulderS", "head", "headShout", "headHurt", "headClosed", "maneD", "sleeveN", "handN", "handNFist", "handNOpen", "upperN", "foreN", "shoulderN"], "face": ["trainA", "trainB", "maneA", "maneB", "maneC", "knot", "lining", "hips", "thighL", "shinL", "footL", "footLToe", "thighR", "shinR", "footR", "footRToe", "skirtL", "skirtR", "skirtC", "neck", "belly", "chest", "calyx", "obi", "collar", "head", "headShout", "headHurt", "headClosed", "maneD", "sleeveS", "blade", "handS", "handSFist", "handSOpen", "upperS", "foreS", "shoulderS", "sleeveN", "handN", "handNFist", "handNOpen", "upperN", "foreN", "shoulderN"]}}}, "hyoga": {"front34": {"joints": {"waist": [568, 1004], "chest": [564, 812], "neck": [560, 578], "hat": [539, 336], "L": [[498, 1064], [474, 1238], [484, 1404]], "R": [[626, 1066], [634, 1240], [646, 1404]], "sword": [[420, 648], [366, 820], [312, 990]], "near": [[706, 660], [762, 822], [760, 1000]], "grip": [293.23, 1049.09], "gripN": [759.3, 1062], "angle": 3.135, "butt": [-440, 0], "sole": {"L": [150, 46, 76], "R": [150, 46, 76]}}, "pieces": {"hips": {"rect": [299, 952, 543, 331], "b": "HIPS"}, "belly": {"rect": [299, 792, 543, 422], "b": "BELLY"}, "chest": {"rect": [310, 548, 514, 403], "b": "CHEST"}, "mino": {"rect": [286, 588, 593, 369], "b": "CHEST"}, "collar": {"rect": [341, 540, 462, 228], "b": "CHEST"}, "strap": {"rect": [312, 602, 415, 320], "b": "CHEST"}, "neck": {"rect": [375, 246, 370, 493], "b": "HEAD"}, "head": {"rect": [270, 152, 372, 259], "b": "HAT"}, "headShout": {"rect": [272, 152, 370, 259], "b": "HAT"}, "headHurt": {"rect": [273, 136, 370, 275], "b": "HAT"}, "headClosed": {"rect": [270, 152, 371, 259], "b": "HAT"}, "upperS": {"rect": [311, 589, 167, 288], "b": "S1"}, "strawS": {"rect": [321, 594, 162, 198], "b": "S1"}, "foreS": {"rect": [262, 765, 158, 277], "b": "S2"}, "handS": {"rect": [232, 943, 133, 168], "b": "SH"}, "handSFist": {"rect": [237, 943, 127, 157], "b": "SH"}, "handSOpen": {"rect": [228, 943, 136, 263], "b": "SH"}, "upperN": {"rect": [650, 603, 170, 278], "b": "N1"}, "strawN": {"rect": [637, 602, 179, 212], "b": "N1"}, "foreN": {"rect": [700, 765, 126, 291], "b": "N2"}, "handN": {"rect": [702, 952, 113, 263], "b": "NH"}, "handNGrip": {"rect": [699, 952, 120, 173], "b": "NH"}, "handNFist": {"rect": [699, 952, 120, 162], "b": "NH"}, "handNOpen": {"rect": [704, 952, 111, 272], "b": "NH"}, "thighL": {"rect": [409, 987, 167, 313], "b": "L1"}, "shinL": {"rect": [413, 1179, 127, 280], "b": "L2"}, "footL": {"rect": [278, 1363, 300, 136], "b": "LF"}, "footLToe": {"rect": [315, 1362, 265, 144], "b": "LF"}, "thighR": {"rect": [546, 989, 165, 313], "b": "R1"}, "shinR": {"rect": [573, 1181, 132, 283], "b": "R2"}, "footR": {"rect": [440, 1363, 300, 136], "b": "RF"}, "footRToe": {"rect": [477, 1362, 265, 143], "b": "RF"}, "tail": {"rect": [695, 1189, 198, 221], "chain": "tail"}, "strawB": {"rect": [664, 554, 331, 546], "chain": "strawB"}, "skirtL": {"rect": [311, 1041, 288, 312], "chain": "skirtL"}, "skirtR": {"rect": [537, 1039, 244, 320], "chain": "skirtR"}, "lampA": {"rect": [369, 839, 91, 181], "chain": "lampA"}, "lampB": {"rect": [406, 784, 183, 232], "chain": "lampB"}, "lampC": {"rect": [545, 708, 86, 170], "chain": "lampC"}}, "chains": {"tail": {"on": "HIPS", "pts": [[728, 1206], [790, 1300], [846, 1402]], "k": 0.8}, "strawB": {"on": "CHEST", "pts": [[700, 590], [802, 700], [872, 834], [916, 974]], "k": 0.42}, "skirtL": {"on": "HIPS", "pts": [[486, 1092], [470, 1196], [468, 1312]], "k": 0.85, "legs": 0}, "skirtR": {"on": "HIPS", "pts": [[634, 1096], [646, 1200], [652, 1314]], "k": 0.85, "legs": 1}, "lampA": {"on": "CHEST", "pts": [[418, 852], [416, 896], [414, 964]], "k": -0.4286}, "lampB": {"on": "CHEST", "pts": [[502, 796], [500, 844], [498, 924]], "k": -0.4286}, "lampC": {"on": "CHEST", "pts": [[588, 722], [588, 762], [588, 826]], "k": -0.4286}}, "swaps": {"face": {"calm": "head", "shout": "headShout", "hurt": "headHurt", "closed": "headClosed"}, "handS": {"grip": "handS", "fist": "handSFist", "open": "handSOpen"}, "handN": {"rest": "handN", "grip": "handNGrip", "fist": "handNFist", "open": "handNOpen"}, "footL": {"flat": "footL", "toe": "footLToe"}, "footR": {"flat": "footR", "toe": "footRToe"}}, "order": {"main": ["tail", "strawB", "footR", "footRToe", "shinR", "thighR", "footL", "footLToe", "shinL", "thighL", "hips", "skirtR", "skirtL", "belly", "chest", "mino", "strap", "lampA", "lampB", "lampC", "blade", "upperS", "strawS", "foreS", "handS", "handSFist", "handSOpen", "neck", "upperN", "strawN", "collar", "head", "headShout", "headHurt", "headClosed", "foreN", "handN", "handNGrip", "handNFist", "handNOpen"], "front": ["tail", "strawB", "footR", "footRToe", "shinR", "thighR", "footL", "footLToe", "shinL", "thighL", "hips", "skirtR", "skirtL", "belly", "chest", "mino", "strap", "lampA", "lampB", "lampC", "neck", "head", "headShout", "headHurt", "headClosed", "blade", "upperS", "strawS", "foreS", "handS", "handSFist", "handSOpen", "upperN", "strawN", "collar", "foreN", "handN", "handNGrip", "handNFist", "handNOpen"], "back": ["foreN", "handN", "handNGrip", "handNFist", "handNOpen", "upperN", "tail", "strawB", "footR", "footRToe", "shinR", "thighR", "footL", "footLToe", "shinL", "thighL", "hips", "skirtR", "skirtL", "belly", "chest", "mino", "strap", "lampA", "lampB", "lampC", "strawN", "blade", "upperS", "strawS", "foreS", "handS", "handSFist", "handSOpen", "neck", "collar", "head", "headShout", "headHurt", "headClosed"], "far": ["blade", "upperS", "foreS", "handS", "handSFist", "handSOpen", "tail", "strawB", "footR", "footRToe", "shinR", "thighR", "footL", "footLToe", "shinL", "thighL", "hips", "skirtR", "skirtL", "belly", "chest", "strawS", "mino", "strap", "lampA", "lampB", "lampC", "neck", "upperN", "strawN", "collar", "head", "headShout", "headHurt", "headClosed", "foreN", "handN", "handNGrip", "handNFist", "handNOpen"], "kick": ["tail", "strawB", "hips", "belly", "footR", "footRToe", "shinR", "thighR", "skirtR", "footL", "footLToe", "shinL", "thighL", "skirtL", "chest", "mino", "strap", "lampA", "lampB", "lampC", "blade", "upperS", "strawS", "foreS", "handS", "handSFist", "handSOpen", "neck", "upperN", "strawN", "collar", "head", "headShout", "headHurt", "headClosed", "foreN", "handN", "handNGrip", "handNFist", "handNOpen"], "face": ["tail", "strawB", "footR", "footRToe", "shinR", "thighR", "footL", "footLToe", "shinL", "thighL", "hips", "skirtR", "skirtL", "belly", "chest", "mino", "strap", "lampA", "lampB", "lampC", "neck", "head", "headShout", "headHurt", "headClosed", "blade", "upperS", "strawS", "foreS", "handS", "handSFist", "handSOpen", "upperN", "strawN", "collar", "foreN", "handN", "handNGrip", "handNFist", "handNOpen"]}}}, "silverine": {"front34": {"joints": {"waist": [556, 706], "chest": [553, 604], "neck": [551, 474], "hat": [588, 284], "L": [[518, 806], [480, 1108], [466, 1400]], "R": [[598, 808], [622, 1110], [668, 1400]], "sword": [[470, 506], [398, 696], [326, 880]], "near": [[638, 508], [714, 698], [692, 896]], "grip": [307.05, 928.42], "gripN": [686.26, 947.68], "angle": 2.8514, "sole": {"L": [84, 16, 76], "R": [84, 16, 76]}}, "pieces": {"joint": {"rect": [510, 437, 84, 83], "b": "HEAD"}, "fork": {"rect": [454, -109, 249, 616], "b": "HEAD"}, "face": {"rect": [525, 206, 141, 164], "b": "HEAD"}, "faceShout": {"rect": [503, 4, 172, 367], "b": "HEAD"}, "faceHurt": {"rect": [525, 206, 142, 164], "b": "HEAD"}, "faceClosed": {"rect": [525, 206, 141, 164], "b": "HEAD"}, "ruff": {"rect": [458, 375, 225, 140], "b": "CHEST"}, "chest": {"rect": [444, 457, 222, 311], "b": "CHEST"}, "gorget": {"rect": [495, 457, 120, 66], "b": "CHEST"}, "belly": {"rect": [487, 653, 140, 166], "b": "BELLY"}, "hips": {"rect": [467, 725, 185, 178], "b": "HIPS"}, "swag": {"rect": [468, 727, 191, 155], "b": "HIPS"}, "knot": {"rect": [611, 716, 199, 244], "b": "HIPS"}, "upperS": {"rect": [370, 468, 139, 258], "b": "S1"}, "shoulderS": {"rect": [410, 447, 137, 157], "b": "S1"}, "foreS": {"rect": [297, 666, 149, 233], "b": "S2"}, "handS": {"rect": [244, 856, 107, 107], "b": "SH"}, "handSFist": {"rect": [246, 856, 108, 94], "b": "SH"}, "handSOpen": {"rect": [229, 856, 125, 149], "b": "SH"}, "upperN": {"rect": [600, 470, 143, 257], "b": "N1"}, "shoulderN": {"rect": [549, 450, 157, 168], "b": "N1"}, "foreN": {"rect": [658, 668, 109, 244], "b": "N2"}, "handN": {"rect": [606, 874, 121, 111], "b": "NH"}, "handNGrip": {"rect": [627, 874, 100, 115], "b": "NH"}, "handNFist": {"rect": [621, 874, 109, 99], "b": "NH"}, "handNOpen": {"rect": [617, 874, 115, 151], "b": "NH"}, "thighL": {"rect": [447, 758, 120, 383], "b": "L1"}, "shinL": {"rect": [427, 1075, 95, 348], "b": "L2"}, "footL": {"rect": [373, 1374, 124, 113], "b": "LF"}, "footLToe": {"rect": [401, 1374, 95, 121], "b": "LF"}, "thighR": {"rect": [549, 759, 107, 384], "b": "R1"}, "shinR": {"rect": [570, 1076, 123, 346], "b": "R2"}, "footR": {"rect": [575, 1374, 124, 113], "b": "RF"}, "footRToe": {"rect": [604, 1374, 95, 120], "b": "RF"}, "laceS": {"rect": [333, 700, 115, 213], "chain": "laceS"}, "laceN": {"rect": [656, 702, 119, 214], "chain": "laceN"}, "napkin": {"rect": [631, 924, 115, 390], "chain": "napkin"}, "skirtL": {"rect": [307, 748, 235, 534], "chain": "skirtL"}, "skirtC": {"rect": [402, 759, 220, 596], "chain": "skirtC"}, "skirtR": {"rect": [553, 747, 290, 679], "chain": "skirtR"}, "lining": {"rect": [427, 760, 317, 560], "chain": "lining"}, "trainB": {"rect": [566, 738, 525, 674], "chain": "trainB"}, "trainA": {"rect": [590, 730, 566, 553], "chain": "trainA"}}, "chains": {"laceS": {"on": "S2", "pts": [[394.11, 722.4], [396.11, 778.4], [394.11, 834.4], [388.11, 886.4]], "k": -0.4286}, "laceN": {"on": "N2", "pts": [[717.09, 724.5], [721.09, 782.5], [721.09, 840.5], [715.09, 896.5]], "k": -0.4286}, "napkin": {"on": "NH", "pts": [[690.9, 942.16], [692.38, 1001.58], [692.91, 1061.01], [690.76, 1120.4], [687.06, 1179.72], [682.27, 1238.97], [676.9, 1298.16]], "k": -0.4286, "soft": 1, "led": 1}, "skirtL": {"on": "HIPS", "pts": [[506, 780], [476.94, 857.56], [451.41, 936.32], [432.12, 1016.86], [416.15, 1098.13], [403.49, 1179.98], [392, 1262]], "k": 0.7, "soft": 1, "legs": 0.14}, "skirtC": {"on": "HIPS", "pts": [[548, 784], [541.89, 871.79], [535.19, 959.54], [527.05, 1047.17], [518.6, 1134.77], [510.31, 1222.39], [502, 1310]], "k": 0.6, "soft": 1, "legs": 0.5}, "skirtR": {"on": "HIPS", "pts": [[600, 780], [620.47, 865.24], [637.83, 951.14], [649.63, 1038], [658.08, 1125.25], [663.43, 1212.74], [665.84, 1300.37], [668, 1388]], "k": 0.7, "soft": 1, "legs": 0.8}, "lining": {"on": "HIPS", "pts": [[556, 784], [554.03, 869.35], [551.87, 954.7], [549.32, 1040.04], [546.51, 1125.37], [543.36, 1210.69], [540, 1296]], "k": 0.6, "soft": 1, "legs": 0.5}, "trainB": {"on": "HIPS", "pts": [[604, 776], [643.43, 859.32], [681.8, 943.14], [717.66, 1028.06], [753.52, 1112.98], [788.21, 1198.39], [828.98, 1280.97], [882.65, 1355.83], [940, 1428]], "k": 0.36, "soft": 1}, "trainA": {"on": "HIPS", "pts": [[620, 772], [674.79, 834.79], [727.89, 899.02], [778.19, 965.45], [825.99, 1033.71], [870.94, 1103.88], [914.65, 1174.84], [957.5, 1246.31], [1000, 1318]], "k": 0.3, "soft": 1}}, "swaps": {"face": {"calm": "face", "shout": "faceShout", "hurt": "faceHurt", "closed": "faceClosed"}, "handS": {"grip": "handS", "fist": "handSFist", "open": "handSOpen"}, "handN": {"rest": "handN", "grip": "handNGrip", "fist": "handNFist", "open": "handNOpen"}, "footL": {"flat": "footL", "toe": "footLToe"}, "footR": {"flat": "footR", "toe": "footRToe"}}, "order": {"main": ["trainA", "trainB", "knot", "lining", "hips", "thighR", "shinR", "footR", "footRToe", "thighL", "shinL", "footL", "footLToe", "skirtL", "skirtR", "skirtC", "belly", "swag", "ruff", "chest", "laceS", "upperS", "blade", "handS", "handSFist", "handSOpen", "foreS", "shoulderS", "joint", "fork", "face", "faceShout", "faceHurt", "faceClosed", "gorget", "laceN", "upperN", "napkin", "handN", "handNGrip", "handNFist", "handNOpen", "foreN", "shoulderN"], "front": ["trainA", "trainB", "knot", "lining", "hips", "thighR", "shinR", "footR", "footRToe", "thighL", "shinL", "footL", "footLToe", "skirtL", "skirtR", "skirtC", "belly", "swag", "ruff", "chest", "joint", "fork", "face", "faceShout", "faceHurt", "faceClosed", "gorget", "laceS", "upperS", "blade", "handS", "handSFist", "handSOpen", "foreS", "shoulderS", "laceN", "upperN", "napkin", "handN", "handNGrip", "handNFist", "handNOpen", "foreN", "shoulderN"], "up": ["trainA", "trainB", "knot", "lining", "hips", "thighR", "shinR", "footR", "footRToe", "thighL", "shinL", "footL", "footLToe", "skirtL", "skirtR", "skirtC", "belly", "swag", "ruff", "chest", "laceS", "upperS", "blade", "handS", "handSFist", "handSOpen", "foreS", "shoulderS", "laceN", "upperN", "napkin", "handN", "handNGrip", "handNFist", "handNOpen", "foreN", "shoulderN", "joint", "fork", "face", "faceShout", "faceHurt", "faceClosed", "gorget"], "back": ["trainA", "trainB", "knot", "laceN", "upperN", "napkin", "handN", "handNGrip", "handNFist", "handNOpen", "foreN", "shoulderN", "lining", "hips", "thighR", "shinR", "footR", "footRToe", "thighL", "shinL", "footL", "footLToe", "skirtL", "skirtR", "skirtC", "belly", "swag", "ruff", "chest", "laceS", "upperS", "blade", "handS", "handSFist", "handSOpen", "foreS", "shoulderS", "joint", "fork", "face", "faceShout", "faceHurt", "faceClosed", "gorget"], "far": ["trainA", "trainB", "knot", "laceS", "upperS", "blade", "handS", "handSFist", "handSOpen", "foreS", "shoulderS", "lining", "hips", "thighR", "shinR", "footR", "footRToe", "thighL", "shinL", "footL", "footLToe", "skirtL", "skirtR", "skirtC", "belly", "swag", "ruff", "chest", "joint", "fork", "face", "faceShout", "faceHurt", "faceClosed", "gorget", "laceN", "upperN", "napkin", "handN", "handNGrip", "handNFist", "handNOpen", "foreN", "shoulderN"], "kick": ["trainA", "trainB", "knot", "lining", "hips", "skirtL", "skirtR", "skirtC", "thighR", "shinR", "footR", "footRToe", "thighL", "shinL", "footL", "footLToe", "belly", "swag", "ruff", "chest", "laceS", "upperS", "blade", "handS", "handSFist", "handSOpen", "foreS", "shoulderS", "joint", "fork", "face", "faceShout", "faceHurt", "faceClosed", "gorget", "laceN", "upperN", "napkin", "handN", "handNGrip", "handNFist", "handNOpen", "foreN", "shoulderN"], "face": ["trainA", "trainB", "knot", "lining", "hips", "thighR", "shinR", "footR", "footRToe", "thighL", "shinL", "footL", "footLToe", "skirtL", "skirtR", "skirtC", "belly", "swag", "ruff", "chest", "joint", "fork", "face", "faceShout", "faceHurt", "faceClosed", "gorget", "laceS", "upperS", "blade", "handS", "handSFist", "handSOpen", "foreS", "shoulderS", "laceN", "upperN", "napkin", "handN", "handNGrip", "handNFist", "handNOpen", "foreN", "shoulderN"], "bow": ["trainA", "trainB", "knot", "lining", "hips", "thighR", "shinR", "footR", "footRToe", "thighL", "shinL", "footL", "footLToe", "skirtL", "skirtR", "skirtC", "belly", "swag", "ruff", "chest", "laceS", "upperS", "blade", "handS", "handSFist", "handSOpen", "foreS", "shoulderS", "laceN", "upperN", "napkin", "handN", "handNGrip", "handNFist", "handNOpen", "foreN", "shoulderN", "joint", "fork", "face", "faceShout", "faceHurt", "faceClosed", "gorget"]}}}, "fuchi": {"front34": {"joints": {"waist": [566, 950], "chest": [570, 770], "neck": [512, 626], "hat": [478, 548], "L": [[462, 1000], [398, 1198], [420, 1400]], "R": [[664, 1000], [716, 1196], [698, 1400]], "sword": [[388, 640], [312, 908], [300, 1172]], "near": [[752, 640], [826, 908], [812, 1172]], "grip": [297.18, 1233.94], "gripN": [808.72, 1233.91], "angle": 1.6162, "sole": {"L": [164, 60, 78], "R": [164, 60, 78]}}, "pieces": {"mat": {"rect": [319, 893, 489, 278], "b": "HIPS"}, "belt": {"rect": [288, 922, 546, 211], "b": "HIPS"}, "shut": {"rect": [272, 600, 618, 543], "b": "HIPS"}, "belly": {"rect": [315, 610, 475, 467], "b": "BELLY"}, "chest": {"rect": [321, 497, 486, 357], "b": "CHEST"}, "strap": {"rect": [370, 569, 366, 325], "b": "CHEST"}, "shell": {"rect": [559, 387, 427, 756], "b": "CHEST"}, "neck": {"rect": [378, 468, 285, 242], "b": "HEAD"}, "head": {"rect": [295, 367, 342, 288], "b": "HAT"}, "headShout": {"rect": [294, 367, 343, 310], "b": "HAT"}, "headHurt": {"rect": [295, 367, 342, 297], "b": "HAT"}, "headClosed": {"rect": [295, 367, 342, 287], "b": "HAT"}, "fringe": {"rect": [309, 371, 300, 203], "b": "HAT"}, "dish": {"rect": [303, 326, 295, 137], "b": "HAT"}, "glint": {"rect": [497, 365, 48, 44], "b": "HAT"}, "dishLow": {"rect": [341, 354, 218, 66], "b": "HAT"}, "dishDry": {"rect": [341, 354, 218, 66], "b": "HAT"}, "upperS": {"rect": [255, 551, 224, 413], "b": "S1"}, "foreS": {"rect": [234, 857, 150, 359], "b": "S2"}, "handS": {"rect": [224, 1134, 139, 180], "b": "SH"}, "handSFist": {"rect": [224, 1134, 139, 180], "b": "SH"}, "handSOpen": {"rect": [147, 1134, 241, 313], "b": "SH"}, "upperN": {"rect": [662, 552, 222, 413], "b": "N1"}, "foreN": {"rect": [747, 857, 151, 359], "b": "N2"}, "handN": {"rect": [681, 1134, 198, 278], "b": "NH"}, "handNGrip": {"rect": [642, 1134, 236, 276], "b": "NH"}, "handNFist": {"rect": [723, 1134, 154, 177], "b": "NH"}, "handNOpen": {"rect": [658, 1134, 240, 312], "b": "NH"}, "thighL": {"rect": [324, 895, 251, 372], "b": "L1"}, "shinL": {"rect": [320, 1117, 174, 330], "b": "L2"}, "footL": {"rect": [213, 1346, 284, 148], "b": "LF"}, "footLToe": {"rect": [249, 1346, 220, 154], "b": "LF"}, "thighR": {"rect": [549, 898, 246, 365], "b": "R1"}, "shinR": {"rect": [638, 1115, 163, 333], "b": "R2"}, "footR": {"rect": [491, 1346, 285, 148], "b": "RF"}, "footRToe": {"rect": [528, 1346, 220, 154], "b": "RF"}, "hairB": {"rect": [518, 363, 261, 384], "chain": "hairB"}, "hairN": {"rect": [522, 400, 149, 336], "chain": "hairN"}, "hairF": {"rect": [318, 409, 71, 262], "chain": "hairF"}, "weedA": {"rect": [876, 630, 110, 368], "chain": "weedA"}, "weedB": {"rect": [786, 1049, 114, 255], "chain": "weedB"}, "net": {"rect": [651, 833, 146, 245], "chain": "net"}, "flap": {"rect": [452, 1063, 117, 227], "chain": "flap"}, "shideA": {"rect": [354, 1060, 89, 150], "chain": "shideA"}, "shideB": {"rect": [591, 1071, 83, 156], "chain": "shideB"}, "shideC": {"rect": [707, 1035, 76, 147], "chain": "shideC"}}, "chains": {"hairB": {"on": "HAT", "pts": [[556, 404], [648, 506], [692, 626], [710, 740]], "k": 0.3}, "hairN": {"on": "HAT", "pts": [[566, 418], [598, 526], [610, 636], [604, 730]], "k": 0.3}, "hairF": {"on": "HAT", "pts": [[364, 420], [354, 510], [350, 592], [354, 664]], "k": 0.3}, "weedA": {"on": "CHEST", "pts": [[912, 640], [930, 760], [936, 880], [944, 990]], "k": 0.12}, "weedB": {"on": "CHEST", "pts": [[820, 1060], [832, 1140], [846, 1220], [866, 1300]], "k": 0.12}, "net": {"on": "CHEST", "pts": [[716, 858], [724, 950], [730, 1066]], "k": -0.4286}, "flap": {"on": "HIPS", "pts": [[516, 1076], [510, 1150], [504, 1246]], "k": 0.5, "legs": 0.5}, "shideA": {"on": "HIPS", "pts": [[404, 1070], [398, 1136], [392, 1204]], "k": 0.1}, "shideB": {"on": "HIPS", "pts": [[626, 1078], [632, 1146], [638, 1216]], "k": 0.1}, "shideC": {"on": "HIPS", "pts": [[736, 1042], [744, 1106], [752, 1170]], "k": 0.1}}, "swaps": {"face": {"calm": "head", "shout": "headShout", "hurt": "headHurt", "closed": "headClosed"}, "handS": {"grip": "handS", "fist": "handSFist", "open": "handSOpen"}, "handN": {"rest": "handN", "grip": "handNGrip", "fist": "handNFist", "open": "handNOpen"}, "footL": {"flat": "footL", "toe": "footLToe"}, "footR": {"flat": "footR", "toe": "footRToe"}, "dish": {"full": "glint", "low": "dishLow", "dry": "dishDry"}}, "order": {"main": ["weedB", "shell", "weedA", "hairB", "footR", "footRToe", "shinR", "thighR", "footL", "footLToe", "shinL", "thighL", "mat", "belt", "shideA", "flap", "shideB", "shideC", "belly", "chest", "strap", "net", "blade", "upperS", "foreS", "handS", "handSFist", "handSOpen", "hairF", "neck", "head", "headShout", "headHurt", "headClosed", "hairN", "fringe", "dish", "glint", "dishLow", "dishDry", "upperN", "foreN", "handN", "handNGrip", "handNFist", "handNOpen"], "front": ["weedB", "shell", "weedA", "hairB", "footR", "footRToe", "shinR", "thighR", "footL", "footLToe", "shinL", "thighL", "mat", "belt", "shideA", "flap", "shideB", "shideC", "belly", "chest", "strap", "net", "hairF", "neck", "head", "headShout", "headHurt", "headClosed", "hairN", "fringe", "dish", "glint", "dishLow", "dishDry", "blade", "upperS", "foreS", "handS", "handSFist", "handSOpen", "upperN", "foreN", "handN", "handNGrip", "handNFist", "handNOpen"], "back": ["weedB", "shell", "weedA", "hairB", "upperN", "foreN", "handN", "handNGrip", "handNFist", "handNOpen", "footR", "footRToe", "shinR", "thighR", "footL", "footLToe", "shinL", "thighL", "mat", "belt", "shideA", "flap", "shideB", "shideC", "belly", "chest", "strap", "net", "blade", "upperS", "foreS", "handS", "handSFist", "handSOpen", "hairF", "neck", "head", "headShout", "headHurt", "headClosed", "hairN", "fringe", "dish", "glint", "dishLow", "dishDry"], "far": ["blade", "upperS", "foreS", "handS", "handSFist", "handSOpen", "weedB", "shell", "weedA", "hairB", "footR", "footRToe", "shinR", "thighR", "footL", "footLToe", "shinL", "thighL", "mat", "belt", "shideA", "flap", "shideB", "shideC", "belly", "chest", "strap", "net", "hairF", "neck", "head", "headShout", "headHurt", "headClosed", "hairN", "fringe", "dish", "glint", "dishLow", "dishDry", "upperN", "foreN", "handN", "handNGrip", "handNFist", "handNOpen"], "shell": ["shut"], "kick": ["weedB", "shell", "weedA", "hairB", "mat", "belt", "shideA", "flap", "shideB", "shideC", "belly", "footR", "footRToe", "shinR", "thighR", "footL", "footLToe", "shinL", "thighL", "chest", "strap", "net", "blade", "upperS", "foreS", "handS", "handSFist", "handSOpen", "hairF", "neck", "head", "headShout", "headHurt", "headClosed", "hairN", "fringe", "dish", "glint", "dishLow", "dishDry", "upperN", "foreN", "handN", "handNGrip", "handNFist", "handNOpen"], "face": ["weedB", "shell", "weedA", "hairB", "footR", "footRToe", "shinR", "thighR", "footL", "footLToe", "shinL", "thighL", "mat", "belt", "shideA", "flap", "shideB", "shideC", "belly", "chest", "strap", "net", "hairF", "neck", "head", "headShout", "headHurt", "headClosed", "hairN", "fringe", "dish", "glint", "dishLow", "dishDry", "blade", "upperS", "foreS", "handS", "handSFist", "handSOpen", "upperN", "foreN", "handN", "handNGrip", "handNFist", "handNOpen"]}}}, "arnaud": {"front34": {"joints": {"waist": [554, 668], "chest": [552, 560], "neck": [546, 326], "hat": [550, 158], "L": [[512, 764], [464, 1086], [444, 1400]], "R": [[600, 766], [628, 1090], [682, 1400]], "sword": [[452, 410], [392, 620], [316, 812]], "near": [[644, 414], [714, 622], [688, 830]], "grip": [292.52, 871.32], "gripN": [680.09, 893.31], "angle": 2.96, "holdN": 2.9867, "butt": [-78, 0], "sole": {"L": [128, 36, 81], "R": [128, 36, 81]}}, "pieces": {"hips": {"rect": [437, 681, 237, 239], "b": "HIPS"}, "belt": {"rect": [457, 683, 190, 71], "b": "HIPS"}, "belly": {"rect": [442, 554, 209, 205], "b": "BELLY"}, "neck": {"rect": [485, 242, 150, 176], "b": "CHEST"}, "chest": {"rect": [396, 329, 298, 330], "b": "CHEST"}, "baldric": {"rect": [429, 341, 242, 348], "b": "CHEST"}, "collar": {"rect": [370, 301, 374, 184], "b": "CHEST"}, "head": {"rect": [439, 119, 168, 231], "b": "HEAD"}, "headShout": {"rect": [439, 119, 168, 249], "b": "HEAD"}, "headHurt": {"rect": [439, 119, 168, 239], "b": "HEAD"}, "headClosed": {"rect": [439, 119, 168, 231], "b": "HEAD"}, "crown": {"rect": [447, 51, 224, 208], "b": "HEAD"}, "hatB": {"rect": [267, 133, 624, 151], "b": "HAT"}, "hat": {"rect": [209, 4, 542, 210], "b": "HAT"}, "clasp": {"rect": [621, 71, 57, 62], "b": "HAT"}, "upperS": {"rect": [350, 356, 162, 307], "b": "S1"}, "wingS": {"rect": [390, 360, 123, 97], "b": "S1"}, "foreS": {"rect": [284, 577, 150, 256], "b": "S2"}, "handS": {"rect": [228, 776, 122, 137], "b": "SH"}, "handSFist": {"rect": [241, 776, 109, 135], "b": "SH"}, "handSOpen": {"rect": [205, 776, 146, 173], "b": "SH"}, "upperN": {"rect": [584, 361, 173, 304], "b": "N1"}, "wingN": {"rect": [583, 362, 124, 99], "b": "N1"}, "foreN": {"rect": [647, 579, 111, 272], "b": "N2"}, "handN": {"rect": [617, 796, 109, 172], "b": "NH"}, "handNGrip": {"rect": [320, 796, 444, 208], "b": "NH"}, "handNFist": {"rect": [620, 796, 106, 136], "b": "NH"}, "handNOpen": {"rect": [591, 796, 141, 179], "b": "NH"}, "thighL": {"rect": [398, 695, 187, 440], "b": "L1"}, "topL": {"rect": [375, 1058, 182, 100], "b": "L2"}, "shinL": {"rect": [343, 1081, 239, 364], "b": "L2"}, "footL": {"rect": [304, 1351, 228, 139], "b": "LF"}, "footLToe": {"rect": [307, 1351, 225, 167], "b": "LF"}, "thighR": {"rect": [522, 699, 185, 441], "b": "R1"}, "topR": {"rect": [542, 1059, 180, 103], "b": "R2"}, "shinR": {"rect": [533, 1075, 238, 371], "b": "R2"}, "footR": {"rect": [542, 1351, 228, 139], "b": "RF"}, "footRToe": {"rect": [545, 1351, 225, 167], "b": "RF"}, "capeA": {"rect": [546, 362, 371, 714], "chain": "capeA"}, "capeB": {"rect": [595, 349, 547, 662], "chain": "capeB"}, "mantle": {"rect": [557, 329, 224, 296], "chain": "mantle"}, "scab": {"rect": [600, 684, 476, 537], "chain": "scab"}, "tabL": {"rect": [405, 693, 129, 187], "chain": "tabL"}, "tabC": {"rect": [483, 699, 116, 195], "chain": "tabC"}, "tabR": {"rect": [557, 687, 150, 201], "chain": "tabR"}, "hairB": {"rect": [531, 139, 160, 419], "chain": "hairB"}, "hairN": {"rect": [539, 155, 104, 328], "chain": "hairN"}, "hairS": {"rect": [417, 158, 73, 255], "chain": "hairS"}, "plume": {"rect": [635, -123, 514, 480], "chain": "plume"}}, "chains": {"capeA": {"on": "CHEST", "pts": [[622, 384], [676, 560], [728, 740], [776, 900], [806, 1020]], "k": 0.3}, "capeB": {"on": "CHEST", "pts": [[650, 372], [756, 492], [844, 640], [918, 800], [990, 950]], "k": 0.2}, "mantle": {"on": "N1", "pts": [[660, 372], [698, 480], [712, 590]], "k": 0.06}, "scab": {"on": "HIPS", "pts": [[622, 706], [1052, 1196]], "k": 0.75}, "tabL": {"on": "HIPS", "pts": [[488, 716], [470, 786], [452, 858]], "k": 0.8, "legs": 0}, "tabC": {"on": "HIPS", "pts": [[540, 720], [538, 794], [534, 872]], "k": 0.8, "legs": 0.4}, "tabR": {"on": "HIPS", "pts": [[604, 714], [626, 788], [642, 858]], "k": 0.8, "legs": 1}, "hairB": {"on": "HEAD", "pts": [[568, 198.4], [612, 297.4], [629.6, 396.4], [642.8, 497.6]], "k": 0.45}, "hairN": {"on": "HEAD", "pts": [[568, 202.8], [596.6, 288.6], [594.4, 370], [596.6, 451.4]], "k": 0.5}, "hairS": {"on": "HEAD", "pts": [[466.8, 198.4], [449.2, 282], [444.8, 365.6]], "k": 0.5}, "plume": {"on": "HAT", "pts": [[649.4, 101.6], [755, 18], [893.6, 33.4], [999.2, 128], [1058.6, 257.8]], "k": 0.42}}, "swaps": {"face": {"calm": "head", "shout": "headShout", "hurt": "headHurt", "closed": "headClosed"}, "handS": {"grip": "handS", "fist": "handSFist", "open": "handSOpen"}, "handN": {"rest": "handN", "grip": "handNGrip", "fist": "handNFist", "open": "handNOpen"}, "footL": {"flat": "footL", "toe": "footLToe"}, "footR": {"flat": "footR", "toe": "footRToe"}}, "order": {"main": ["hatB", "capeA", "scab", "capeB", "hairB", "topL", "thighL", "shinL", "footL", "footLToe", "hips", "topR", "thighR", "shinR", "footR", "footRToe", "tabL", "tabR", "tabC", "neck", "belly", "chest", "belt", "baldric", "upperS", "wingS", "handS", "handSFist", "handSOpen", "foreS", "blade", "upperN", "wingN", "mantle", "collar", "hairS", "head", "headShout", "headHurt", "headClosed", "hairN", "crown", "hat", "plume", "clasp", "handN", "handNGrip", "handNFist", "handNOpen", "foreN"], "front": ["hatB", "capeA", "scab", "capeB", "hairB", "topL", "thighL", "shinL", "footL", "footLToe", "hips", "topR", "thighR", "shinR", "footR", "footRToe", "tabL", "tabR", "tabC", "neck", "belly", "chest", "belt", "baldric", "upperN", "wingN", "mantle", "collar", "hairS", "head", "headShout", "headHurt", "headClosed", "hairN", "crown", "hat", "plume", "clasp", "upperS", "wingS", "handS", "handSFist", "handSOpen", "foreS", "blade", "handN", "handNGrip", "handNFist", "handNOpen", "foreN"], "up": ["hatB", "capeA", "scab", "capeB", "hairB", "topL", "thighL", "shinL", "footL", "footLToe", "hips", "topR", "thighR", "shinR", "footR", "footRToe", "tabL", "tabR", "tabC", "neck", "belly", "chest", "belt", "baldric", "upperS", "wingS", "handS", "handSFist", "handSOpen", "foreS", "blade", "upperN", "wingN", "handN", "handNGrip", "handNFist", "handNOpen", "foreN", "mantle", "collar", "hairS", "head", "headShout", "headHurt", "headClosed", "hairN", "crown", "hat", "plume", "clasp"], "back": ["hatB", "handN", "handNGrip", "handNFist", "handNOpen", "foreN", "upperN", "capeA", "scab", "capeB", "hairB", "topL", "thighL", "shinL", "footL", "footLToe", "hips", "topR", "thighR", "shinR", "footR", "footRToe", "tabL", "tabR", "tabC", "neck", "belly", "chest", "belt", "baldric", "upperS", "wingS", "handS", "handSFist", "handSOpen", "foreS", "blade", "wingN", "mantle", "collar", "hairS", "head", "headShout", "headHurt", "headClosed", "hairN", "crown", "hat", "plume", "clasp"], "far": ["hatB", "upperS", "wingS", "handS", "handSFist", "handSOpen", "foreS", "blade", "capeA", "scab", "capeB", "hairB", "topL", "thighL", "shinL", "footL", "footLToe", "hips", "topR", "thighR", "shinR", "footR", "footRToe", "tabL", "tabR", "tabC", "neck", "belly", "chest", "belt", "baldric", "upperN", "wingN", "mantle", "collar", "hairS", "head", "headShout", "headHurt", "headClosed", "hairN", "crown", "hat", "plume", "clasp", "handN", "handNGrip", "handNFist", "handNOpen", "foreN"], "kick": ["hatB", "capeA", "scab", "capeB", "hairB", "hips", "tabL", "tabR", "tabC", "topR", "thighR", "shinR", "footR", "footRToe", "topL", "thighL", "shinL", "footL", "footLToe", "neck", "belly", "chest", "belt", "baldric", "upperS", "wingS", "handS", "handSFist", "handSOpen", "foreS", "blade", "upperN", "wingN", "mantle", "collar", "hairS", "head", "headShout", "headHurt", "headClosed", "hairN", "crown", "hat", "plume", "clasp", "handN", "handNGrip", "handNFist", "handNOpen", "foreN"], "face": ["hatB", "capeA", "scab", "capeB", "hairB", "topL", "thighL", "shinL", "footL", "footLToe", "hips", "topR", "thighR", "shinR", "footR", "footRToe", "tabL", "tabR", "tabC", "neck", "belly", "chest", "belt", "baldric", "upperN", "wingN", "mantle", "collar", "hairS", "head", "headShout", "headHurt", "headClosed", "hairN", "crown", "hat", "plume", "clasp", "upperS", "wingS", "handS", "handSFist", "handSOpen", "foreS", "blade", "handN", "handNGrip", "handNFist", "handNOpen", "foreN"]}}}, "heike": {"front34": {"joints": {"waist": [572, 760], "chest": [562, 640], "neck": [506, 430], "hat": [472, 240], "L": [[476, 872], [398, 1114], [414, 1394]], "R": [[668, 872], [698, 1120], [764, 1394]], "sword": [[382, 526], [268, 714], [24, 545]], "near": [[766, 516], [846, 712], [822, 904]], "saya": [690, 690], "grip": [24, 545], "gripN": [815.05, 959.57], "angle": -2.5365, "sole": {"L": [132, 40, 78], "R": [132, 40, 78]}}, "pieces": {"hips": {"rect": [378, 761, 403, 234], "b": "HIPS"}, "belt": {"rect": [387, 768, 374, 102], "b": "HIPS"}, "belly": {"rect": [401, 682, 349, 191], "b": "BELLY"}, "bareB": {"rect": [397, 662, 357, 226], "b": "BELLY"}, "chest": {"rect": [349, 424, 445, 428], "b": "CHEST"}, "split1": {"rect": [432, 499, 232, 259], "b": "CHEST"}, "split2": {"rect": [401, 475, 336, 345], "b": "CHEST"}, "bare": {"rect": [364, 434, 415, 411], "b": "CHEST"}, "yoke": {"rect": [318, 463, 192, 187], "b": "CHEST"}, "pole": {"rect": [673, 94, 300, 626], "b": "CHEST"}, "helmB": {"rect": [243, 183, 520, 307], "b": "HEAD"}, "shell": {"rect": [260, 216, 453, 225], "b": "HEAD"}, "crack1": {"rect": [353, 230, 101, 94], "b": "HEAD"}, "crack2": {"rect": [483, 243, 151, 179], "b": "HEAD"}, "helm": {"rect": [348, 132, 301, 155], "b": "HEAD"}, "face": {"rect": [350, 311, 265, 206], "b": "HEAD"}, "faceShout": {"rect": [328, 306, 318, 206], "b": "HEAD"}, "faceHurt": {"rect": [350, 247, 265, 267], "b": "HEAD"}, "faceClosed": {"rect": [350, 311, 265, 204], "b": "HEAD"}, "horns": {"rect": [342, 63, 316, 205], "b": "HAT"}, "upperS": {"rect": [210, 460, 239, 314], "b": "S1"}, "foreS": {"rect": [-355, 317, 711, 490], "b": "S2"}, "stump": {"rect": [157, 597, 199, 210], "b": "S2"}, "upperN": {"rect": [705, 454, 190, 307], "b": "N1"}, "foreN": {"rect": [777, 663, 119, 279], "b": "N2"}, "handN": {"rect": [601, 839, 264, 333], "b": "NH"}, "handNGrip": {"rect": [574, 874, 291, 197], "b": "NH"}, "handNFist": {"rect": [754, 874, 111, 131], "b": "NH"}, "handNOpen": {"rect": [724, 874, 141, 163], "b": "NH"}, "thighL": {"rect": [326, 780, 240, 402], "b": "L1"}, "shinL": {"rect": [317, 1039, 175, 404], "b": "L2"}, "footL": {"rect": [238, 1358, 245, 121], "b": "LF"}, "footLToe": {"rect": [301, 1346, 206, 136], "b": "LF"}, "thighR": {"rect": [565, 779, 227, 408], "b": "R1"}, "shinR": {"rect": [626, 1046, 187, 397], "b": "R2"}, "footR": {"rect": [589, 1358, 245, 120], "b": "RF"}, "footRToe": {"rect": [651, 1346, 206, 136], "b": "RF"}, "sodeS": {"rect": [208, 419, 247, 343], "chain": "sodeS"}, "sodeN": {"rect": [688, 398, 308, 401], "chain": "sodeN"}, "chainS": {"rect": [265, 648, 42, 289], "chain": "chainS"}, "skirtL": {"rect": [307, 782, 229, 308], "chain": "skirtL"}, "skirtC": {"rect": [442, 804, 220, 304], "chain": "skirtC"}, "skirtR": {"rect": [605, 778, 247, 315], "chain": "skirtR"}, "skirtB": {"rect": [524, 753, 342, 372], "chain": "skirtB"}, "tassel": {"rect": [581, 813, 68, 200], "chain": "tassel"}, "ragA": {"rect": [806, 158, 195, 358], "chain": "ragA"}, "ragB": {"rect": [898, 177, 252, 302], "chain": "ragB"}, "ragC": {"rect": [758, 308, 235, 295], "chain": "ragC"}, "legD0": {"rect": [683, 709, 235, 196], "chain": "legD", "link": 0}, "legD1": {"rect": [853, 862, 79, 259], "chain": "legD", "link": 1}, "legC0": {"rect": [696, 671, 302, 104], "chain": "legC", "link": 0}, "legC1": {"rect": [952, 728, 74, 290], "chain": "legC", "link": 1}, "legB0": {"rect": [686, 571, 329, 120], "chain": "legB", "link": 0}, "legB1": {"rect": [966, 577, 106, 302], "chain": "legB", "link": 1}, "legA0": {"rect": [667, 441, 274, 221], "chain": "legA", "link": 0}, "legA1": {"rect": [890, 438, 172, 270], "chain": "legA", "link": 1}}, "chains": {"sodeS": {"on": "S1", "pts": [[366, 484], [326, 606], [300, 730]], "k": 0.2}, "sodeN": {"on": "N1", "pts": [[794, 478], [850, 614], [884, 758]], "k": 0.3}, "chainS": {"on": "S2", "pts": [[282, 676], [288, 760], [284, 840], [288, 908]], "k": -0.4286}, "skirtL": {"on": "HIPS", "pts": [[453.28, 803.84], [424.16, 942.72], [406.24, 1061.44]], "k": 0.8, "legs": 0.06}, "skirtC": {"on": "HIPS", "pts": [[565.28, 817.28], [558.56, 958.4], [551.84, 1083.84]], "k": 0.7, "legs": 0.46}, "skirtR": {"on": "HIPS", "pts": [[688.48, 803.84], [722.08, 942.72], [746.72, 1061.44]], "k": 0.8, "legs": 0.94}, "skirtB": {"on": "HIPS", "pts": [[634.72, 797.12], [679.52, 942.72], [728.8, 1072.64]], "k": 0.7, "legs": 0.7}, "tassel": {"on": "HIPS", "pts": [[598.88, 830.72], [607.84, 909.12], [614.56, 989.76]], "k": -0.4286}, "ragA": {"on": "CHEST", "pts": [[852, 186], [894, 300], [924, 414], [976, 522]], "k": 0.24}, "ragB": {"on": "CHEST", "pts": [[928, 206], [990, 294], [1042, 388], [1108, 466]], "k": 0.2}, "ragC": {"on": "CHEST", "pts": [[786, 340], [856, 414], [914, 500], [984, 576]], "k": 0.24}, "legA": {"on": "SAYA", "pts": [[700, 630], [916, 466], [1052, 700]], "k": 0.95}, "legB": {"on": "SAYA", "pts": [[716, 664], [990, 604], [1056, 872]], "k": 0.6}, "legC": {"on": "SAYA", "pts": [[722, 700], [974, 752], [986, 1010]], "k": -0.5}, "legD": {"on": "SAYA", "pts": [[712, 740], [894, 882], [862, 1112]], "k": -0.9}}, "swaps": {"face": {"calm": "face", "shout": "faceShout", "hurt": "faceHurt", "closed": "faceClosed"}, "handS": {"grip": "foreS", "fist": "stump", "open": "foreS"}, "handN": {"rest": "handN", "grip": "handNGrip", "fist": "handNFist", "open": "handNOpen"}, "footL": {"flat": "footL", "toe": "footLToe"}, "footR": {"flat": "footR", "toe": "footRToe"}}, "order": {"main1": ["ragB", "pole", "ragC", "ragA", "legD1", "legD0", "legC1", "legC0", "legB1", "legB0", "legA1", "legA0", "skirtB", "footL", "footLToe", "shinL", "thighL", "hips", "footR", "footRToe", "shinR", "thighR", "skirtL", "skirtR", "skirtC", "belly", "yoke", "chest", "belt", "tassel", "chainS", "upperS", "blade", "foreS", "stump", "sodeS", "upperN", "sodeN", "helmB", "shell", "crack1", "face", "faceShout", "faceHurt", "faceClosed", "helm", "horns", "handN", "handNGrip", "handNFist", "handNOpen", "foreN"], "main2": ["ragB", "pole", "ragC", "ragA", "legD1", "legD0", "legC1", "legC0", "legB1", "legB0", "legA1", "legA0", "skirtB", "footL", "footLToe", "shinL", "thighL", "hips", "footR", "footRToe", "shinR", "thighR", "skirtL", "skirtR", "skirtC", "belly", "yoke", "chest", "split1", "belt", "tassel", "chainS", "upperS", "blade", "foreS", "stump", "sodeS", "upperN", "sodeN", "helmB", "shell", "crack1", "face", "faceShout", "faceHurt", "faceClosed", "helm", "horns", "handN", "handNGrip", "handNFist", "handNOpen", "foreN"], "main3": ["ragB", "pole", "ragC", "ragA", "legD1", "legD0", "legC1", "legC0", "legB1", "legB0", "legA1", "legA0", "skirtB", "footL", "footLToe", "shinL", "thighL", "hips", "footR", "footRToe", "shinR", "thighR", "skirtL", "skirtR", "skirtC", "belly", "yoke", "chest", "split1", "split2", "belt", "tassel", "chainS", "upperS", "blade", "foreS", "stump", "sodeS", "upperN", "sodeN", "helmB", "shell", "crack1", "crack2", "face", "faceShout", "faceHurt", "faceClosed", "helm", "horns", "handN", "handNGrip", "handNFist", "handNOpen", "foreN"], "main": ["ragB", "pole", "ragC", "ragA", "legD1", "legD0", "legC1", "legC0", "legB1", "legB0", "legA1", "legA0", "skirtB", "footL", "footLToe", "shinL", "thighL", "hips", "footR", "footRToe", "shinR", "thighR", "skirtL", "skirtR", "skirtC", "belly", "yoke", "chest", "belt", "tassel", "chainS", "upperS", "blade", "foreS", "stump", "sodeS", "upperN", "sodeN", "helmB", "shell", "face", "faceShout", "faceHurt", "faceClosed", "helm", "horns", "handN", "handNGrip", "handNFist", "handNOpen", "foreN"], "mainB": ["ragB", "pole", "ragC", "ragA", "legD1", "legD0", "legC1", "legC0", "legB1", "legB0", "legA1", "legA0", "footL", "footLToe", "shinL", "thighL", "hips", "footR", "footRToe", "shinR", "thighR", "bareB", "yoke", "bare", "belt", "tassel", "chainS", "upperS", "blade", "foreS", "stump", "upperN", "helmB", "shell", "face", "faceShout", "faceHurt", "faceClosed", "helm", "horns", "handN", "handNGrip", "handNFist", "handNOpen", "foreN"], "front1": ["ragB", "pole", "ragC", "ragA", "legD1", "legD0", "legC1", "legC0", "legB1", "legB0", "legA1", "legA0", "skirtB", "footL", "footLToe", "shinL", "thighL", "hips", "footR", "footRToe", "shinR", "thighR", "skirtL", "skirtR", "skirtC", "belly", "yoke", "chest", "belt", "tassel", "upperN", "sodeN", "helmB", "shell", "crack1", "face", "faceShout", "faceHurt", "faceClosed", "helm", "horns", "chainS", "upperS", "blade", "foreS", "stump", "sodeS", "handN", "handNGrip", "handNFist", "handNOpen", "foreN"], "front2": ["ragB", "pole", "ragC", "ragA", "legD1", "legD0", "legC1", "legC0", "legB1", "legB0", "legA1", "legA0", "skirtB", "footL", "footLToe", "shinL", "thighL", "hips", "footR", "footRToe", "shinR", "thighR", "skirtL", "skirtR", "skirtC", "belly", "yoke", "chest", "split1", "belt", "tassel", "upperN", "sodeN", "helmB", "shell", "crack1", "face", "faceShout", "faceHurt", "faceClosed", "helm", "horns", "chainS", "upperS", "blade", "foreS", "stump", "sodeS", "handN", "handNGrip", "handNFist", "handNOpen", "foreN"], "front3": ["ragB", "pole", "ragC", "ragA", "legD1", "legD0", "legC1", "legC0", "legB1", "legB0", "legA1", "legA0", "skirtB", "footL", "footLToe", "shinL", "thighL", "hips", "footR", "footRToe", "shinR", "thighR", "skirtL", "skirtR", "skirtC", "belly", "yoke", "chest", "split1", "split2", "belt", "tassel", "upperN", "sodeN", "helmB", "shell", "crack1", "crack2", "face", "faceShout", "faceHurt", "faceClosed", "helm", "horns", "chainS", "upperS", "blade", "foreS", "stump", "sodeS", "handN", "handNGrip", "handNFist", "handNOpen", "foreN"], "front": ["ragB", "pole", "ragC", "ragA", "legD1", "legD0", "legC1", "legC0", "legB1", "legB0", "legA1", "legA0", "skirtB", "footL", "footLToe", "shinL", "thighL", "hips", "footR", "footRToe", "shinR", "thighR", "skirtL", "skirtR", "skirtC", "belly", "yoke", "chest", "belt", "tassel", "upperN", "sodeN", "helmB", "shell", "face", "faceShout", "faceHurt", "faceClosed", "helm", "horns", "chainS", "upperS", "blade", "foreS", "stump", "sodeS", "handN", "handNGrip", "handNFist", "handNOpen", "foreN"], "frontB": ["ragB", "pole", "ragC", "ragA", "legD1", "legD0", "legC1", "legC0", "legB1", "legB0", "legA1", "legA0", "footL", "footLToe", "shinL", "thighL", "hips", "footR", "footRToe", "shinR", "thighR", "bareB", "yoke", "bare", "belt", "tassel", "upperN", "helmB", "shell", "face", "faceShout", "faceHurt", "faceClosed", "helm", "horns", "chainS", "upperS", "blade", "foreS", "stump", "handN", "handNGrip", "handNFist", "handNOpen", "foreN"], "up1": ["ragB", "pole", "ragC", "ragA", "legD1", "legD0", "legC1", "legC0", "legB1", "legB0", "legA1", "legA0", "skirtB", "footL", "footLToe", "shinL", "thighL", "hips", "footR", "footRToe", "shinR", "thighR", "skirtL", "skirtR", "skirtC", "belly", "yoke", "chest", "belt", "tassel", "chainS", "upperS", "blade", "foreS", "stump", "sodeS", "handN", "handNGrip", "handNFist", "handNOpen", "foreN", "upperN", "sodeN", "helmB", "shell", "crack1", "face", "faceShout", "faceHurt", "faceClosed", "helm", "horns"], "up2": ["ragB", "pole", "ragC", "ragA", "legD1", "legD0", "legC1", "legC0", "legB1", "legB0", "legA1", "legA0", "skirtB", "footL", "footLToe", "shinL", "thighL", "hips", "footR", "footRToe", "shinR", "thighR", "skirtL", "skirtR", "skirtC", "belly", "yoke", "chest", "split1", "belt", "tassel", "chainS", "upperS", "blade", "foreS", "stump", "sodeS", "handN", "handNGrip", "handNFist", "handNOpen", "foreN", "upperN", "sodeN", "helmB", "shell", "crack1", "face", "faceShout", "faceHurt", "faceClosed", "helm", "horns"], "up3": ["ragB", "pole", "ragC", "ragA", "legD1", "legD0", "legC1", "legC0", "legB1", "legB0", "legA1", "legA0", "skirtB", "footL", "footLToe", "shinL", "thighL", "hips", "footR", "footRToe", "shinR", "thighR", "skirtL", "skirtR", "skirtC", "belly", "yoke", "chest", "split1", "split2", "belt", "tassel", "chainS", "upperS", "blade", "foreS", "stump", "sodeS", "handN", "handNGrip", "handNFist", "handNOpen", "foreN", "upperN", "sodeN", "helmB", "shell", "crack1", "crack2", "face", "faceShout", "faceHurt", "faceClosed", "helm", "horns"], "up": ["ragB", "pole", "ragC", "ragA", "legD1", "legD0", "legC1", "legC0", "legB1", "legB0", "legA1", "legA0", "skirtB", "footL", "footLToe", "shinL", "thighL", "hips", "footR", "footRToe", "shinR", "thighR", "skirtL", "skirtR", "skirtC", "belly", "yoke", "chest", "belt", "tassel", "chainS", "upperS", "blade", "foreS", "stump", "sodeS", "handN", "handNGrip", "handNFist", "handNOpen", "foreN", "upperN", "sodeN", "helmB", "shell", "face", "faceShout", "faceHurt", "faceClosed", "helm", "horns"], "upB": ["ragB", "pole", "ragC", "ragA", "legD1", "legD0", "legC1", "legC0", "legB1", "legB0", "legA1", "legA0", "footL", "footLToe", "shinL", "thighL", "hips", "footR", "footRToe", "shinR", "thighR", "bareB", "yoke", "bare", "belt", "tassel", "chainS", "upperS", "blade", "foreS", "stump", "handN", "handNGrip", "handNFist", "handNOpen", "foreN", "upperN", "helmB", "shell", "face", "faceShout", "faceHurt", "faceClosed", "helm", "horns"], "back1": ["ragB", "pole", "ragC", "ragA", "legD1", "legD0", "legC1", "legC0", "legB1", "legB0", "legA1", "legA0", "skirtB", "handN", "handNGrip", "handNFist", "handNOpen", "foreN", "upperN", "sodeN", "footL", "footLToe", "shinL", "thighL", "hips", "footR", "footRToe", "shinR", "thighR", "skirtL", "skirtR", "skirtC", "belly", "yoke", "chest", "belt", "tassel", "chainS", "upperS", "blade", "foreS", "stump", "sodeS", "helmB", "shell", "crack1", "face", "faceShout", "faceHurt", "faceClosed", "helm", "horns"], "back2": ["ragB", "pole", "ragC", "ragA", "legD1", "legD0", "legC1", "legC0", "legB1", "legB0", "legA1", "legA0", "skirtB", "handN", "handNGrip", "handNFist", "handNOpen", "foreN", "upperN", "sodeN", "footL", "footLToe", "shinL", "thighL", "hips", "footR", "footRToe", "shinR", "thighR", "skirtL", "skirtR", "skirtC", "belly", "yoke", "chest", "split1", "belt", "tassel", "chainS", "upperS", "blade", "foreS", "stump", "sodeS", "helmB", "shell", "crack1", "face", "faceShout", "faceHurt", "faceClosed", "helm", "horns"], "back3": ["ragB", "pole", "ragC", "ragA", "legD1", "legD0", "legC1", "legC0", "legB1", "legB0", "legA1", "legA0", "skirtB", "handN", "handNGrip", "handNFist", "handNOpen", "foreN", "upperN", "sodeN", "footL", "footLToe", "shinL", "thighL", "hips", "footR", "footRToe", "shinR", "thighR", "skirtL", "skirtR", "skirtC", "belly", "yoke", "chest", "split1", "split2", "belt", "tassel", "chainS", "upperS", "blade", "foreS", "stump", "sodeS", "helmB", "shell", "crack1", "crack2", "face", "faceShout", "faceHurt", "faceClosed", "helm", "horns"], "back": ["ragB", "pole", "ragC", "ragA", "legD1", "legD0", "legC1", "legC0", "legB1", "legB0", "legA1", "legA0", "skirtB", "handN", "handNGrip", "handNFist", "handNOpen", "foreN", "upperN", "sodeN", "footL", "footLToe", "shinL", "thighL", "hips", "footR", "footRToe", "shinR", "thighR", "skirtL", "skirtR", "skirtC", "belly", "yoke", "chest", "belt", "tassel", "chainS", "upperS", "blade", "foreS", "stump", "sodeS", "helmB", "shell", "face", "faceShout", "faceHurt", "faceClosed", "helm", "horns"], "backB": ["ragB", "pole", "ragC", "ragA", "legD1", "legD0", "legC1", "legC0", "legB1", "legB0", "legA1", "legA0", "handN", "handNGrip", "handNFist", "handNOpen", "foreN", "upperN", "footL", "footLToe", "shinL", "thighL", "hips", "footR", "footRToe", "shinR", "thighR", "bareB", "yoke", "bare", "belt", "tassel", "chainS", "upperS", "blade", "foreS", "stump", "helmB", "shell", "face", "faceShout", "faceHurt", "faceClosed", "helm", "horns"], "far1": ["ragB", "pole", "ragC", "ragA", "legD1", "legD0", "legC1", "legC0", "legB1", "legB0", "legA1", "legA0", "skirtB", "chainS", "upperS", "blade", "foreS", "stump", "sodeS", "footL", "footLToe", "shinL", "thighL", "hips", "footR", "footRToe", "shinR", "thighR", "skirtL", "skirtR", "skirtC", "belly", "yoke", "chest", "belt", "tassel", "upperN", "sodeN", "helmB", "shell", "crack1", "face", "faceShout", "faceHurt", "faceClosed", "helm", "horns", "handN", "handNGrip", "handNFist", "handNOpen", "foreN"], "far2": ["ragB", "pole", "ragC", "ragA", "legD1", "legD0", "legC1", "legC0", "legB1", "legB0", "legA1", "legA0", "skirtB", "chainS", "upperS", "blade", "foreS", "stump", "sodeS", "footL", "footLToe", "shinL", "thighL", "hips", "footR", "footRToe", "shinR", "thighR", "skirtL", "skirtR", "skirtC", "belly", "yoke", "chest", "split1", "belt", "tassel", "upperN", "sodeN", "helmB", "shell", "crack1", "face", "faceShout", "faceHurt", "faceClosed", "helm", "horns", "handN", "handNGrip", "handNFist", "handNOpen", "foreN"], "far3": ["ragB", "pole", "ragC", "ragA", "legD1", "legD0", "legC1", "legC0", "legB1", "legB0", "legA1", "legA0", "skirtB", "chainS", "upperS", "blade", "foreS", "stump", "sodeS", "footL", "footLToe", "shinL", "thighL", "hips", "footR", "footRToe", "shinR", "thighR", "skirtL", "skirtR", "skirtC", "belly", "yoke", "chest", "split1", "split2", "belt", "tassel", "upperN", "sodeN", "helmB", "shell", "crack1", "crack2", "face", "faceShout", "faceHurt", "faceClosed", "helm", "horns", "handN", "handNGrip", "handNFist", "handNOpen", "foreN"], "far": ["ragB", "pole", "ragC", "ragA", "legD1", "legD0", "legC1", "legC0", "legB1", "legB0", "legA1", "legA0", "skirtB", "chainS", "upperS", "blade", "foreS", "stump", "sodeS", "footL", "footLToe", "shinL", "thighL", "hips", "footR", "footRToe", "shinR", "thighR", "skirtL", "skirtR", "skirtC", "belly", "yoke", "chest", "belt", "tassel", "upperN", "sodeN", "helmB", "shell", "face", "faceShout", "faceHurt", "faceClosed", "helm", "horns", "handN", "handNGrip", "handNFist", "handNOpen", "foreN"], "farB": ["ragB", "pole", "ragC", "ragA", "legD1", "legD0", "legC1", "legC0", "legB1", "legB0", "legA1", "legA0", "chainS", "upperS", "blade", "foreS", "stump", "footL", "footLToe", "shinL", "thighL", "hips", "footR", "footRToe", "shinR", "thighR", "bareB", "yoke", "bare", "belt", "tassel", "upperN", "helmB", "shell", "face", "faceShout", "faceHurt", "faceClosed", "helm", "horns", "handN", "handNGrip", "handNFist", "handNOpen", "foreN"], "kick1": ["ragB", "pole", "ragC", "ragA", "legD1", "legD0", "legC1", "legC0", "legB1", "legB0", "legA1", "legA0", "skirtB", "hips", "skirtL", "skirtR", "skirtC", "footL", "footLToe", "shinL", "thighL", "footR", "footRToe", "shinR", "thighR", "belly", "yoke", "chest", "belt", "tassel", "chainS", "upperS", "blade", "foreS", "stump", "sodeS", "upperN", "sodeN", "helmB", "shell", "crack1", "face", "faceShout", "faceHurt", "faceClosed", "helm", "horns", "handN", "handNGrip", "handNFist", "handNOpen", "foreN"], "kick2": ["ragB", "pole", "ragC", "ragA", "legD1", "legD0", "legC1", "legC0", "legB1", "legB0", "legA1", "legA0", "skirtB", "hips", "skirtL", "skirtR", "skirtC", "footL", "footLToe", "shinL", "thighL", "footR", "footRToe", "shinR", "thighR", "belly", "yoke", "chest", "split1", "belt", "tassel", "chainS", "upperS", "blade", "foreS", "stump", "sodeS", "upperN", "sodeN", "helmB", "shell", "crack1", "face", "faceShout", "faceHurt", "faceClosed", "helm", "horns", "handN", "handNGrip", "handNFist", "handNOpen", "foreN"], "kick3": ["ragB", "pole", "ragC", "ragA", "legD1", "legD0", "legC1", "legC0", "legB1", "legB0", "legA1", "legA0", "skirtB", "hips", "skirtL", "skirtR", "skirtC", "footL", "footLToe", "shinL", "thighL", "footR", "footRToe", "shinR", "thighR", "belly", "yoke", "chest", "split1", "split2", "belt", "tassel", "chainS", "upperS", "blade", "foreS", "stump", "sodeS", "upperN", "sodeN", "helmB", "shell", "crack1", "crack2", "face", "faceShout", "faceHurt", "faceClosed", "helm", "horns", "handN", "handNGrip", "handNFist", "handNOpen", "foreN"], "kick": ["ragB", "pole", "ragC", "ragA", "legD1", "legD0", "legC1", "legC0", "legB1", "legB0", "legA1", "legA0", "skirtB", "hips", "skirtL", "skirtR", "skirtC", "footL", "footLToe", "shinL", "thighL", "footR", "footRToe", "shinR", "thighR", "belly", "yoke", "chest", "belt", "tassel", "chainS", "upperS", "blade", "foreS", "stump", "sodeS", "upperN", "sodeN", "helmB", "shell", "face", "faceShout", "faceHurt", "faceClosed", "helm", "horns", "handN", "handNGrip", "handNFist", "handNOpen", "foreN"], "kickB": ["ragB", "pole", "ragC", "ragA", "legD1", "legD0", "legC1", "legC0", "legB1", "legB0", "legA1", "legA0", "hips", "footL", "footLToe", "shinL", "thighL", "footR", "footRToe", "shinR", "thighR", "bareB", "yoke", "bare", "belt", "tassel", "chainS", "upperS", "blade", "foreS", "stump", "upperN", "helmB", "shell", "face", "faceShout", "faceHurt", "faceClosed", "helm", "horns", "handN", "handNGrip", "handNFist", "handNOpen", "foreN"], "face1": ["ragB", "pole", "ragC", "ragA", "legD1", "legD0", "legC1", "legC0", "legB1", "legB0", "legA1", "legA0", "skirtB", "footL", "footLToe", "shinL", "thighL", "hips", "footR", "footRToe", "shinR", "thighR", "skirtL", "skirtR", "skirtC", "belly", "yoke", "chest", "belt", "tassel", "upperN", "sodeN", "helmB", "shell", "crack1", "face", "faceShout", "faceHurt", "faceClosed", "helm", "horns", "chainS", "upperS", "blade", "foreS", "stump", "sodeS", "handN", "handNGrip", "handNFist", "handNOpen", "foreN"], "face2": ["ragB", "pole", "ragC", "ragA", "legD1", "legD0", "legC1", "legC0", "legB1", "legB0", "legA1", "legA0", "skirtB", "footL", "footLToe", "shinL", "thighL", "hips", "footR", "footRToe", "shinR", "thighR", "skirtL", "skirtR", "skirtC", "belly", "yoke", "chest", "split1", "belt", "tassel", "upperN", "sodeN", "helmB", "shell", "crack1", "face", "faceShout", "faceHurt", "faceClosed", "helm", "horns", "chainS", "upperS", "blade", "foreS", "stump", "sodeS", "handN", "handNGrip", "handNFist", "handNOpen", "foreN"], "face3": ["ragB", "pole", "ragC", "ragA", "legD1", "legD0", "legC1", "legC0", "legB1", "legB0", "legA1", "legA0", "skirtB", "footL", "footLToe", "shinL", "thighL", "hips", "footR", "footRToe", "shinR", "thighR", "skirtL", "skirtR", "skirtC", "belly", "yoke", "chest", "split1", "split2", "belt", "tassel", "upperN", "sodeN", "helmB", "shell", "crack1", "crack2", "face", "faceShout", "faceHurt", "faceClosed", "helm", "horns", "chainS", "upperS", "blade", "foreS", "stump", "sodeS", "handN", "handNGrip", "handNFist", "handNOpen", "foreN"], "face": ["ragB", "pole", "ragC", "ragA", "legD1", "legD0", "legC1", "legC0", "legB1", "legB0", "legA1", "legA0", "skirtB", "footL", "footLToe", "shinL", "thighL", "hips", "footR", "footRToe", "shinR", "thighR", "skirtL", "skirtR", "skirtC", "belly", "yoke", "chest", "belt", "tassel", "upperN", "sodeN", "helmB", "shell", "face", "faceShout", "faceHurt", "faceClosed", "helm", "horns", "chainS", "upperS", "blade", "foreS", "stump", "sodeS", "handN", "handNGrip", "handNFist", "handNOpen", "foreN"], "faceB": ["ragB", "pole", "ragC", "ragA", "legD1", "legD0", "legC1", "legC0", "legB1", "legB0", "legA1", "legA0", "footL", "footLToe", "shinL", "thighL", "hips", "footR", "footRToe", "shinR", "thighR", "bareB", "yoke", "bare", "belt", "tassel", "upperN", "helmB", "shell", "face", "faceShout", "faceHurt", "faceClosed", "helm", "horns", "chainS", "upperS", "blade", "foreS", "stump", "handN", "handNGrip", "handNFist", "handNOpen", "foreN"]}}}, "varvara": {"front34": {"joints": {"waist": [552, 712], "chest": [552, 648], "neck": [552, 398], "hat": [552, 262], "L": [[520, 806], [492, 1096], [478, 1362]], "R": [[590, 808], [610, 1098], [634, 1362]], "sword": [[428, 498], [350, 692], [286, 884]], "near": [[674, 502], [766, 692], [756, 898]], "grip": [268.92, 935.23], "gripN": [753.38, 951.94], "angle": 2.8001, "holdN": 2.5269, "wide": 96, "sole": {"L": [26, 24, 118], "R": [26, 24, 118]}}, "pieces": {"halo": {"rect": [342, 40, 420, 420], "b": "HEAD"}, "head": {"rect": [442, 141, 221, 283], "b": "HEAD"}, "face": {"rect": [454, 181, 127, 211], "b": "HEAD"}, "faceShout": {"rect": [454, 181, 127, 211], "b": "HEAD"}, "faceHurt": {"rect": [454, 181, 127, 211], "b": "HEAD"}, "faceClosed": {"rect": [454, 181, 127, 212], "b": "HEAD"}, "chest": {"rect": [394, 325, 317, 360], "b": "CHEST"}, "belly": {"rect": [471, 592, 163, 225], "b": "BELLY"}, "upperS": {"rect": [331, 454, 141, 250], "b": "S1"}, "foreS": {"rect": [265, 664, 113, 231], "b": "S2"}, "handS": {"rect": [213, 863, 97, 105], "b": "SH"}, "handSFist": {"rect": [215, 863, 98, 92], "b": "SH"}, "handSOpen": {"rect": [187, 863, 127, 176], "b": "SH"}, "upperN": {"rect": [630, 458, 155, 247], "b": "N1"}, "foreN": {"rect": [731, 664, 63, 243], "b": "N2"}, "handN": {"rect": [690, 877, 109, 170], "b": "NH"}, "handNGrip": {"rect": [699, 877, 97, 117], "b": "NH"}, "handNFist": {"rect": [693, 877, 101, 105], "b": "NH"}, "handNOpen": {"rect": [676, 877, 138, 184], "b": "NH"}, "thighL": {"rect": [461, 765, 103, 341], "b": "L1"}, "shinL": {"rect": [452, 1063, 72, 307], "b": "L2"}, "footL": {"rect": [448, 1339, 59, 151], "b": "LF"}, "footLToe": {"rect": [420, 1339, 88, 153], "b": "LF"}, "thighR": {"rect": [547, 768, 97, 340], "b": "R1"}, "shinR": {"rect": [577, 1065, 77, 306], "b": "R2"}, "footR": {"rect": [604, 1339, 59, 151], "b": "RF"}, "footRToe": {"rect": [576, 1339, 89, 153], "b": "RF"}, "well1": {"rect": [460, 703, 183, 26], "chain": "skirt", "link": 0}, "ring1a": {"rect": [381, 707, 343, 297], "chain": "skirt", "link": 0}, "ring1b": {"rect": [381, 707, 343, 297], "chain": "skirt", "link": 0}, "ring1c": {"rect": [381, 707, 343, 297], "chain": "skirt", "link": 0}, "ring1s": {"rect": [381, 707, 343, 297], "chain": "skirt", "link": 0}, "well2": {"rect": [367, 868, 369, 44], "chain": "skirt", "link": 1}, "ring2a": {"rect": [286, 881, 533, 346], "chain": "skirt", "link": 1}, "ring2b": {"rect": [286, 881, 533, 346], "chain": "skirt", "link": 1}, "ring2c": {"rect": [286, 881, 533, 346], "chain": "skirt", "link": 1}, "ring2s": {"rect": [286, 881, 533, 346], "chain": "skirt", "link": 1}, "well3": {"rect": [270, 1062, 564, 67], "chain": "skirt", "link": 2}, "ring3a": {"rect": [167, 1087, 771, 298], "chain": "skirt", "link": 2}, "ring3b": {"rect": [167, 1087, 771, 298], "chain": "skirt", "link": 2}, "ring3c": {"rect": [167, 1087, 771, 298], "chain": "skirt", "link": 2}, "ring3s": {"rect": [167, 1087, 771, 298], "chain": "skirt", "link": 2}}, "chains": {"skirt": {"on": "HIPS", "pts": [[552, 724], [552, 896], [552, 1102], [552, 1330]], "k": 0.86, "led": 1, "nest": 276}}, "swaps": {"face": {"calm": "face", "shout": "faceShout", "hurt": "faceHurt", "closed": "faceClosed"}, "handS": {"grip": "handS", "fist": "handSFist", "open": "handSOpen"}, "handN": {"rest": "handN", "grip": "handNGrip", "fist": "handNFist", "open": "handNOpen"}, "footL": {"flat": "footL", "toe": "footLToe"}, "footR": {"flat": "footR", "toe": "footRToe"}, "ring1": {"a": "ring1a", "b": "ring1b", "c": "ring1c", "s": "ring1s"}, "ring2": {"a": "ring2a", "b": "ring2b", "c": "ring2c", "s": "ring2s"}, "ring3": {"a": "ring3a", "b": "ring3b", "c": "ring3c", "s": "ring3s"}}, "order": {"main": ["halo", "thighR", "shinR", "footR", "footRToe", "thighL", "shinL", "footL", "footLToe", "well3", "well2", "well1", "belly", "ring1a", "ring1b", "ring1c", "ring1s", "ring2a", "ring2b", "ring2c", "ring2s", "ring3a", "ring3b", "ring3c", "ring3s", "upperS", "blade", "handS", "handSFist", "handSOpen", "foreS", "chest", "head", "face", "faceShout", "faceHurt", "faceClosed", "upperN", "handN", "handNGrip", "handNFist", "handNOpen", "foreN"], "front": ["halo", "thighR", "shinR", "footR", "footRToe", "thighL", "shinL", "footL", "footLToe", "well3", "well2", "well1", "belly", "ring1a", "ring1b", "ring1c", "ring1s", "ring2a", "ring2b", "ring2c", "ring2s", "ring3a", "ring3b", "ring3c", "ring3s", "chest", "head", "face", "faceShout", "faceHurt", "faceClosed", "upperS", "blade", "handS", "handSFist", "handSOpen", "foreS", "upperN", "handN", "handNGrip", "handNFist", "handNOpen", "foreN"], "up": ["halo", "thighR", "shinR", "footR", "footRToe", "thighL", "shinL", "footL", "footLToe", "well3", "well2", "well1", "belly", "ring1a", "ring1b", "ring1c", "ring1s", "ring2a", "ring2b", "ring2c", "ring2s", "ring3a", "ring3b", "ring3c", "ring3s", "upperS", "blade", "handS", "handSFist", "handSOpen", "foreS", "chest", "upperN", "handN", "handNGrip", "handNFist", "handNOpen", "foreN", "head", "face", "faceShout", "faceHurt", "faceClosed"], "back": ["halo", "upperN", "handN", "handNGrip", "handNFist", "handNOpen", "foreN", "thighR", "shinR", "footR", "footRToe", "thighL", "shinL", "footL", "footLToe", "well3", "well2", "well1", "belly", "ring1a", "ring1b", "ring1c", "ring1s", "ring2a", "ring2b", "ring2c", "ring2s", "ring3a", "ring3b", "ring3c", "ring3s", "upperS", "blade", "handS", "handSFist", "handSOpen", "foreS", "chest", "head", "face", "faceShout", "faceHurt", "faceClosed"], "far": ["halo", "upperS", "blade", "handS", "handSFist", "handSOpen", "foreS", "thighR", "shinR", "footR", "footRToe", "thighL", "shinL", "footL", "footLToe", "well3", "well2", "well1", "belly", "ring1a", "ring1b", "ring1c", "ring1s", "ring2a", "ring2b", "ring2c", "ring2s", "ring3a", "ring3b", "ring3c", "ring3s", "chest", "head", "face", "faceShout", "faceHurt", "faceClosed", "upperN", "handN", "handNGrip", "handNFist", "handNOpen", "foreN"], "kick": ["halo", "well3", "well2", "well1", "belly", "ring1a", "ring1b", "ring1c", "ring1s", "ring2a", "ring2b", "ring2c", "ring2s", "ring3a", "ring3b", "ring3c", "ring3s", "thighR", "shinR", "footR", "footRToe", "thighL", "shinL", "footL", "footLToe", "upperS", "blade", "handS", "handSFist", "handSOpen", "foreS", "chest", "head", "face", "faceShout", "faceHurt", "faceClosed", "upperN", "handN", "handNGrip", "handNFist", "handNOpen", "foreN"], "face": ["halo", "thighR", "shinR", "footR", "footRToe", "thighL", "shinL", "footL", "footLToe", "well3", "well2", "well1", "belly", "ring1a", "ring1b", "ring1c", "ring1s", "ring2a", "ring2b", "ring2c", "ring2s", "ring3a", "ring3b", "ring3c", "ring3s", "chest", "head", "face", "faceShout", "faceHurt", "faceClosed", "upperS", "blade", "handS", "handSFist", "handSOpen", "foreS", "upperN", "handN", "handNGrip", "handNFist", "handNOpen", "foreN"]}}}},SHEETS={"ronin": {"front34": {"size": [2088, 2088], "places": {"neck": [526, 1466, 104, 196, 468, 196, 104, 196], "chest": [6, 1106, 308, 384, 398, 200, 308, 384], "capS": [214, 1646, 92, 100, 398, 250, 92, 100], "belly": [1466, 1542, 216, 180, 446, 480, 216, 180], "obi": [466, 1774, 236, 152, 438, 492, 236, 152], "band": [214, 1762, 240, 156, 436, 600, 240, 156], "yoke": [1306, 1906, 304, 152, 404, 600, 304, 152], "head": [1694, 1218, 160, 204, 420, 92, 160, 204], "headShout": [946, 1478, 160, 208, 420, 92, 160, 208], "headHurt": [6, 1502, 160, 204, 420, 92, 160, 204], "headClosed": [1118, 1542, 160, 204, 420, 92, 160, 204], "hatU": [714, 1930, 468, 88, 256, 114, 468, 88], "hatF": [830, 1758, 464, 160, 258, 14, 464, 160], "upperS": [1878, 1086, 144, 336, 330, 254, 144, 336], "foreS": [830, 1462, 104, 284, 338, 486, 104, 284], "handS": [1246, 1114, 88, 88, 330, 742, 88, 88], "handSOpen": [178, 1502, 84, 132, 326, 732, 84, 132], "handSFist": [526, 1674, 88, 88, 330, 742, 88, 88], "upperN": [674, 1462, 144, 300, 616, 252, 144, 300], "foreN": [1290, 1542, 164, 200, 582, 464, 164, 200], "handN": [714, 1774, 104, 88, 544, 616, 104, 88], "handNOpen": [1418, 1090, 104, 116, 532, 616, 104, 116], "handNGrip": [358, 1930, 96, 84, 542, 626, 96, 84], "thighL": [1878, 618, 160, 456, 414, 692, 160, 456], "shinL": [1042, 650, 120, 432, 402, 1048, 120, 432], "footL": [1862, 1758, 204, 132, 310, 1402, 204, 132], "footLToe": [6, 1718, 196, 160, 322, 1402, 196, 160], "thighR": [1250, 646, 156, 456, 538, 692, 156, 456], "shinR": [1458, 638, 116, 440, 588, 1048, 116, 440], "footR": [6, 1890, 196, 132, 522, 1408, 196, 132], "footRToe": [1466, 1734, 200, 160, 522, 1408, 200, 160], "saya": [6, 694, 472, 400, 544, 616, 472, 400], "waki": [326, 1114, 336, 340, 450, 622, 336, 340], "knot": [2018, 202, 56, 52, 684, 724, 56, 52], "hilt": [1678, 1758, 172, 160, 410, 502, 172, 160], "pony": [214, 1930, 132, 108, 544, 146, 132, 108], "bangs": [1862, 1902, 128, 116, 426, 104, 128, 116], "bagS": [326, 1466, 188, 284, 288, 458, 188, 284], "bagN": [674, 1114, 212, 336, 600, 448, 212, 336], "cordA": [2018, 6, 64, 184, 694, 750, 64, 184], "cordB": [1306, 1754, 132, 132, 698, 748, 132, 132], "gore1": [1602, 6, 164, 600, 290, 718, 164, 600], "gore2": [1042, 6, 196, 632, 300, 712, 196, 632], "gore3": [786, 6, 244, 640, 332, 706, 244, 640], "gore4": [1250, 6, 196, 628, 438, 706, 196, 628], "gore5": [1458, 6, 132, 620, 534, 712, 132, 620], "gore6": [1778, 6, 228, 600, 520, 706, 228, 600], "gore7": [1602, 618, 264, 588, 564, 700, 264, 588], "backL": [6, 6, 264, 676, 324, 684, 264, 676], "backM": [282, 6, 224, 676, 464, 684, 224, 676], "backR": [518, 6, 256, 668, 554, 684, 256, 668], "backU": [962, 1094, 272, 372, 584, 974, 272, 372], "pan1": [1246, 1218, 436, 312, 564, 644, 436, 312], "pan2": [518, 686, 432, 416, 564, 714, 432, 416], "pan3": [1694, 1434, 360, 312, 614, 920, 360, 312], "blade": [358, 2030, 640, 48, 0, 0, 640, 48]}}}, "tetsu": {"front34": {"size": [2048, 2048], "places": {"back": [1466, 394, 444, 368, 340, 344, 444, 368], "neck": [1522, 1070, 148, 232, 488, 240, 148, 232], "chest": [1522, 774, 448, 284, 336, 274, 448, 284], "belly": [378, 6, 292, 504, 404, 374, 292, 504], "sash": [234, 1434, 336, 96, 390, 758, 336, 96], "tie": [262, 714, 88, 72, 476, 782, 88, 72], "belt": [962, 1434, 320, 92, 398, 724, 320, 92], "head": [1166, 810, 160, 260, 428, 156, 160, 260], "headShout": [1350, 774, 160, 288, 428, 156, 160, 288], "headHurt": [690, 806, 160, 264, 428, 156, 160, 264], "headClosed": [6, 830, 160, 260, 428, 156, 160, 260], "headband": [1458, 1314, 160, 60, 434, 206, 160, 60], "knot": [1350, 694, 40, 44, 574, 224, 40, 44], "hairTop": [330, 1114, 268, 156, 426, 92, 268, 156], "armS": [1466, 6, 200, 376, 276, 354, 200, 376], "foreS": [682, 502, 220, 292, 158, 618, 220, 292], "fistS": [838, 1122, 144, 152, 104, 818, 144, 152], "openS": [6, 1102, 164, 188, 84, 818, 164, 188], "gripS": [610, 1254, 144, 152, 104, 818, 144, 152], "armN": [1678, 6, 196, 376, 644, 354, 196, 376], "foreN": [1166, 482, 172, 316, 666, 626, 172, 316], "fistN": [690, 1082, 136, 160, 626, 848, 136, 160], "openN": [1338, 1074, 164, 196, 598, 848, 164, 196], "gripN": [182, 1114, 136, 160, 626, 848, 136, 160], "thighL": [962, 6, 236, 464, 352, 744, 236, 464], "shinL": [1682, 1070, 128, 200, 366, 1238, 128, 200], "bagL": [378, 522, 244, 292, 318, 1024, 244, 292], "footL": [330, 1282, 176, 140, 318, 1348, 176, 140], "footLToe": [1270, 1282, 176, 140, 318, 1348, 176, 140], "thighR": [1210, 6, 244, 464, 538, 744, 244, 464], "shinR": [1822, 1070, 124, 200, 636, 1240, 124, 200], "bagR": [6, 526, 244, 292, 570, 1024, 244, 292], "footR": [1682, 1282, 184, 140, 590, 1350, 184, 140], "footRToe": [766, 1286, 184, 140, 590, 1350, 184, 140], "tailA": [1294, 1434, 260, 64, 584, 220, 260, 64], "tailB": [962, 1286, 220, 132, 578, 238, 220, 132], "maneA": [6, 1302, 216, 128, 540, 142, 216, 128], "maneB": [1082, 1082, 176, 192, 556, 206, 176, 192], "maneC": [1922, 558, 112, 168, 522, 258, 112, 168], "bangs": [1878, 1282, 136, 96, 434, 188, 136, 96], "beads": [862, 858, 208, 252, 436, 336, 208, 252], "panA": [262, 826, 416, 276, 600, 766, 416, 276], "panB": [6, 6, 360, 508, 574, 770, 360, 508], "panC": [682, 6, 268, 484, 464, 774, 268, 484], "skirtN": [962, 482, 192, 364, 590, 764, 192, 364], "skirtS": [1886, 6, 128, 288, 366, 762, 128, 288], "sleeveA": [1350, 482, 92, 200, 440, 800, 92, 200], "sleeveB": [1922, 306, 104, 240, 506, 800, 104, 240], "paperA": [1982, 738, 56, 148, 414, 782, 56, 148], "paperB": [178, 830, 64, 160, 578, 790, 64, 160], "paperC": [1082, 858, 60, 144, 680, 774, 60, 144], "ropeA": [262, 526, 56, 176, 618, 792, 56, 176], "ropeB": [1958, 1070, 76, 164, 640, 790, 76, 164]}}}, "kage": {"front34": {"size": [2272, 1136], "places": {"head": [1946, 726, 189, 199, 442, 257, 189, 199], "headShout": [1358, 710, 189, 209, 442, 257, 189, 209], "headHurt": [1742, 726, 189, 201, 442, 257, 189, 201], "headClosed": [6, 762, 189, 199, 442, 257, 189, 199], "tie": [1114, 942, 140, 108, 563, 231, 140, 108], "neck": [946, 422, 113, 121, 497, 394, 113, 121], "chest": [1074, 418, 271, 292, 409, 435, 271, 292], "scarf": [742, 946, 180, 131, 465, 403, 180, 131], "belly": [1290, 934, 191, 186, 454, 625, 191, 186], "hips": [1946, 938, 210, 179, 446, 729, 210, 179], "obi": [6, 974, 184, 97, 459, 711, 184, 97], "upperS": [1418, 406, 155, 291, 356, 452, 155, 291], "foreS": [6, 510, 153, 237, 281, 664, 153, 237], "handS": [2166, 134, 98, 114, 243, 843, 98, 114], "handSFist": [506, 498, 96, 110, 245, 843, 96, 110], "handSOpen": [366, 766, 127, 146, 213, 843, 127, 146], "upperN": [618, 422, 159, 280, 584, 462, 159, 280], "shoulderN": [1114, 722, 161, 207, 563, 442, 161, 207], "foreN": [790, 422, 142, 260, 636, 655, 142, 260], "handN": [2166, 6, 96, 116, 607, 858, 96, 116], "handNFist": [2166, 262, 96, 113, 607, 858, 96, 113], "handNOpen": [174, 510, 121, 153, 585, 858, 121, 153], "thighL": [1686, 6, 162, 383, 404, 756, 162, 383], "shinL": [1570, 6, 101, 385, 395, 1046, 101, 385], "footL": [366, 946, 173, 139, 305, 1361, 173, 139], "footLToe": [1494, 942, 171, 160, 302, 1361, 171, 160], "thighR": [1418, 6, 137, 388, 532, 760, 137, 388], "shinR": [1862, 6, 148, 375, 571, 1057, 148, 375], "footR": [554, 946, 173, 139, 564, 1363, 173, 139], "footRToe": [1678, 942, 171, 160, 561, 1363, 171, 160], "bangs": [210, 766, 144, 194, 452, 261, 144, 194], "pony": [6, 6, 301, 491, 579, 253, 301, 491], "scarf1": [506, 722, 593, 211, 595, 428, 593, 211], "scarf2": [618, 6, 443, 404, 581, 456, 443, 404], "panL": [322, 498, 170, 256, 375, 747, 170, 256], "panC": [2022, 6, 130, 354, 461, 751, 130, 354], "panR": [1562, 726, 168, 204, 557, 743, 168, 204], "panB": [322, 6, 284, 478, 527, 758, 284, 478], "panA": [1074, 6, 331, 398, 571, 749, 331, 398], "blade": [1686, 402, 474, 312, 0, 0, 474, 312], "link": [2174, 390, 44, 30, -22, -15, 44, 30], "linkSide": [1586, 406, 44, 20, -22, -10, 44, 20], "weight": [174, 678, 136, 64, -20, -32, 136, 64]}}}, "goriki": {"front34": {"size": [2804, 2804], "places": {"chest": [1322, 6, 832, 704, 115, -135, 832, 704], "belly": [550, 6, 760, 736, 151, 305, 760, 736], "pelt": [1250, 2314, 704, 236, 199, 883, 704, 236], "belt": [1966, 2314, 772, 216, 151, 871, 772, 216], "knot": [114, 2582, 168, 136, 557, 961, 168, 136], "head": [6, 1238, 328, 380, 229, -113, 328, 380], "headShout": [1686, 722, 384, 488, 201, -131, 384, 488], "headHurt": [2470, 1206, 324, 424, 233, -119, 324, 424], "headClosed": [1686, 1222, 324, 396, 231, -115, 324, 396], "horns": [1966, 2542, 352, 212, 217, -249, 352, 212], "crest": [666, 2010, 172, 184, 315, -201, 172, 184], "upperS": [2166, 638, 308, 556, 53, 131, 308, 556], "foreS": [1042, 1198, 248, 420, 23, 511, 248, 420], "handS": [390, 2010, 264, 292, 31, 859, 264, 292], "handSOpen": [6, 794, 376, 432, -47, 859, 376, 432], "upperN": [1322, 722, 352, 556, 703, 111, 352, 556], "cap": [6, 2014, 340, 256, 677, 89, 340, 256], "foreN": [1042, 754, 248, 432, 831, 489, 248, 432], "handN": [886, 1974, 280, 304, 777, 847, 280, 304], "handNOpen": [2082, 1206, 376, 432, 721, 847, 376, 432], "handNRest": [1302, 1290, 308, 380, 749, 847, 308, 380], "thighL": [550, 754, 280, 464, 297, 849, 280, 464], "shinL": [390, 1630, 236, 368, 291, 1117, 236, 368], "footL": [2330, 2542, 332, 156, 179, 1337, 332, 156], "footLToe": [1250, 2562, 316, 156, 195, 1337, 316, 156], "thighR": [2486, 638, 288, 468, 557, 847, 288, 468], "shinR": [638, 1630, 236, 368, 629, 1117, 236, 368], "footR": [1578, 2562, 332, 156, 523, 1337, 332, 156], "footRToe": [722, 2566, 316, 156, 539, 1337, 316, 156], "maneA": [722, 2314, 516, 240, 431, -253, 516, 240], "maneB": [394, 1230, 504, 388, 475, -179, 504, 388], "maneC": [2166, 6, 612, 620, 605, -121, 612, 620], "maneD": [6, 6, 532, 776, 615, -23, 532, 776], "maneN": [842, 754, 188, 460, 449, -69, 188, 460], "maneF": [2470, 1642, 168, 328, 155, -85, 168, 328], "beard": [2650, 1642, 148, 248, 295, 163, 148, 248], "peltL": [1194, 1682, 264, 308, 183, 943, 264, 308], "peltM": [886, 1630, 296, 332, 365, 973, 296, 332], "peltR": [2054, 1650, 344, 332, 601, 927, 344, 332], "peltB": [6, 2314, 704, 256, 209, 953, 704, 256], "tail": [1622, 1630, 420, 356, 827, 943, 420, 356], "rope": [910, 1226, 100, 300, 613, 1027, 100, 300], "bellA": [1050, 2566, 92, 148, 215, 1003, 92, 148], "bellB": [2674, 2542, 96, 152, 381, 1049, 96, 152], "bellC": [6, 2582, 96, 148, 769, 993, 96, 148], "sode": [6, 1630, 372, 372, 719, 161, 372, 372], "linkS": [1470, 1682, 56, 172, 141, 875, 56, 172], "linkN": [2082, 722, 52, 328, 919, 875, 52, 328], "cord": [394, 794, 80, 388, -503, 13, 80, 388], "blade": [1178, 2002, 1600, 300, 0, 0, 1600, 300]}}}, "tick": {"front34": {"size": [2496, 2496], "places": {"hat": [390, 1382, 256, 255, 425, 126, 256, 255], "feather": [390, 1650, 155, 212, 571, 137, 155, 212], "brim": [6, 2106, 380, 137, 361, 282, 380, 137], "head": [658, 1610, 386, 247, 320, 366, 386, 247], "headShout": [334, 1090, 362, 278, 344, 366, 362, 278], "headHurt": [6, 1402, 370, 268, 336, 366, 370, 268], "headClosed": [1058, 1618, 385, 247, 321, 366, 385, 247], "chest": [6, 1682, 266, 218, 436, 570, 266, 218], "belly": [1118, 2094, 136, 136, 490, 716, 136, 136], "hips": [226, 2262, 202, 116, 456, 790, 202, 116], "thighL": [2314, 6, 116, 321, 448, 859, 116, 321], "shinL": [1718, 978, 77, 307, 445, 1132, 77, 307], "thighR": [2342, 342, 94, 316, 549, 863, 94, 316], "shinR": [2342, 670, 128, 311, 570, 1134, 128, 311], "footL": [1994, 2294, 216, 95, 314, 1395, 216, 95], "footLToe": [686, 2262, 191, 103, 339, 1387, 191, 103], "footR": [686, 2378, 216, 95, 490, 1395, 216, 95], "footRToe": [2286, 2282, 191, 103, 515, 1387, 191, 103], "upperS": [2346, 1250, 127, 238, 363, 608, 127, 238], "foreS": [1886, 1618, 141, 220, 285, 798, 141, 220], "upperN": [2346, 994, 135, 241, 618, 598, 135, 241], "foreN": [2338, 1502, 100, 227, 654, 790, 100, 227], "handSOpen": [2042, 1618, 176, 219, 185, 961, 176, 219], "handSFist": [602, 2090, 141, 159, 226, 961, 141, 159], "handSGrip": [2318, 1962, 153, 162, 214, 961, 153, 162], "handSPoint": [1118, 1878, 173, 201, 194, 961, 173, 201], "handNOpen": [1166, 1326, 178, 228, 567, 967, 178, 228], "handNFist": [1306, 2074, 140, 162, 611, 967, 140, 162], "handNGrip": [1598, 2078, 150, 162, 601, 967, 150, 162], "handNPoint": [1714, 1618, 159, 226, 592, 967, 159, 226], "tailA1": [426, 2090, 163, 160, 618, 814, 163, 160], "tailA2": [758, 2090, 171, 158, 706, 898, 171, 158], "tailA3": [2098, 2150, 175, 131, 815, 991, 175, 131], "tailB1": [2166, 1962, 137, 173, 590, 836, 137, 173], "tailB2": [1306, 1878, 133, 183, 650, 944, 133, 183], "tailB3": [6, 1914, 121, 177, 719, 1073, 121, 177], "wind0": [1458, 1618, 244, 243, 662, 531, 244, 243], "wind1": [1854, 2070, 229, 168, 662, 575, 229, 168], "wind2": [1766, 2250, 214, 128, 662, 615, 214, 128], "windOff": [2230, 1618, 58, 55, 661, 682, 58, 55], "propHammer": [6, 714, 769, 362, -179, -194, 769, 362], "propUmbrella": [942, 2254, 812, 146, -162, -53, 812, 146], "propOpen": [482, 6, 762, 652, -162, -326, 762, 652], "propAlarm": [790, 670, 403, 326, 72, -163, 403, 326], "propPan": [790, 1010, 612, 304, -130, -152, 612, 304], "propFan": [6, 6, 464, 696, -88, -348, 464, 696], "propWeight": [1414, 1314, 912, 292, -442, -146, 912, 292], "propCane": [914, 2414, 785, 74, -129, -37, 785, 74], "propBell": [1810, 994, 524, 306, -121, -153, 524, 306], "propBomb": [710, 1326, 442, 272, 76, -136, 442, 272], "propKey": [1718, 534, 610, 432, -144, -216, 610, 432], "x_egg": [942, 2098, 158, 136, -79, -67, 158, 136], "x_fish": [6, 2258, 208, 121, -98, -71, 208, 121], "x_bacon": [442, 2262, 232, 111, -116, -56, 232, 111], "x_star": [2318, 2138, 136, 129, -68, -70, 136, 129], "x_boom": [1258, 534, 448, 447, -228, -220, 448, 447], "x_note": [2370, 1742, 115, 153, -51, -76, 115, 153], "x_clock": [1258, 6, 516, 516, -258, -258, 516, 516], "x_clockFace": [1786, 6, 516, 516, -258, -258, 516, 516], "x_clockHour": [558, 1650, 62, 150, -31, -114, 62, 150], "x_clockMinute": [710, 1090, 56, 214, -28, -170, 56, 214], "x_rain": [1414, 994, 257, 280, -153, -123, 257, 280], "x_impact": [6, 1090, 316, 297, -149, -157, 316, 297], "x_digit0": [2230, 1742, 128, 206, -64, -103, 128, 206], "x_digit1": [1886, 1850, 128, 206, -64, -103, 128, 206], "x_digit2": [2026, 1850, 128, 206, -64, -103, 128, 206], "x_digit3": [1714, 1858, 128, 206, -64, -103, 128, 206], "x_digit4": [558, 1870, 128, 206, -64, -103, 128, 206], "x_digit5": [698, 1870, 128, 206, -64, -103, 128, 206], "x_digit6": [838, 1870, 128, 206, -64, -103, 128, 206], "x_digit7": [286, 1874, 128, 206, -64, -103, 128, 206], "x_digit8": [1458, 1874, 128, 206, -64, -103, 128, 206], "x_digit9": [978, 1878, 128, 206, -64, -103, 128, 206]}}}, "utsubo": {"front34": {"size": [2200, 2200], "places": {"head": [710, 1090, 271, 375, 390, 51, 271, 375], "headShout": [1402, 6, 264, 599, 400, -173, 264, 599], "headHurt": [1126, 1066, 228, 370, 433, 56, 228, 370], "headClosed": [6, 1158, 268, 370, 393, 56, 268, 370], "neck": [190, 1786, 246, 199, 432, 314, 246, 199], "chest": [1590, 1198, 250, 314, 423, 437, 250, 314], "collar": [1442, 2002, 227, 137, 435, 445, 227, 137], "belly": [994, 1090, 120, 206, 498, 587, 120, 206], "hips": [6, 1542, 177, 220, 468, 689, 177, 220], "obi": [6, 1774, 169, 210, 477, 682, 169, 210], "calyx": [582, 1786, 270, 192, 430, 748, 270, 192], "knot": [1366, 1198, 211, 335, 570, 602, 211, 335], "upperS": [2034, 1246, 142, 279, 362, 437, 142, 279], "shoulderS": [298, 734, 157, 295, 372, 400, 157, 295], "foreS": [462, 1502, 184, 258, 253, 638, 184, 258], "handS": [1290, 1546, 128, 177, 231, 842, 128, 177], "handSFist": [462, 1774, 106, 193, 244, 842, 106, 193], "handSOpen": [998, 1970, 211, 164, 188, 842, 211, 164], "upperN": [1130, 1450, 145, 277, 599, 441, 145, 277], "shoulderN": [1854, 1246, 167, 280, 572, 405, 167, 280], "foreN": [286, 1502, 164, 269, 610, 641, 164, 269], "handN": [866, 1786, 117, 190, 621, 857, 117, 190], "handNFist": [198, 1542, 74, 197, 642, 857, 74, 197], "handNOpen": [1222, 1970, 206, 152, 574, 857, 206, 152], "thighL": [2014, 438, 156, 405, 421, 745, 156, 405], "shinL": [502, 674, 130, 380, 408, 1053, 130, 380], "footL": [450, 1990, 330, 147, 274, 1348, 330, 147], "footLToe": [1574, 1810, 201, 177, 326, 1348, 201, 177], "thighR": [1186, 646, 160, 405, 529, 747, 160, 405], "shinR": [2014, 858, 141, 376, 578, 1057, 141, 376], "footR": [6, 1998, 330, 147, 488, 1348, 330, 147], "footRToe": [1790, 1810, 201, 177, 540, 1348, 201, 177], "maneA": [1130, 1742, 432, 215, 586, -27, 432, 215], "maneB": [710, 1478, 408, 293, 594, 87, 408, 293], "maneC": [6, 734, 280, 412, 594, 142, 280, 412], "maneD": [1998, 6, 160, 417, 584, 157, 160, 417], "sleeveS": [1678, 6, 145, 446, 272, 765, 145, 446], "sleeveN": [1838, 6, 145, 446, 620, 776, 145, 446], "skirtL": [990, 6, 184, 629, 374, 745, 184, 629], "skirtC": [502, 6, 180, 653, 441, 753, 180, 653], "skirtR": [1186, 6, 203, 628, 559, 745, 203, 628], "lining": [694, 6, 281, 640, 431, 755, 281, 640], "trainB": [6, 6, 481, 714, 570, 737, 481, 714], "trainA": [1402, 618, 597, 567, 584, 730, 597, 567], "blade": [1682, 2002, 376, 122, 0, 0, 376, 122], "x_trap": [1590, 1538, 520, 260, -260, -226, 520, 260], "x_trapShut": [694, 658, 420, 420, -210, -388, 420, 420], "x_seed": [1678, 466, 140, 140, -70, -70, 140, 140], "x_flower": [298, 1090, 400, 400, -200, -200, 400, 400], "link": [1830, 570, 44, 34, -22, -17, 44, 34], "linkSide": [1126, 650, 44, 40, -22, -23, 44, 40], "weight": [1830, 466, 154, 90, -20, -45, 154, 90]}}}, "hyoga": {"front34": {"size": [2088, 2088], "places": {"hips": [278, 566, 543, 331, 299, 952, 543, 331], "belly": [1006, 6, 543, 422, 299, 792, 543, 422], "chest": [1562, 6, 514, 403, 310, 548, 514, 403], "mino": [1006, 442, 593, 369, 286, 588, 593, 369], "collar": [1390, 1642, 462, 228, 341, 540, 462, 228], "strap": [1614, 422, 415, 320, 312, 602, 415, 320], "neck": [622, 6, 370, 493, 375, 246, 370, 493], "head": [742, 1150, 372, 259, 270, 152, 372, 259], "headShout": [154, 1202, 370, 259, 272, 152, 370, 259], "headHurt": [1598, 1082, 370, 275, 273, 136, 370, 275], "headClosed": [1586, 1370, 371, 259, 270, 152, 371, 259], "upperS": [1134, 826, 167, 288, 311, 589, 167, 288], "strawS": [1390, 1394, 162, 198, 321, 594, 162, 198], "foreS": [446, 910, 158, 277, 262, 765, 158, 277], "handS": [750, 1738, 133, 168, 232, 943, 133, 168], "handSFist": [1030, 1738, 127, 157, 237, 943, 127, 157], "handSOpen": [6, 970, 136, 263, 228, 943, 136, 263], "upperN": [262, 910, 170, 278, 650, 603, 170, 278], "strawN": [538, 1202, 179, 212, 637, 602, 179, 212], "foreN": [834, 514, 126, 291, 700, 765, 126, 291], "handN": [1458, 1118, 113, 263, 702, 952, 113, 263], "handNGrip": [6, 1246, 120, 173, 699, 952, 120, 173], "handNFist": [898, 1738, 120, 162, 699, 952, 120, 162], "handNOpen": [618, 910, 111, 272, 704, 952, 111, 272], "thighL": [1614, 754, 167, 313, 409, 987, 167, 313], "shinL": [1458, 826, 127, 280, 413, 1179, 127, 280], "footL": [1730, 1882, 300, 136, 278, 1363, 300, 136], "footLToe": [1170, 1882, 265, 144, 315, 1362, 265, 144], "thighR": [1794, 754, 165, 313, 546, 989, 165, 313], "shinR": [1314, 826, 132, 283, 573, 1181, 132, 283], "footR": [750, 1918, 300, 136, 440, 1363, 300, 136], "footRToe": [1450, 1882, 265, 143, 477, 1362, 265, 143], "tail": [1866, 1642, 198, 221, 695, 1189, 198, 221], "strawB": [278, 6, 331, 546, 664, 554, 331, 546], "skirtL": [834, 826, 288, 312, 311, 1041, 288, 312], "skirtR": [6, 638, 244, 320, 537, 1039, 244, 320], "lampA": [1974, 754, 91, 181, 369, 839, 91, 181], "lampB": [1134, 1126, 183, 232, 406, 784, 183, 232], "lampC": [1982, 950, 86, 170, 545, 708, 86, 170], "blade": [6, 1474, 1370, 250, 0, 0, 1370, 250], "x_iceSpike": [6, 6, 260, 620, -130, -600, 260, 620], "x_iceFloe": [218, 1738, 520, 170, -260, -148, 520, 170], "x_lantern": [6, 1738, 200, 200, -100, -100, 200, 200]}}}, "silverine": {"front34": {"size": [2132, 2132], "places": {"joint": [2034, 6, 84, 83, 510, 437, 84, 83], "fork": [1282, 694, 249, 616, 454, -109, 249, 616], "face": [290, 1666, 141, 164, 525, 206, 141, 164], "faceShout": [1778, 1270, 172, 367, 503, 4, 172, 367], "faceHurt": [1962, 1666, 142, 164, 525, 206, 142, 164], "faceClosed": [910, 1678, 141, 164, 525, 206, 141, 164], "ruff": [850, 1854, 225, 140, 458, 375, 225, 140], "chest": [474, 1306, 222, 311, 444, 457, 222, 311], "gorget": [1222, 1578, 120, 66, 495, 457, 120, 66], "belly": [6, 1582, 140, 166, 487, 653, 140, 166], "hips": [710, 1578, 185, 178, 467, 725, 185, 178], "swag": [646, 1770, 191, 155, 468, 727, 191, 155], "knot": [1222, 1322, 199, 244, 611, 716, 199, 244], "upperS": [710, 1306, 139, 258, 370, 468, 139, 258], "shoulderS": [6, 1762, 137, 157, 410, 447, 137, 157], "foreS": [162, 1310, 149, 233, 297, 666, 149, 233], "handS": [1614, 1866, 107, 107, 244, 856, 107, 107], "handSFist": [6, 1934, 108, 94, 246, 856, 108, 94], "handSOpen": [446, 1810, 125, 149, 229, 856, 125, 149], "upperN": [6, 1310, 143, 257, 600, 470, 143, 257], "shoulderN": [474, 1630, 157, 168, 549, 450, 157, 168], "foreN": [1654, 1302, 109, 244, 658, 668, 109, 244], "handN": [1478, 1866, 121, 111, 606, 874, 121, 111], "handNGrip": [286, 1842, 100, 115, 627, 874, 100, 115], "handNFist": [1734, 1866, 109, 99, 621, 874, 109, 99], "handNOpen": [158, 1786, 115, 151, 617, 874, 115, 151], "thighL": [1090, 1246, 120, 383, 447, 758, 120, 383], "shinL": [1546, 1302, 95, 348, 427, 1075, 95, 348], "footL": [1962, 1842, 124, 113, 373, 1374, 124, 113], "footLToe": [1434, 1322, 95, 121, 401, 1374, 95, 121], "thighR": [1994, 1042, 107, 384, 549, 759, 107, 384], "shinR": [338, 1306, 123, 346, 570, 1076, 123, 346], "footR": [1342, 1866, 124, 113, 575, 1374, 124, 113], "footRToe": [1434, 1458, 95, 120, 604, 1374, 95, 120], "laceS": [162, 1558, 115, 213, 333, 700, 115, 213], "laceN": [1962, 1438, 119, 214, 656, 702, 119, 214], "napkin": [1994, 638, 115, 390, 631, 924, 115, 390], "skirtL": [978, 698, 235, 534, 307, 748, 235, 534], "skirtC": [1546, 694, 220, 596, 402, 759, 220, 596], "skirtR": [978, 6, 290, 679, 553, 747, 290, 679], "lining": [6, 738, 317, 560, 427, 760, 317, 560], "trainB": [1282, 6, 525, 674, 566, 738, 525, 674], "trainA": [338, 738, 566, 553, 590, 730, 566, 553], "blade": [1090, 2002, 874, 116, 0, 0, 874, 116], "x_tine": [1822, 6, 200, 620, -100, -310, 200, 620], "x_plate": [1090, 1866, 240, 124, -120, -62, 240, 124], "x_knife": [126, 1974, 520, 90, -260, -45, 520, 90], "x_candle": [918, 1246, 160, 420, -80, -210, 160, 420], "x_cloche": [6, 6, 960, 720, -480, -360, 960, 720], "x_fork": [1822, 638, 160, 620, -80, -310, 160, 620], "x_dish": [1090, 1662, 860, 190, -430, -95, 860, 190]}}}, "fuchi": {"front34": {"size": [2224, 2224], "places": {"mat": [1374, 1586, 489, 278, 319, 893, 489, 278], "belt": [6, 1834, 546, 211, 288, 922, 546, 211], "shut": [446, 6, 618, 543, 272, 600, 618, 543], "belly": [1710, 6, 475, 467, 315, 610, 475, 467], "chest": [1618, 914, 486, 357, 321, 497, 486, 357], "strap": [334, 942, 366, 325, 370, 569, 366, 325], "shell": [6, 6, 427, 756, 559, 387, 427, 756], "neck": [614, 1582, 285, 242, 378, 468, 285, 242], "head": [614, 1282, 342, 288, 295, 367, 342, 288], "headShout": [1018, 1270, 343, 310, 294, 367, 343, 310], "headHurt": [258, 1282, 342, 297, 295, 367, 342, 297], "headClosed": [1374, 1286, 342, 287, 295, 367, 342, 287], "fringe": [266, 1594, 300, 203, 309, 371, 300, 203], "dish": [6, 2058, 295, 137, 303, 326, 295, 137], "glint": [994, 562, 48, 44, 497, 365, 48, 44], "dishLow": [1082, 1786, 218, 66, 341, 354, 218, 66], "dishDry": [314, 2058, 218, 66, 341, 354, 218, 66], "upperS": [1710, 486, 224, 413, 255, 551, 224, 413], "foreS": [830, 562, 150, 359, 234, 857, 150, 359], "handS": [914, 1594, 139, 180, 224, 1134, 139, 180], "handSFist": [1066, 1594, 139, 180, 224, 1134, 139, 180], "handSOpen": [1018, 934, 241, 313, 147, 1134, 241, 313], "upperN": [1946, 486, 222, 413, 662, 552, 222, 413], "foreN": [6, 774, 151, 359, 747, 857, 151, 359], "handN": [1730, 1286, 198, 278, 681, 1134, 198, 278], "handNGrip": [1942, 1286, 236, 276, 642, 1134, 236, 276], "handNFist": [914, 1786, 154, 177, 723, 1134, 154, 177], "handNOpen": [6, 1146, 240, 312, 658, 1134, 240, 312], "thighL": [1354, 538, 251, 372, 324, 895, 251, 372], "shinL": [830, 934, 174, 330, 320, 1117, 174, 330], "footL": [1654, 2002, 284, 148, 213, 1346, 284, 148], "footLToe": [1878, 1834, 220, 154, 249, 1346, 220, 154], "thighR": [570, 562, 246, 365, 549, 898, 246, 365], "shinR": [1354, 922, 163, 333, 638, 1115, 163, 333], "footR": [566, 2006, 285, 148, 491, 1346, 285, 148], "footRToe": [566, 1838, 220, 154, 528, 1346, 220, 154], "hairB": [1078, 538, 261, 384, 518, 363, 261, 384], "hairN": [170, 774, 149, 336, 522, 400, 149, 336], "hairF": [1618, 538, 71, 262, 318, 409, 71, 262], "weedA": [446, 562, 110, 368, 876, 630, 110, 368], "weedB": [6, 1470, 114, 255, 786, 1049, 114, 255], "net": [1942, 1574, 146, 245, 651, 833, 146, 245], "flap": [134, 1594, 117, 227, 452, 1063, 117, 227], "shideA": [2118, 914, 89, 150, 354, 1060, 89, 150], "shideB": [334, 774, 83, 156, 591, 1071, 83, 156], "shideC": [1530, 922, 76, 147, 707, 1035, 76, 147], "blade": [866, 2062, 390, 124, 0, 0, 390, 124], "x_dish": [1950, 2002, 260, 120, -130, -60, 260, 120], "x_wave": [1078, 6, 620, 520, -310, -260, 620, 520], "x_whirl": [1082, 1878, 560, 170, -280, -85, 560, 170], "x_gourd": [2102, 1574, 110, 180, -55, -90, 110, 180]}}}, "arnaud": {"front34": {"size": [2152, 2152], "places": {"hips": [378, 1066, 237, 239, 437, 681, 237, 239], "belt": [810, 1958, 190, 71, 457, 683, 190, 71], "belly": [1866, 1526, 209, 205, 442, 554, 209, 205], "neck": [1838, 1746, 150, 176, 485, 242, 150, 176], "chest": [1350, 990, 298, 330, 396, 329, 298, 330], "baldric": [6, 734, 242, 348, 429, 341, 242, 348], "collar": [6, 1586, 374, 184, 370, 301, 374, 184], "head": [186, 1094, 168, 231, 439, 119, 168, 231], "headShout": [642, 1058, 168, 249, 439, 119, 168, 249], "headHurt": [6, 1094, 168, 239, 439, 119, 168, 239], "headClosed": [1130, 1278, 168, 231, 439, 119, 168, 231], "crown": [1866, 1306, 224, 208, 447, 51, 224, 208], "hatB": [6, 1782, 624, 151, 267, 133, 624, 151], "hat": [1310, 1334, 542, 210, 209, 4, 542, 210], "clasp": [1350, 558, 57, 62, 621, 71, 57, 62], "upperS": [1662, 990, 162, 307, 350, 356, 162, 307], "wingS": [1478, 1946, 123, 97, 390, 360, 123, 97], "foreS": [1150, 1010, 150, 256, 284, 577, 150, 256], "handS": [2002, 1746, 122, 137, 228, 776, 122, 137], "handSFist": [642, 1782, 109, 135, 241, 776, 109, 135], "handSOpen": [1538, 1758, 146, 173, 205, 776, 146, 173], "upperN": [1838, 990, 173, 304, 584, 361, 173, 304], "wingN": [674, 1930, 124, 99, 583, 362, 124, 99], "foreN": [2026, 990, 111, 272, 647, 579, 111, 272], "handN": [826, 1586, 109, 172, 617, 796, 109, 172], "handNGrip": [954, 1558, 444, 208, 320, 796, 444, 208], "handNFist": [1698, 1750, 106, 136, 620, 796, 106, 136], "handNOpen": [1682, 1558, 141, 179, 591, 796, 141, 179], "thighL": [1150, 558, 187, 440, 398, 695, 187, 440], "topL": [478, 1946, 182, 100, 375, 1058, 182, 100], "shinL": [642, 682, 239, 364, 343, 1081, 239, 364], "footL": [1698, 1934, 228, 139, 304, 1351, 228, 139], "footLToe": [826, 1778, 225, 167, 307, 1351, 225, 167], "thighR": [950, 558, 185, 441, 522, 699, 185, 441], "topR": [1938, 1934, 180, 103, 542, 1059, 180, 103], "shinR": [390, 682, 238, 371, 533, 1075, 238, 371], "footR": [6, 1946, 228, 139, 542, 1351, 228, 139], "footRToe": [1066, 1778, 225, 167, 545, 1351, 225, 167], "capeA": [6, 6, 371, 714, 546, 362, 371, 714], "capeB": [390, 6, 547, 662, 595, 349, 547, 662], "mantle": [894, 1014, 224, 296, 557, 329, 224, 296], "scab": [950, 6, 476, 537, 600, 684, 476, 537], "tabL": [1538, 1558, 129, 187, 405, 693, 129, 187], "tabC": [1410, 1558, 116, 195, 483, 699, 116, 195], "tabR": [954, 1322, 150, 201, 557, 687, 150, 201], "hairB": [1966, 6, 160, 419, 531, 139, 160, 419], "hairN": [262, 734, 104, 328, 539, 155, 104, 328], "hairS": [2070, 438, 73, 255, 417, 158, 73, 255], "plume": [1438, 6, 514, 480, 635, -123, 514, 480], "blade": [6, 1346, 936, 226, 0, 0, 936, 226], "x_plume": [246, 1946, 220, 130, -110, -65, 220, 130], "x_glove": [1306, 1778, 160, 160, -80, -80, 160, 160], "x_hat": [394, 1586, 420, 184, -210, -92, 420, 184], "x_cape": [1438, 498, 620, 480, -310, -240, 620, 480]}}}, "heike": {"front34": {"size": [2436, 2436], "places": {"hips": [1654, 1534, 403, 234, 378, 761, 403, 234], "belt": [982, 2242, 374, 102, 387, 768, 374, 102], "belly": [866, 2038, 349, 191, 401, 682, 349, 191], "bareB": [2070, 1534, 357, 226, 397, 662, 357, 226], "chest": [1326, 6, 445, 428, 349, 424, 445, 428], "split1": [190, 1354, 232, 259, 432, 499, 232, 259], "split2": [1278, 862, 336, 345, 401, 475, 336, 345], "bare": [1786, 442, 415, 411, 364, 434, 415, 411], "yoke": [1230, 2038, 192, 187, 318, 463, 192, 187], "pole": [6, 6, 300, 626, 673, 94, 300, 626], "helmB": [1886, 1214, 520, 307, 243, 183, 520, 307], "shell": [190, 1626, 453, 225, 260, 216, 453, 225], "crack1": [318, 538, 101, 94, 353, 230, 101, 94], "crack2": [6, 1638, 151, 179, 483, 243, 151, 179], "helm": [6, 2086, 301, 155, 348, 132, 301, 155], "face": [1654, 1782, 265, 206, 350, 311, 265, 206], "faceShout": [6, 1866, 318, 206, 328, 306, 318, 206], "faceHurt": [1374, 1534, 265, 267, 350, 247, 265, 267], "faceClosed": [338, 1866, 265, 204, 350, 311, 265, 204], "horns": [1646, 2002, 316, 205, 342, 63, 316, 205], "upperS": [506, 926, 239, 314, 210, 460, 239, 314], "foreS": [602, 6, 711, 490, -355, 317, 711, 490], "stump": [946, 1782, 199, 210, 157, 597, 199, 210], "upperN": [250, 1034, 190, 307, 705, 454, 190, 307], "foreN": [758, 926, 119, 279, 777, 663, 119, 279], "handN": [1886, 866, 264, 333, 601, 839, 264, 333], "handNGrip": [1974, 2010, 291, 197, 574, 874, 291, 197], "handNFist": [1934, 1782, 111, 131, 754, 874, 111, 131], "handNOpen": [2278, 2010, 141, 163, 724, 874, 141, 163], "thighL": [1326, 446, 240, 402, 326, 780, 240, 402], "shinL": [2214, 426, 175, 404, 317, 1039, 175, 404], "footL": [1654, 2222, 245, 121, 238, 1358, 245, 121], "footLToe": [338, 2082, 206, 136, 301, 1346, 206, 136], "thighR": [2098, 6, 227, 408, 565, 779, 227, 408], "shinR": [1578, 446, 187, 397, 626, 1046, 187, 397], "footR": [1914, 2222, 245, 120, 589, 1358, 245, 120], "footRToe": [1434, 2222, 206, 136, 651, 1346, 206, 136], "sodeS": [1626, 866, 247, 343, 208, 419, 247, 343], "sodeN": [602, 510, 308, 401, 688, 398, 308, 401], "chainS": [506, 538, 42, 289, 265, 648, 42, 289], "skirtL": [6, 1034, 229, 308, 307, 782, 229, 308], "skirtC": [758, 1222, 220, 304, 442, 804, 220, 304], "skirtR": [922, 894, 247, 315, 605, 778, 247, 315], "skirtB": [922, 510, 342, 372, 524, 753, 342, 372], "tassel": [1202, 1538, 68, 200, 581, 813, 68, 200], "ragA": [2214, 842, 195, 358, 806, 158, 195, 358], "ragB": [990, 1222, 252, 302, 898, 177, 252, 302], "ragC": [454, 1254, 235, 295, 758, 308, 235, 295], "legD0": [618, 2018, 235, 196, 683, 709, 235, 196], "legD1": [1182, 894, 79, 259, 853, 862, 79, 259], "legC0": [666, 2242, 302, 104, 696, 671, 302, 104], "legC1": [2338, 6, 74, 290, 952, 728, 74, 290], "legB0": [322, 2230, 329, 120, 686, 571, 329, 120], "legB1": [1254, 1222, 106, 302, 966, 577, 106, 302], "legA0": [658, 1782, 274, 221, 667, 441, 274, 221], "legA1": [6, 1354, 172, 270, 890, 438, 172, 270], "blade": [1158, 1814, 476, 210, 0, 0, 476, 210], "x_claw": [6, 646, 486, 374, -243, -187, 486, 374], "x_clawShut": [702, 1538, 486, 230, -243, -115, 486, 230], "x_banner": [318, 6, 270, 520, -135, -260, 270, 520], "x_anchor": [1786, 6, 300, 424, -150, -212, 300, 424], "x_fan": [2070, 1774, 300, 222, -150, -111, 300, 222], "x_wave": [1374, 1222, 450, 300, -225, -150, 450, 300], "x_shard": [1434, 2038, 158, 112, -79, -56, 158, 112], "x_shardShell": [2278, 2186, 124, 100, -62, -50, 124, 100], "link": [434, 538, 56, 36, -28, -18, 56, 36], "linkSide": [2338, 386, 56, 24, -28, -12, 56, 24], "weight": [2338, 310, 64, 64, -10, -32, 64, 64]}}}, "varvara": {"front34": {"size": [2068, 2068], "places": {"halo": [762, 6, 420, 420, 342, 40, 420, 420], "head": [1806, 726, 221, 283, 442, 141, 221, 283], "face": [1930, 1246, 127, 211, 454, 181, 127, 211], "faceShout": [1322, 1422, 127, 211, 454, 181, 127, 211], "faceHurt": [1930, 1470, 127, 211, 454, 181, 127, 211], "faceClosed": [1930, 1022, 127, 212, 454, 181, 127, 212], "chest": [1194, 6, 317, 360, 394, 325, 317, 360], "belly": [1146, 1422, 163, 225, 471, 592, 163, 225], "upperS": [6, 838, 141, 250, 331, 454, 141, 250], "foreS": [330, 838, 113, 231, 265, 664, 113, 231], "handS": [1710, 1846, 97, 105, 213, 863, 97, 105], "handSFist": [1938, 1858, 98, 92, 215, 863, 98, 92], "handSOpen": [1570, 1662, 127, 176, 187, 863, 127, 176], "upperN": [162, 838, 155, 247, 630, 458, 155, 247], "foreN": [554, 822, 63, 243, 731, 664, 63, 243], "handN": [1710, 1662, 109, 170, 690, 877, 109, 170], "handNGrip": [1418, 1842, 97, 117, 699, 877, 97, 117], "handNFist": [1530, 1850, 101, 105, 693, 877, 101, 105], "handNOpen": [1418, 1646, 138, 184, 676, 877, 138, 184], "thighL": [1310, 378, 103, 341, 461, 765, 103, 341], "shinL": [1426, 378, 72, 307, 452, 1063, 72, 307], "footL": [458, 838, 59, 151, 448, 1339, 59, 151], "footLToe": [1462, 1422, 88, 153, 420, 1339, 88, 153], "thighR": [554, 470, 97, 340, 547, 768, 97, 340], "shinR": [666, 470, 77, 306, 577, 1065, 77, 306], "footR": [1938, 1694, 59, 151, 604, 1339, 59, 151], "footRToe": [1834, 1694, 89, 153, 576, 1339, 89, 153], "well1": [942, 1942, 183, 26, 460, 703, 183, 26], "ring1a": [1450, 726, 343, 297, 381, 707, 343, 297], "ring1b": [1574, 1038, 343, 297, 381, 707, 343, 297], "ring1c": [1574, 1350, 343, 297, 381, 707, 343, 297], "ring1s": [790, 1422, 343, 297, 381, 707, 343, 297], "well2": [942, 1886, 369, 44, 367, 868, 369, 44], "ring2a": [1526, 6, 533, 346, 286, 881, 533, 346], "ring2b": [1526, 366, 533, 346, 286, 881, 533, 346], "ring2c": [762, 438, 533, 346, 286, 881, 533, 346], "ring2s": [6, 478, 533, 346, 286, 881, 533, 346], "well3": [6, 1950, 564, 67, 270, 1062, 564, 67], "ring3a": [666, 798, 771, 298, 167, 1087, 771, 298], "ring3b": [6, 1110, 771, 298, 167, 1087, 771, 298], "ring3c": [790, 1110, 771, 298, 167, 1087, 771, 298], "ring3s": [6, 1422, 771, 298, 167, 1087, 771, 298], "blade": [6, 1870, 800, 68, 0, 0, 800, 68], "x_shellTop": [6, 6, 263, 460, -131.5, -230, 263, 460], "x_shellBottom": [282, 6, 465, 451, -232.5, -225.5, 465, 451], "x_berry": [1042, 1734, 90, 90, -45, -45, 90, 90], "x_bird": [1146, 1662, 260, 210, -130, -105, 260, 210], "x_ring": [6, 1734, 420, 124, -210, -62, 420, 124], "x_ringB": [438, 1734, 420, 124, -210, -62, 420, 124], "x_shaving": [870, 1734, 160, 124, -80, -62, 160, 124], "x_shard": [818, 1870, 112, 68, -56, -34, 112, 68]}}}},WEAPS={"ronin": [46, -23, 640, 48], "kage": [-150, -284, 474, 312], "goriki": [-500, -150, 1600, 300], "utsubo": [-60, -76, 376, 122], "hyoga": [-470, -130, 1370, 250], "silverine": [-288, -58, 874, 116], "fuchi": [-16, -62, 390, 124], "arnaud": [-100, -116, 936, 226], "heike": [-72, -102, 476, 210], "varvara": [-226, -34, 800, 68]},ART=["ronin", "tetsu", "kage", "goriki", "tick", "utsubo", "hyoga", "silverine", "fuchi", "arnaud", "heike", "varvara"];
// ── The page around the game: its loop, its keys, its loading, what it tells the site ──
const tell = what => {
if (parent !== window) parent.postMessage({ duel: what }, "*");
};
// until it is ready, any error (no WebGL...) gives the page back
let up = false;
addEventListener("error", () => {
if (!up) tell("fail");
});
const GAMES = {},
kan = document.getElementById("kanji");
let tickRaw = 0;

// ── Under the game: the WebGL canvas and its one way of drawing a picture, the wind, the petals, the sounds ──
// Taken from the living sakura screen (../rig/, ../studies/pt/), where it was tried: a picture is a quad with its matrix (`draw`, `drawMesh`
// come from it), the shader moves what the wind takes (grass, boughs). All the files of this folder share one scope.
const BW = 1536,
BH = 1024,
TAU = Math.PI * 2;
const mk = (w, h) => {
const c = document.createElement("canvas");
c.width = w;
c.height = h;
return c;
};
const R = s => () => {
s = (s + 0x6d2b79f5) | 0;
let t = Math.imul(s ^ (s >>> 15), 1 | s);
t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const cl = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v),
mix = (a, b, t) => a + (b - a) * t,
sm = (a, b, v) => {
const t = cl((v - a) / (b - a));
return t * t * (3 - 2 * t);
};
const cv = document.getElementById("sc"),
ov = document.getElementById("ov"),
o2 = ov.getContext("2d"),
gl = cv.getContext("webgl", { alpha: false, antialias: false, failIfMajorPerformanceCaveat: true });
const VS =
"attribute vec2 a;uniform vec3 m0,m1;uniform vec4 box;varying vec2 v;void main(){v=box.xy+a*box.zw;vec3 p=vec3(v,1.);gl_Position=vec4(dot(m0,p),dot(m1,p),0.,1.);}";
const FS = `precision highp float;varying vec2 v;uniform sampler2D T,M;uniform float t,wind,gust,mode,N,far,al;uniform vec2 sz;uniform vec4 pose,pose2;uniform vec4 B[4];uniform float Ba[4];
vec2 bgh(vec2 p){vec2 o=vec2(0);for(int i=0;i<4;i++){vec2 a=B[i].xy,d=B[i].zw-a;float L=length(d);d/=L;vec2 q=p-a;float u=dot(q,d)/L,e=abs(q.x*d.y-q.y*d.x)/(L*.2+95.);float w=clamp(u,0.,1.15);w=w*w*(1.6-.6*w)*exp(-e*e);float g=-Ba[i]*w;o+=vec2(q.x*cos(g)-q.y*sin(g),q.x*sin(g)+q.y*cos(g))-q;}return p+o;}
float h(vec2 p){p=fract(p*vec2(.1031,.103));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n(p);p=p*2.03+7.1;a*=.5;}return s;}
vec4 tx(vec2 u){if(u.x<0.||u.y<0.||u.x>1.||u.y>1.)return vec4(0);return texture2D(T,u);}
vec2 cloth(vec2 p){
p.y-=pose.y*(1.-smoothstep(520.,665.,p.y));
p.x+=pose.w*(1.-smoothstep(480.,665.,p.y))*.5;
float k=1.-smoothstep(256.,395.,p.y),a=-pose.x*k;vec2 c=vec2(276.,335.),d=p-c;p=c+vec2(d.x*cos(a)-d.y*sin(a),d.x*sin(a)+d.y*cos(a));
k=1.-smoothstep(100.,124.,p.y);a=-pose2.x*k;c=vec2(250.,113.);d=p-c;p=c+vec2(d.x*cos(a)-d.y*sin(a),d.x*sin(a)+d.y*cos(a));
float br=.5+.5*sin(t*1.5);p.y+=br*2.*(1.-smoothstep(150.,330.,p.y));p.x+=(p.x-262.)*-.007*br*(1.-smoothstep(230.,320.,p.y))*smoothstep(100.,140.,p.y);
float w=smoothstep(195.,250.,p.y)*(1.-smoothstep(318.,372.,p.y))*pose2.y;p.x=p.x>305.?305.+(p.x-305.)*(1.+1.9*w):p.x;
float dn=clamp((p.y-307.)/317.,0.,1.),rt=clamp((p.x-225.)/262.,0.,1.);vec2 A=vec2(168.,322.),B=vec2(342.,468.);float q=clamp(dot(p-A,B-A)/dot(B-A,B-A),0.,1.);float s=smoothstep(9.,46.,distance(p,A+(B-A)*q));
float legs=1.-smoothstep(625.,655.,p.y)*(1.-smoothstep(395.,420.,p.x));
float am=wind*(dn*dn*3.2+pow(rt,1.4)*smoothstep(.05,.5,dn)*17.)*s*legs;float ph=t*3.1-p.x*.021-p.y*.013;
vec2 o=vec2(am*(sin(ph)*.55+sin(ph*.53+1.3)*.4)+wind*dn*rt*7.*s*legs,am*(cos(ph*.9+.6)*.8+sin(ph*1.7)*.22)-am*.1);
float hr=smoothstep(281.,326.,p.x)*smoothstep(84.,92.,p.y)*(1.-smoothstep(112.,126.,p.y));o+=hr*wind*vec2(sin(t*4.-p.x*.09)*2.5,sin(t*4.6-p.x*.11)*6.);
float sl=smoothstep(318.,385.,p.x)*smoothstep(215.,335.,p.y)*(1.-smoothstep(335.,360.,p.y));o+=sl*wind*vec2(sin(ph*.8)*4.,cos(ph)*2.5);
float ls=smoothstep(235.,345.,p.y)*(1.-smoothstep(345.,362.,p.y))*smoothstep(180.,226.,p.x)*(1.-smoothstep(236.,250.,p.x));o+=ls*wind*vec2(sin(ph+1.)*2.2,cos(ph*1.1)*1.6);
return p-o;}
void main(){vec2 u=v/sz;vec4 c;
if(mode<.5)c=tx(u);
else if(mode<1.5){u=bgh(v)/sz;float m=texture2D(M,clamp(u,0.,1.)).r;float a=n(v*.006)*6.28+n(v*.017+9.)*3.;vec2 d=vec2(sin(t*1.05+a)*3.+sin(t*2.6+v.x*.045+a)*1.1,cos(t*.9+a*1.3)*2.4+sin(t*3.1+v.y*.06+a)*1.)*(1.+gust*2.6);d.x-=gust*5.;vec2 e=1./sz;vec2 q=u-d*m*e;c=tx(q);float k=min(min(tx(q+vec2(e.x*1.3,0)).a,tx(q-vec2(e.x*1.3,0)).a),min(tx(q+vec2(0,e.y*1.3)).a,tx(q-vec2(0,e.y*1.3)).a));float b=c.a>0.?min(c.a,k):0.;c=c.a>0.?c/c.a*smoothstep(.25,.95,b):vec4(0);}
else if(mode<2.5){float m=texture2D(M,clamp(u,0.,1.)).r;float g=sin(t*1.7-v.x*.02+n(v*.02)*4.)*1.7*(1.+gust*1.8)+sin(t*4.1-v.x*.07)*.5;vec2 q=u+vec2(g+gust*1.5,abs(g)*.25)*m/sz;q.x=fract(q.x);c=tx(q);}
else if(mode<3.5)c=tx(cloth(v)/sz);
else if(mode<4.5){vec2 q=u;q.x=q.x*.92+.04+sin(t*.012)*.035;q+=vec2(fb(v*.004+t*.012)-.5,fb(v*.004-t*.01+5.)-.5)*.012;c=texture2D(T,q);
vec3 z=mix(vec3(.02,.03,.12),vec3(.2,.1,.27),smoothstep(0.,.75,u.y));z+=vec3(.12,.05,.13)*fb(v*.004+t*.01)*(1.-u.y);vec2 g=floor(v/7.);float s=step(.986,h(g))*(1.-smoothstep(.4,.62,u.y));vec2 f=fract(v/7.)-.5;z+=s*smoothstep(.22,.02,length(f))*(.55+.45*sin(t*1.6+h(g+3.)*40.));
float r=distance(v,vec2(190.,300.));z+=vec3(1.,.55,.75)*.5*exp(-r*.011);float D=smoothstep(75.,73.,r);vec2 mv=(v-vec2(190.,300.))/74.;vec3 mo=mix(vec3(1.,.9,.92),vec3(.87,.6,.72),smoothstep(-.3,1.3,mv.x*.6+mv.y*.6+length(mv)*.5));mo*=1.-.2*smoothstep(.48,.62,fb(mv*1.9+3.));z=mix(z,mo,D);c=vec4(mix(c.rgb,z,N),1.);gl_FragColor=c;return;}
else{float d=fb(v*vec2(.0055,.012)+vec2(-t*.022*far,0.)+fb(v*.006+t*.012)*.9);float a=smoothstep(.36,.72,d+.2-pow(abs(u.y*2.-1.),2.)*.42)*smoothstep(0.,.16,u.x)*smoothstep(1.,.84,u.x);vec3 q=mix(vec3(.78,.83,.93),vec3(.98,.97,.98),smoothstep(.35,.75,d));q=mix(q,vec3(.3,.2,.42),N);c=vec4(q,1.)*a*al;gl_FragColor=c;return;}
float g=dot(c.rgb,vec3(.3,.59,.11)),k=N*far;c.rgb=mix(c.rgb,mix(c.rgb,vec3(g),.32)*vec3(.34,.29,.6),k);gl_FragColor=c*al;}`;
const pr = gl.createProgram();
for (const [k, s] of [
[gl.VERTEX_SHADER, VS],
[gl.FRAGMENT_SHADER, FS]
]) {
const h = gl.createShader(k);
gl.shaderSource(h, s);
gl.compileShader(h);
if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(h));
gl.attachShader(pr, h);
}
gl.linkProgram(pr);
gl.useProgram(pr);
gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW);
gl.enableVertexAttribArray(0);
gl.bindAttribLocation(pr, 0, "a");
gl.vertexAttribPointer(gl.getAttribLocation(pr, "a"), 2, gl.FLOAT, false, 0, 0);
gl.enable(gl.BLEND);
gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
const U = {};
for (const n of ["m0", "m1", "box", "T", "M", "t", "wind", "gust", "mode", "N", "far", "al", "sz", "pose", "pose2", "B", "Ba"])
U[n] = gl.getUniformLocation(pr, n);
gl.uniform1i(U.T, 0);
gl.uniform1i(U.M, 1);
const tex = s => {
const x = gl.createTexture();
gl.bindTexture(gl.TEXTURE_2D, x);
gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, s);
for (const [k, v] of [
[gl.TEXTURE_MIN_FILTER, gl.LINEAR],
[gl.TEXTURE_MAG_FILTER, gl.LINEAR],
[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],
[gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]
])
gl.texParameteri(gl.TEXTURE_2D, k, v);
return x;
};
let sam_ = {},
X = {},
P = {},
night = 0,
nT = 0,
zoom = 0,
zT = 0,
wind = 0.6,
gust = 0,
iai = -1,
bow = -1,
last = 0,
px = 0,
py = 0,
cut = -1;
const mul = (A, B) => [
A[0] * B[0] + A[1] * B[3],
A[0] * B[1] + A[1] * B[4],
A[0] * B[2] + A[1] * B[5] + A[2],
A[3] * B[0] + A[4] * B[3],
A[3] * B[1] + A[4] * B[4],
A[3] * B[2] + A[4] * B[5] + A[5]
];
const tr = (x, y) => [1, 0, x, 0, 1, y],
sc = (a, b = a) => [a, 0, 0, 0, b, 0],
ro = a => [Math.cos(a), -Math.sin(a), 0, Math.sin(a), Math.cos(a), 0];
let CLIP;
const draw = (tx_, M_, w, h, mode = 0, o = {}) => {
const m = mul(CLIP, M_);
gl.uniform3f(U.m0, m[0], m[1], m[2]);
gl.uniform3f(U.m1, m[3], m[4], m[5]);
const b = o.box || [0, 0, w, h];
gl.uniform4f(U.box, ...b);
gl.uniform2f(U.sz, w, h);
gl.uniform1f(U.mode, mode);
gl.uniform1f(U.far, o.far || 1);
gl.uniform1f(U.al, o.al === undefined ? 1 : o.al);
gl.activeTexture(gl.TEXTURE1);
gl.bindTexture(gl.TEXTURE_2D, o.m || tx_);
gl.activeTexture(gl.TEXTURE0);
gl.bindTexture(gl.TEXTURE_2D, tx_);
gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
};
const petals = [];
{
const r = R(77);
for (let i = 0; i < 64; i++) petals.push({ x: r(), y: r(), z: 0.45 + r() * r() * 1.7, p: r() * 9, v: r(), c: (r() * 4) | 0, k: -9 });
}
const PET = [
["#ffd9e6", "#f77fae"],
["#ffb3cf", "#e8558f"],
["#fff0f4", "#ff9fc2"],
["#ff92bb", "#c93674"]
].map(([a, b]) => {
const c = mk(64, 48),
g = c.getContext("2d"),
q = g.createLinearGradient(4, 0, 60, 0);
q.addColorStop(0, b);
q.addColorStop(1, a);
g.translate(32, 24);
g.beginPath();
g.moveTo(-28, 0);
g.bezierCurveTo(-12, -22, 18, -22, 28, -6);
g.lineTo(23, 0);
g.lineTo(28, 6);
g.bezierCurveTo(18, 22, -12, 22, -28, 0);
g.fillStyle = q;
g.fill();
g.strokeStyle = b;
g.globalAlpha = 0.5;
g.lineWidth = 1.5;
for (const k of [-7, 0, 7]) {
g.beginPath();
g.moveTo(-24, 0);
g.quadraticCurveTo(0, k * 1.3, 20, k);
g.stroke();
}
return c;
});
const sm01 = (a, b, x) => {
const u = Math.min(1, Math.max(0, (x - a) / (b - a)));
return u * u * (3 - 2 * u);
};
const ap = (m, x, y) => [m[0] * x + m[1] * y + m[2], m[3] * x + m[4] * y + m[5]],
about = (a, x, y) => mul(mul(tr(x, y), ro(a)), tr(-x, -y)),
lerp = (a, b, k) => a + (b - a) * k;
const NX = 9,
NY = 9,
X0 = 250,
X1 = 1000,
Y0 = 585,
Y1 = 1420,
net = [];
for (let j = 0; j < NY; j++)
for (let i = 0; i < NX; i++) {
const x = lerp(X0, X1, i / (NX - 1)),
y = lerp(Y0, Y1, j / (NY - 1)),
v = sm01(640, 1330, y),
r = sm01(660, 960, x);
net.push({
x,
y,
p: [x, y],
v: [0, 0],
o: [0, 0],
k: lerp(1500, 150, Math.min(1, v * 1.05)) * lerp(1, 0.42, r * Math.min(1, v * 3)),
w: Math.min(1, v * 0.75 + r * sm01(690, 820, y) * 0.9),
l: 30 + 105 * Math.max(v * 0.8, r)
});
}
const cr = u => [
(-u + 2 * u * u - u * u * u) / 2,
(2 - 5 * u * u + 3 * u * u * u) / 2,
(u + 4 * u * u - 3 * u * u * u) / 2,
(-u * u + u * u * u) / 2
];
const P2 = gl.createProgram();
{
const V =
"attribute vec2 a,c;uniform vec3 m0,m1;varying vec2 v;void main(){v=c;vec3 p=vec3(a,1.);gl_Position=vec4(dot(m0,p),dot(m1,p),0.,1.);}",
F =
"precision mediump float;varying vec2 v;uniform sampler2D T;uniform vec4 tint;uniform float N,al;void main(){vec4 c=texture2D(T,v);float g=dot(c.rgb,vec3(.3,.59,.11));c.rgb=mix(c.rgb,mix(c.rgb,vec3(g),.32)*vec3(.42,.37,.7),N);c.rgb=mix(c.rgb,tint.rgb*c.a,tint.a);gl_FragColor=c*al;}";
for (const [k, s] of [
[gl.VERTEX_SHADER, V],
[gl.FRAGMENT_SHADER, F]
]) {
const h = gl.createShader(k);
gl.shaderSource(h, s);
gl.compileShader(h);
if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(h));
gl.attachShader(P2, h);
}
gl.bindAttribLocation(P2, 0, "a");
gl.bindAttribLocation(P2, 1, "c");
gl.linkProgram(P2);
}
const U2 = {};
for (const n of ["m0", "m1", "T", "tint", "N", "al"]) U2[n] = gl.getUniformLocation(P2, n);
const quadBuf = gl.getParameter(gl.ARRAY_BUFFER_BINDING),
posBuf = gl.createBuffer();
const boughs = [
{ B: [1130, 200, 60, 200], v: 0, a: 0, f: 1 },
{ B: [1080, 215, 940, 520], v: 0, a: 0, f: 1.5 },
{ B: [800, 150, 400, 440], v: 0, a: 0, f: 1.25 },
{ B: [1330, 300, 1500, 90], v: 0, a: 0, f: 0.8 }
];
const rnd = (a, b) => a + Math.random() * (b - a),
pick = a => a[(Math.random() * a.length) | 0];
let ac = null;
const AC_ = window.AudioContext || window.webkitAudioContext;
const audio = () => {
if (!ac && AC_) {
ac = new AC_();
ac.out = ac.createGain();
ac.out.gain.value = 0.7;
ac.out.connect(ac.destination);
}
if (ac && ac.state !== "running") ac.resume().catch(() => {});
return ac;
};
let hiss = null;
const noise = (sec, f, type, g, dl = 0, q = 1, sh = 2) => {
if (!ac) return;
if (!hiss) {
hiss = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate);
const d = hiss.getChannelData(0);
for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
}
const s = ac.createBufferSource(),
fl = ac.createBiquadFilter(),
v = ac.createGain(),
t = ac.currentTime + dl;
s.buffer = hiss;
s.loop = true;
fl.type = type;
fl.frequency.value = f;
fl.Q.value = q;
v.gain.setValueAtTime(g, t);
for (let i = 1; i <= 12; i++) v.gain.linearRampToValueAtTime(g * Math.pow(1 - i / 12, sh), t + (sec * i) / 12);
s.connect(fl);
fl.connect(v);
v.connect(ac.out);
s.start(t, Math.random() * 1.9);
s.stop(t + sec + 0.02);
};
const tone = (f, sec, g, dl = 0, to = f, type = "sine") => {
if (!ac) return;
const o = ac.createOscillator(),
v = ac.createGain(),
t = ac.currentTime + dl;
o.type = type;
o.frequency.setValueAtTime(f, t);
o.frequency.exponentialRampToValueAtTime(to, t + sec);
v.gain.setValueAtTime(g, t);
v.gain.exponentialRampToValueAtTime(0.0005, t + sec);
o.connect(v);
v.connect(ac.out);
o.start(t);
o.stop(t + sec);
};
const SND = {
swish(k = 1) {
noise(0.2, 2300, "bandpass", 0.45 * k, 0, 0.8, 3);
},
steel(k = 1) {
noise(0.05, 5200, "highpass", 0.35 * k);
for (const [f, g] of [
[2093, 0.09],
[3170, 0.06],
[4710, 0.04]
])
tone(f * rnd(0.97, 1.03), 0.7, g * k);
},
flesh() {
noise(0.16, 700, "lowpass", 0.9);
tone(150, 0.2, 0.4, 0, 60);
},
drum(k = 1) {
tone(92, 0.9, 0.75 * k, 0, 44);
noise(0.12, 320, "lowpass", 0.6 * k);
},
wind() {
noise(1.6, 520, "bandpass", 0.18, 0, 0.7, 1);
},
step() {
noise(0.06, 420, "lowpass", 0.12);
},
bell() {
tone(880, 1.6, 0.12);
tone(1318, 1.3, 0.07);
}
};
const kanji = (s, col = "#d3122b", ms = 700) => {
kan.textContent = s;
kan.style.color = col;
kan.style.transition = "none";
kan.style.opacity = 1;
kan.style.transform = "scale(1.25) rotate(-4deg)";
void kan.offsetWidth;
kan.style.transition = `transform .12s cubic-bezier(0,1.6,.6,1),opacity .35s ${ms}ms`;
kan.style.transform = "rotate(-4deg)";
kan.style.opacity = 0;
};

{
// ── Light, smoke and shock: what makes a blow felt ──
// Everything here is drawn by the graphics card, in the room, with the fighters:
// - particles (P_): one sheet of small drawings, one draw call, lights added to the picture, smoke and stones laid over it;
// - the last pass over the whole picture (post): bright things glow, a shock bends what is behind it, colours part, the edges
//   blur away from the blow. Only while something asks for it: the rest of the time the picture goes straight to the screen;
// - an impact image (impact): for a few images all is black, white and one colour, as in animated films.
// back to the pictures drawn by draw(): its program, its square
const quads_ = () => {
gl.useProgram(pr);
gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
};
const SPR = {
glow: 0,
streak: 1,
flame: 2,
smoke: 3,
ring: 4,
flare: 5,
petal: 6,
rock: 7,
crack: 8,
arc: 9,
bolt: 10,
dot: 11,
splash: 12,
burst: 13,
leaf: 14,
shock: 15
};
// the big ones fill the screen in a super: twice as fine, but on a phone
const atlas_ = () => {
const Z = Math.min(innerWidth, innerHeight) < 500 ? 256 : 512,
c = mk(Z * 4, Z * 8),
g = c.getContext("2d"),
r = R(77),
at = (n, f) => {
const i = SPR[n];
g.save();
g.beginPath();
g.rect((i % 4) * Z, (i >> 2) * Z, Z, Z);
g.clip();
g.translate((i % 4) * Z + Z / 2, (i >> 2) * Z + Z / 2);
g.scale(Z / 256, Z / 256);
f();
g.restore();
},
grad = (L, q = 124) => {
const h = g.createRadialGradient(0, 0, 0, 0, 0, q);
for (const [k, a] of L) h.addColorStop(k, `rgba(255,255,255,${a})`);
g.fillStyle = h;
g.fillRect(-128, -128, 256, 256);
},
poly = (P, cc) => {
g.fillStyle = cc;
g.beginPath();
P.forEach(([x, y]) => g.lineTo(x, y));
g.closePath();
g.fill();
};
at("glow", () =>
grad([
[0, 1],
[0.12, 0.72],
[0.35, 0.28],
[0.68, 0.07],
[1, 0]
])
);
at("streak", () => {
g.fillStyle = "#fff";
g.beginPath();
g.moveTo(-122, 0);
g.quadraticCurveTo(40, -15, 122, 0);
g.quadraticCurveTo(40, 15, -122, 0);
g.fill();
});
at("flame", () => {
for (const [k, cc] of [
[1, "rgba(255,255,255,.55)"],
[0.66, "#fff"]
]) {
g.fillStyle = cc;
g.beginPath();
g.moveTo(8 * k, -118 * k + 24 * (1 - k));
g.bezierCurveTo(6 * k, -40 * k, 74 * k, -8 * k, 58 * k, 52 * k + 30 * (1 - k));
g.bezierCurveTo(44 * k, 112 * k, -46 * k, 112 * k, -60 * k, 52 * k + 30 * (1 - k));
g.bezierCurveTo(-70 * k, 8 * k, -20 * k, -6 * k, -34 * k, -58 * k + 20 * (1 - k));
g.bezierCurveTo(-6 * k, -54 * k, -2 * k, -84 * k, 8 * k, -118 * k + 24 * (1 - k));
g.fill();
}
});
// smoke as it is painted: round masses, one lit side, one shaded
at("smoke", () => {
const B = [
[-44, 22, 56],
[40, 26, 60],
[-6, -34, 64],
[-62, -22, 38],
[60, -22, 42],
[0, 34, 66]
],
all = (dx, dy, q, cc) => {
g.fillStyle = cc;
for (const [x, y, s] of B) {
g.beginPath();
g.arc(x + dx, y + dy, s * q, 0, TAU);
g.fill();
}
};
all(0, 0, 1, "#8d86ad");
g.save();
g.beginPath();
for (const [x, y, s] of B) {
g.moveTo(x + s, y);
g.arc(x, y, s, 0, TAU);
}
g.clip();
all(-9, -13, 0.94, "#cbc6e2");
all(-20, -28, 0.72, "#fff");
g.restore();
});
at("ring", () => {
g.lineWidth = 5;
for (let i = 0; i < 48; i++) {
g.strokeStyle = "#fff";
g.lineWidth = 3 + 5 * Math.abs(Math.sin(i * 0.41));
g.beginPath();
g.arc(0, 0, 112, (i / 48) * TAU, ((i + 1.2) / 48) * TAU);
g.stroke();
}
});
at("flare", () => {
grad([
[0, 0.9],
[0.1, 0.5],
[0.3, 0.12],
[1, 0]
]);
for (const [a, l, w] of [
[0, 122, 9],
[Math.PI / 2, 122, 9],
[Math.PI / 4, 58, 5],
[-Math.PI / 4, 58, 5]
]) {
g.save();
g.rotate(a);
poly(
[
[-l, 0],
[0, -w],
[l, 0],
[0, w]
],
"#fff"
);
g.restore();
}
});
at("petal", () => {
g.fillStyle = "#ff9cc4";
g.beginPath();
g.moveTo(-100, 0);
g.bezierCurveTo(-60, -70, 50, -76, 96, -24);
g.lineTo(72, 0);
g.lineTo(96, 24);
g.bezierCurveTo(50, 76, -60, 70, -100, 0);
g.fill();
g.fillStyle = "#ffd3e4";
g.beginPath();
g.moveTo(-86, -4);
g.bezierCurveTo(-46, -54, 44, -58, 84, -22);
g.lineTo(64, -2);
g.bezierCurveTo(0, -26, -50, -16, -86, -4);
g.fill();
});
at("rock", () => {
const P = [
[-78, -20],
[-30, -74],
[44, -66],
[86, -8],
[58, 62],
[-20, 78],
[-74, 38]
];
poly(P, "#1a1138");
poly(
P.map(([x, y]) => [x * 0.88, y * 0.88]),
"#4b3f77"
);
poly(
[
[-68, -18],
[-26, -64],
[38, -58],
[6, -10],
[-40, 6]
],
"#8f86bd"
);
poly(
[
[6, -10],
[38, -58],
[74, -8],
[50, 54],
[14, 30]
],
"#332a5a"
);
});
// ground split open, seen from above (it is flattened when laid down)
at("crack", () => {
for (let i = 0; i < 13; i++) {
const a = (i / 13) * TAU + r() * 0.3,
l = 70 + r() * 54,
P = [],
Q = [];
let x = 0,
y = 0,
b = a;
for (let j = 0; j <= 5; j++) {
const w = (1 - j / 5) * 8 + 0.6;
P.push([x - Math.sin(b) * w, y + Math.cos(b) * w]);
Q.unshift([x + Math.sin(b) * w, y - Math.cos(b) * w]);
b = a + (r() - 0.5) * 1.1;
x += (Math.cos(b) * l) / 5;
y += (Math.sin(b) * l) / 5;
}
poly(P.concat(Q), "#120a26");
}
poly(
[...Array(16)].map((_, i) => [Math.cos((i / 16) * TAU) * (20 + r() * 16), Math.sin((i / 16) * TAU) * (20 + r() * 16)]),
"#120a26"
);
});
// a cut of light: thick in its middle, eaten away behind
at("arc", () => {
g.fillStyle = "#fff";
g.beginPath();
g.arc(-40, 0, 150, -1.02, 1.02);
g.arc(-92, 0, 178, 0.78, -0.78, true);
g.fill();
g.globalCompositeOperation = "destination-out";
for (let i = 0; i < 34; i++) {
const a = -1 + r() * 2,
q = 100 + r() * 30;
g.save();
g.rotate(a * 0.8);
g.globalAlpha = 0.4 + r() * 0.6;
poly(
[
[q - 70, 0],
[q - 20, -1.5 - r() * 3],
[q + 6, 0],
[q - 20, 2]
],
"#000"
);
g.restore();
}
});
at("bolt", () => {
for (const [w, cc] of [
[13, "rgba(255,255,255,.35)"],
[5, "#fff"]
]) {
g.strokeStyle = cc;
g.lineWidth = w;
g.lineJoin = "miter";
g.beginPath();
g.moveTo(-124, 0);
[
[-86, -22],
[-60, 16],
[-26, -26],
[-4, 20],
[34, -18],
[60, 24],
[88, -12],
[124, 0]
].forEach(([x, y]) => g.lineTo(x, y));
g.stroke();
}
});
at("dot", () => {
g.fillStyle = "#fff";
g.beginPath();
g.arc(0, 0, 92, 0, TAU);
g.fill();
});
at("splash", () => {
g.fillStyle = "#fff";
g.beginPath();
g.moveTo(-122, 2);
g.bezierCurveTo(-40, -12, 10, -52, 70, -44);
g.bezierCurveTo(126, -34, 126, 36, 70, 44);
g.bezierCurveTo(8, 50, -40, 14, -122, 2);
g.fill();
});
at("burst", () => {
const P = [];
for (let i = 0; i < 32; i++) {
const a = (i / 32) * TAU,
q = i % 2 ? 34 + r() * 10 : 78 + r() * 46;
P.push([Math.cos(a) * q, Math.sin(a) * q]);
}
poly(P, "#fff");
});
at("leaf", () => {
poly(
[
[-124, 0],
[0, -5],
[124, 0],
[0, 5]
],
"#fff"
);
});
at("shock", () =>
grad(
[
[0, 0],
[0.62, 0],
[0.8, 0.35],
[0.9, 0.95],
[0.95, 0.3],
[1, 0]
],
126
)
);
artSprites(g, at, r);
return tex(c);
};
const FX_ = (() => {
const mkp = (V, F) => {
const p = gl.createProgram();
for (const [k, s] of [
[gl.VERTEX_SHADER, V],
[gl.FRAGMENT_SHADER, F]
]) {
const h = gl.createShader(k);
gl.shaderSource(h, s);
gl.compileShader(h);
if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(h));
gl.attachShader(p, h);
}
["a", "c", "e", "s_"].forEach((n, i) => gl.bindAttribLocation(p, i, n));
gl.linkProgram(p);
return p;
},
un = (p, L) => Object.fromEntries(L.map(n => [n, gl.getUniformLocation(p, n)]));
const part = mkp(
"attribute vec2 a,c;attribute vec4 e;varying vec2 v;varying vec4 q;void main(){v=c;q=e;gl_Position=vec4(a,0.,1.);}",
"precision highp float;varying vec2 v;varying vec4 q;uniform sampler2D T;void main(){vec4 c=texture2D(T,v);gl_FragColor=vec4(c.rgb*q.rgb,c.a*q.a);}"
);
const full = "attribute vec2 a;varying vec2 v;void main(){v=a;gl_Position=vec4(a*2.-1.,0.,1.);}";
const thr = mkp(
full,
"precision highp float;varying vec2 v;uniform sampler2D T;uniform vec2 r;void main(){vec3 o=vec3(0);for(int i=0;i<4;i++){vec2 d=vec2(i==0||i==2?-1.:1.,i<2?-1.:1.);vec3 c=texture2D(T,v+d*r).rgb;float l=max(c.r,max(c.g,c.b));o+=c*smoothstep(.8,1.,l);}gl_FragColor=vec4(o*.25,1.);}"
);
const blur = mkp(
full,
"precision highp float;varying vec2 v;uniform sampler2D T;uniform vec2 r;void main(){vec3 o=texture2D(T,v).rgb*.2;for(int i=1;i<5;i++){float f=float(i),w=.2-.038*f;o+=(texture2D(T,v+r*f*1.6).rgb+texture2D(T,v-r*f*1.6).rgb)*w;}gl_FragColor=vec4(o*.72,1.);}"
);
const last = mkp(
full,
`precision highp float;varying vec2 v;uniform sampler2D T,B;uniform vec2 r,c;uniform float ab,rb,glow,sat,vig;uniform vec4 w[3];
void main(){vec2 u=v,as=vec2(r.x/r.y,1.);for(int i=0;i<3;i++){vec2 d=(u-w[i].xy)*as;float L=length(d)+.0001,q=(L-w[i].z)/(.035+.12*w[i].z);u-=d/L/as*exp(-q*q)*w[i].w;}
vec2 k=u-c;vec3 o;if(ab+rb<.0004)o=texture2D(T,u).rgb;else{o=vec3(0);for(int i=0;i<8;i++){float f=float(i)/7.;vec2 s=u-k*rb*f,a=k*ab*(.4+f);o+=vec3(texture2D(T,s+a).r,texture2D(T,s).g,texture2D(T,s-a).b);}o/=8.;}
o+=texture2D(B,u).rgb*glow;o=mix(vec3(dot(o,vec3(.3,.59,.11))),o,sat);vec2 e=(v-.5)*2.;o*=1.-vig*smoothstep(.45,1.5,dot(e,e));gl_FragColor=vec4(o,1.);}`
);
return {
mkp,
un,
part,
pU: un(part, ["T"]),
thr,
tU: un(thr, ["T", "r"]),
blur,
bU: un(blur, ["T", "r"]),
last,
lU: un(last, ["T", "B", "r", "c", "ab", "rb", "glow", "sat", "vig", "w[0]", "w[1]", "w[2]"]),
vb: gl.createBuffer(),
tex: null,
buf: null
};
})();
// ── particles ──
let PP = [];
const PMAX = 1400,
PV = new Float32Array(PMAX * 6 * 8);
const rgbOf = s => (typeof s === "string" ? s.split(",").map(n => +n / 255) : s);
// k: the drawing; x y, vx vy, g what pulls it down, drag; l its life, w8 what it waits; s0 s1 its size from birth to death (e: how fast it
// grows), asp its width for its height; ro vr its turn, al how strong, add 1: a light, 0: laid over; run: drawn out along its way; back: behind them
const P_ = (k, x, y, l, s0, s1, o = {}) => {
if (mgOurs(o)) return mgLight(k, x, y, l, s0, s1, o);
if (PP.length >= PMAX) return;
const p = {
k: SPR[k],
x,
y,
a: -(o.w8 || 0),
l,
s0,
s1,
vx: 0,
vy: 0,
g: 0,
drag: 0,
ro: 0,
vr: 0,
al: 1,
add: 1,
asp: 1,
run: 0,
rgb: [1, 1, 1],
e: 0.5,
fade: 1,
...o
};
p.rgb = rgbOf(p.rgb);
PP.push(p);
return p;
};
const stepFx = dt => {
for (let i = PP.length; i--;) {
const p = PP[i];
p.a += dt;
if (p.a >= p.l) {
PP[i] = PP[PP.length - 1];
PP.pop();
continue;
}
if (p.a < 0) continue;
const q = Math.exp(-dt * p.drag);
p.vx *= q;
p.vy = p.vy * q + p.g * dt;
p.x += p.vx * dt;
p.y += p.vy * dt;
p.ro += p.vr * dt;
if (p.to) {
const u = p.a / p.l,
t = p.to;
p.x = lerp(p.x0, t[0], u * u);
p.y = lerp(p.y0, t[1], u * u);
}
if (p.floor && p.y > F0 - p.floor) {
p.y = F0 - p.floor;
p.vy *= -0.42;
p.vx *= 0.6;
p.vr *= 0.5;
}
}
};
const drawFx = (view, back) => {
let n = 0;
const m = mul(CLIP, view);
for (const p of PP) {
if (!!p.back !== back || p.a < 0) continue;
const u = p.a / p.l,
z = p.pop
? p.s1 * (u < 0.3 ? 0.45 + 0.55 * Math.sin(((u / 0.3) * Math.PI) / 2) : 1 - Math.pow((u - 0.3) / 0.7, 1.7))
: lerp(p.s0, p.s1, Math.pow(u, p.e)),
al = p.al * Math.min(1, (1 - u) * (p.fade === 1 ? 1.6 : p.fade)) * (p.in ? Math.min(1, p.a / p.in) : 1);
if (al < 0.004 || z < 0.5) continue;
let ro = p.ro,
sx = z * p.asp,
sy = z;
if (p.run) {
const v = Math.hypot(p.vx, p.vy);
ro = Math.atan2(p.vy, p.vx);
sx = z + v * p.run;
sy = z * p.asp;
}
const c = Math.cos(ro),
s = Math.sin(ro),
fl = p.flat || 1,
U0 = (p.k % 4) / 4 + 0.0015,
V0 = (p.k >> 2) / 8 + 0.0008,
W = 0.247,
H_ = 0.1234, // in the picture of ink, smoke and stones are ink too
I_ = inkT > 0.5 && !p.add && p.k !== SPR.petal,
R_ = (I_ ? 0.13 : p.rgb[0]) * al,
G_ = (I_ ? 0.09 : p.rgb[1]) * al,
B_ = (I_ ? 0.14 : p.rgb[2]) * al,
A_ = p.add ? 0 : al;
for (const [i, j] of QUAD) {
const x = (i - 0.5) * 2 * sx,
y = (j - 0.5) * 2 * sy,
X_ = p.x + c * x - s * y,
Y_ = p.y + (s * x + c * y) * fl,
o = n * 8;
PV[o] = m[0] * X_ + m[1] * Y_ + m[2];
PV[o + 1] = m[3] * X_ + m[4] * Y_ + m[5];
PV[o + 2] = U0 + i * W;
PV[o + 3] = V0 + j * H_;
PV[o + 4] = R_;
PV[o + 5] = G_;
PV[o + 6] = B_;
PV[o + 7] = A_;
n++;
}
}
if (!n) return;
if (!FX_.tex) FX_.tex = atlas_();
gl.useProgram(FX_.part);
gl.uniform1i(FX_.pU.T, 0);
gl.activeTexture(gl.TEXTURE0);
gl.bindTexture(gl.TEXTURE_2D, FX_.tex);
gl.bindBuffer(gl.ARRAY_BUFFER, FX_.vb);
gl.bufferData(gl.ARRAY_BUFFER, PV.subarray(0, n * 8), gl.DYNAMIC_DRAW);
gl.enableVertexAttribArray(1);
gl.enableVertexAttribArray(2);
gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 32, 0);
gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 32, 8);
gl.vertexAttribPointer(2, 4, gl.FLOAT, false, 32, 16);
gl.drawArrays(gl.TRIANGLES, 0, n);
gl.disableVertexAttribArray(1);
gl.disableVertexAttribArray(2);
quads_();
};
const QUAD = [
[0, 0],
[1, 0],
[0, 1],
[1, 0],
[1, 1],
[0, 1]
];
// ── the last pass over the picture ──
const post = { ab: 0, rb: 0, glow: 0, base: 0, sat: 1, to: 1, vig: 0, x: 0, y: 0, waves: [] };
let imp = 0,
impRGB = [0.8, 0.07, 0.18],
auraN = 0;
// a shock that bends the picture: from a point of the room
const wave_ = (x, y, k = 1, l = 0.5) => {
if (mgWorld()) return;
if (post.waves.length > 2) post.waves.shift();
post.waves.push({ x, y, k, a: 0, l });
};
// the lens hit by the blow: colours part and the edges blur away from it
const jolt_ = (x, y, k) => {
if (mgWorld()) return;
post.x = x;
post.y = y;
post.ab = Math.max(post.ab, 0.012 * k);
post.rb = Math.max(post.rb, 0.05 * k);
post.glow = Math.max(post.glow, 0.8 * k);
};
// a few images in black, white and one colour. n: how many
const impact = (n = 6, rgb = "211,18,43") => {
if (mgWorld()) return;
imp = n;
impRGB = rgbOf(rgb);
};
const stepPost = dt => {
post.ab *= Math.exp(-dt * 9);
post.rb *= Math.exp(-dt * 8);
post.glow += (post.base - post.glow) * Math.min(1, dt * 5);
post.sat += (post.to - post.sat) * Math.min(1, dt * 10);
for (let i = post.waves.length; i--;) if ((post.waves[i].a += dt) > post.waves[i].l) post.waves.splice(i, 1);
if (imp > 0) imp -= dt * 60;
};
const postOn = () =>
post.ab > 0.0006 || post.rb > 0.002 || post.glow > 0.02 || post.sat < 0.985 || post.vig > 0.02 || post.waves.length > 0;
const target = (W, H) => {
const mkT = (w, h) => {
const t = gl.createTexture();
gl.bindTexture(gl.TEXTURE_2D, t);
gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
for (const [k, v] of [
[gl.TEXTURE_MIN_FILTER, gl.LINEAR],
[gl.TEXTURE_MAG_FILTER, gl.LINEAR],
[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],
[gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]
])
gl.texParameteri(gl.TEXTURE_2D, k, v);
const f = gl.createFramebuffer();
gl.bindFramebuffer(gl.FRAMEBUFFER, f);
gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
return { t, f, w, h };
};
let b = FX_.buf;
if (!b || b.W !== W || b.H !== H) {
if (b)
for (const q of [b.A, b.B, b.C]) {
gl.deleteTexture(q.t);
gl.deleteFramebuffer(q.f);
}
const w = Math.max(8, W >> 2),
h = Math.max(8, H >> 2);
b = FX_.buf = { W, H, A: mkT(W, H), B: mkT(w, h), C: mkT(w, h) };
}
return b;
};
const postStart = (W, H) => {
if (!postOn()) return false;
const b = target(W, H);
gl.bindFramebuffer(gl.FRAMEBUFFER, b.A.f);
return true;
};
const postEnd = (W, H, view) => {
const b = FX_.buf,
quad = (p, to, t0) => {
gl.bindFramebuffer(gl.FRAMEBUFFER, to ? to.f : null);
gl.viewport(0, 0, to ? to.w : W, to ? to.h : H);
gl.useProgram(p);
gl.activeTexture(gl.TEXTURE0);
gl.bindTexture(gl.TEXTURE_2D, t0);
},
go = () => gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4),
at = (x, y) => [(view[0] * x + view[1] * y + view[2]) / W, 1 - (view[3] * x + view[4] * y + view[5]) / H];
gl.disable(gl.BLEND);
if (post.glow > 0.02) {
quad(FX_.thr, b.B, b.A.t);
gl.uniform1i(FX_.tU.T, 0);
gl.uniform2f(FX_.tU.r, 1.2 / W, 1.2 / H);
go();
for (let i = 0; i < 2; i++) {
quad(FX_.blur, b.C, b.B.t);
gl.uniform1i(FX_.bU.T, 0);
gl.uniform2f(FX_.bU.r, (1 + i * 1.4) / b.B.w, 0);
go();
quad(FX_.blur, b.B, b.C.t);
gl.uniform2f(FX_.bU.r, 0, (1 + i * 1.4) / b.B.h);
go();
}
}
quad(FX_.last, null, b.A.t);
gl.activeTexture(gl.TEXTURE1);
gl.bindTexture(gl.TEXTURE_2D, b.B.t);
const u = FX_.lU,
c = at(post.x, post.y);
gl.uniform1i(u.T, 0);
gl.uniform1i(u.B, 1);
gl.uniform2f(u.r, W, H);
gl.uniform2f(u.c, cl(c[0]), cl(c[1]));
gl.uniform1f(u.ab, post.ab);
gl.uniform1f(u.rb, post.rb);
gl.uniform1f(u.glow, post.glow > 0.02 ? post.glow * (post.pale || 1) : 0);
gl.uniform1f(u.sat, post.sat);
gl.uniform1f(u.vig, post.vig);
for (let i = 0; i < 3; i++) {
const w = post.waves[i];
if (w) {
const k = w.a / w.l,
q = at(w.x, w.y);
gl.uniform4f(u[`w[${i}]`], q[0], q[1], 0.05 + 0.95 * Math.pow(k, 0.6) * w.k, 0.045 * w.k * Math.pow(1 - k, 1.6));
} else gl.uniform4f(u[`w[${i}]`], 0, 0, 0, 0);
}
go();
gl.enable(gl.BLEND);
gl.activeTexture(gl.TEXTURE0);
gl.useProgram(pr);
};
// ── what the moves ask for ──
const DUSK = [0.74, 0.68, 0.92];
// sparks: thin, fast, drawn out by their speed
const sparks_ = (x, y, n, v, rgb = "255,214,140", o = {}) => {
for (let i = 0; i < n; i++) {
const a = o.an === undefined ? Math.random() * TAU : o.an + rnd(-1, 1) * (o.sp || 0.6),
s = v * rnd(0.25, 1);
P_("streak", x, y, rnd(0.18, 0.5), rnd(5, 13), 2, {
vx: Math.cos(a) * s,
vy: Math.sin(a) * s - (o.up || 0),
g: o.g === undefined ? 1600 : o.g,
drag: 3.2,
run: 0.032,
asp: 0.5,
rgb: i % 3 ? rgb : "255,255,255",
...o.p
});
}
};
const embers_ = (x, y, n, rgb, o = {}) => {
for (let i = 0; i < n; i++)
P_("dot", x + rnd(-1, 1) * (o.w || 260), y + rnd(-1, 1) * (o.h || 260), rnd(0.5, 1.4), rnd(5, 13), 1, {
vx: rnd(-160, 160),
vy: -rnd(120, 640),
g: -160,
drag: 1.1,
rgb,
w8: rnd(0, o.t || 0.2)
});
};
// smoke rolling out: painted puffs that swell, then thin away
const smoke_ = (x, y, n, v, o = {}) => {
if (mgWorld()) return mgPuffs(x, y, Math.ceil(n * 0.5), v, o);
for (let i = 0; i < n; i++) {
const a = o.flat ? (i % 2 ? 0 : Math.PI) + rnd(-0.35, 0.1) * (i % 2 ? 1 : -1) : Math.random() * TAU,
s = v * rnd(0.3, 1),
z = (o.s || 120) * rnd(0.6, 1.2);
P_("smoke", x + rnd(-40, 40), y - rnd(0, 60), rnd(0.35, 0.85) * (o.l || 1), z * 0.4, z, {
vx: Math.cos(a) * s,
vy: Math.sin(a) * s - (o.up || 60),
drag: 3.4,
g: -120,
ro: Math.random() * TAU,
vr: rnd(-1.6, 1.6),
add: 0,
rgb: o.rgb || DUSK,
al: o.al || 1,
back: o.back,
fade: 9,
pop: 1
});
}
};
// where a body is struck: a flash of light, a hoop, sparks along the blow
const fxHit = (x, y, k, rgb, dir = 1) => {
P_("glow", x, y, 0.22, 190 * k, 330 * k, { rgb, al: 0.9 });
P_("flare", x, y, 0.16, 150 * k, 250 * k, { ro: rnd(-0.3, 0.3) });
P_("shock", x, y, 0.26, 60 * k, 300 * k, { rgb, al: 0.7, e: 0.45 });
sparks_(x, y, Math.round(9 * k), 2600 * k, rgb, { an: dir > 0 ? 0 : Math.PI, sp: 1.1, up: 300 });
if (k > 1.3) {
sparks_(x, y, Math.round(12 * k), 3400, "255,255,255", {});
smoke_(x, y, 5, 900, { s: 110 * k, al: 0.6 });
}
};
// a long cut of light through a point, with what it tears away
const fxSlash = (x, y, an, L, rgb, k = 1) => {
if (rgb === SUMI_) {
inkCut(x, y, an, L * 1.15, 1.5 * k);
return;
}
const c = Math.cos(an),
s = Math.sin(an);
P_("leaf", x, y, 0.3 * k, L * 0.2, L * 0.62, { asp: 1, ro: an, e: 0.25, rgb });
P_("leaf", x, y, 0.22 * k, L * 0.3, L * 0.6, { asp: 1, ro: an, e: 0.2 });
P_("streak", x, y, 0.16 * k, L * 0.1, L * 0.5, { ro: an, rgb, e: 0.2, al: 0.8 });
P_("glow", x, y, 0.25, 150 * k, 240 * k, { rgb, al: 0.7 });
for (let i = 0; i < 9 * k; i++) {
const u = rnd(-0.5, 0.5) * L * 0.8,
v = rnd(400, 1500) * (i % 2 ? 1 : -1);
P_("streak", x + c * u, y + s * u, rnd(0.2, 0.5), rnd(4, 10), 1, {
vx: -s * v + c * 600,
vy: c * v + s * 600,
g: 900,
drag: 3,
run: 0.03,
asp: 0.5,
rgb
});
}
};
// an explosion: light, hoops, fire, smoke, stones
const fxBoom = (x, y, k, rgb, o = {}) => {
if (rgb === MG_GLOW) return mgBoom(x, y, k);
P_("glow", x, y, 0.5, 500 * k, 1500 * k, { rgb, al: 0.95, e: 0.35 });
P_("burst", x, y, 0.13, 240 * k, 560 * k, { e: 0.3, ro: Math.random() * 3 });
P_("burst", x, y, 0.24, 260 * k, 720 * k, { e: 0.3, ro: Math.random() * 3, rgb, al: 0.7 });
P_("shock", x, y, 0.5, 120 * k, 1050 * k, { e: 0.42, rgb });
P_("shock", x, y, 0.38, 80 * k, 640 * k, { e: 0.4, w8: 0.05 });
sparks_(x, y, 30 * k, 4600 * k, rgb);
sparks_(x, y, 16 * k, 3200 * k, "255,255,255");
// its smoke is blown out in a ring, behind the fighters: it never hides the blow (clean: none, on a carpet)
for (let i = 0, n = o.clean ? 0 : Math.round(8 + 6 * k); i < n; i++) {
const a = ((i + Math.random() * 0.7) / n) * TAU,
s = rnd(1500, 2900) * k;
P_("smoke", x + Math.cos(a) * 300 * k, y + Math.sin(a) * 240 * k, rnd(0.35, 0.65), 70 * k, rnd(130, 240) * k, {
vx: Math.cos(a) * s,
vy: Math.sin(a) * s * 0.8 - 80,
drag: 4.2,
g: -120,
ro: Math.random() * TAU,
vr: rnd(-1.6, 1.6),
add: 0,
rgb: DUSK,
al: 0.8,
back: 1,
fade: 9,
pop: 1,
w8: 0.05
});
}
embers_(x, y, 26 * k, rgb, { w: 340 * k, h: 260 * k });
wave_(x, y, Math.min(1.3, k));
jolt_(x, y, 1.3 * k);
};
// the ground gives: cracks that stay, stones thrown up, a wall of dust running both ways
const fxGround = (x, k, rgb = "255,150,90") => {
if (mgWorld()) return mgGround(x, k);
P_("crack", x, F0 + 4, 5, 200 * k, 470 * k, { add: 0, flat: 0.2, back: 1, e: 0.08, ro: Math.random() * TAU, fade: 5 });
P_("shock", x, F0, 0.5, 160 * k, 1150 * k, { flat: 0.17, rgb, e: 0.4, back: 1 });
P_("glow", x, F0, 0.35, 260 * k, 800 * k, { flat: 0.35, rgb, al: 0.9, back: 1 });
smoke_(x, F0 - 20, 16 * k, 2700 * k, { flat: 1, s: 150 * k, up: 120 });
smoke_(x, F0 - 30, 6 * k, 700, { s: 190 * k, up: 420, back: 1 });
for (let i = 0; i < 13 * k; i++) {
const a = -Math.PI / 2 + rnd(-0.75, 0.75),
v = rnd(1100, 2900) * Math.sqrt(k),
z = rnd(14, 52) * k;
P_("rock", x + rnd(-200, 200) * k, F0 - 20, rnd(0.7, 1.3), z, z * 0.8, {
vx: Math.cos(a) * v,
vy: Math.sin(a) * v,
g: 5200,
vr: rnd(-14, 14),
ro: Math.random() * 6,
add: 0,
floor: z * 0.6,
fade: 5
});
}
wave_(x, F0 - 60, 0.7 * k, 0.4);
};
// strength gathered: lights drawn to a point, a hoop that closes
const fxCharge = (x, y, n, rgb, t = 0.5, back) => {
for (let i = 0; i < n; i++) {
const a = Math.random() * TAU,
d = rnd(420, 1100),
X0 = x + Math.cos(a) * d,
Y0 = y + Math.sin(a) * d * 0.8;
P_("streak", X0, Y0, rnd(0.25, t), rnd(26, 70), 4, {
x0: X0,
y0: Y0,
to: [x, y],
ro: a,
asp: 3,
rgb: i % 4 ? rgb : "255,255,255",
w8: rnd(0, t * 0.6),
in: 0.1,
back
});
}
P_("ring", x, y, t, 1000, 60, { rgb, e: 1.6, in: 0.15, back });
P_("glow", x, y, t * 1.2, 60, 420, { rgb, al: 0.8, in: t * 0.8, e: 1.5, back });
};
// lightning from a point to another
const fxBolt = (x0, y0, x1, y1, rgb = "190,215,255", k = 1) => {
const n = Math.max(2, Math.round(Math.hypot(x1 - x0, y1 - y0) / 330));
let px = x0,
py = y0;
for (let i = 1; i <= n; i++) {
const u = i / n,
x = lerp(x0, x1, u) + (i < n ? rnd(-90, 90) : 0),
y = lerp(y0, y1, u) + (i < n ? rnd(-90, 90) : 0),
L = Math.hypot(x - px, y - py);
P_("bolt", (x + px) / 2, (y + py) / 2, rnd(0.1, 0.22), L * 0.52, L * 0.52, { asp: 1, ro: Math.atan2(y - py, x - px), rgb, al: k });
P_("glow", x, y, 0.18, 120 * k, 60, { rgb, al: 0.7 });
px = x;
py = y;
}
};
// flames that climb along a body, as long as it is charged
const fxAura = (p, dt, rgb, k = 1) => {
auraN += dt * 70 * k;
while (auraN > 1) {
auraN--;
const w = 300 * p.c.size,
x = p.x + rnd(-w, w),
y = F0 + p.y - Math.pow(Math.random(), 1.5) * 900 * p.c.size;
P_("flame", x, y, rnd(0.25, 0.55), rnd(60, 120) * k, 20, {
vy: -rnd(700, 1700),
vx: (p.x - x) * 0.9,
rgb,
al: 0.55,
ro: rnd(-0.2, 0.2),
back: Math.random() < 0.65
});
if (Math.random() < 0.3) P_("dot", x, y, rnd(0.4, 0.9), rnd(5, 11), 1, { vy: -rnd(600, 1500), vx: rnd(-200, 200), rgb });
}
};
const petals_ = (x, y, n, v, o = {}) => {
for (let i = 0; i < n; i++) {
const a = o.an === undefined ? Math.random() * TAU : o.an + rnd(-1, 1) * (o.sp || 0.5),
s = v * rnd(0.2, 1);
P_("petal", x, y, rnd(0.5, 1.3) * (o.l || 1), rnd(16, 36) * (o.s || 1), rnd(14, 26) * (o.s || 1), {
vx: Math.cos(a) * s,
vy: Math.sin(a) * s - (o.up || 0),
g: o.g === undefined ? 300 : o.g,
drag: o.drag || 2.2,
ro: Math.random() * TAU,
vr: rnd(-9, 9),
add: 0,
asp: rnd(0.6, 1),
fade: 3
});
}
};

// ── A fighter's body: a cut-out puppet of some forty pieces, drawn in one call ──
// Each fighter is drawn from one or more sides (../../anime/<fighter>-<side>.js), cut into pieces. Nothing is ever stretched:
// - a rigid piece (an arm's half, a shin, a hand, the chest...) turns with ONE bone, round its joint (pose.js);
// - a piece of cloth, of hair, a cord is a chain of two to four links hung from a bone: each link turns, with
//   its own weight and swing, and keeps its length;
// - faces, hands and feet are changed for another drawing of them (RIG.swaps), as cartoons do.
// RIGS (made by ../../anime/bodies.mjs) says, for each side of each fighter, the joints, the pieces, the chains and the order of drawing.
// the pictures of the sheets, for what is drawn on the flat canvas too
const IMGS = {};
const potTex = c => {
const x = gl.createTexture();
gl.bindTexture(gl.TEXTURE_2D, x);
gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c);
gl.generateMipmap(gl.TEXTURE_2D);
for (const [k, v] of [
[gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR],
[gl.TEXTURE_MAG_FILTER, gl.LINEAR],
[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],
[gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]
])
gl.texParameteri(gl.TEXTURE_2D, k, v);
const e = gl.getExtension("EXT_texture_filter_anisotropic");
if (e) gl.texParameteri(gl.TEXTURE_2D, e.TEXTURE_MAX_ANISOTROPY_EXT, 2);
return x;
};
// ── what never changes for a side of a fighter: his pieces, their bones, the order, the picture ──
// R: its rig; D: {size, places} of its sheet (places: x, y, w, h in the sheet, then in the drawing); blade: the weapon's place from the hand
const makeLook = (R, D, blade, image, px = 0) => {
const alt = {},
pos = [],
uv = [],
car = [],
at = {},
idx = [],
lists = {},
chains = [],
ci = {};
for (const n in R.chains) {
const c = R.chains[n],
p = c.pts,
m = p.length - 1,
rest = [],
len = [];
for (let i = 0; i < m; i++) {
const x = p[i + 1][0] - p[i][0],
y = p[i + 1][1] - p[i][1];
rest.push(Math.atan2(y, x));
len.push(Math.hypot(x, y));
}
const k = c.k === undefined ? 0.4 : c.k,
K = c.legs === undefined ? lerp(42, 360, k * k) : c.soft ? lerp(120, 260, k) : lerp(240, 420, k);
ci[n] = chains.length;
chains.push({
n,
on: BI[c.on] * 6,
p,
rest,
len,
m,
legs: c.legs,
// soft: a heavy cloth cut in many short links. It bends little by little from the thigh to the shin, comes a little late, and lies
// flat on the ground instead of going under it
soft: c.soft,
nest: c.nest, // hard rings one over the other, not a cloth: they never lie down, they go into one another (how far the last one goes past its joint)
led: c.led, // the pose may lead it (`ca` its direction, `cs` how much, 0 to 1): a napkin that is snapped
k,
K,
C: 2 * (c.legs === undefined ? 0.3 : 0.46) * Math.sqrt(K),
lim: c.legs === undefined ? lerp(1.5, 0.5, k) : 0.5,
ph: chains.length * 1.7,
// where a point of the cloth is: near a joint it turns between its two links (a piece that names its `link` is stiff)
spot(x, y) {
let j = 0,
w = 1,
best = 1e9;
for (let i = 1; i < m; i++) {
const tx = Math.cos(rest[i - 1]) + Math.cos(rest[i]),
ty = Math.sin(rest[i - 1]) + Math.sin(rest[i]),
u = ((x - p[i][0]) * tx + (y - p[i][1]) * ty) / Math.hypot(tx, ty),
z = (c.soft ? 0.5 : 0.42) * Math.min(len[i - 1], len[i]);
if (Math.abs(u) < best) {
best = Math.abs(u);
j = i;
w = sm01(-z, z, u);
}
}
return [j, w, x - p[j][0], y - p[j][1]];
}
});
}
for (const g in R.swaps || {}) for (const k in R.swaps[g]) alt[R.swaps[g][k]] = g;
for (const n in D.places) {
const P = R.pieces[n] || (n === "blade" ? { b: "BLADE" } : null);
if (!P) continue;
const r = D.places[n],
c = P.chain !== undefined ? chains[ci[P.chain]] : null,
b = n === "blade" ? blade : r.slice(4),
mx = c ? Math.max(2, Math.min(12, Math.round(b[2] / 42))) : 1,
my = c ? Math.max(2, Math.min(18, Math.round(b[3] / 36))) : 1,
i0 = pos.length / 2;
for (let j = 0; j <= my; j++)
for (let i = 0; i <= mx; i++) {
const x = b[0] + (b[2] * i) / mx,
y = b[1] + (b[3] * j) / my;
pos.push(x, y);
uv.push((r[0] + (r[2] * i) / mx) / D.size[0], (r[1] + (r[3] * j) / my) / D.size[1]);
if (c && P.link !== undefined) {
const o = c.p[P.link];
car.push(P.link, 1, x - o[0], y - o[1]);
} else if (c) car.push(...c.spot(x, y));
else car.push(0, 0, x, y);
}
at[n] = { n, g: alt[n] || "", c: c ? ci[P.chain] : -1, b: c ? 0 : BI[P.b] * 6, v: [i0, pos.length / 2], m: [mx, my] };
}
// the orders of drawing: an arm before or behind the body, a sword out or in its scabbard...
for (const k in R.order) {
const from = idx.length,
parts = R.order[k].filter(n => at[n]).map(n => at[n]);
for (const p of parts) {
const [mx, my] = p.m;
for (let j = 0; j < my; j++)
for (let i = 0; i < mx; i++) {
const a = p.v[0] + j * (mx + 1) + i;
idx.push(a, a + 1, a + mx + 1, a + 1, a + mx + 2, a + mx + 1);
}
}
lists[k] = { from, n: idx.length - from, parts };
}
const ub = gl.createBuffer();
gl.bindBuffer(gl.ARRAY_BUFFER, ub);
gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(uv), gl.STATIC_DRAW);
const ib = gl.createBuffer();
gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib);
gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(idx), gl.STATIC_DRAW);
gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
const T_ = potTex(image);
if (px) for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.NEAREST);
return {
R,
D,
px,
fk: skel(R),
swaps: R.swaps || {},
chains,
tex: T_,
ub,
ib,
nv: pos.length / 2,
car: new Float32Array(car),
lists,
pool: []
};
};
const freeLook = L => {
gl.deleteTexture(L.tex);
gl.deleteBuffer(L.ub);
gl.deleteBuffer(L.ib);
};
// ── one fighter's moving part: his bones, his cloth, his points ──
// sides: his looks by side; the first one that has come stands in for those still on their way
const makeBody = sides => ({
sides,
side: "",
look: null,
dir: 1,
was: 1,
B: new Float32Array(BONES.length * 6),
ch: {},
on: false,
outs: {},
out: null,
vb: gl.createBuffer(),
flip: [1, 0, 0, 0, 1, 0]
});
// the side to show: the one of his move, or, while he turns, his front then his back
const face = (o, side, flip) => {
if (flip !== o.was) o.dir = flip < o.was ? 1 : -1;
o.was = flip;
let s = Math.abs(flip) < 0.5 ? (o.dir > 0 ? "front" : "back") : side;
if (!o.sides[s]) s = o.sides[side] ? side : Object.keys(o.sides)[0];
if (s !== o.side) {
o.side = s;
o.look = o.sides[s];
o.out = o.outs[s] && o.outs[s].length === o.look.nv * 2 ? o.outs[s] : (o.outs[s] = new Float32Array(o.look.nv * 2));
o.moved = o.on;
}
return o.look;
};
// the drawings chosen: the pose says so, or the hand that holds, the foot that leaves the ground say it for it
const setBones = (o, b, F) => {
for (let i = 0; i < BONES.length; i++) o.B.set(b[BONES[i]], i * 6);
const q = b.q,
L = o.look,
W = L.swaps,
armed = !!F.weapon && q.vis > 0.5,
K = (o.pick = o.pick || {}),
held = armed && (!W.prop || !!q.prop),
put = (g, k) => {
const w = W[g];
if (w) K[g] = w[k] || w[Object.keys(w)[0]];
};
o.flip = b.FLIP;
o.vis = q.vis > 0.5;
put("face", q.f);
put("handS", q.S || (held || q.Sk > 0.5 ? "grip" : "fist"));
put("handN", q.N || (q.Nk > 0.5 ? "grip" : "rest"));
for (const k of ["L", "R"]) put("foot" + k, q[k + "k"] < 0.5 && q[k + "r"] < -24 && q[k + "y"] < 40 ? "toe" : "flat");
// what he holds, and the key in his back, that turns
if (W.prop) K.prop = W.prop[q.prop] || "";
// the rings of a skirt: a, b, c, a third of a turn each, one against the next; s when they spin (a pose says it with `wind`)
if (W.ring1)
for (let i = 1; i < 4; i++) {
const n = Math.floor((o.turn || 0) * (i % 2 ? 3 : -3)) % 3;
K["ring" + i] = W["ring" + i][q.wind === "s" ? "s" : "abc"[(n + 3) % 3]];
}
if (W.wind) put("wind", q.wind || "abcb"[Math.floor(clk * 5) & 3]);
o.order = L.lists[q.o] ? q.o : L.lists.drawn ? (o.vis ? "drawn" : "sheathed") : Object.keys(L.lists)[0];
// (the same order in another state of his body, which his kit gives: "1", "2", "3", "B"...: heike.js)
if (F.states) o.order = L.lists[(q.o || "main") + (o.mark || "")] ? (q.o || "main") + (o.mark || "") : "main" + (o.mark || "");
};
// The cloth: every link is a pendulum drawn back to where its bone wants it. dx, dy: how far he moved
// since the last time (the air holds the cloth back); ground: the height of the ground in his drawing.
// e: how far a link is from its place, kept from one side to the next by the chain's name
const simBody = (o, b, t, dt, wind, dx, dy = 0, ground = 1480) => {
const B = o.B,
still = dt < 0.002,
r = n => Math.atan2(B[BI[n] * 6 + 3], B[BI[n] * 6]),
L1 = r("L1"),
R1 = r("R1"),
L2 = r("L2"),
R2 = r("R2"),
n = still ? 0 : Math.max(1, Math.ceil(dt / 0.009)),
h = n ? dt / n : 0;
for (const c of o.look.chains) {
let s = o.ch[c.n];
const m = c.on,
X = B[m] * c.p[0][0] + B[m + 1] * c.p[0][1] + B[m + 2],
Y = B[m + 3] * c.p[0][0] + B[m + 4] * c.p[0][1] + B[m + 5];
if (!s || s.a.length !== c.m)
s = o.ch[c.n] = {
a: new Float64Array(c.m),
w: new Float64Array(c.m),
T: new Float64Array(c.m),
x: [],
y: [],
vx: 0,
vy: 0,
on: false
};
// where its bones want each link: a pleat follows the thigh, then the shin; the rest hangs from its bone
const on = Math.atan2(B[m + 3], B[m]);
const lead = c.led ? cl(b.q.cs) : 0,
way = Math.PI + (b.q.ca - b.q.rot) * DEG,
K = c.K * (1 + 9 * lead),
C = c.C * (1 + 2 * lead);
let up = 0;
for (let i = 0; i < c.m; i++) {
let d;
if (c.legs === undefined) d = on * (0.3 + 0.7 * c.k);
else {
const th = lerp(L1, R1, c.legs),
sh = lerp(L2, R2, c.legs);
d = c.soft ? lerp(th, sh, sm01(0.2, 0.85, (i + 0.5) / c.m)) * (1 - (0.22 * i) / c.m) : i ? 0.35 * up + 0.65 * sh : th;
}
up = i ? up : d;
let T = c.rest[i] + d;
if (lead) T += lead * wrap(way - T);
if (!s.on || o.moved) s.a[i] = T + (s.on ? wrap(s.a[i] - s.T[i]) : 0);
else s.a[i] = T + wrap(s.a[i] - T);
s.T[i] = T;
}
if (!s.on) {
s.on = true;
s.vx = s.vy = 0;
} else if (n && !o.moved) {
const lim = v => Math.max(-3200, Math.min(3200, v)),
vx = lim((X - s.x0 + dx) / dt),
vy = lim((Y - s.y0 + dy) / dt),
ax = Math.max(-900, Math.min(900, vx - s.vx)),
ay = Math.max(-900, Math.min(900, vy - s.vy));
s.vx = vx;
s.vy = vy;
const air = (c.legs === undefined ? 7 : 5) * (1.15 - 0.6 * c.k),
fine = c.soft ? c.m / 3 : 1; // (a short link weighs less: it must not be thrown further for that)
for (let i = 0; i < c.m; i++) {
const nx = -Math.sin(s.a[i]),
ny = Math.cos(s.a[i]);
s.w[i] -= ((ax * nx + ay * ny) / (c.len[i] * fine)) * 0.42;
}
for (let j = 0; j < n; j++)
for (let i = 0; i < c.m; i++) {
const nx = -Math.sin(s.a[i]),
ny = Math.cos(s.a[i]),
ph = t * 2.9 - i * 0.9 - c.ph,
blow = wind * (1.1 - 0.8 * c.k) * (c.legs === undefined ? 1 : 0.35);
// what the link above does is handed down, a little later: the cloth waves
const want = s.T[i] + (i ? 0.7 * (s.a[i - 1] - s.T[i - 1]) : 0),
push = (-(vx * nx + vy * ny) * air) / (c.len[i] * fine) + blow * (4.2 * Math.sin(ph) + 2.4 * Math.sin(ph * 0.57 + 1.3) + 2);
s.w[i] += h * ((want - s.a[i]) * K - s.w[i] * C + push * (1 - lead));
s.a[i] += h * s.w[i];
const e = s.a[i] - s.T[i];
if (e > c.lim || e < -c.lim) {
s.a[i] = s.T[i] + (e > 0 ? c.lim : -c.lim);
s.w[i] *= 0.4;
}
}
}
s.x0 = X;
s.y0 = Y;
// the joints; on the ground, the cloth lies down
let x = X,
y = Y;
for (let i = 0; i < c.m; i++) {
s.x[i] = x;
s.y[i] = y;
let a = s.a[i];
const l = c.len[i],
lo = ground - 8;
// (a soft cloth comes down to the ground in a curve)
const room = lo - y,
fall = l * Math.sin(a),
land_ = c.soft && room > 0 ? room * (fall < 0.55 * room ? 9 : 1 - 0.45 * Math.exp(1.22 - fall / (0.45 * room))) : room;
if (c.nest === undefined && fall > land_) {
const v = Math.asin(cl(land_ / l, -1, 1)),
side = Math.cos(a) >= 0;
a = side ? v : Math.PI - v;
s.a[i] = s.T[i] + wrap(a - s.T[i]);
s.w[i] *= 0.6;
}
x += l * Math.cos(a);
y += l * Math.sin(a);
}
// what is too low for the ground is shared by all the rings; `sa` of the pose parts them instead
if (c.nest !== undefined) {
const z = c.m - 1,
up = Math.sin(s.a[z]),
wide = Math.max(0, b.q.sa),
low = up > 0.4 ? cl(s.y[z] + c.nest * up + 350 * Math.abs(Math.cos(s.a[z])) - ground, -wide * z, 340) : 0;
if (low > 0 || wide)
for (let i = 1; i <= z; i++) {
s.x[i] -= (low * i * Math.cos(s.a[i - 1])) / z;
s.y[i] -= (low * i * Math.sin(s.a[i - 1])) / z;
}
}
}
// (what is painted on her turns with the ground she covers)
if (o.look.swaps.ring1) o.turn = (o.turn || 0) + dx / 420;
o.moved = false;
o.on = true;
o.ground = ground;
};
// every point of the body where the bones and the cloth put it
const skinBody = o => {
const L = o.look,
B = o.B,
O = o.out,
V = L.car;
for (const r of L.lists[o.order].parts) {
const [a, z] = r.v,
hat = (r.c < 0 ? r.b : L.chains[r.c].on) === BI.HAT * 6;
// (bare: his hat is elsewhere, the hair it hid, `crown`, is seen instead)
if ((r.n === "blade" && !o.vis) || (r.g && o.pick[r.g] !== r.n) || (o.bare ? hat : r.n === "crown")) {
O.fill(0, 2 * a, 2 * z);
continue;
}
if (r.c < 0) {
const m = r.b,
m0 = B[m],
m1 = B[m + 1],
m2 = B[m + 2],
m3 = B[m + 3],
m4 = B[m + 4],
m5 = B[m + 5];
for (let v = a; v < z; v++) {
const x = V[4 * v + 2],
y = V[4 * v + 3];
O[2 * v] = m0 * x + m1 * y + m2;
O[2 * v + 1] = m3 * x + m4 * y + m5;
}
continue;
}
const c = L.chains[r.c],
s = o.ch[c.n];
for (let v = a; v < z; v++) {
const j = V[4 * v],
w = V[4 * v + 1],
x = V[4 * v + 2],
y = V[4 * v + 3],
d1 = s.a[j] - c.rest[j],
d0 = j ? s.a[j - 1] - c.rest[j - 1] : d1,
q = d0 + wrap(d1 - d0) * w,
C = Math.cos(q),
S = Math.sin(q);
O[2 * v] = s.x[j] + C * x - S * y;
const h = o.ground + 6 - (O[2 * v + 1] = s.y[j] + S * x + C * y);
if (c.soft && h < 46) O[2 * v + 1] = o.ground + 6 - 46 * Math.exp((h - 46) / 46);
}
}
};
// The final blow takes the head: its pieces, and the hair that hangs from it, leave the body as one and are put, stiff, where
// `cutAt` says (x, y in the room, a its turn since the cut, from the angle a0 it had). The body itself is left as it is
const headAt = o => {
const J = o.look.R.joints.neck,
h = BI.HEAD * 6,
B = o.B,
x = J[0] - 20,
y = J[1] - 90;
return [B[h] * x + B[h + 1] * y + B[h + 2], B[h + 3] * x + B[h + 4] * y + B[h + 5], Math.atan2(B[h + 3], B[h])];
};
const cutHead = (p, o) => {
const K = o.cutAt,
[cx, cy, an] = headAt(o),
z = p.c.size,
r = -K.a * p.f - (an - K.a0),
c = Math.cos(r),
s = Math.sin(r),
X = 555 - ((K.x - p.x) * p.f) / z,
Y = (K.y - p.y - F0) / z + F0,
h = BI.HEAD * 6,
L = o.look,
O = o.out;
for (const q of L.lists[o.order].parts) {
const b = q.c < 0 ? q.b : L.chains[q.c].on;
if (b !== h && b !== BI.HAT * 6) continue;
for (let v = q.v[0]; v < q.v[1]; v++) {
const x = O[2 * v],
y = O[2 * v + 1];
if (!x && !y) continue;
O[2 * v] = X + c * (x - cx) - s * (y - cy);
O[2 * v + 1] = Y + s * (x - cx) + c * (y - cy);
}
}
};
// Pixel art (a look whose `px` says how many units of the drawing one of its pixels is): he is first painted, as he is, in a small
// picture where one point is one of his pixels, laid on a grid that never moves in the room; then that picture is enlarged with
// hard edges. So all his pixels are the same size and straight, whatever his arms do. PXV: the view of the moment, and where to paint
const PXV = { view: [1, 0, 0, 0, 1, 0], fb: null, all: 0 },
PXN = 440;
let pxT = null,
lit = false; // what is drawn is added to the picture (an aura)
const pxQ = new Float32Array(16);
const drawPixels = (s, M_, al, tint, U) => {
const V = PXV.view,
D = V[0] * V[4] - V[1] * V[3],
I = [V[4] / D, -V[1] / D, (V[1] * V[5] - V[4] * V[2]) / D, -V[3] / D, V[0] / D, (V[3] * V[2] - V[0] * V[5]) / D],
M = mul(I, M_),
c = ap(M, 555, 820),
W = PXN * U,
x0 = Math.floor((c[0] - W / 2) / U) * U,
y0 = Math.floor((c[1] - W * 0.54) / U) * U;
if (!pxT) {
const t = gl.createTexture();
gl.bindTexture(gl.TEXTURE_2D, t);
gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, PXN, PXN, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
for (const [k, v] of [
[gl.TEXTURE_MIN_FILTER, gl.NEAREST],
[gl.TEXTURE_MAG_FILTER, gl.NEAREST],
[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],
[gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]
])
gl.texParameteri(gl.TEXTURE_2D, k, v);
const f = gl.createFramebuffer();
gl.bindFramebuffer(gl.FRAMEBUFFER, f);
gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
pxT = { t, f };
}
const C = CLIP,
k = 2 / W;
gl.bindFramebuffer(gl.FRAMEBUFFER, pxT.f);
gl.viewport(0, 0, PXN, PXN);
gl.clearColor(0, 0, 0, 0);
gl.clear(gl.COLOR_BUFFER_BIT);
gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
CLIP = [k, 0, -1 - x0 * k, 0, k, -1 - y0 * k];
drawPieces(s, M, 1, [0, 0, 0, 0]);
CLIP = C;
// never ask the card how it blends: it would stop everything until it answers
gl.blendFunc(gl.ONE, lit ? gl.ONE : gl.ONE_MINUS_SRC_ALPHA);
gl.bindFramebuffer(gl.FRAMEBUFFER, PXV.fb);
gl.viewport(0, 0, cv.width, cv.height);
pxQ.set([x0, y0, 0, 0, x0 + W, y0, 1, 0, x0, y0 + W, 0, 1, x0 + W, y0 + W, 1, 1]);
const m = mul(CLIP, V);
gl.useProgram(P2);
gl.enableVertexAttribArray(1);
gl.uniform3f(U2.m0, m[0], m[1], m[2]);
gl.uniform3f(U2.m1, m[3], m[4], m[5]);
gl.uniform4f(U2.tint, tint[0], tint[1], tint[2], tint[3]);
gl.uniform1f(U2.al, al);
gl.bindTexture(gl.TEXTURE_2D, pxT.t);
gl.bindBuffer(gl.ARRAY_BUFFER, s.vb);
gl.bufferData(gl.ARRAY_BUFFER, pxQ, gl.DYNAMIC_DRAW);
gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 16, 0);
gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 16, 8);
gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
gl.disableVertexAttribArray(1);
quads_();
};
// a body as it is now, or as it was a moment ago (his ghosts): {look, order, flip, pts}
// all: in Tick's own world the other one is made of pixels too
const drawBody = (s, M_, al, tint) =>
s.look.px || PXV.all ? drawPixels(s, M_, al, tint, s.look.px || PXV.all) : drawPieces(s, M_, al, tint);
const BODY_ = { p: P2, u: U2 };
const drawPieces = (s, M_, al, tint, G = BODY_, runs) => {
const L = s.look,
l = L.lists[s.order],
u = G.u;
gl.useProgram(G.p);
gl.enableVertexAttribArray(1);
gl.uniform4f(u.tint, tint[0], tint[1], tint[2], tint[3]);
gl.uniform1f(u.N, 0);
gl.uniform1i(u.T, 0);
gl.uniform1f(u.al, al);
gl.activeTexture(gl.TEXTURE0);
gl.bindTexture(gl.TEXTURE_2D, L.tex);
gl.bindBuffer(gl.ARRAY_BUFFER, s.vb);
gl.bufferData(gl.ARRAY_BUFFER, s.pts || s.out, gl.DYNAMIC_DRAW);
gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
gl.bindBuffer(gl.ARRAY_BUFFER, L.ub);
gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 0, 0);
gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, L.ib);
// runs: [where to, first point, how many], when it is not the whole of him once
for (const [M, from, n] of runs || [[mul(M_, s.flip), l.from, l.n]]) {
const m = mul(CLIP, M);
gl.uniform3f(u.m0, m[0], m[1], m[2]);
gl.uniform3f(u.m1, m[3], m[4], m[5]);
gl.drawElements(gl.TRIANGLES, n, gl.UNSIGNED_SHORT, from * 2);
}
gl.disableVertexAttribArray(1);
quads_();
};

// ── Poses and how they flow into each other ──
// A pose is a handful of numbers, the same for the four fighters, so a blow can be read and written by hand:
//   directions, in degrees: 0 towards the opponent, 90 up, -90 down, 180 backwards. They are told in the
//   room, not from the bone above: an arm said at 0 is level whatever the chest does.
//   x    how far the body went since the start of the move, y how high the hips are (0 standing, -200 squatting)
//   rot  the whole body turned (360: a roll forwards)     sq  squash (-) and stretch (+), a few hundredths
//   p l n  leans of the hips, the chest, the head (+ forwards)      tw  the shoulders turned (+1: the back one comes forwards)
//   Su Sf Sh  the front arm: direction of the upper arm, bend of the elbow (0 straight, 140 closed), turn of the hand.  Nu Nf Nh: the back arm
//   Nk   the back hand on the weapon (0 to 1), at Ng pixels from the front one      Na  the back hand on its anchor (the scabbard)
//   w    where the weapon points, wg how far it slides in the hand     Sk  the front hand on the hilt in its scabbard
//   Lx Ly Lr  the front foot: where it is on the ground from the start of the move, how high, its pitch (+ toes up).  Rx Ry Rr: the back foot
//   Lk   the leg told by its angles instead: Lh the direction of the thigh, Ln the bend of the knee.  Rk Rh Rn
//   Sz Nz Lz Rz  size of a hand or a foot, for the blows that come towards us
//   ca cr  the weight at the end of the chain: its direction and its distance from the back hand, cs how much it whirls by itself
//   flip  -1 to 1: the body turned round (0: seen from the front)      ht  the hat, the horns or the hair's tie, sa the scabbard (Varvara: how far her rings part)
// and what is chosen, not moved: f the face, S N the hands, v the side drawn, o the order of drawing, vis the blade out,
// prop what he holds and wind his key (Tick), or "s": her rings spin (Varvara).
const REST_ = {
x: 0,
y: 0,
rot: 0,
sq: 0,
p: 0,
l: 0,
n: 0,
ht: 0,
tw: 0,
Su: -78,
Sf: 24,
Sh: 0,
Sz: 1,
Sk: 0,
Nu: -98,
Nf: 24,
Nh: 0,
Nz: 1,
Nk: 0,
Ng: 0,
Na: 0,
w: -60,
wg: 0,
Lx: 80,
Ly: 0,
Lr: 0,
Lk: 0,
Lh: -90,
Ln: 0,
Lz: 1,
Rx: -80,
Ry: 0,
Rr: 0,
Rk: 0,
Rh: -90,
Rn: 0,
Rz: 1,
ca: -90,
cr: 240,
cs: 0,
sa: 0,
flip: 1
};
const PICK_ = { f: "calm", S: "", N: "", v: "front34", o: "", vis: 1, prop: "", wind: "" };
const PK = Object.keys(REST_),
PD = Object.keys(PICK_),
TURNS = ["rot", "Su", "Nu", "w", "Lh", "Rh", "ca"];
const FULL = { ...REST_, ...PICK_ };
// The parts of the body do not arrive together: the hips lead, then the chest, the arm, the hand, the weapon
// last (in images, for a blow whose `ov` is 1). That is what makes a whip of a blow and not a hinge.
const LEAD = { y: 1.6, p: 2.4, l: 1.7, tw: 1.9, Su: 0.9, Nu: 0.9, Sf: 0.35, Nf: 0.35, n: 0.6, Lh: 0.5, Rh: 0.5 };
// ── a move: keys [image, pose, how]. A pose names only what changes ──
// The curve goes through the keys without stopping, except where the movement turns back. how:
//   'x' arrives at full speed and stops dead (a blow that lands), 's' comes to rest, 'l' same speed all along
const curve = (K, cyc) => {
const n = K.length,
t = new Float64Array(n),
v = new Float64Array(n),
a = new Float64Array(n),
b = new Float64Array(n);
for (let i = 0; i < n; i++) {
t[i] = K[i][0];
v[i] = K[i][1];
}
for (let i = 0; i < n; i++) {
const h0 = i ? t[i] - t[i - 1] : 0,
h1 = i < n - 1 ? t[i + 1] - t[i] : 0,
d0 = i ? (v[i] - v[i - 1]) / h0 : 0,
d1 = i < n - 1 ? (v[i + 1] - v[i]) / h1 : 0,
e = K[i][2];
let m = d0 * d1 > 0 ? (3 * (h0 + h1)) / ((2 * h1 + h0) / d0 + (h1 + 2 * h0) / d1) : 0;
a[i] = b[i] = m;
if (e === "x") {
a[i] = 2.3 * d0;
b[i] = 0;
} else if (e === "s") a[i] = b[i] = 0;
else if (e === "l") {
a[i] = d0;
b[i] = d1;
}
// out of a key that goes on at the same speed
if (i < n - 1 && K[i + 1][2] === "l") b[i] = d1;
}
return { t, v, a, b, n };
};
const at_ = (c, s) => {
const { t, v, n } = c;
if (n === 1 || s <= t[0]) return v[0];
if (s >= t[n - 1]) return v[n - 1];
let i = n - 2;
while (t[i] > s) i--;
const h = t[i + 1] - t[i],
u = (s - t[i]) / h,
u2 = u * u,
u3 = u2 * u;
return (2 * u3 - 3 * u2 + 1) * v[i] + (u3 - 2 * u2 + u) * h * c.b[i] + (3 * u2 - 2 * u3) * v[i + 1] + (u3 - u2) * h * c.a[i + 1];
};
const compile = (base, keys, len, o) => {
const T = {},
D = {},
ov = (o && o.ov) || 0;
for (const p of PK) T[p] = [[0, base[p], ""]];
for (const p of PD) D[p] = [[0, base[p]]];
for (const [t, q, e] of keys)
for (const p in q) {
if (T[p]) {
const K = T[p],
l = K[K.length - 1];
if (t <= l[0]) {
l[1] = q[p];
l[2] = e || "";
} else K.push([t, q[p], e || ""]);
} else if (D[p]) {
const K = D[p];
if (t <= K[K.length - 1][0]) K[K.length - 1][1] = q[p];
else K.push([t, q[p]]);
}
}
const C = {};
for (const p of PK) C[p] = curve(T[p]);
return { C, D, len, ov };
};
const pick_ = (K, s) => {
let i = K.length - 1;
while (i && K[i][0] > s + 0.001) i--;
return K[i][1];
};
const evalAnim = (a, s, q) => {
if (a.cyc) {
s = s / a.len;
s -= Math.floor(s);
}
for (const p of PK) q[p] = at_(a.C[p], a.ov && LEAD[p] ? s + LEAD[p] * a.ov : s);
for (const p of PD) q[p] = pick_(a.D[p], s);
return q;
};
// a loop (a breath, a step...): keys at 0 to 1 of the turn, over len images
const cycle = (base, keys, len) => {
const T = {},
D = {};
for (const p of PK) T[p] = [];
for (const p of PD) D[p] = [[0, base[p]]];
for (const [t, q, e] of keys)
for (const p in q) {
if (T[p]) T[p].push([t, q[p], e || ""]);
else if (D[p]) {
if (t <= 0) D[p][0][1] = q[p];
else D[p].push([t, q[p]]);
}
}
const C = {};
for (const p of PK) {
const K = T[p];
C[p] = curve(K.length ? [...K.map(([t, v, e]) => [t - 1, v, e]), ...K, ...K.map(([t, v, e]) => [t + 1, v, e])] : [[0, base[p], ""]]);
}
return { C, D, len, cyc: 1, ov: 0 };
};
// from pose a (k 0) to pose b (k 1), by the short way round
const mixPose = (q, b, k) => {
for (const p of PK) {
let d = b[p] - q[p];
if (TURNS.indexOf(p) >= 0) d -= 360 * Math.round(d / 360);
q[p] += d * k;
}
if (k > 0.5) for (const p of PD) q[p] = b[p];
return q;
};
// ── the skeleton of a side of a fighter: from a pose to where each bone is ──
const BONES = [
"ROOT",
"HIPS",
"BELLY",
"CHEST",
"HEAD",
"HAT",
"S1",
"S2",
"SH",
"N1",
"N2",
"NH",
"L1",
"L2",
"LF",
"R1",
"R2",
"RF",
"SAYA",
"HILT",
"BLADE"
],
BI = Object.fromEntries(BONES.map((n, i) => [n, i]));
const DEG = Math.PI / 180,
wrap = a => a - TAU * Math.round(a / TAU),
turnOf = m => Math.atan2(m[3], m[0]);
const skel = R => {
const J = R.joints,
an = (a, b) => Math.atan2(b[1] - a[1], b[0] - a[0]),
ln = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
const limbs = { L: J.L, R: J.R, S: J.sword, N: J.near },
I = {};
for (const k in limbs) {
const [a, b, c] = limbs[k];
I[k] = { a, b, c, r1: an(a, b), r2: an(b, c), l1: ln(a, b), l2: ln(b, c) };
}
const H0 = [(J.L[0][0] + J.R[0][0]) / 2, (J.L[0][1] + J.R[0][1]) / 2],
GRIP = J.grip || J.sword[2],
A0 = J.angle || 0,
// hold: where a weapon points in the drawing of the fist, when its hilt is a piece of its own (in the scabbard: grip, angle)
HG = J.hold === undefined ? GRIP : J.sword[2],
HA = J.hold === undefined ? A0 : J.hold,
HN = J.holdN === undefined ? HA : J.holdN,
wide = J.wide || J.near[0][0] - J.sword[0][0]; // (one whose arms are set on balls says how far they go)
// the sole, from the ankle: how far the toes and the heel go, how low
const sole = {};
for (const k of ["L", "R"]) {
const r = (R.pieces[k + "F"] || Object.values(R.pieces).find(p => p.b === k + "F") || { rect: [J[k][2][0] - 110, 1420, 160, 60] }).rect,
c = J[k][2];
sole[k] = (J.sole && J.sole[k]) || [c[0] - r[0] - 14, r[0] + r[2] - c[0] - 14, 1480 - c[1]];
}
const turned = (P, at, th, s) =>
s && s !== 1
? mul(mul(mul(tr(P[0], P[1]), ro(th)), sc(s, s)), tr(-at[0], -at[1]))
: mul(mul(tr(P[0], P[1]), ro(th)), tr(-at[0], -at[1]));
// two bones from A to T: the directions of both. bend 1: a knee, -1: an elbow
const reach = (A, T, g, bend) => {
const dx = T[0] - A[0],
dy = T[1] - A[1],
D = Math.min((g.l1 + g.l2) * 0.9992, Math.max(Math.abs(g.l1 - g.l2) + 2, Math.hypot(dx, dy))),
a = Math.atan2(dy, dx),
c = Math.acos(cl((g.l1 * g.l1 + D * D - g.l2 * g.l2) / (2 * g.l1 * D), -1, 1)),
u = a + bend * c,
x = A[0] + Math.cos(u) * g.l1,
y = A[1] + Math.sin(u) * g.l1;
return [u, Math.atan2(A[1] + Math.sin(a) * D - y, A[0] + Math.cos(a) * D - x)];
};
const place = (b, k, n1, n2, A, u, lo) => {
const g = I[k],
K = [A[0] + Math.cos(u) * g.l1, A[1] + Math.sin(u) * g.l1],
E = [K[0] + Math.cos(lo) * g.l2, K[1] + Math.sin(lo) * g.l2];
b[n1] = turned(A, g.a, u - g.r1);
b[n2] = turned(K, g.b, lo - g.r2);
return E;
};
const look = { toe: {}, mid: { L: J.L[1], R: J.R[1], S: J.sword[1], N: J.near[1] } };
for (const k of ["L", "R"]) look.toe[k] = [J[k][2][0] - sole[k][0], J[k][2][1] + sole[k][2] * 0.5];
return (q, t, F) => {
const b = { q, look },
rot = -q.rot * DEG,
br = Math.sin(t * 1.7) * (F && F.breath === undefined ? 1 : (F && F.breath) || 0),
armed = F && F.weapon && q.vis > 0.5;
// the hips; then lower if a foot on the ground asks for it: he sinks into his lunges, his feet stay where they are
let Hx = H0[0],
Hy = H0[1] - q.y;
const tilt = rot - q.p * DEG,
hip = k => {
const a = J[k][0],
x = a[0] - H0[0],
y = a[1] - H0[1],
c = Math.cos(tilt),
s = Math.sin(tilt);
return [Hx + c * x - s * y, Hy + s * x + c * y];
};
const foot = k => {
const [toe, heel, low] = sole[k],
r = q[k + "r"] * DEG,
c = Math.cos(r),
s = Math.sin(r),
yt = -s * toe + c * low,
yh = s * heel + c * low,
d = Math.max(yt, yh, low * 0.4);
// it pivots on its toes or on its heel
const px = yt > yh ? toe - (c * toe + s * low) : -heel + (c * heel - s * low);
return [555 - q[k + "x"] - px * Math.min(1, Math.abs(r) * 4), 1480 - d - q[k + "y"]];
};
const T = { L: foot("L"), R: foot("R") };
let drop = 0,
stood = 0;
for (const k of ["L", "R"]) {
const g = I[k],
on = (1 - q[k + "k"]) * cl(1 - q[k + "y"] / 60);
stood = Math.max(stood, on);
if (on > 0) {
const A = hip(k),
r = (g.l1 + g.l2) * 0.998,
dx = T[k][0] - A[0],
m = Math.sqrt(Math.max(0, r * r - dx * dx));
drop = Math.max(drop, (T[k][1] - m - A[1]) * on);
}
}
Hy += drop;
b.drop = drop;
const S0 = q.sq ? mul(mul(tr(555, 1480), sc(1 - q.sq * 0.6, 1 + q.sq)), tr(-555, -1480)) : null;
b.ROOT = turned([Hx, Hy], H0, rot);
b.HIPS = turned([Hx, Hy], H0, tilt);
// the back bends in two places
b.BELLY = turned(ap(b.HIPS, ...J.waist), J.waist, rot - (q.p * 0.5 + q.l * 0.5) * DEG);
const Ch = ap(b.BELLY, ...J.chest);
b.CHEST = turned([Ch[0], Ch[1] - br * 2.2], J.chest, rot - (q.l + br * 0.35) * DEG);
b.HEAD = turned(ap(b.CHEST, ...J.neck), J.neck, rot - q.n * DEG);
const ht = J.hat || J.neck;
b.HAT = turned(ap(b.HEAD, ...ht), ht, rot - (q.n + q.ht) * DEG);
for (const k of ["L", "R"]) {
const g = I[k],
A = hip(k),
e = reach(A, T[k], g, (F && F.knees && F.knees[k]) || 1), // (his `knees`: which way each one bends)
f = q[k + "k"];
let u = e[0],
lo = e[1];
if (f > 0) {
const U = Math.PI + q[k + "h"] * DEG + rot,
W = U - q[k + "n"] * DEG;
u += wrap(U - u) * f;
lo += wrap(W - lo) * f;
}
const E = place(b, k, k + "1", k + "2", A, u, lo);
b[k + "F"] = turned(E, g.c, q[k + "r"] * DEG + rot * f, q[k + "z"]);
}
b.SAYA = J.saya ? turned(ap(b.HIPS, ...J.saya), J.saya, tilt - q.sa * DEG) : b.HIPS;
// the shoulders: turned with the chest, and drawn a little by an arm that reaches
const sh = (k, s) => {
const g = I[k],
a = g.a,
d = Math.PI + q[k + "u"] * DEG + rot,
P = ap(b.CHEST, a[0] + s * q.tw * wide * 0.42, a[1] + Math.abs(q.tw) * 6),
z = g.l1 * 0.085,
up = Math.max(0, Math.sin(q[k + "u"] * DEG)) * g.l1 * 0.05;
return [P[0] + (Math.cos(d) - Math.cos(g.r1)) * z, P[1] + (Math.sin(d) - Math.sin(g.r1)) * z - up];
};
// the front arm, its hand, what it holds
const g = I.S,
A = sh("S", 1),
tw = Math.PI + q.w * DEG + rot;
let u = Math.PI + q.Su * DEG + rot,
lo = u + q.Sf * DEG,
ho = 0;
if (q.Sk > 0 && J.saya) {
const h = ap(b.SAYA, g.c[0], g.c[1]),
e = reach(A, h, g, -1);
u += wrap(e[0] - u) * q.Sk;
lo += wrap(e[1] - lo) * q.Sk;
}
const E = place(b, "S", "S1", "S2", A, u, lo);
// a wrist only turns so far: past it, the hilt turns in the hand
const free = lo - g.r2 + q.Sh * DEG,
want = armed ? tw - HA : free,
rel = wrap(want - (lo - g.r2));
ho = armed ? lo - g.r2 + cl(rel, -1.15, 1.15) : want;
if (q.Sk > 0 && J.saya) ho += wrap(turnOf(b.SAYA) - ho) * q.Sk;
b.SH = turned(E, g.c, ho, q.Sz);
const G = ap(b.SH, ...HG);
let bl = armed ? tw : J.saya ? turnOf(b.SAYA) + A0 : turnOf(b.SH) + HA;
const g0 = armed ? G : J.saya ? ap(b.SAYA, ...GRIP) : G;
let slip = 0;
// a pole longer than he is tall never goes through the ground: it slides in his hand, then it is held flatter
if (armed && F.weapon.deep !== undefined && stood > 0) {
const { tip, butt, deep, slide } = F.weapon,
end = Math.sin(tw) > 0 ? tip[0] : butt,
low = G[1] + Math.sin(tw) * (end + q.wg) - 1480 - deep;
if (low > 0 && Math.sin(tw)) {
slip = cl(-low / Math.sin(tw), -slide, slide);
const left = G[1] + Math.sin(tw) * (end + q.wg + slip) - 1480 - deep;
if (left > 1) {
const s = cl((1480 + deep - G[1]) / Math.abs(end + q.wg + slip), 0, 1) * (end > 0 ? 1 : -1),
to = Math.cos(tw) < 0 ? Math.PI - Math.asin(s) : Math.asin(s);
bl += wrap(to - bl) * stood;
}
slip *= stood;
}
}
b.HILT = armed ? turned(G, GRIP, bl - A0) : J.saya ? b.SAYA : b.SH;
b.BLADE = b.blade = mul(mul(tr(g0[0], g0[1]), ro(bl)), tr(q.wg + slip, 0));
// the back arm: free, on the weapon (nearer the other hand if it cannot reach), or on its anchor
const gn = I.N,
B = sh("N", -1);
let un = Math.PI + q.Nu * DEG + rot,
ln_ = un + q.Nf * DEG,
hn = ln_ - gn.r2 + q.Nh * DEG;
const hold = (P, k, th) => {
const e = reach(B, P, gn, -1);
un += wrap(e[0] - un) * k;
ln_ += wrap(e[1] - ln_) * k;
hn += wrap(th - hn) * k;
};
if (q.Nk > 0 && armed) {
let P = ap(b.blade, q.Ng, 0);
const far = (gn.l1 + gn.l2) * 0.985;
for (let i = 1; i <= 8 && Math.hypot(P[0] - B[0], P[1] - B[1]) > far; i++) P = ap(b.blade, q.Ng * (1 - i / 9.5), 0);
const N = J.gripN || gn.c,
lo0 = Math.atan2(P[1] - B[1], P[0] - B[0]),
th = lo0 - gn.r2 + cl(wrap(tw - HN - (lo0 - gn.r2)), -1.3, 1.3),
v = ap(ro(th), N[0] - gn.c[0], N[1] - gn.c[1]);
hold([P[0] - v[0], P[1] - v[1]], q.Nk, th);
}
if (q.Na > 0) {
const C_ = J.anchor || gn.c;
hold(ap(b.SAYA, C_[0], C_[1]), q.Na, turnOf(b.SAYA));
}
const En = place(b, "N", "N1", "N2", B, un, ln_);
b.NH = turned(En, gn.c, hn, q.Nz);
b.hands = { S: ap(b.SH, ...HG), N: ap(b.NH, ...(J.gripN || gn.c)) };
// the weight of the chain, thrown by the back hand; or the end of a whip (F.whip), from the tip of what he holds
{
const a = Math.PI + q.ca * DEG + rot,
H = F && F.whip ? ap(b.blade, ...F.weapon.tip) : b.hands.N;
b.weight = [H[0] + Math.cos(a) * q.cr, Math.min(1452, H[1] + Math.sin(a) * q.cr)];
}
if (S0) for (const n of BONES) if (b[n]) b[n] = mul(S0, b[n]);
const a = Math.abs(q.flip);
b.FLIP = mul(mul(tr(555, 0), sc((q.flip < 0 ? -1 : 1) * (a < 0.5 ? 1 - 0.2 * a : 0.7 + 0.3 * a), 1)), tr(-555, 0));
return b;
};
};
// where a part of the body that strikes is: W the weapon's tip, S N the fists, L R the feet, C the chain's weight, Lk Rk the knees, Sf Nf the elbows,
// T the tines of Silverine's head (weapon.tines, in the drawing of the head)
// (tips: one for each thing he can hold)
const tipOf = (b, W) => (W.tips && W.tips[b.q.prop]) || W.tip,
nearOf = (b, W) => {
const t = W.tips && W.tips[b.q.prop];
return t ? [t[0] * 0.45, t[1] * 0.45] : W.near;
};
const strikeAt = (b, k, W) =>
k === "W"
? ap(b.blade, ...tipOf(b, W))
: k === "T"
? ap(b.HEAD, ...W.tines)
: k === "C"
? b.weight
: k === "S" || k === "N"
? b.hands[k]
: k === "L" || k === "R"
? ap(b[k + "F"], b.look.toe[k][0], b.look.toe[k][1])
: ap(b[k[0] + "2"], ...b.look.mid[k[0]]);

// ── The chain of the kusarigama: a rope of iron links between the sickle's butt, the back hand and the weight ──
// The pose says where the hands and the weight are (ca, cr in pose.js); what hangs between them is simulated
// in the room, so it swings, whips and goes slack by itself. Its links are pieces of the fighter's sheet.
const ROPE = { a: 12, b: 26, slack: 560, step: 27 };
const makeRope = () => ({ A: null, B: null, len: 0 });
const line3 = (n, p, q) => {
const x = new Float64Array(n * 2),
o = new Float64Array(n * 2);
for (let i = 0; i < n; i++) {
const u = i / (n - 1);
x[2 * i] = o[2 * i] = p[0] + (q[0] - p[0]) * u;
x[2 * i + 1] = o[2 * i + 1] = p[1] + (q[1] - p[1]) * u;
}
return { n, x, o };
};
// one part of it, held at both ends, `len` long
const hang = (r, p, q, len, dt, g, ground) => {
const { n, x, o } = r,
l = len / (n - 1),
k = Math.exp(-dt * 2.2),
h = Math.min(dt, 0.02);
if (Math.hypot(x[0] - p[0], x[1] - p[1]) > 900) return Object.assign(r, line3(n, p, q));
for (let i = 1; i < n - 1; i++) {
const vx = (x[2 * i] - o[2 * i]) * k,
vy = (x[2 * i + 1] - o[2 * i + 1]) * k;
o[2 * i] = x[2 * i];
o[2 * i + 1] = x[2 * i + 1];
x[2 * i] += vx;
x[2 * i + 1] += vy + g * h * h;
}
for (let it = 0; it < 14; it++) {
x[0] = p[0];
x[1] = p[1];
x[2 * n - 2] = q[0];
x[2 * n - 1] = q[1];
for (let i = 0; i < n - 1; i++) {
const a = 2 * i,
dx = x[a + 2] - x[a],
dy = x[a + 3] - x[a + 1],
d = Math.hypot(dx, dy) || 1,
e = (d - l) / d,
wa = i ? 0.5 : 0,
wb = i < n - 2 ? 0.5 : 0,
w = wa + wb || 1;
x[a] += (dx * e * wa) / w;
x[a + 1] += (dy * e * wa) / w;
x[a + 2] -= (dx * e * wb) / w;
x[a + 3] -= (dy * e * wb) / w;
}
for (let i = 1; i < n - 1; i++)
if (x[2 * i + 1] > ground - 6) {
x[2 * i + 1] = ground - 6;
o[2 * i] += (x[2 * i] - o[2 * i]) * 0.3;
}
}
x[0] = p[0];
x[1] = p[1];
x[2 * n - 2] = q[0];
x[2 * n - 1] = q[1];
};
// butt (none: a whip, which starts at the hand), hand, weight: points of the room; dt 0 while everything is stopped.
// rest: how long it is when nothing pulls on it (a whip hangs in curves)
const stepRope = (r, butt, hand, weight, dt, ground, rest = 0) => {
const d1 = butt ? Math.hypot(butt[0] - hand[0], butt[1] - hand[1]) : 0,
d2 = Math.hypot(weight[0] - hand[0], weight[1] - hand[1]);
if (!r.B) {
r.A = butt && line3(ROPE.a, butt, hand);
r.B = line3(ROPE.b, hand, weight);
r.len = d2;
for (let i = 0; butt && i < 30; i++) {
hang(r.A, butt, hand, Math.max(d1 * 1.02, ROPE.slack), 0.016, 5200, ground);
}
}
r.len = Math.max(d2 * 1.005 + 6, rest, r.len - dt * 3400);
r.w = weight;
if (dt <= 0) dt = 1e-4;
const n = Math.max(1, Math.ceil(dt / 0.009));
for (let i = 0; i < n; i++) {
if (butt) hang(r.A, butt, hand, Math.max(d1 * 1.02, ROPE.slack - r.len * 0.12), dt / n, 5200, ground);
hang(r.B, hand, weight, r.len, dt / n, 3600, ground);
}
};
// the links laid along it, then the weight, in one call
const drawRope = (r, o, M_, al, tint, s) => {
const L = o.look,
D = L.D.places;
if (!r.B || !D.link) return;
const v = [],
uv = [],
quad = (n, x, y, a, k) => {
const p = D[n],
c = Math.cos(a) * k,
s_ = Math.sin(a) * k,
[X, Y, W, H] = p.slice(4),
pt = [
[X, Y],
[X + W, Y],
[X, Y + H],
[X + W, Y],
[X + W, Y + H],
[X, Y + H]
],
W2 = L.D.size;
for (const [i, j] of pt) {
v.push(x + i * c - j * s_, y + i * s_ + j * c);
uv.push((p[0] + (i - X)) / W2[0], (p[1] + (j - Y)) / W2[1]);
}
};
let q = 0;
for (const R of [r.A, r.B]) {
if (!R) continue;
let left = 0;
for (let i = 0; i < R.n - 1; i++) {
const x = R.x[2 * i],
y = R.x[2 * i + 1],
dx = R.x[2 * i + 2] - x,
dy = R.x[2 * i + 3] - y,
d = Math.hypot(dx, dy) || 1,
a = Math.atan2(dy, dx);
let u = left;
for (; u < d; u += ROPE.step * s)
// a whip is thick in the hand and thin at its end
quad(q++ & 1 ? "linkSide" : "link", x + (dx * u) / d, y + (dy * u) / d, a, r.A ? s : s * (1.25 - (0.55 * i) / R.n));
left = u - d;
}
}
const B = r.B,
n = B.n;
quad("weight", r.w[0], r.w[1], Math.atan2(B.x[2 * n - 1] - B.x[2 * n - 5], B.x[2 * n - 2] - B.x[2 * n - 6]), s);
const m = mul(CLIP, M_);
r.vb = r.vb || gl.createBuffer();
r.ub = r.ub || gl.createBuffer();
gl.useProgram(P2);
gl.enableVertexAttribArray(1);
gl.uniform3f(U2.m0, m[0], m[1], m[2]);
gl.uniform3f(U2.m1, m[3], m[4], m[5]);
gl.uniform4f(U2.tint, tint[0], tint[1], tint[2], tint[3]);
gl.uniform1f(U2.N, 0);
gl.uniform1i(U2.T, 0);
gl.uniform1f(U2.al, al);
gl.activeTexture(gl.TEXTURE0);
gl.bindTexture(gl.TEXTURE_2D, L.tex);
gl.bindBuffer(gl.ARRAY_BUFFER, r.vb);
gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(v), gl.DYNAMIC_DRAW);
gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
gl.bindBuffer(gl.ARRAY_BUFFER, r.ub);
gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(uv), gl.DYNAMIC_DRAW);
gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 0, 0);
gl.drawArrays(gl.TRIANGLES, 0, v.length / 2);
gl.disableVertexAttribArray(1);
quads_();
};

// ── What every fighter does, from his own stance: steps, jumps, guards, blows taken, falls ──
// A fighter's file (ronin.js, tetsu.js, kage.js, goriki.js) gives his stance and writes over any of these
// with `po`. Poses: see pose.js. Times in images (60 a second).
// ── a blow ──
// keys: the wind-up, the strike (at st: it can touch from there, for ac images), the follow-through. The way
// back to the stance is added: one foot after the other, each lifted, never slid.
// o: st ac rc (images), dmg, hs bs (images the other one stays stunned, hit or guarding), hit: what strikes (see strikeAt), and the rules of engine.js
const last_ = (K, p, d) => {
let v = d;
for (const k of K) if (p in k[1]) v = k[1][p];
return v;
};
const home = (F, base, K, t0, len) => {
const X = last_(K, "x", 0),
out = [],
go = (k, a, z) => {
const at = last_(K, k + "x", base[k + "x"]),
to = base[k + "x"] + X,
ta = t0 + (len - t0) * a,
tz = t0 + (len - t0) * z,
y = last_(K, k + "y", 0);
if (Math.abs(at - to) > 14 || y > 1) {
out.push(
[ta, { [k + "x"]: at, [k + "y"]: y }],
[tz, { [k + "x"]: to, [k + "y"]: 0 }, "s"],
[(ta + tz) / 2, { [k + "y"]: Math.max(y, Math.min(70, 14 + Math.abs(at - to) * 0.12)) }]
);
}
};
const dl = Math.abs(last_(K, "Lx", base.Lx) - base.Lx - X),
dr = Math.abs(last_(K, "Rx", base.Rx) - base.Rx - X),
kl = last_(K, "Lk", 0) > 0.5 || last_(K, "Ly", 0) > 1,
first = kl || (dl > dr && !(last_(K, "Rk", 0) > 0.5)) ? ["L", "R"] : ["R", "L"];
go(first[0], 0.04, 0.58);
go(first[1], 0.42, 0.96);
const { Lx, Rx, Ly, Ry, x, ...rest } = base;
out.push([len, { ...rest, x: X }, "s"]);
return out;
};
const blow = (F, o, base = F.S) => {
const { st, ac, rc } = o,
len = st + ac + rc,
K = o.keys,
t0 = K[K.length - 1][0],
all = (o.air ? [...K, [len, { ...F.AIR, x: 0 }, "s"]] : [...K, ...home(F, base, K, t0, len)]).sort((a, b) => a[0] - b[0]);
return {
hit: F.weapon ? "W" : "S",
...o,
len,
anim: compile(o.air ? { ...base, ...F.AIR } : base, all, len, { ov: o.ov === undefined ? 1 : o.ov })
};
};
// the three strengths of a special move, and what every dive does: a breath in the air, then down
const three = (k, f) => ({ [k + "0"]: f(0), [k + "1"]: f(1), [k + "2"]: f(2) });
const DIVE = [
[
1,
p => {
p.vy = Math.min(p.vy * 0.1, -250);
p.vx *= 0.2;
}
],
[
9,
p => {
p.vy = 2700;
p.vx = p.f * 1750;
}
]
];
// waits for a blow to turn it back
const waits = (F, name, pose, o) => ({
name,
rank: 4,
st: 3,
ac: 0,
rc: 41,
len: 44,
noHit: 1,
counter: [2, 26],
...o,
anim: compile(
F.S,
[
[4, pose, "x"],
[27, pose],
[44, F.S, "s"]
],
44
)
});
// ── the postures ──
const postures = F => {
const S = F.S,
C = F.C,
c = (k, l, b = S, o) => compile(b, k, l, o),
A = F.AIR,
TUCK = F.TUCK,
back = { ...S, x: 0 };
// lying on his back, head away from the other: thrown there, then up again
const LIE = {
rot: -88,
y: F.lie || -560,
p: -4,
l: -3,
n: -8,
Lk: 1,
Lh: -78,
Ln: 22,
Lr: 60,
Rk: 1,
Rh: -96,
Rn: 8,
Rr: 66,
Su: -150,
Sf: 18,
Nu: -40,
Nf: 20,
Nk: 0,
Na: 0,
w: F.lieW === undefined ? -140 : F.lieW,
f: "closed",
S: F.weapon ? "" : "open",
N: "open",
cr: 300,
cs: 0,
ca: -170
};
const HURT = { f: "hurt", Nk: 0, Na: 0, cs: 0 };
return {
stand: cycle(
S,
[
[0, { y: S.y, l: S.l, n: S.n }],
[0.5, { y: S.y - 9, l: S.l + 1.6, n: S.n - 1 }]
],
150
),
crouch: cycle(
C,
[
[0, { y: C.y, l: C.l }],
[0.5, { y: C.y - 7, l: C.l + 1.2 }]
],
150
),
pre: c([[3.6, { y: Math.min(S.y, -60) - 150, l: S.l + 20, p: S.p + 12, n: -6, Lr: -10, Rr: -26, sq: -0.03, Nk: S.Nk }]], 4),
// jumps: the push, the knees drawn up at the top, the feet reaching for the ground
up: c(
[
[0, { Lk: 1, Rk: 1, Lh: -84, Ln: 12, Rh: -100, Rn: 10, Lr: -52, Rr: -62, y: 30, sq: 0.05, l: 2 }],
[5, { Lh: -70, Ln: 26, Rh: -108, Rn: 20, Lr: -50, Rr: -66, sq: 0.05, l: 0 }],
[17, { ...A, ...TUCK, sq: -0.02 }],
[30, { ...A, Lh: -34, Ln: 78, Rh: -72, Rn: 70 }],
[46, { ...A, ...F.DROP }]
],
60,
{ ...S, y: 0 }
),
drop: c(
[
[0, A],
[10, { ...A, ...F.DROP }]
],
40,
{ ...S, y: 0 }
),
flipF: c(
[
[0, { Lk: 1, Rk: 1, Lh: -80, Ln: 10, Rh: -104, Rn: 12, Lr: -52, Rr: -62, y: 30, sq: 0.05, l: 12 }],
[7, { Lh: -50, Ln: 50, Rh: -80, Rn: 46, rot: 18 }],
[13, { ...A, ...TUCK, ...F.BALL, rot: 62 }, "l"],
[34, { ...A, ...F.BALL, rot: 300 }, "l"],
[44, { ...A, ...F.DROP, rot: 356 }],
[50, { rot: 360 }]
],
60,
{ ...S, y: 0 }
),
flipB: c(
[
[0, { Lk: 1, Rk: 1, Lh: -62, Ln: 14, Rh: -96, Rn: 10, Lr: -40, Rr: -62, y: 30, sq: 0.06, l: -14 }],
[7, { Lh: -20, Ln: 40, Rh: -50, Rn: 50, rot: -20, n: -24 }],
[13, { ...A, ...TUCK, ...F.BALL, l: 6, rot: -66 }, "l"],
[34, { ...A, ...F.BALL, l: 6, rot: -300 }, "l"],
[44, { ...A, ...F.DROP, rot: -354 }],
[50, { rot: -360 }]
],
60,
{ ...S, y: 0 }
),
run: c([], 1),
skid: c(
[
[3, { y: S.y - 120, l: -20, p: -12, n: 4, Lx: S.Lx + 120, Lr: 18, Rx: S.Rx + 10, Rr: -20 }],
[10, { y: S.y - 110, l: -14, Lx: S.Lx + 110 }],
[12, { Ly: 0 }],
[15, { Ly: 26 }],
[18, back, "s"]
],
18
),
land: c(
[
[0, { y: S.y - 40, Lr: -20, Rr: -24 }],
[2.4, { y: S.y - 170, l: S.l + 18, p: S.p + 8, n: S.n - 6, Lr: 0, Rr: 0, Nk: S.Nk }],
[12, back, "s"]
],
12
),
heavy: c(
[
[0, { y: S.y - 60 }],
[2.4, { y: S.y - 250, l: S.l + 30, p: S.p + 14, n: -4, Lx: S.Lx + 50, Rx: S.Rx - 60, Su: S.Su - 24, Nu: S.Nu - 10 }],
[8, { y: S.y - 230 }],
[21, back, "s"]
],
21
),
// one long push of the back leg, low, then the feet close up
dash: c(
[
[2, { y: S.y - 110, l: 20, p: 10, Rr: -30 }],
[6, { y: S.y - 120, l: 34, p: 20, n: 8, Lx: S.Lx + 260, Ly: 46, Lr: 12, Rx: S.Rx - 190, Rr: -52, Su: S.Su - 26, Nu: S.Nu - 40 }],
[11, { y: S.y - 130, l: 28, Lx: S.Lx + 190, Ly: 0, Lr: 0, Rx: S.Rx - 120, Ry: 30, Rr: -40 }],
[15, { Ry: 46 }],
[19, back, "s"]
],
19
),
// a hop back, both feet off the ground, eyes on him
bdash: c(
[
[2, { y: S.y - 110, l: 12, p: 6 }],
[7, { y: S.y + 60, l: -14, p: -8, n: 8, Lx: S.Lx + 130, Ly: 120, Lr: -26, Rx: S.Rx - 90, Ry: 90, Rr: -20 }],
[12, { y: S.y - 60, Lx: S.Lx + 80, Ly: 26, Lr: -10, Rx: S.Rx - 60, Ry: 0, Rr: -6 }],
[15, { y: S.y - 160, l: 16, Ly: 0, Lr: 0, Rr: 0 }],
[23, back, "s"]
],
23
),
// the perfect dodge: the whole body bent back under the blow, then up again, ready
evade: c(
[
[1.6, { y: S.y - 90, l: -24, p: -14, x: -50 }],
[
6,
{
x: -190,
y: S.y - 210,
l: -62,
p: -40,
n: 30,
tw: -0.5,
Nk: 0,
Na: 0,
Su: -150,
Sf: 26,
Nu: -128,
Nf: 30,
w: F.weapon ? -172 : S.w,
Lx: S.Lx - 40,
Rx: S.Rx - 230,
Lr: 20,
Rr: -12
},
"x"
],
[14, { l: -58, y: S.y - 200, Lx: S.Lx - 40, Rx: S.Rx - 230 }],
[24, { ...S, x: -190, Lx: S.Lx - 190, Rx: S.Rx - 190 }, "s"]
],
24
),
guard: c([[3, F.GUARD, "x"]], 1),
cguard: c([[3, F.CGUARD, "x"]], 1, C),
block: c(
[
[0, F.GUARD],
[
2.4,
{
...F.GUARD,
y: (F.GUARD.y === undefined ? S.y : F.GUARD.y) - 26,
l: (F.GUARD.l || 0) - 13,
p: -6,
n: (F.GUARD.n || 0) + 8,
...F.JOLT
},
"x"
],
[16, F.GUARD]
],
16
),
cblock: c(
[
[0, F.CGUARD],
[2.4, { ...F.CGUARD, l: (F.CGUARD.l || 0) - 12, ...F.JOLT }, "x"],
[16, F.CGUARD]
],
16,
C
),
// the parry: he waits turned away, then beats the blow aside: high, low, or over the head
parry: c(
[
[2.4, F.PARRY, "x"],
[30, F.PARRY]
],
30
),
...Object.fromEntries(
F.BEAT.map((B, i) => [
"beat" + i,
c(
[
[0, { ...F.PARRY, f: "shout" }],
[1.5, { ...F.PARRY, ...B[0] }],
[4, B[1], "x"],
[13, { ...B[1], ...B[2] }],
[27, back, "s"]
],
27
)
])
),
recoil: c(
[
[
4,
{
...HURT,
y: S.y - 20,
l: -34,
p: -16,
n: -30,
tw: -0.5,
Su: 128,
Sf: 24,
Nu: 150,
Nf: 30,
w: 150,
Lx: S.Lx,
Lr: 22,
Rx: S.Rx - 130,
Rr: -14
},
"x"
],
[28, { l: -26, n: -20 }],
[36, { Rx: S.Rx - 130, Lr: 0, f: "hurt" }],
[40, { Ry: 24 }],
[45, back, "s"]
],
45
),
// the head goes first, the arms are left behind, then he gathers himself
hitH: c(
[
[
2.4,
{
...HURT,
y: S.y - 22,
l: -26,
p: -12,
n: -46,
tw: -0.45,
Su: -34,
Sf: 36,
Nu: -46,
Nf: 46,
Rx: S.Rx - 80,
Lr: 10,
w: F.weapon ? -30 : S.w
},
"x"
],
[6, { l: -20, n: -34 }],
[11, { l: -16, n: -22, f: "hurt" }],
[18, { Rx: S.Rx - 80, Lr: 0 }],
[22, { Ry: 20, f: "calm" }],
[27, back, "s"]
],
27
),
hitL: c(
[
[
2.4,
{
...HURT,
y: S.y - 90,
l: 44,
p: -14,
n: 34,
tw: 0.2,
Su: -120,
Sf: 70,
Nu: -104,
Nf: 84,
Rx: S.Rx - 60,
Rr: -12,
w: F.weapon ? -64 : S.w
},
"x"
],
[11, { l: 34, n: 22, f: "hurt" }],
[19, { Rx: S.Rx - 60 }],
[22, { Ry: 18, f: "calm" }],
[27, back, "s"]
],
27
),
hitC: c(
[
[2.4, { ...HURT, l: C.l - 34, n: -40, Su: -40, Sf: 50, Nu: -50, Nf: 50, w: F.weapon ? -20 : C.w }, "x"],
[10, { l: C.l - 24, f: "hurt" }],
[25, C, "s"]
],
25,
C
),
crumple: c(
[
[4, { ...HURT, y: S.y - 60, l: 32, n: 30, Su: -112, Sf: 80, Nu: -100, Nf: 96, w: -70 }, "x"],
[22, { y: S.y - 120, l: 20 }],
[40, { y: -430 * F.leg, l: 26, p: 8, n: 36, Rk: 0.9, Rh: -104, Rn: 92, Rr: -70, Lx: S.Lx + 60 }, "x"],
[46, { l: 36, n: 44, f: "closed" }]
],
60
),
stun: c(
[
[4, { ...HURT, y: S.y - 60, l: -22, n: -34, Su: -60, Sf: 30, Nu: -112, Nf: 30, w: -52, Rx: S.Rx - 70 }, "x"],
[24, { l: 14, n: 26, p: 4, Su: -84, Nu: -92 }],
[44, { l: -10, n: -16 }],
[64, { l: 12, n: 20 }],
[84, { l: -4, n: -6 }]
],
100
),
// thrown in the air, on the ground, up again
fly: c(
[
[0, { y: 0 }],
[
4,
{
...HURT,
rot: -34,
l: -20,
n: -40,
Lk: 1,
Rk: 1,
Lh: -24,
Ln: 28,
Rh: -62,
Rn: 44,
Lr: 10,
Rr: -34,
Su: 18,
Sf: 22,
Nu: 60,
Nf: 24,
w: 40
},
"x"
],
[18, { rot: -62, Lh: -14, Rh: -48, Su: 44, Nu: 88 }],
[40, { rot: -96, l: -6, n: -14, Lh: -50, Ln: 34, Rh: -84, Rn: 24, Su: 70, Nu: 104 }]
],
60,
{ ...S, y: 0, Lk: 1, Rk: 1 }
),
fall: c(
[
[0, { ...LIE, y: LIE.y + 60, Lh: -40, Rh: -70, Su: 40, Nu: 70, n: -20, f: "hurt" }],
[3, { ...LIE, l: 8, Lh: -52, Rh: -66, Su: -30, Nu: 10 }, "x"],
[9, { ...LIE, y: LIE.y + 66, Lh: -58, Rh: -80, Su: -110 }],
[15, LIE, "x"]
],
17,
{ ...S, ...LIE }
),
lie: cycle(
{ ...S, ...LIE },
[
[0, { l: LIE.l }],
[0.5, { l: LIE.l + 2 }]
],
110
),
rise: c(
[
[0, LIE],
[6, { rot: -52, y: LIE.y + 40, l: 30, n: 20, Lh: -30, Ln: 80, Rh: -70, Rn: 70, Su: -120, Nu: -150, f: "hurt" }],
[12, { rot: -8, y: -430 * F.leg, l: 34, Lk: 0, Rk: 0, Lx: 150, Rx: -150, Rr: -40, Su: -80 }],
[25, { ...S, rot: 0 }, "s"]
],
25,
{ ...S, ...LIE }
),
tech: c(
[
[0, LIE],
[6, { ...TUCK, ...F.BALL, rot: -190, y: -260 * F.leg }],
[13, { ...F.BALL, rot: -350, y: -240 * F.leg, Lk: 0.4, Rk: 0.4 }],
[15, { rot: -360, Lk: 0, Rk: 0 }],
[21, { ...back, rot: -360 }, "s"]
],
21,
{ ...S, ...LIE, ...F.BALL }
),
grab: c(
[
[4, { Lx: S.Lx + 90, x: 60, y: S.y - 40, l: 18, tw: 0.8, Nk: 0, Na: 0, Nu: -4, Nf: 14, N: "open", f: "shout", w: S.w }, "x"],
[12, { Nu: -2 }],
[18, { Lx: S.Lx + 90 }],
[23, { Ly: 20 }],
[29, { ...back, x: 60, Lx: S.Lx + 60, Rx: S.Rx + 60 }, "s"]
],
29
),
hurl: c(
[
[5, { y: S.y - 90, l: 26, tw: 0.9, Nk: 0, Na: 0, Nu: -20, Nf: 60, N: "fist", f: "shout" }],
[12, { y: S.y - 40, l: -8, tw: 0.3, Nu: 60, Nf: 40, flip: 1 }],
[16, { flip: 0, Nu: 110 }],
[20, { flip: -1, l: 34, Nu: 20, Nf: 20, y: S.y - 120 }],
[30, { l: 44, Nu: -40, Nf: 10, y: S.y - 150 }],
[38, { flip: -1, l: 20 }],
[42, { flip: 0 }],
[46, { flip: 1 }],
[52, back, "s"]
],
52
),
held: c([[3, { ...HURT, l: -10, n: -26, Su: -30, Sf: 80, Nu: -40, Nf: 90, w: -60, Lr: -30, Rr: -40, y: S.y + 10 }, "x"]], 1),
intro: c(
[
[30, {}],
[70, S, "s"]
],
78
),
win: c([[30, { y: -10, l: -4, n: -8, Su: -92, Sf: 12, Nu: -94, Nf: 14, Nk: 0, w: -70, Lx: 70, Rx: -70 }]], 1e6),
lose: c(
[
[14, { ...HURT, y: S.y - 80, l: 24, n: 30, Su: -104, Sf: 40, Nu: -104, Nf: 60, w: -80 }],
[42, { y: -430 * F.leg, l: 22, p: 6, n: 40, Rk: 0.95, Rh: -104, Rn: 96, Rr: -72, Lx: S.Lx + 50 }, "x"],
[64, { l: 34, n: 52, f: "closed" }]
],
1e6
),
...(F.po ? F.po(S, C, c, back) : {})
};
};
// ── the four of them: filled by their files ──
const CH = {};
// what a fighter's file gives: name kanji style line stars, size hp walk back jump, weapon, S (stance) C (crouch) AIR TUCK BALL DROP GUARD CGUARD PARRY BEAT JOLT,
// G (his steps), idle walk run (cycles), po, mv (his blows), scene (his super)
const gait = (S, o = {}) => {
const b = o.bob || 12,
l = o.sway || 1.6;
return cycle(
S,
[
[0, { y: S.y - b * 0.4, l: S.l + l, tw: S.tw + 0.14, ...(o.a || {}) }],
[0.12, { y: S.y - b }],
[0.3, { y: S.y + b * 0.5 }],
[0.5, { y: S.y - b * 0.4, l: S.l - l * 0.4, tw: S.tw - 0.1, ...(o.b || {}) }],
[0.62, { y: S.y - b }],
[0.8, { y: S.y + b * 0.5 }]
],
1
);
};
const sprint = (S, q, o = {}) => {
const b = o.bob || 34,
B = { ...S, ...q },
t = o.tw === undefined ? 0.3 : o.tw;
return cycle(
B,
[
[0, { y: B.y - b * 0.3, tw: t, ...(o.a || {}) }],
[0.13, { y: B.y - b, l: B.l + 2 }],
[0.36, { y: B.y + b * 0.7, l: B.l - 2 }],
[0.5, { y: B.y - b * 0.3, tw: -t, ...(o.b || {}) }],
[0.63, { y: B.y - b, l: B.l + 2 }],
[0.86, { y: B.y + b * 0.7, l: B.l - 2 }]
],
1
);
};
const buildFighter = id => {
const F = CH[id];
if (F.ready) return F;
F.ready = true;
F.id = id;
F.S = { ...FULL, ...F.S };
F.C = { ...F.S, ...F.C };
F.leg = F.leg || 1;
F.AIR = { Lk: 1, Rk: 1, y: 0, ...F.AIR };
F.BALL = F.BALL || {};
F.JOLT = F.JOLT || {};
F.c = postures(F);
F.po = F.c;
F.goF = F.goF || gait(F.S, F.gait);
F.goB = F.goB || F.goF;
F.goR = F.goR || sprint(F.S, F.RUN || {}, F.stride);
const M = F.blows(F.S, F.C);
F.mv = M;
for (const k in M) {
const m = M[k];
m.key = k;
m.ex = /^sp\d2$/.test(k);
m.rank = m.rank || (/^sp/.test(k) ? 4 : { L: 1, M: 2, K: 2, H: 3 }[k.slice(-1)]);
if (!m.noHit) measure(F, m);
}
if (F.forms) F.forms = [F, ...F.forms.map(o => formOf(F, o))];
return F;
};
// ── one whose body changes during the fight (varvara.js) ──
// `forms` in his file: what each later body is next to the first one: { k: its size, walk, power, haste (its blows go faster), ... }. Each is a
// sheet made on the first (what it does not say is found there), with his height, his width and the length of his blows at that size.
// p.c is the sheet of the moment (`become`, engine.js): the drawing, what he reaches, what reaches him, the scenes all read it there
const formOf = (F, o) => {
const G = Object.create(F),
k = o.k,
mv = {},
L = { ...F.last };
for (const n in F.mv) {
const m = (mv[n] = { ...F.mv[n] });
if (m.reach) m.reach *= k;
if (m.span) m.span = m.span.map(v => v * k);
}
for (const n of ["from", "to", "at", "back", "quake"]) if (L[n]) L[n] *= k;
return Object.assign(G, {
scale: k,
size: F.size * k,
tall: (F.tall || 1420) * k,
w: F.w * k,
hurt: (F.hurt || 150) * k,
walk: F.walk * (o.walk || 1),
back: F.back * (o.walk || 1),
power: (F.power || 1) * (o.power || 1),
haste: o.haste,
last: L,
mv
});
};
// how far a blow goes, measured on the pose: what touches is what is seen
const measure = (F, m) => {
const fk = (F.fk = F.fk || skel(RIGS[F.id].front34)),
q = {};
let far = 0,
own = 0, // the same without the ground he covers meanwhile
best_ = m.st, // the image where it reaches furthest: what the stop of a blow that lands must show
lo = 1e9,
hi = -1e9;
const n = m.ac * 2;
for (let i = 0; i <= n; i++) {
const s = m.st + i / 2;
evalAnim(m.anim, s, q);
const x = q.x;
q.Lx -= x;
q.Rx -= x;
q.x = 0;
const b = fk(q, 0, F);
for (const k of [].concat(m.hit)) {
const v = strikeAt(b, k, F.weapon);
if (555 + x - v[0] > far + 8 && s <= m.st + 2.5) best_ = s;
far = Math.max(far, 555 + x - v[0]);
own = Math.max(own, 555 - v[0]);
lo = Math.min(lo, 1480 - v[1]);
hi = Math.max(hi, 1480 - v[1]);
}
}
// (`exact`, for one who lives by the distance: his blade goes where it is seen, no further)
if (F.exact) far = own;
m.reach = Math.max(m.reach || 0, far * F.size + (m.hit === "W" ? 20 : 70));
m.span = [lo * F.size, hi * F.size];
m.at = best_;
};

// ── What stays: frost on a body, ice and plants standing on the ground ──
// STAND: things that stand in the room for a while, drawn over the fighters' feet: { x, t, life, draw(g, q, u) } (u: from 1 to 0 as it goes).
// under(view, u): what of it lies under their feet, drawn before them, with draw() of base.js.
// Extras are the small drawings of a fighter's sheet that are no part of his body (`x_<name>`, anime/pack.py).
const AMBER_ = "255,184,76"; // the light of the plant
let STAND = [];
const stand_ = o => {
STAND.push({ t: 0, life: 1, seed: rnd(0, 9), ...o });
if (STAND.length > 60) STAND[0].t = STAND[0].life; // too many: the oldest ends now
};
// an extra of his sheet at x, y (its middle), z times its size
const extra_ = (id, g, n, x, y, z, ro_ = 0, al = 1, f = 1) => {
const I = IMGS[id],
D = SHEETS[id] && SHEETS[id][SIDE0],
r = D && D.places["x_" + n];
if (!I || !r || al < 0.01) return false;
const k = I.width / D.size[0];
g.save();
g.translate(x, y);
g.rotate(ro_);
g.scale(z * f, z);
g.globalAlpha = al;
g.drawImage(I, r[0] * k, r[1] * k, r[2] * k, r[3] * k, -r[6] / 2, -r[7] / 2, r[6], r[7]);
g.restore();
return true;
};
// ── ice ──
// a crystal standing at x, y: h high, w wide, leaning by a; three faces and the ink line of the drawings
// (thin: how much of its faces is left, for one who must be seen inside it; its line stays)
const shard_ = (g, x, y, h, w, a = 0, al = 1, thin = 1) => {
if (h < 4 || al < 0.01) return;
g.save();
g.translate(x, y);
g.rotate(a);
g.globalAlpha = al * thin;
const P = [
[-w * 0.42, 0],
[-w * 0.55, -h * 0.4],
[-w * 0.08, -h],
[w * 0.5, -h * 0.34],
[w * 0.4, 0]
],
face_ = (c, L) => {
g.fillStyle = c;
g.beginPath();
L.forEach(p => g.lineTo(p[0], p[1]));
g.fill();
},
M = [w * 0.06, -h * 0.3];
face_("#8fd0f2", P);
face_("#e6f7ff", [P[0], P[1], P[2], M, [0, 0]]);
face_("#4f86c9", [P[2], P[3], P[4], [w * 0.16, 0], M]);
g.globalAlpha = al * Math.sqrt(thin);
face_("rgba(255,255,255,.95)", [
[-w * 0.34, -h * 0.34],
[-w * 0.1, -h * 0.86],
[-w * 0.2, -h * 0.36]
]);
g.globalAlpha = al;
g.strokeStyle = "#1a1138";
g.lineWidth = 7;
g.lineJoin = "round";
g.beginPath();
P.forEach(p => g.lineTo(p[0], p[1]));
g.closePath();
g.stroke();
g.restore();
};
// chips of ice thrown from a point
const chips_ = (x, y, n, v, o = {}) => {
for (let i = 0; i < n; i++) {
const a = rnd(0, TAU),
s = v * rnd(0.3, 1.2);
P_("leaf", x + rnd(-40, 40), y + rnd(-60, 60), rnd(0.35, 0.9), rnd(20, 58), 8, {
add: 0,
vx: Math.cos(a) * s,
vy: Math.sin(a) * s - (o.up || 400),
g: 3200,
ro: rnd(0, 6),
vr: rnd(-16, 16),
asp: rnd(0.5, 1),
fade: 5,
floor: 6,
rgb: ["232,248,255", "150,210,244", "92,150,214"][i % 3]
});
}
P_("glow", x, y, 0.3, 200, 460, { rgb: "130,205,255", al: 0.6 });
};
// a bush of crystals coming out of the ground at x, k times the usual; it stands a moment, then crumbles
const spikes_ = (x, k = 1, life = 0.7) => {
const L = [-0.52, 0.5, -0.24, 0.27, 0].map((a, i) => ({
a: a * rnd(0.8, 1.2),
h: (i === 4 ? 640 : i > 1 ? 470 : 300) * k * rnd(0.88, 1.1),
w: (i === 4 ? 170 : 130) * k,
dx: a * 190 * k
}));
stand_({
x,
life,
draw(g, q, u) {
const up = 1 - Math.pow(1 - cl(q.t / 0.07), 3),
al = cl(u * 5);
for (const s of L) shard_(g, q.x + s.dx, F0 + 26, s.h * up * (0.86 + 0.14 * al), s.w, s.a, al);
},
end: q => chips_(q.x, F0 - 160 * k, (9 * k) | 0, 900)
});
chips_(x, F0 - 120, (12 * k) | 0, 1700, { up: 900 });
smoke_(x, F0 - 20, (4 * k) | 0, 900, { flat: 1, rgb: [0.78, 0.9, 1], s: 100 });
SND.ice(k);
};
Object.assign(SND, {
ice(k = 1) {
noise(0.09, 5200, "highpass", 0.35 * k, 0, 1, 2);
tone(1900, 0.22, 0.1 * k, 0, 900);
tone(2700, 0.3, 0.06 * k, 0.03, 1500);
noise(0.25, 900, "bandpass", 0.25 * k, 0.02, 0.8, 1.6);
},
leaf(k = 1) {
for (let i = 0; i < 4; i++) noise(0.06, 1500 + i * 700, "bandpass", 0.2 * k, i * 0.035, 2, 1.5);
}
});
// ── frost ──
// Three blows of ice and he is ice himself for a moment. The marks are crystals growing on him; they melt when he is left alone.
// After it, the cold cannot take him again for a while: it opens one chance, never a loop.
const FROST_AT = [
["CHEST", 0.25, 0.2, -0.5],
["HIPS", 0.6, 0.4, 0.45],
["CHEST", 0.7, 0.7, 0.7]
];
// struck while he is ice: it breaks, and the harder the blow the more it costs him
const shatter = (p, o, m) => {
const k = m.rank > 2 || m.big ? 1 : m.rank > 1 ? 0.7 : 0.4;
o.iced = 0;
hurt(p, o, 40 * k, 1);
chips_(o.x, F0 + o.y - 760, (46 * k) | 0, 2600, { up: 700 });
shk = Math.max(shk, 20 * k);
hs = Math.max(hs, 12 * k);
SND.ice(1.6 * k);
ring(o.x, F0 + o.y - 760, 760, "190,232,255", 0.4);
say4(p, "Shattered", "good");
};
const chill = (p, o) => {
if (o.iced > 0 || o.warmT > 0) return;
o.frost = (o.frost || 0) + 1;
o.frostT = 5;
SND.ice(0.5 + 0.2 * o.frost);
if (o.frost < 3 || o.y < 0 || o.st !== "hit") {
o.frost = Math.min(o.frost, 2);
return;
}
o.frost = 0;
o.iced = 1.15;
o.ts = 0; // ice is enough: slowed as well, he would stand there for five seconds
o.warmT = 6;
setSt(o, "hit", "stun", 3);
o.stunT = 68;
o.push = 0;
hs = 14;
SND.ice(1.5);
kanji("凍", "#d9f2ff", 420);
say4(o, "Frozen", "bad");
chips_(o.x, F0 - 700, 18, 1300);
};
const stepMarks = d => {
// (a step may add or take away others)
for (const q of STAND.slice()) {
q.t += d;
if (q.step) q.step(q, d);
}
const over_ = STAND.filter(q => q.t > q.life);
if (over_.length) STAND = STAND.filter(q => q.t <= q.life);
for (const q of over_) if (q.end) q.end(q);
for (const p of [me, him]) {
if (p.warmT > 0) p.warmT -= d;
if (p.bound > 0) p.bound = p.st === "hit" ? p.bound - d : 0;
if (p.iced > 0) {
p.iced -= d * rate(p); // at his own pace, as the time he stays stunned
if (p.iced <= 0 || p.st !== "hit") {
p.iced = 0;
chips_(p.x, F0 + p.y - 700, 20, 1100);
}
}
if (p.frost > 0 && (p.frostT -= d) <= 0) {
p.frost--;
p.frostT = 2.5;
}
}
};
const drawMarks = g => {
for (const q of STAND) q.draw(g, q, 1 - q.t / q.life);
for (const p of [me, him])
if (p.b && p.on) {
const n = p.frost || 0,
R = p.body.look.R;
for (let i = 0; i < n; i++) {
const [b, u, v, a] = FROST_AT[i],
J = R.joints,
s = J.sword[0],
m = J.L[0],
at = at2(p, p.b, ap(p.b[b], s[0] + (m[0] - s[0]) * u, s[1] + (m[1] - s[1]) * v)),
k = 1 - 0.3 * cl(1 - p.frostT);
for (const [da, h] of [
[-0.5, 120],
[0.45, 130],
[0, 190]
])
shard_(g, at[0], at[1], h * k, 56, a + da);
}
if (p.iced > 0) {
const T = ((p.c.tall || 1420) / scaleOf(p)) * p.c.size,
al = 0.62 * cl(p.iced * 6),
z = p.iced < 0.35 ? rnd(-6, 6) : 0;
for (const [dx, h, w, a] of [
[-260, 0.62, 230, -0.2],
[250, 0.7, 240, 0.18],
[-90, 1.02, 300, -0.05],
[110, 0.94, 290, 0.07],
[0, 0.5, 330, 0]
])
shard_(g, p.x + dx * p.c.size + z, F0 + p.y + 24, T * h, w * p.c.size, a, al);
}
g.globalAlpha = 1;
}
};

// ── 浪 The rōnin: a katana held in both hands. Balanced: measured steps, clean cuts, a scabbard to come back to ──
// ── His cuts stay in the air ──
// A heavy cut leaves its line where it passed (three at most, 5 s). H kept down after it: he puts the blade away,
// and at the click they all open, one after the other. Whoever stands in one is cut; struck before the click, he loses them.
const CUT_LIFE = 5,
CUT_AT = { H: [860, 860, 0.62], fH: [900, 760, 1.05], cH: [620, 1080, -1.2], sp3: [900, 800, 0.08] };
const roninKit = {
leave(p, m) {
const c = CUT_AT[m.key] || CUT_AT[m.key.slice(0, 3)];
if (!c) return;
const K = (p.k.cuts = p.k.cuts || []);
// (a dash cut leaves it where he came from, not where he ends)
K.push({ x: cl((m.through ? p.fromX : p.x) + p.f * c[0], -ARENA, ARENA), y: F0 - c[1], an: c[2] * p.f, t: 0, id: m });
if (K.length > 3) K.shift();
did(p, "cut");
},
// where a cut runs along the ground, and how high at x
touches(q, o) {
const h = heights(o),
half = Math.abs(Math.cos(q.an)) * 560 + 90,
tall = Math.abs(Math.sin(q.an)) * 560 + 130;
return !!h && Math.abs(o.x - q.x) < half + (o.c.hurt || 150) && h[0] < F0 - q.y + tall && h[1] > F0 - q.y - tall;
},
step(p, o, d) {
const k = p.k,
m = p.mv;
if (
p.st === "move" &&
m &&
m.key !== k.last &&
p.s >= m.st + 2 &&
(m.key === "H" || m.key === "fH" || m.key === "cH" || /^sp3/.test(m.key))
) {
k.last = m.key;
roninKit.leave(p, m);
}
if (p.st !== "move" || p.s < 2) k.last = "";
for (const q of k.cuts || []) {
q.t += d;
// a petal (a drop of ink) slips off it now and then: the eye finds it again
if (Math.random() < d * 5) {
const u = rnd(-480, 480),
x = q.x + Math.cos(q.an) * u,
y = q.y + Math.sin(q.an) * u;
if (p.c.brush) drop_(x, y, rnd(-40, 40), 60, rnd(9, 16));
else petals_(x, y, 1, 160, { g: 260, s: 0.8 });
}
}
k.cuts = (k.cuts || []).filter(q => q.t < CUT_LIFE && !q.gone);
// H still down once the cut is over: the blade goes home
const held_ = p.c0 && p.c0.hold && p.c0.hold.H;
if (k.cuts.length && held_ && p.st === "move" && k.last && m.key !== "noto_" && p.s >= m.st + (m.ac || 0) + 5 && p.y === 0) {
startMove(p, p.c.mv.noto_);
did(p, "sheathe");
}
// they open one after the other (`wave`: those there were as the blade went home)
if (k.open > 0) {
k.open += d * 60;
k.wave.forEach((q, i) => {
if (k.open < 1 + i * 5 || q.gone) return;
q.gone = 1;
const last = i === k.wave.length - 1;
fxSlash(q.x, q.y, q.an, 1500, p.c.glow, 1.3);
line_(q.x, q.y, q.an, 1.5, "255,255,255", 0.3);
SND.steel(0.8 + i * 0.15);
shk = Math.max(shk, 9);
if (roninKit.touches(q, o)) {
const hit = {
dmg: 44,
hs: 26,
bs: 16,
rank: 3,
big: last ? 1 : 0,
push: 120,
launch: last && k.wave.length > 1 ? -1500 : 0,
hit: "W"
};
if (land(p, o, hit, { x: q.x - p.f, f: p.f })) did(p, "opened");
}
});
if (!k.wave.some(q => !q.gone)) k.open = 0;
}
},
// struck: the thread is lost
hurt(p) {
p.k.cuts = [];
p.k.open = 0;
},
draw(p, o, g, t) {
const K = p.k.cuts || [],
ink = p.c.brush,
s = p.mv && p.mv.key === "noto_" ? Math.min(1, p.s / 22) : 0;
for (const q of K) {
const u = Math.min(1, q.t * 8),
old = cl((CUT_LIFE - q.t) / 1.2),
L = 560 * u,
w = (ink ? 34 : 24) * (1 + s * 0.9);
g.save();
g.translate(q.x, q.y);
g.rotate(q.an);
// thin at both ends, a little alive; brighter and wider as the blade goes home
for (const [k, c, al] of ink
? [
[2.1, "240,232,216", 0.9],
[1.15, "16,16,34", 0.95],
[0.34, s ? "214,52,38" : "120,126,190", 0.5 + 0.5 * s]
]
: [
[3.6, p.c.glow, 0.22 + 0.3 * s],
[1.5, "255,120,190", 0.75],
[0.6, "255,255,255", 1]
]) {
g.fillStyle = `rgba(${c},${al * old})`;
g.beginPath();
g.moveTo(-L, 0);
g.quadraticCurveTo(0, -w * k * (1 + 0.15 * Math.sin(t * 9 + q.x)), L, 0);
g.quadraticCurveTo(0, w * k, -L, 0);
g.fill();
}
g.restore();
}
},
play(p, o, a, c) {
// with the other one in a cut, he keeps the key down
const K = p.k.cuts || [];
if (p.st === "move" && p.k.last && K.some(q => roninKit.touches(q, o)) && Math.random() < 0.25 + level * 0.3) p.k.want = 1;
if (p.st !== "move") p.k.want = 0;
if (p.k.want) c.hold = { H: true };
},
against(p, o, a, c) {
// he puts the blade away: out of the cuts, or a quick blow if he is near
if (!p.mv || p.mv.key !== "noto_" || !free(o)) return;
const q = (p.k.cuts || []).find(q => roninKit.touches(q, o));
if (!q || Math.random() > 0.02 + level * 0.05) return;
c.cmd = Math.abs(o.x - p.x) < o.c.mv.L.reach ? { id: "L", s: 0 } : { id: "bdash", s: 0 };
}
};
CH.ronin = {
name: "THE RŌNIN",
kanji: "浪",
style: "Balanced",
line: "A wave from afar, a rising cut against jumps, a blade that turns blows back.",
superName: "Senbonzakura",
// what only he can do, as the menu says it (L M H K S...: his keys; ~: a word between two); did: what he counts once he has done it
// (did(), engine.js), which ticks it in training. Without it, anything he counts does
own: {
name: "Cuts left in the air",
keys: ["~hold", "H"],
text: "His heavy cuts stay in the air. Keep the key down after one: the blade goes home, and they all open.",
did: "sheathe"
},
size: 1,
hp: 980,
power: 0.82, // the quickest and the longest: each cut bites less
walk: 700,
back: 560,
jump: 2380,
w: 560,
glow: "255,170,214",
core: "255,236,246",
stars: [3, 3, 3],
saya: 1,
kit: roninKit,
weapon: { tip: [668, -4], near: [250, 0] },
S: { y: -74, p: 5, l: 7, n: 1, tw: 0.12, Su: -72, Sf: 62, w: 44, Nk: 1, Ng: -92, Lx: 150, Rx: -165, Rr: -16 },
C: { y: -330, p: 14, l: 20, n: 4, Su: -58, Sf: 58, w: 30, Lx: 190, Rx: -150, Rr: -34 },
AIR: { l: 12, p: 4, Lh: -46, Ln: 62, Rh: -104, Rn: 54, Lr: -20, Rr: -44 },
TUCK: { Lh: -6, Ln: 104, Rh: -40, Rn: 112, l: 18 },
BALL: { Lh: 12, Ln: 124, Rh: -4, Rn: 126, l: 42, n: 34, Su: -60, Sf: 96, w: 70 },
DROP: { Lh: -68, Ln: 28, Rh: -98, Rn: 34, Lr: -30, Rr: -40, l: 6 },
GUARD: { y: -96, l: 2, p: 4, tw: 0.1, Su: -48, Sf: 88, w: 78, Lx: 140, Rx: -175, Rr: -14 },
CGUARD: { y: -330, l: 12, p: 12, Su: -38, Sf: 84, w: 74, Lx: 180, Rx: -160, Rr: -34 },
JOLT: { Su: -62, Sf: 104, w: 92 },
PARRY: { y: -90, l: -2, tw: -0.25, Su: -60, Sf: 96, w: 104, Lx: 140, Rx: -175, f: "calm" },
// each beat: how it starts, where the blades meet, how it ends
BEAT: [
[{ w: 116 }, { y: -104, l: 16, tw: 0.5, Su: -14, Sf: 28, w: 34, x: 46 }, { w: 26 }],
[{ Su: -84, w: -40 }, { y: -60, l: -2, tw: 0.2, Su: 54, Sf: 30, w: 58, x: 30 }, { w: 70 }],
[{ Su: 10, Sf: 80, w: 128 }, { y: -150, l: 26, tw: 0.4, Su: -58, Sf: 26, w: -44, x: 36 }, { w: -54 }]
],
G: { s: 150, up: 44, run: 240, runUp: 120 },
RUN: { y: -110, l: 36, p: 18, n: -6, Su: -146, Sf: 26, w: -172, Nk: 0, Nu: -70, Nf: 80 },
stride: { a: { Nu: -34, Nf: 70 }, b: { Nu: -128, Nf: 60 } },
last: { move: "sp31", from: 1250, to: 820, line: -0.22 },
ai: { far: ["sp1", "sp3", "sp1"] },
// the rush after a perfect dodge: what he strikes with, and with what he ends it
rush: { keys: ["L", "M", "cM", "M", "L", "H"], gap: 17, end: "cH" },
po(S, C, c, back) {
return {
stand: cycle(
S,
[
[0, { y: S.y, l: S.l, w: S.w, Su: S.Su }],
[0.46, { y: S.y - 9, l: S.l + 1.4, w: S.w - 3.5, Su: S.Su - 2 }],
[0.5, { n: S.n - 1 }]
],
170
),
// from the scabbard: the thumb, the pull, the flash, on guard
intro: c(
[
[26, {}],
[36, { l: 12, y: -50, Sk: 1, n: 6 }],
[42, { l: 15 }],
[50, { vis: 1, Sk: 0, Su: 16, Sf: 12, w: 18, l: 4, tw: -0.3, Na: 0.6 }, "x"],
[60, { w: 26, Su: 20 }],
[80, { ...S, Na: 0 }, "s"]
],
84,
{ ...S, y: -14, p: 0, l: 0, n: 4, tw: 0, vis: 0, Sk: 0, Nk: 0, Na: 1, Su: -96, Sf: 14, Lx: 96, Rx: -90, Rr: 0 }
),
// the blood shaken off, the blade slid home, slowly, then the click
noto: c(
[
[12, { y: -30, Nk: 0, Na: 1, Su: -30, Sf: 20, w: -20, l: 4, tw: 0 }],
[17, { w: -74, Su: -52, Sf: 14 }, "x"],
[28, { w: -70 }],
[46, { Su: -66, Sf: 86, w: 142, l: 8 }],
[52, {}],
[78, { Su: -104, Sf: 70, w: 140, l: 14, n: 10 }],
[79, { vis: 0, Sk: 1 }],
[86, { l: 15 }],
[89, { l: 12 }],
[120, { l: 2, y: -14, n: 4, Sk: 0, Su: -98, Sf: 14, p: 0 }]
],
1e6
),
win: c(
[
[24, { y: -30, Nk: 0, Su: -28, Sf: 16, w: 20, l: 0 }],
[60, { y: -14, Su: -86, Sf: 12, w: -58, l: -2, n: 6, Lx: 90, Rx: -80, Rr: 0, Nu: -96, Nf: 20 }]
],
1e6
)
};
},
scenes: {
// Shōryūzan, stronger: three cuts climbing before the moon, then the ground
dragon: {
len: 150,
steps: () =>
steps_(
[
0,
(p, v, k) => {
k(40);
stage_("moon", "255,170,214");
act(v, "fly", 2);
act(p, "sp22", 2);
jumpTo(p, 6);
v.y = -120;
look_(v, () => -v.y + 620, 2300, 9);
SND.wind();
slow_(0.25, 0.5);
}
],
[
17,
(p, v, k) => {
act(p, "jM", 2);
jumpTo(p, 4);
}
],
[
22,
(p, v, k) => {
k(22);
const y = F0 + v.y - 600;
bang(p, v.x, y, 1.1, {});
fxSlash(v.x, y, -0.7 * p.f, 1300, p.c.glow);
act(v, "fly", 1);
hs = 5;
}
],
[
34,
(p, v) => {
act(p, "sp22", 2);
jumpTo(p, 3);
p.gT = 0.3;
}
],
[
41,
(p, v, k) => {
k(22);
bang(p, v.x, F0 + v.y - 600, 1.2, { up: 1 });
fxSlash(v.x, F0 + v.y - 600, 1.1 * p.f, 1500, p.c.glow);
hs = 5;
}
],
[
58,
(p, v) => {
act(p, "jH", 2);
slow_(0.42, 0.3);
look_(v, () => -v.y + 700, 1700, 9, 0.07 * p.f);
p.gT = 0.8;
}
],
[
69,
(p, v, k) => {
k(34);
const y = F0 + v.y - 560;
bang(p, v.x, y, 1.3, {});
fxSlash(v.x, y, -1.35 * p.f, 2600, p.c.glow, 1.6);
crash_(p, v.x, y, 0.7, { hs: 15 });
petals_(v.x, y, 50, 2600, { l: 1.6 });
v.vy = 6200;
v.y = Math.min(v.y, -4);
look_(v, () => Math.max(760, -v.y + 500), 2500, 14);
SND.boom(0.6);
}
],
[
79,
(p, v) => {
quake(p, (v.x - p.x) * p.f, 42);
petals_(v.x, F0 - 60, 40, 2400, { an: -Math.PI / 2, sp: 1.2, l: 1.4 });
ring(v.x, F0, 1100, p.c.glow, 0.6, 0.2);
p.drop = 1;
}
],
[
96,
p => {
act(p, "heavy", 2);
p.y = 0;
SND.step();
}
],
[112, () => {}]
),
each: (p, v, t, f) => {
const up = t < 17 ? -900 * sm01(0, 17, t) : t < 58 ? -900 - 900 * sm01(17, 58, t) : -1800 - 160 * sm01(58, 69, t);
if (t <= 69) {
v.y = up - 120;
v.x += p.f * 4 * f;
p.y = Math.min(0, up + 60 + (t > 58 ? -620 * sm01(58, 64, t) + 260 * sm01(66, 69, t) : 0));
p.x = glide_(p.x, v.x - p.f * (t > 58 ? 300 : 430), 0.2, f);
} else if (t < 96) p.y = Math.min(0, p.y + (p.y < -900 ? 52 : 88) * f);
// petals drawn up in a spiral around them
if (t < 58)
for (let i = 0; i < 3; i++) {
const a = t * 0.42 + i * 2.1,
h = rnd(0, 1100);
P_("petal", p.x + Math.cos(a + h * 0.006) * (260 + h * 0.2), F0 + p.y + 200 - h, 0.7, 30, 14, {
vy: -1700,
vx: -Math.sin(a + h * 0.006) * 900,
vr: 9,
ro: a,
add: 0,
back: Math.sin(a + h * 0.006) < 0,
drag: 0.6
});
}
}
},
// Hayate, stronger: he is already behind him. The blade goes home, and only then the cuts open
hayate: {
len: 172,
beats: [92],
k: 1.5,
steps: () =>
steps_(
[
0,
(p, v) => {
act(v, "stun", 2);
v.ts = 9;
v.tk = 0.12;
stage_("void");
look_("mid", 760, 1900, 12);
SND.wind();
hs = 0;
p.x = v.x + p.f * 820;
act(p, "sp32", 2);
jumpTo(p, 21);
p.gT = 0.4;
}
],
...[8, 13, 18, 24, 31].map((t, i) => [
t,
(p, v) => {
const y = F0 - 820 + [60, -190, 210, -60, 120][i];
const an = [-0.5, 0.62, -0.15, 1.05, -1.1][i] * p.f;
line_(v.x, y, an, 1.7, "255,255,255", 1.9 - t / 60);
P_("leaf", v.x, y, (92 - t) / 60, 760, 900, { ro: an, rgb: p.c.glow, al: 0.5, e: 0.1 });
sparks_(v.x, y, 7, 2200, p.c.glow);
SND.steel(0.5);
}
]),
[
34,
p => {
act(p, "noto", 8);
jumpTo(p, 34);
look_(p, 800, 1150, 5);
}
],
[
74,
(p, v) => {
look_("mid", 780, 1750, 8);
}
],
[
92,
(p, v, k) => {
SND.steel(1.4);
SND.bell();
SND.boom(0.7);
v.ts = 0;
act(v, "hitH", 1);
v.y = -4;
v.vy = -1700;
v.vx = -p.f * 260;
k(78);
for (let i = 0; i < 6; i++)
line_(v.x + rnd(-60, 60), F0 - 820 + rnd(-300, 300), rnd(-1.4, 1.4), 2.2, i % 2 ? "255,255,255" : "255,140,190", 0.42);
crash_(p, v.x, F0 - 820, 1, { n: 7 });
for (let i = 0; i < 5; i++) fxSlash(v.x, F0 - 820, rnd(-1.4, 1.4), 1900, p.c.glow, 1.5);
petals_(v.x, F0 - 820, 120, 4200, { l: 2, s: 1.2 });
stage_("burst", "255,150,196");
}
],
[
96,
(p, v) => {
act(v, "fly", 2);
look_("mid", 900, 2300, 8);
}
],
[
128,
() => {
stage_("void", "", 0);
}
]
),
each(p, v, t) {
if (t > 34 && t < 92 && p.s > 88) p.s = 88;
}
},
// Kaeshi: the blow turned back, blade against blade, then one step and one cut
kaeshi: {
len: 104,
beats: [44],
k: 1.4,
steps: () =>
steps_(
[
0,
(p, v) => {
stage_("speed", "170,200,255");
act(p, "beat1", 1);
act(v, "recoil", 2);
v.f = -p.f;
const x = (p.x + v.x) / 2;
p.x = v.x - p.f * 760;
clash(p.x + p.f * 420, F0 - 1000, 1.8);
SND.steel(1.4);
slow_(0.3, 0.35);
look_("mid", 850, 1500, 12, 0.05 * p.f);
}
],
[
16,
p => {
look_(p, 900, 1050, 8, -0.04 * p.f);
}
],
[
28,
(p, v) => {
act(p, "M", 3);
jumpTo(p, 1);
look_("mid", 760, 1800, 14);
}
],
...cut_(44, "H", {
dmg: 0,
lead: 9,
hs: 14,
shk: 26,
v: "fly",
big: 1,
fx: (p, v, x, y) => {
v.y = -4;
v.vy = -1500;
v.vx = p.f * 980;
fxSlash(x, y, 0.05 * p.f, 2400, "170,200,255", 1.6);
crash_(p, x, y, 0.6, { rgb: "170,200,255", glow: "170,200,255" });
}
}).map((e, i) =>
i
? [
44,
(p, v, k) => {
e[1](p, v, k);
k(scene_.o.dmg * 0.85);
}
]
: e
),
[
60,
() => {
stage_("speed", "170,200,255", 0);
}
],
[72, () => {}]
)
},
// Senbonzakura: a thousand petals, each one an edge
super: {
len: 262,
beats: [196],
k: 3,
steps: () => {
const T = [14, 26, 37, 47, 56, 64, 71, 77, 83, 88, 93, 98, 103];
return steps_(
[
0,
(p, v) => {
stage_("void");
act(v, "hitH", 2);
v.ts = 9;
v.tk = 0.25;
look_("mid", 780, 1700, 14);
p.gT = 2;
SND.wind();
}
],
...T.map((t, i) =>
cut_(t, ["M", "cM", "H", "L", "M", "cH", "H", "L", "M", "L", "cM", "M", "H"][i], {
dmg: i < 12 ? 11 : 22,
side: i % 2 ? -1 : 1,
lead: 5,
hs: i < 6 ? 4 : 2,
shk: 9,
d: i % 3 === 2 ? 430 : 560,
v: i % 2 ? "hitH" : "hitL",
fx: (p, v, x, y) => {
fxSlash(x, y, rnd(-1.3, 1.3), 1500, p.c.glow);
petals_(v.x, F0 - 760, 7, 2600);
if (i === 12) impact(5, p.c.glow);
if (i === 5) stage_("burst", "255,150,196");
if (i % 3 === 0) look_("mid", 780, 1750 - i * 32, 20, (i % 2 ? 1 : -1) * 0.05);
}
})
),
[
112,
(p, v) => {
p.f = scene_.f0;
p.x = v.x + p.f * 900;
p.f = -p.f;
p.f = scene_.f0;
stage_("moon", "255,170,214");
v.tk = 0.06;
act(v, "stun", 4);
act(p, "noto", 2);
jumpTo(p, 18);
look_(p, 820, 1250, 40);
SND.wind();
dimT = 0;
}
],
[150, () => look_("mid", 860, 2100, 3)],
...[120, 130, 141, 153, 166, 180].map(t => [
t,
(p, v) => {
spk(v.x + rnd(-500, 500), F0 - rnd(500, 1500), 16, 700, "petal", -60, 60);
}
]),
[
196,
(p, v, k) => {
SND.steel(1.6);
SND.gong();
SND.boom(1);
v.ts = 0;
k(96);
kanji("散", "#ff9cc8", 900);
stage_("burst", "255,150,196");
for (let i = 0; i < 12; i++)
line_(v.x + rnd(-90, 90), F0 - 820 + rnd(-420, 420), i * 0.26 - 1.5, 2.8, i % 3 ? "255,150,196" : "255,255,255", 0.55);
crash_(p, v.x, F0 - 820, 1.5, { n: 10, hs: 24 });
for (let i = 0; i < 8; i++)
fxSlash(v.x + rnd(-80, 80), F0 - 820 + rnd(-200, 200), i * 0.39 - 1.4, 2600, i % 3 ? p.c.glow : "255,255,255", 1.8);
petals_(v.x, F0 - 820, 220, 5200, { l: 2.6, s: 1.3, drag: 1.6 });
act(v, "fly", 1);
v.y = -4;
v.vy = -2100;
v.vx = -p.f * 200;
look_("mid", 1100, 2900, 14);
}
],
[
222,
() => {
stage_("moon", "255,170,214", 0);
}
],
[232, () => {}]
);
},
each(p, v, t) {
if (t > 112 && t < 196) {
if (p.s > 88) p.s = 88;
for (let i = 0; i < 2; i++) petals_(v.x + rnd(-1500, 1500), F0 - rnd(100, 1900), 1, 300, { l: 1.4, g: 60 });
}
}
}
},
blows(S, C) {
const F = this,
B = o => blow(F, o),
D = o => blow(F, o, C),
J = o => blow(F, { air: 1, ...o });
const HIGH = { l: -12, p: -2, tw: -0.45, Su: 74, Sf: 72, w: 142, y: -60 },
LOW = { l: 32, p: 12, tw: 0.55, Su: -54, Sf: 22, w: -52, y: -150 };
return {
// a flick of the wrists, the point first
L: B({
hi: 1,
st: 5,
ac: 3,
rc: 10,
dmg: 34,
hs: 15,
bs: 11,
keys: [
[3, { l: 0, tw: -0.15, Su: -44, Sf: 96, w: 88, x: 10 }],
[5.6, { x: 70, l: 16, p: 8, tw: 0.35, Su: -20, Sf: 22, w: 4, Lx: S.Lx + 66, Rr: -30, y: -96 }, "x"],
[9, { w: -4, Su: -24 }]
]
}),
// from high, a step, down to the knee
M: B({
st: 8,
ac: 3,
rc: 16,
dmg: 62,
hs: 20,
bs: 14,
keys: [
[5, { ...HIGH, x: -14, Lx: S.Lx + 30, Ly: 44 }],
[6.6, { w: 150, l: -15 }],
[9.4, { x: 120, Lx: S.Lx + 150, Ly: 0, l: 20, p: 9, tw: 0.4, Su: -10, Sf: 12, w: -6, y: -120, Rr: -38, f: "shout" }],
[12, { ...LOW, x: 132 }],
[16, { w: -58, l: 34 }]
]
}),
// one hand, the whole body behind it: from behind his back, a half turn of steel
H: B({
st: 14,
ac: 4,
rc: 22,
dmg: 104,
hs: 25,
bs: 17,
push: 900,
big: 1,
keys: [
[8, { x: -40, y: -130, l: -6, p: -6, tw: -0.95, Su: -150, Sf: 30, w: 190, Nk: 0, Nu: -40, Nf: 70, Lx: S.Lx - 20 }],
[11.6, { l: -10, w: 198, tw: -1 }],
[13, { Lx: S.Lx + 90, Ly: 60 }],
[
15.6,
{ x: 230, Lx: S.Lx + 300, Ly: 0, y: -170, l: 24, p: 14, tw: 0.75, Su: 12, Sf: 4, w: 14, Nu: -150, Nf: 30, Rr: -52, f: "shout" }
],
[19, { x: 262, l: 36, tw: 1, Su: -46, Sf: 8, w: -62 }],
[26, { w: -74, l: 38, x: 266 }]
]
}),
K: B({
kick: 1,
hit: "R",
st: 7,
ac: 4,
rc: 15,
dmg: 52,
hs: 19,
bs: 13,
push: 900,
keys: [
[5, { x: 20, y: -40, l: 2, p: -4, tw: -0.2, Rk: 1, Rh: 6, Rn: 118, Rr: 20, Su: -60, Sf: 96, w: 100, Lx: S.Lx + 10 }],
[8, { x: 70, y: -20, l: -20, p: -22, n: 2, tw: 0.4, Rh: 14, Rn: 4, Rr: 84, Rz: 1.06, f: "shout" }, "x"],
[11.5, { l: -18 }],
[15, { Rh: -8, Rn: 96, Rr: 30, l: 4, p: 0 }]
]
}),
cL: D({
low: 1,
st: 5,
ac: 3,
rc: 10,
dmg: 30,
hs: 14,
bs: 10,
keys: [
[3, { Su: -50, Sf: 104, w: 20, l: 12 }],
[5.6, { x: 46, l: 34, tw: 0.4, Su: -34, Sf: 12, w: -14, Lx: C.Lx + 40 }, "x"],
[9, { l: 32 }]
]
}),
cM: D({
low: 1,
st: 8,
ac: 4,
rc: 16,
dmg: 56,
hs: 20,
bs: 13,
keys: [
[5.4, { l: 4, tw: -0.7, Su: -130, Sf: 44, w: 196, Nk: 0, Nu: -50, Nf: 60 }],
[9.6, { x: 90, l: 38, tw: 0.6, Su: -40, Sf: 6, w: -22, Lx: C.Lx + 80, Nu: -140, f: "shout" }],
[12, { l: 42, tw: 0.9, Su: -62, w: -40 }],
[16, { w: -46 }]
]
}),
// from under, both hands, up through the moon
cH: D({
up: 1,
st: 9,
ac: 5,
rc: 26,
dmg: 92,
hs: 26,
bs: 16,
launch: -2150,
big: 1,
keys: [
[6, { y: -380, l: 36, tw: -0.5, Su: -120, Sf: 34, w: -160, Lx: C.Lx + 20 }],
[7.6, { w: -164 }],
[11, { x: 80, y: -70, l: -2, p: -6, tw: 0.4, Su: 24, Sf: 12, w: 34, Lx: C.Lx + 40, Rr: -50, f: "shout" }],
[14.5, { x: 96, y: 10, l: -20, p: -12, n: -16, Su: 82, Sf: 10, w: 104, Rr: -62 }],
[21, { w: 114, y: -10 }]
]
}),
cK: D({
kick: 1,
hit: "R",
low: 1,
kd: 1,
st: 8,
ac: 4,
rc: 21,
dmg: 54,
hs: 20,
bs: 12,
keys: [
[5, { y: -400, l: 26, p: 10, Rk: 1, Rh: -70, Rn: 110, Rr: -10, Su: -70, w: 70 }],
[9, { x: 60, y: -420, l: -8, p: -22, tw: 0.5, Rh: -22, Rn: 2, Rr: 62, Rz: 1.06, Su: -50, f: "shout" }, "x"],
[13, { Rh: -20 }],
[18, { Rh: -60, Rn: 90, Rr: 0 }]
]
}),
// over his guard: a leap of the shoulders, everything comes down
fH: B({
over: 1,
st: 21,
ac: 4,
rc: 20,
dmg: 88,
hs: 24,
bs: 15,
big: 1,
keys: [
[10, { y: -20, l: -20, p: -10, n: 4, tw: -0.4, Su: 96, Sf: 66, w: 168, x: 30, Rr: -40 }],
[17, { y: -8, l: -24, w: 176, x: 50 }],
[19.4, { Lx: S.Lx + 160, Ly: 70, x: 110 }],
[22, { x: 190, Lx: S.Lx + 230, Ly: 0, y: -150, l: 28, p: 14, tw: 0.4, Su: 0, Sf: 8, w: 0, Rr: -50, f: "shout" }],
[24.5, { x: 206, y: -240, l: 46, Su: -52, Sf: 10, w: -58 }],
[32, { w: -62 }]
]
}),
jL: J({
st: 5,
ac: 6,
rc: 9,
dmg: 32,
hs: 17,
bs: 11,
keys: [
[3, { Su: -30, Sf: 100, w: 90, l: 6 }],
[6, { Su: -24, Sf: 14, w: -20, l: 24, tw: 0.4 }, "x"],
[12, { w: -26 }]
]
}),
jM: J({
st: 7,
ac: 6,
rc: 13,
dmg: 56,
hs: 20,
bs: 13,
keys: [
[5, { ...HIGH, y: 0, l: -10 }],
[9, { Su: -14, Sf: 12, w: -12, l: 24, tw: 0.5, Lh: -30, f: "shout" }],
[13, { Su: -60, Sf: 18, w: -70, l: 36 }],
[18, { w: -78 }]
]
}),
// both hands over his head, the point straight down
jH: J({
st: 10,
ac: 7,
rc: 15,
dmg: 84,
hs: 24,
bs: 16,
spike: 1,
big: 1,
keys: [
[7, { Su: 108, Sf: 60, w: 182, l: -24, p: -10, n: 0, Lh: -70, Ln: 100, Rh: -120, Rn: 90 }],
[8.6, { w: 190, l: -27 }],
[12, { Su: -10, Sf: 8, w: -14, l: 34, p: 14, tw: 0.4, Lh: 0, Ln: 90, Rh: -60, Rn: 80, f: "shout" }],
[16, { Su: -70, Sf: 14, w: -88, l: 50 }],
[24, { w: -94 }]
]
}),
jK: J({
kick: 1,
hit: "L",
st: 5,
ac: 10,
rc: 9,
dmg: 50,
hs: 19,
bs: 12,
keys: [
[3, { Lh: 6, Ln: 110, Rh: -30, Rn: 110, l: 6 }],
[6.5, { Lh: -22, Ln: 0, Lr: 36, Lz: 1.05, Rh: -50, Rn: 118, l: -16, p: -14, Su: -60, Sf: 60, w: 120, f: "shout" }, "x"],
[16, { Lh: -24 }]
]
}),
// Kazekiri: a cut that lets go of a wave
...three("sp1", s =>
B({
name: "Kazekiri",
st: 13 - s,
ac: 3,
rc: 25,
dmg: 0,
noHit: 1,
trace: "W",
keys: [
[8, { y: -140, l: 4, p: 0, tw: -1, Su: -140, Sf: 36, w: -168, Nk: 0, Nu: -46, Nf: 66, x: -20 }],
[10.6 - s, { w: -174, tw: -1.05 }],
[
14 - s,
{ x: 80, Lx: S.Lx + 110, y: -150, l: 20, p: 10, tw: 0.7, Su: 20, Sf: 6, w: 24, Nu: -150, Nf: 24, Rr: -46, f: "shout" }
],
[17 - s, { l: 6, tw: 1, Su: 62, Sf: 16, w: 108 }],
[25, { w: 118, Su: 66 }]
],
ev: [[14 - s, p => shoot(p, { kind: "wave", hi: s ? 0 : 1, v: 1500 + 500 * s, dmg: 66 + 8 * s, hs: 22, bs: 16, y: 620 })]]
})
),
// Shōryūzan: the rising dragon, he leaves the ground with his blade
...three("sp2", s =>
B({
name: "Shōryūzan",
up: 1,
st: 5,
ac: 13,
rc: 31 + 3 * s,
dmg: 108 + 16 * s,
hs: 30,
bs: 18,
launch: -2300,
big: 1,
inv: [0, 9 + 2 * s],
jump: [5, -1900 - 180 * s, 330],
cine: s === 2 ? "dragon" : 0,
keys: [
[3.4, { y: -330, l: 44, p: 18, tw: -0.6, Su: -124, Sf: 30, w: -168 }],
[
6,
{
x: 80,
y: -40,
l: 12,
tw: 0.2,
Su: -20,
Sf: 10,
w: -20,
Lk: 1,
Rk: 1,
Lh: -60,
Ln: 40,
Rh: -100,
Rn: 12,
Rr: -60,
Lr: -40,
f: "shout"
}
],
[10, { x: 130, y: 0, l: -18, p: -12, n: -20, tw: 0.6, Su: 78, Sf: 6, w: 92, Lh: -20, Ln: 110, Rh: -104, Rn: 8 }],
[14, { Su: 104, w: 150, tw: 0.3 }],
[24, { l: -6, w: 166, Lh: -40, Ln: 80, Rh: -96, Rn: 40 }],
[36, { Lh: -70, Ln: 26, Rh: -98, Rn: 30, l: 14, w: 90, Su: 10, Sf: 60 }]
]
})
),
// Hayate: gone, and behind him, the blade already low
...three("sp3", s =>
B({
name: "Hayate",
through: 1,
ghost: 1,
st: 15 - s,
ac: 5,
rc: 24,
dmg: 92 + 12 * s,
hs: 26,
bs: 16,
kd: 1,
big: 1,
cine: s === 2 ? "hayate" : 0,
keys: [
[
9 - s,
{
y: -230,
l: 44,
p: 26,
n: -14,
tw: -0.7,
Su: -116,
Sf: 58,
w: -176,
Nk: 0,
Nu: -60,
Nf: 60,
Lx: S.Lx + 60,
Rx: S.Rx - 60,
Rr: -46,
x: -20
}
],
[13.4 - s, { x: -34, y: -240 }],
[
16.6 - s,
{
x: 700,
y: -200,
l: 46,
p: 28,
Su: -10,
Sf: 6,
w: 4,
tw: 0.5,
Lk: 1,
Lh: -24,
Ln: 36,
Rk: 1,
Rh: -140,
Rn: 14,
Rr: -80,
f: "shout"
}
],
[
20 - s,
{
x: 1150 + 150 * s,
y: -230,
l: 34,
p: 16,
tw: 1,
Su: -60,
Sf: 4,
w: -150,
Lk: 0,
Rk: 0,
Lx: S.Lx + 1290 + 150 * s,
Rx: S.Rx + 1040 + 150 * s,
Rr: -50,
Nu: -150
}
],
[31, { w: -158, l: 30, x: 1170 + 150 * s }]
]
})
),
...three("sp4", s =>
waits(
F,
"Kaeshi",
{ y: -120, l: -4, p: 2, tw: -0.5, Su: -84, Sf: 100, w: 150, Lx: S.Lx + 20, Rx: S.Rx - 20, f: "closed" },
{ cdmg: 124 + 20 * s, staged: "kaeshi" }
)
),
super: B({
name: "",
rank: 5,
super: 1,
ghost: 1,
st: 7,
ac: 9,
rc: 36,
dmg: 60,
hs: 40,
bs: 24,
big: 1,
inv: [0, 12],
keys: [
[4, { y: -220, l: 44, p: 24, tw: -0.8, Su: -140, Sf: 30, w: -176, Nk: 0, Nu: -50, Nf: 60, x: -20 }],
[7.6, { x: 500, y: -190, l: 38, tw: 0.4, Su: 0, Sf: 4, w: 6, Lk: 1, Lh: -20, Ln: 40, Rk: 1, Rh: -138, Rn: 14, f: "shout" }],
[14, { x: 1200, Lk: 0, Rk: 0, Lx: S.Lx + 1320, Rx: S.Rx + 1110, tw: 1, Su: -52, w: -60 }]
]
}),
// the blade put away: the click opens the cuts he left in the air
noto_: B({
noHit: 1,
rank: 3,
st: 22,
ac: 2,
rc: 16,
dmg: 0,
ev: [
[
22,
p => {
SND.steel(1.2);
SND.bell();
P_("flare", p.x - p.f * 60, F0 - 640, 0.2, 60, 260, { e: 0.4 });
p.k.open = 0.5;
p.k.wave = (p.k.cuts || []).slice();
}
]
],
keys: [
[5, { y: -40, Nk: 0, Na: 1, Su: -40, Sf: 30, w: 60, l: 4, tw: 0 }],
[11, { Su: -66, Sf: 86, w: 142, l: 8 }],
[20, { Su: -104, Sf: 70, w: 140, l: 14, n: 10 }],
[21, { vis: 0, Sk: 1 }, "x"],
[26, { l: 12 }],
[29, { vis: 1, Sk: 0, Na: 0.4, Su: -60, w: 60 }]
]
}),
jS: J({
name: "Rakuyō",
rank: 4,
dive: 1,
ghost: 1,
st: 9,
ac: 34,
rc: 8,
dmg: 80,
hs: 26,
bs: 15,
big: 1,
kd: 1,
ev: DIVE,
keys: [
[6, { ...F.BALL, Su: 100, Sf: 60, w: 176, l: -10, n: 0 }],
[10, { l: 58, p: 40, n: -20, Su: -40, Sf: 10, w: -46, Lh: -60, Ln: 60, Rh: -150, Rn: 10, Rr: -90, Lr: -60, f: "shout" }, "x"],
[43, {}]
]
})
};
}
};

// ── 拳 Tetsu: bare fists. He is never still, never far: short blows that follow each other, a shoulder that goes through ──
// ── On the beat ──
// The next blow pressed as the one before lands (from the impact to 5 images after the stop), on a body or on a guard:
// his fists heat up, four times at most. Each step: +8 % and two images sooner; at four, his next heavy blow bites the guard
// and throws to the wall, and the heat is spent. A key hit before the impact breaks the beat. Lost when he is hit, or after 2 s without touching.
const HEAT_MAX = 4;
const tetsuKit = {
ask(p, o, c) {
if (c.seen || !/^[LMHK]$/.test(c.id)) return false;
c.seen = 1;
const k = p.k,
m = p.mv;
if (p.st !== "move" || !m || m.rank > 3) return false;
if (p.touched && clk - k.at <= 0.085 && !k.early && k.on !== m) {
k.on = m;
k.n = Math.min(HEAT_MAX, (k.n || 0) + 1);
k.t = 0;
did(p, "beat" + k.n);
SND.drum(0.35 + 0.12 * k.n);
if (k.n === HEAT_MAX) SND.bell();
const h = p.b && at2(p, p.b, p.b.hands.S);
if (h) {
ring(h[0], h[1], 150 + 50 * k.n, p.c.glow, 0.26);
sparks_(h[0], h[1], 5 + 4 * k.n, 1500, "255,120,60");
}
} else if (!p.touched) k.early = 1;
return false;
},
step(p, o, d) {
const k = p.k,
m = p.mv;
k.t = (k.t || 0) + d;
if (k.n && k.t > 2) k.n = 0;
if (p.st !== "move" || m !== k.mv) k.early = 0;
if (p.st === "move" && m && m !== k.mv) {
if (k.n && !m.heat && /^[cfj]?[LMHK]$/.test(m.key)) {
const full = k.n === HEAT_MAX && /H$/.test(m.key) && !m.air;
p.mv = {
...m,
heat: k.n,
dmg: Math.round(m.dmg * (1 + 0.08 * k.n)),
...(full ? { wall: 1, push: 1500, big: 1, launch: 0, full: 1 } : {})
};
if (p.s < m.st - 3) jumpTo(p, p.s + 2);
if (full) {
k.n = 0;
p.flash = 1;
did(p, "full");
}
}
k.mv = p.mv;
}
if (k.n && p.b && Math.random() < d * 14 * k.n) {
const h = at2(p, p.b, p.b.hands[Math.random() < 0.5 ? "S" : "N"]);
embers_(h[0], h[1], 1, "255,120,60", { w: 50, h: 50 });
}
},
touch(p, o, m, guarded) {
p.k.at = clk;
p.k.t = 0;
if (guarded && m.full) o.gd -= 40;
},
hurt(p) {
p.k.n = 0;
},
// his fists glow, more and more; four strokes at his feet say how many, without a number
draw(p, o, g, t) {
const n = p.k.n || 0;
if (!n) return;
const full = n === HEAT_MAX && Math.floor(t * 10) & 1;
if (p.b)
for (const s of ["S", "N"]) {
const h = at2(p, p.b, p.b.hands[s]);
for (const [r, c, al] of [
[62 + 16 * n, "232,50,43", 0.16 + 0.09 * n],
[30 + 9 * n, full ? "255,255,255" : "255,150,70", 0.3 + 0.12 * n]
]) {
g.fillStyle = `rgba(${c},${al})`;
g.beginPath();
g.arc(h[0], h[1], r * (1 + 0.08 * Math.sin(t * 22)), 0, TAU);
g.fill();
}
}
for (let i = 0; i < HEAT_MAX; i++) {
const x = p.x + (i - 1.5) * 190;
g.fillStyle = i < n ? (full ? "#fff" : "#e8322b") : "rgba(20,10,30,.45)";
g.strokeStyle = "rgba(20,10,30,.8)";
g.lineWidth = 8;
g.beginPath();
g.moveTo(x - 82, F0 + 96);
g.lineTo(x + 46, F0 + 46);
g.lineTo(x + 82, F0 + 56);
g.lineTo(x - 46, F0 + 106);
g.closePath();
g.fill();
if (i < n) g.stroke();
}
},
play(p, o, a, c) {
// on a guard too he goes on, in rhythm
if (p.st === "move" && p.touched && !c.cmd && clk - p.k.at < 0.05 && p.k.on !== p.mv && Math.random() < [0.05, 0.12, 0.25][level])
c.cmd = { id: p.k.n >= 3 ? "H" : p.mv.rank === 1 ? "M" : "H", s: 0 };
}
};
CH.tetsu = {
kit: tetsuKit,
name: "TETSU",
kanji: "拳",
style: "Fists",
line: "Always in your face: the fastest blows, a charge nothing stops, a fist that slips under yours.",
superName: "Hyakuhachi",
// what only he can do, as the menu says it (L M H K S...: his keys; ~: a word between two)
own: {
name: "On the beat",
keys: ["L", "~as it lands", "M"],
text: "Press the next blow as the one before lands: his fists heat up. After four, a heavy throws to the wall."
},
size: 1.02,
hp: 1100,
walk: 820,
back: 640,
jump: 2440,
w: 540,
tall: 1440,
glow: "255,150,60",
core: "255,232,190",
stars: [3, 5, 1],
blunt: 1,
lieW: 0,
S: { y: -92, p: 5, l: 10, n: 6, tw: 0.1, Su: -54, Sf: 120, Nu: -84, Nf: 134, Lx: 125, Rx: -150, Rr: -30, w: 0 },
C: { y: -330, p: 14, l: 26, n: 4, Su: -36, Sf: 118, Nu: -66, Nf: 130, Lx: 170, Rx: -150, Rr: -38 },
AIR: { l: 12, p: 4, Lh: -40, Ln: 74, Rh: -96, Rn: 64, Lr: -20, Rr: -44, Su: -30, Sf: 104, Nu: -70, Nf: 120 },
TUCK: { Lh: 0, Ln: 112, Rh: -34, Rn: 118, l: 20 },
BALL: { Lh: 14, Ln: 128, Rh: 0, Rn: 130, l: 46, n: 36, Su: -50, Sf: 110, Nu: -60, Nf: 116 },
DROP: { Lh: -66, Ln: 30, Rh: -98, Rn: 38, Lr: -30, Rr: -40, l: 6 },
GUARD: { y: -104, l: 16, p: 4, n: 10, tw: 0.05, Su: -30, Sf: 122, Nu: -46, Nf: 128, Lx: 118, Rx: -165, Rr: -20 },
CGUARD: { y: -340, l: 26, p: 12, n: 8, Su: -20, Sf: 116, Nu: -36, Nf: 122 },
JOLT: { Su: -38, Sf: 130, Nu: -52, Nf: 134 },
PARRY: { y: -100, l: 0, tw: -0.3, Su: -60, Sf: 130, Nu: -20, Nf: 110, f: "calm" },
BEAT: [
[{ Nu: -10 }, { y: -116, l: 18, tw: 0.6, Nu: 14, Nf: 40, Su: -70, Sf: 130, x: 46 }, { Nu: 4 }],
[{ Su: -20 }, { y: -60, l: -4, tw: -0.2, Su: 62, Sf: 50, x: 30 }, { Su: 70 }],
[{ Nu: -40 }, { y: -160, l: 30, tw: 0.5, Nu: -52, Nf: 20, x: 36 }, { Nu: -60 }]
],
G: { s: 118, up: 56, run: 255, runUp: 150 },
gait: { bob: 26 },
RUN: { y: -120, l: 30, p: 14, n: -2 },
stride: { a: { Su: -124, Sf: 88, Nu: -24, Nf: 96 }, b: { Su: -18, Sf: 96, Nu: -128, Nf: 84 } },
last: { move: "fin", from: 1250, to: -820, line: 0.05 },
ai: { far: ["sp3", "sp3", "sp1"] },
rush: { keys: ["L", "M", "cM", "L", "M", "H", "K"], gap: 14, end: "cH" },
po(S, C, c, back) {
return {
// on his toes, always
stand: cycle(
S,
[
[0, { y: S.y + 6, l: S.l, Lr: 0, Su: S.Su, Nu: S.Nu }],
[0.25, { y: S.y - 20, l: S.l + 2.6, tw: 0.16, Su: S.Su - 5 }],
[0.5, { y: S.y + 8, Lr: 4, l: S.l + 0.6, Nu: S.Nu - 5 }],
[0.75, { y: S.y - 20, l: S.l + 2, tw: 0.04, Su: S.Su + 3 }]
],
76
),
// cracks his knuckles, rolls his neck, up go the fists
intro: c(
[
[12, {}],
[24, { Su: -60, Sf: 104, Nu: -64, Nf: 100, l: 14, n: 16 }],
[30, { n: 24 }],
[36, { n: -14, Su: -60, Nu: -64 }],
[44, { n: 0, Nu: -20, Nf: 60, tw: 0.7, l: 16, f: "shout" }, "x"],
[50, { Nu: -40, Nf: 110, tw: 0.2 }],
[56, { Su: -6, Sf: 10, tw: -0.4, l: 14 }, "x"],
[62, { f: "calm" }],
[76, S, "s"]
],
80,
{ ...S, y: -14, p: 0, l: 0, n: 4, tw: 0, Su: -96, Sf: 24, Nu: -94, Nf: 24, Lx: 90, Rx: -90, Rr: 0 }
),
// one fist to the sky
win: c(
[
[14, { y: -60, l: 12, Nu: -110, Nf: 100, n: 10 }],
[26, { y: -6, l: -8, p: -4, n: -16, tw: 0.4, Nu: 86, Nf: 6, Su: -108, Sf: 70, Lx: 100, Rx: -100, Rr: 0, f: "shout" }, "x"],
[60, { l: -6, Nu: 88 }],
[90, { f: "calm", n: -10 }]
],
1e6
)
};
},
blows(S, C) {
const F = this,
B = o => blow(F, { hit: "S", ...o }),
D = o => blow(F, { hit: "S", ...o }, C),
J = o => blow(F, { air: 1, hit: "S", ...o });
// the hundred fists: one then the other, never at the same height
const barrage = (t0, n, g, x0, dx) => {
const K = [],
H = [2, -10, 9, -4, 14, -14, 5, 0];
for (let i = 0; i < n; i++) {
const t = t0 + i * g,
h = H[i % 8],
x = x0 + dx * i;
K.push(
i % 2
? [t, { x, Nu: h, Nf: 4, Su: -76, Sf: 136, tw: 0.95, l: 20 + h * 0.3, Nz: 1.12, Sz: 1 }]
: [t, { x, Su: h + 4, Sf: 4, Nu: -96, Nf: 138, tw: -0.35, l: 16 + h * 0.3, Sz: 1.12, Nz: 1 }]
);
}
return K;
};
const comets = (p, n = 3) => {
for (let i = 0; i < n; i++) {
const y = F0 + p.y - 840 + rnd(-330, 280),
v = rnd(4200, 6200);
P_("splash", p.x + p.f * rnd(180, 380), y, rnd(0.09, 0.15), rnd(46, 74), 40, {
vx: p.f * v,
ro: 0,
run: 0.012,
asp: 0.62,
rgb: i % 3 || p.c.manga ? p.c.glow : "255,255,255",
al: 0.9
});
}
};
return {
L: B({
hi: 1,
st: 4,
ac: 3,
rc: 7,
dmg: 28,
hs: 15,
bs: 11,
keys: [
[2, { x: 6, tw: 0.1, Su: -40, Sf: 112 }],
[4.4, { x: 56, l: 16, p: 8, tw: -0.42, Su: -3, Sf: 5, Nu: -80, Nf: 138, Lx: S.Lx + 60, y: -104, Rr: -38, Sz: 1.08 }, "x"],
[7, { Su: -5 }]
]
}),
M: B({
hit: "N",
st: 7,
ac: 3,
rc: 12,
dmg: 58,
hs: 20,
bs: 14,
keys: [
[4, { x: -10, tw: -0.35, l: 4, Nu: -128, Nf: 120, Lx: S.Lx + 20, Ly: 30 }],
[
7.6,
{
x: 110,
Lx: S.Lx + 120,
Ly: 0,
l: 26,
p: 12,
tw: 1.05,
Nu: -1,
Nf: 3,
Su: -70,
Sf: 134,
y: -130,
Rr: -52,
Nz: 1.12,
f: "shout"
},
"x"
],
[12, { l: 28, Nu: -4 }]
]
}),
// from the hips to the fist, the whole body turning: a hook that ends across him
H: B({
hi: 1,
hit: "N",
st: 12,
ac: 4,
rc: 20,
dmg: 100,
hs: 26,
bs: 17,
push: 1000,
big: 1,
keys: [
[7.5, { x: -30, y: -170, l: -4, p: -4, tw: -0.9, Nu: -168, Nf: 60, Su: -44, Sf: 110, Lx: S.Lx - 10 }],
[9.5, { Lx: S.Lx + 80, Ly: 50 }],
[
13,
{
x: 200,
Lx: S.Lx + 250,
Ly: 0,
y: -150,
l: 22,
p: 12,
tw: 1.1,
Nu: 8,
Nf: 20,
Su: -110,
Sf: 120,
Rr: -56,
Nz: 1.25,
f: "shout"
}
],
[16.5, { x: 226, l: 34, tw: 1.3, Nu: -14, Nf: 78, Nz: 1.1 }],
[23, { l: 36, Nu: -20, Nf: 92 }]
]
}),
// a roundhouse to the head
K: B({
kick: 1,
hit: "R",
st: 9,
ac: 4,
rc: 17,
dmg: 62,
hs: 21,
bs: 14,
push: 950,
keys: [
[5, { x: 30, y: -60, l: 6, p: -4, tw: 0.3, Rk: 1, Rh: -20, Rn: 120, Rr: 0, Lx: S.Lx + 40 }],
[
9.6,
{
x: 90,
y: -26,
l: -34,
p: -26,
n: 14,
tw: 0.7,
Rh: 36,
Rn: 2,
Rr: 88,
Rz: 1.12,
Su: -60,
Sf: 120,
Nu: -130,
Nf: 40,
f: "shout"
},
"x"
],
[13, { Rh: 32, l: -32 }],
[18, { Rh: -10, Rn: 110, Rr: 20, l: 4, p: 0 }]
]
}),
cL: D({
low: 1,
st: 4,
ac: 3,
rc: 8,
dmg: 26,
hs: 14,
bs: 10,
keys: [
[2.4, { Su: -60, Sf: 120 }],
[4.6, { x: 46, l: 42, tw: -0.3, Su: -26, Sf: 6, Lx: C.Lx + 44 }, "x"],
[8, { l: 40 }]
]
}),
// to the liver
cM: D({
hit: "N",
st: 7,
ac: 3,
rc: 13,
dmg: 56,
hs: 21,
bs: 13,
keys: [
[4.4, { l: 14, tw: -0.6, Nu: -140, Nf: 100 }],
[7.8, { x: 96, l: 36, p: 14, tw: 1.1, Nu: -10, Nf: 30, Lx: C.Lx + 90, y: -300, Su: -50, Nz: 1.12, f: "shout" }, "x"],
[12, { l: 38 }]
]
}),
// the uppercut: from the knees to the sky
cH: D({
hit: "N",
up: 1,
st: 8,
ac: 5,
rc: 25,
dmg: 92,
hs: 26,
bs: 16,
launch: -2200,
big: 1,
keys: [
[5.4, { y: -400, l: 40, tw: -0.4, Nu: -110, Nf: 70, Su: -40 }],
[9.6, { x: 100, y: -60, l: 4, p: -2, tw: 1, Nu: 34, Nf: 50, Lx: C.Lx + 60, Rr: -58, Su: -90, Sf: 120, Nz: 1.15, f: "shout" }],
[13, { x: 120, y: 30, l: -20, p: -12, n: -22, tw: 0.9, Nu: 80, Nf: 8, Rr: -70, Lr: -20 }],
[19, { Nu: 84, y: 0 }]
]
}),
cK: D({
kick: 1,
hit: "R",
low: 1,
kd: 1,
st: 7,
ac: 4,
rc: 19,
dmg: 52,
hs: 20,
bs: 12,
keys: [
[4.4, { y: -410, l: 24, p: 10, Rk: 1, Rh: -70, Rn: 110, Rr: -10 }],
[8, { x: 60, y: -430, l: -14, p: -26, tw: 0.5, Rh: -20, Rn: 2, Rr: 66, Rz: 1.08, Su: -100, Sf: 70, f: "shout" }, "x"],
[12, { Rh: -16 }],
[17, { Rh: -60, Rn: 90, Rr: 0 }]
]
}),
// over the guard: a heel that comes down
fH: B({
kick: 1,
over: 1,
hit: "R",
st: 20,
ac: 4,
rc: 19,
dmg: 86,
hs: 24,
bs: 15,
big: 1,
keys: [
[8, { x: 60, y: -40, l: 4, Rk: 1, Rh: -10, Rn: 90, Lx: S.Lx + 60 }],
[14, { x: 120, y: -4, l: -22, p: -20, n: 20, tw: 0.4, Rh: 84, Rn: 4, Rr: 60, Su: -90, Sf: 90, Nu: -140, Nf: 50, Lr: -20 }],
[17, { Rh: 90 }],
[21, { x: 160, y: -60, l: 14, p: 8, Rh: -8, Rn: 2, Rr: 20, Rz: 1.12, Lr: 0, f: "shout" }],
[23.5, { y: -170, l: 26, Rh: -34, Rn: 10, Rr: 0 }]
]
}),
jL: J({
st: 4,
ac: 6,
rc: 8,
dmg: 30,
hs: 17,
bs: 11,
keys: [
[2.4, { Su: -40, Sf: 120 }],
[5, { Su: -16, Sf: 6, l: 22, tw: -0.3 }, "x"],
[11, { Su: -18 }]
]
}),
jM: J({
hit: "N",
st: 6,
ac: 7,
rc: 11,
dmg: 54,
hs: 20,
bs: 13,
keys: [
[4, { Nu: -150, Nf: 90, tw: -0.5, l: -4 }],
[7, { Nu: -18, Nf: 8, l: 30, tw: 1, Nz: 1.12, Lh: -20, Ln: 90, f: "shout" }, "x"],
[13, { Nu: -24 }]
]
}),
// both fists as a hammer
jH: J({
hit: "N",
st: 10,
ac: 6,
rc: 14,
dmg: 82,
hs: 24,
bs: 16,
spike: 1,
big: 1,
keys: [
[7, { Su: 104, Sf: 50, Nu: 108, Nf: 44, l: -26, p: -10, Lh: -60, Ln: 100, Rh: -116, Rn: 90 }],
[11.6, { Su: -16, Sf: 6, Nu: -14, Nf: 6, l: 38, p: 14, Lh: 0, Ln: 90, Rh: -60, Rn: 80, Nz: 1.15, f: "shout" }],
[15, { Su: -60, Nu: -58, l: 52 }]
]
}),
jK: J({
kick: 1,
hit: "R",
st: 5,
ac: 10,
rc: 9,
dmg: 52,
hs: 19,
bs: 12,
keys: [
[3, { Rh: 10, Rn: 120, Lh: -10, Ln: 120, l: 6 }],
[6, { Rh: -14, Rn: 0, Rr: 40, Rz: 1.1, Lh: -34, Ln: 124, l: -22, p: -16, f: "shout" }, "x"],
[16, { Rh: -16 }]
]
}),
...three("sp1", s =>
B({
name: "Hyakuretsu",
hit: ["S", "N"],
st: 7,
ac: 27 + 4 * s,
rc: 18,
gap: 4,
multi: 7 + s,
dmg: 15,
hs: 16,
bs: 9,
push: 250,
last: { dmg: 44, hs: 28, big: 1, kd: 1, push: 1300, stage: 1 },
cine: s === 2 ? "rain" : 0,
keys: [
[4, { x: -10, y: -130, l: 2, tw: 0.8, Su: -120, Sf: 120, Lx: S.Lx + 40 }],
...barrage(8, 7 + s, 4, 60, 16).map(k => [
k[0],
{ ...k[1], y: -140, p: 10, Lx: S.Lx + 110, Rx: S.Rx + 20, Rr: -48, f: "shout" }
]),
[37 + 4 * s, { l: 30 }]
],
ev: [...Array(7 + s)].map((_, i) => [
7 + i * 4,
p => {
comets(p);
SND.swish(0.5);
}
])
})
),
// straight up, turning on himself
...three("sp2", s =>
B({
name: "Shōtenken",
hit: "N",
reach: 640, // two bodies are never closer than 505
up: 1,
st: 5,
ac: 16,
rc: 29 + 2 * s,
gap: 6,
multi: 3,
dmg: 34,
last: { dmg: 58 + 14 * s, hs: 32, big: 1, stage: 1 },
hs: 26,
bs: 16,
launch: -2350,
inv: [0, 8 + 3 * s],
jump: [5, -1980 - 160 * s, 300],
cine: s === 2 ? "heaven" : 0,
keys: [
[3.4, { y: -380, l: 44, p: 14, tw: -0.5, Nu: -110, Nf: 80, Su: -40 }],
[
6,
{
x: 90,
y: 0,
l: 0,
tw: 1,
Nu: 50,
Nf: 40,
Lk: 1,
Rk: 1,
Lh: -20,
Ln: 110,
Rh: -98,
Rn: 8,
Rr: -66,
Nz: 1.18,
f: "shout",
flip: 1
}
],
[8.5, { Nu: 84, Nf: 4, l: -10, n: -16, flip: 0 }],
[11, { flip: -1 }],
[13.5, { flip: 0 }],
[16, { flip: 1, Nu: 88 }],
[24, { l: -6, Nu: 70, Nf: 50 }],
[36, { Lh: -70, Ln: 30, Rh: -98, Rn: 34, l: 12, Nu: -60, Nf: 110, Su: -40, Sf: 110 }]
],
ev: [
[
6,
p => {
for (let i = 0; i < 14; i++)
P_("flame", p.x + rnd(-120, 120), F0 - rnd(0, 300), rnd(0.3, 0.6), rnd(90, 170), 20, {
vy: -rnd(1500, 3600),
rgb: p.c.glow,
al: 0.8
});
SND.fire(0.6);
}
]
]
})
),
// the iron mountain: nothing stops the shoulder, and the wall sends him back
...three("sp3", s =>
B({
name: "Tetsuzan",
hit: "N",
st: 14 - s,
ac: 5,
rc: 23,
dmg: 98 + 12 * s,
hs: 30,
bs: 17,
armor: [2, 17],
big: 1,
wall: 1,
push: 2600,
ghost: 1,
cine: s === 2 ? "inch" : 0,
keys: [
[
8 - s,
{ y: -230, l: 30, p: 16, n: -8, tw: -0.8, Nu: -150, Nf: 70, Su: -60, Sf: 120, Lx: S.Lx + 40, Rx: S.Rx - 40, Rr: -46, x: -30 }
],
[12 - s, { Lx: S.Lx + 300, Ly: 60, x: 240 }],
[
14.4 - s,
{
x: 560 + 110 * s,
Lx: S.Lx + 560 + 110 * s,
Ly: 0,
Rx: S.Rx + 330 + 110 * s,
y: -210,
l: 34,
p: 18,
tw: 1.15,
Nu: -8,
Nf: 14,
Su: -110,
Sf: 110,
Rr: -58,
Nz: 1.25,
f: "shout"
},
"x"
],
[21, { x: 580 + 110 * s }]
],
ev: [
[
11 - s,
p => {
smoke_(p.x, F0 - 20, 8, 1400, { flat: 1 });
SND.drum(0.5);
}
],
[
14 - s,
p => {
P_("shock", p.x + p.f * 320, F0 - 840, 0.3, 60, 460, { asp: 0.4, rgb: p.c.glow });
for (let i = 0; i < 9; i++)
P_("leaf", p.x + p.f * rnd(-300, 300), F0 - rnd(300, 1300), 0.22, rnd(200, 480), 300, {
asp: 1,
vx: p.f * 2400,
al: 0.7
});
}
]
]
})
),
...three("sp4", s =>
waits(
F,
"Nagare",
{ y: -150, l: 24, p: 8, n: 12, tw: -0.3, Su: -100, Sf: 40, Nu: -104, Nf: 36, Lx: S.Lx + 20, f: "calm" },
{ cdmg: 120 + 20 * s, staged: "cross", back: "H" }
)
),
super: B({
name: "",
hit: "N",
rank: 5,
super: 1,
ghost: 1,
st: 7,
ac: 9,
rc: 34,
dmg: 60,
hs: 40,
bs: 24,
big: 1,
inv: [0, 12],
keys: [
[4, { y: -220, l: 36, p: 20, tw: -0.8, Nu: -160, Nf: 70, x: -20 }],
[7.6, { x: 480, y: -190, l: 34, tw: 1, Nu: -4, Nf: 6, Lk: 1, Lh: -20, Ln: 40, Rk: 1, Rh: -138, Rn: 14, Nz: 1.2, f: "shout" }],
[14, { x: 900, Lk: 0, Rk: 0, Lx: S.Lx + 960, Rx: S.Rx + 840 }]
]
}),
jS: J({
name: "Kakato-otoshi",
kick: 1,
hit: "R",
rank: 4,
dive: 1,
ghost: 1,
st: 9,
ac: 34,
rc: 8,
dmg: 82,
hs: 26,
bs: 15,
big: 1,
kd: 1,
ev: DIVE,
keys: [
[4, { ...F.BALL, rot: 150 }],
[
9,
{
rot: 360,
l: -10,
p: -10,
n: 10,
Rh: -26,
Rn: 2,
Rr: 50,
Rz: 1.15,
Lh: -10,
Ln: 128,
Su: -120,
Sf: 60,
Nu: -150,
Nf: 40,
f: "shout"
},
"x"
],
[43, {}]
]
}),
// only for his scenes: the straight that ends everything, the blow behind his back
fin: B({
hit: "N",
st: 14,
ac: 4,
rc: 40,
dmg: 0,
big: 1,
keys: [
[9, { x: -40, y: -200, l: -6, p: -4, tw: -0.9, Nu: -172, Nf: 70, Su: -20, Sf: 60, Lx: S.Lx - 20 }],
[
14.6,
{ x: 300, Lx: S.Lx + 340, y: -170, l: 32, p: 16, tw: 1.2, Nu: -2, Nf: 2, Su: -130, Sf: 80, Rr: -58, Nz: 1.3, f: "shout" },
"x"
],
[40, { x: 310, Nu: -3 }]
]
}),
behind: B({
hit: "N",
st: 10,
ac: 4,
rc: 30,
dmg: 0,
big: 1,
keys: [
[1, { flip: -1, y: -40, l: -4, Nu: -96, Nf: 20, Su: -96, Sf: 20, tw: 0, n: 16 }],
[7, { flip: -1, y: -120, l: 10, tw: 0.6, Nu: -60, Nf: 120 }],
[10.4, { flip: -1, y: -90, l: -26, p: -10, tw: -0.9, Nu: 178, Nf: 4, n: 8, Nz: 1.25, f: "shout" }, "x"],
[26, { flip: -1 }],
[34, { flip: 0 }],
[40, { flip: 1 }]
]
})
};
},
scenes: {
// Hyakuretsu, stronger: the fists become a storm
rain: {
len: 128,
beats: [84],
k: 1.4,
steps: () => {
const T = [...Array(20)].map((_, i) => 4 + i * 3.2);
return steps_(
[
0,
(p, v) => {
stage_("burst", "255,150,60");
act(p, "sp12", 2);
p.x = v.x - p.f * 690;
v.ts = 9;
v.tk = 0.3;
look_("mid", 840, 1500, 12, -0.05 * p.f);
SND.fire();
}
],
...T.map((t, i) => [
t,
(p, v, k) => {
if (i % 7 === 0) {
act(p, "sp12", 1);
jumpTo(p, 7);
}
const x = v.x - p.f * rnd(20, 130),
y = F0 - rnd(420, 1240);
k(i < 19 ? 5 : 8);
act(v, i % 2 ? "hitH" : "hitL", 1);
star_(x, y, 220, p.c.glow, rnd(-1, 1));
P_("shock", x, y, 0.2, 40, 190, { rgb: p.c.glow });
for (let j = 0; j < 4; j++) {
const yy = F0 - rnd(380, 1280);
P_("splash", p.x + p.f * rnd(150, 350), yy, rnd(0.08, 0.14), rnd(52, 84), 40, {
vx: p.f * rnd(4600, 6800),
run: 0.012,
asp: 0.62,
rgb: j % 3 ? p.c.glow : "255,255,255"
});
}
SND.fist(0.7);
shk = Math.max(shk, 9);
jolt_(x, y, 0.25);
}
]),
[
70,
(p, v) => {
stage_("void");
p.x = v.x - p.f * 850;
act(p, "fin", 2);
slow_(0.2, 0.5);
look_("mid", 820, 1700, 14, 0.04 * p.f);
fxCharge(p.x - p.f * 260, F0 - 820, 22, p.c.glow, 0.2);
}
],
[
84,
(p, v, k) => {
const x = v.x - p.f * 40,
y = F0 - 860;
k(52);
crash_(p, x, y, 0.9, { hs: 15 });
act(v, "fly", 1);
v.ts = 0;
v.y = -4;
v.vy = -1300;
v.vx = p.f * 2300;
stage_("speed", "255,150,60");
look_("mid", 900, 2300, 10);
P_("shock", x, y, 0.4, 80, 900, { asp: 0.45, rgb: p.c.glow });
}
],
[104, () => stage_("speed", "255,150,60", 0)]
);
}
},
// Shōtenken, stronger: he sends him to the sky, turns his back, and waits
heaven: {
len: 172,
beats: [112],
k: 1.6,
steps: () =>
steps_(
[
0,
(p, v, k) => {
k(34);
stage_("burst", "255,150,60");
act(p, "cH", 1);
jumpTo(p, 9);
p.y = 0;
p.x = v.x - p.f * 470;
v.y = -90;
act(v, "fly", 2);
crash_(p, v.x, F0 - 1180, 0.55, { hs: 22, n: 7 });
look_("mid", 1150, 1500, 16, -0.07 * p.f);
slow_(0.25, 0.4);
}
],
[
6,
(p, v) => {
v.vy = -6100;
v.vx = 0;
SND.boom(0.6);
for (let i = 0; i < 34; i++) {
const a = i * 0.7;
P_("flame", v.x + Math.cos(a) * 180, F0 - i * 70, rnd(0.4, 0.8), rnd(110, 200), 20, {
vy: -rnd(1200, 3800),
vx: -Math.sin(a) * 900,
rgb: p.c.glow,
al: 0.85,
back: i % 2,
w8: i * 0.012
});
}
look_(v, () => -v.y + 500, 2300, 12);
}
],
[30, () => stage_("moon", "255,170,214")],
[
58,
p => {
look_(p, 800, 1500, 40);
stage_("void");
act(p, "behind", 4);
SND.wind();
}
],
[66, () => look_("mid", 900, 2100, 5)],
[
102,
p => {
p.hold_ = 0;
}
],
[
112,
(p, v, k) => {
const y = F0 - 860;
v.y = -250;
v.vy = 0;
k(74);
crash_(p, v.x, y, 1.1, { hs: 20 });
act(v, "fly", 1);
v.vy = -900;
v.vx = p.f * 2700;
kanji("天", "#ffc46b", 700);
stage_("speed", "255,150,60");
look_("mid", 900, 2500, 12);
}
],
[136, () => stage_("speed", "255,150,60", 0)]
),
each(p, v, t, f) {
if (t > 6 && t < 58 && v.y > -7000) v.vy = Math.min(v.vy, -3000);
if (t >= 58 && t < 112) {
p.x = glide_(p.x, v.x - p.f * 560, 0.2, f);
const u = (112 - t) / 54;
v.y = -250 - 5200 * u * u - 900 * u;
v.vy = 0;
if (p.s > 7 && t < 104) p.s = 7;
if (t > 84)
for (let i = 0; i < 2; i++)
P_("leaf", v.x + rnd(-160, 160), F0 + v.y - rnd(700, 1500), 0.2, rnd(160, 360), 200, { ro: Math.PI / 2, al: 0.6 });
}
}
},
// Tetsuzan, stronger: the fist rests on him. One inch.
inch: {
len: 150,
beats: [62],
k: 2,
steps: () =>
steps_(
[
0,
(p, v) => {
stage_("void");
act(v, "stun", 2);
v.ts = 9;
v.tk = 0.06;
act(p, "fin", 3);
jumpTo(p, 13);
p.x = v.x - p.f * 850;
look_("mid", 860, 1350, 9);
SND.wind();
hs = 6;
}
],
...[14, 30, 46].map((t, i) => [
t,
(p, v) => {
tone(58, 0.5, 0.8, 0, 40);
P_("ring", v.x - p.f * 120, F0 - 850, 0.5, 900 - i * 160, 60, { rgb: p.c.glow, e: 1.5, in: 0.1 });
post.to = 0.2;
shk = Math.max(shk, 4);
fxCharge(v.x - p.f * 200, F0 - 850, 12, p.c.glow, 0.2);
}
]),
[
62,
(p, v, k) => {
const x = v.x,
y = F0 - 850;
k(88);
act(p, "fin", 1);
jumpTo(p, 14.6);
impact(9, "255,120,40");
hs = 22;
shk = 44;
SND.boom(1.3);
SND.gong();
SND.fist(1.4);
wave_(x, y, 1.3, 0.8);
jolt_(x, y, 1.8);
stage_("speed", "255,150,60");
// the blow comes out of his back
for (let i = 0; i < 5; i++)
P_("shock", x + p.f * (80 + i * 190), y, 0.5, 60 + i * 30, 360 + i * 150, {
asp: 0.32,
rgb: i % 2 ? "255,255,255" : p.c.glow,
w8: i * 0.03
});
for (let i = 0; i < 60; i++) {
const a = rnd(-0.38, 0.38);
P_("streak", x, y, rnd(0.3, 0.8), rnd(10, 26), 2, {
vx: p.f * Math.cos(a) * rnd(3000, 9000),
vy: Math.sin(a) * rnd(2000, 6000),
drag: 2.4,
run: 0.03,
asp: 0.5,
rgb: i % 3 ? p.c.glow : "255,255,255"
});
}
fxBoom(x + p.f * 200, y, 0.7, p.c.glow);
v.ts = 0;
act(v, "fly", 1);
v.y = -120;
v.vy = -700;
v.vx = p.f * 6200;
look_(v, 850, 2300, 14, 0.05 * p.f);
}
],
[
80,
(p, v) => {
if (Math.abs(v.x) >= ARENA) scene_.hitWall = 1;
}
],
[104, () => stage_("speed", "255,150,60", 0)],
[112, () => look_("mid", 820, 2100, 6)]
),
each(p, v, t) {
if (t > 62 && !scene_.wall && (Math.abs(v.x) >= ARENA + 120 || t > 90)) {
scene_.wall = 1;
v.x = cl(v.x, -ARENA - 120, ARENA + 120);
v.vx = -p.f * 500;
v.vy = -900;
fxBoom(v.x, F0 + v.y - 700, 0.7, p.c.glow);
quake(v, 0, 34);
P_("crack", v.x + p.f * 100, F0 - 800, 0.5, 500, 900, { rgb: "255,244,226", back: 1 });
}
}
},
// Nagare: his blow slides past the cheek; ours was already on its way
cross: {
len: 112,
beats: [30],
k: 1.6,
steps: () =>
steps_(
[
0,
(p, v) => {
stage_("void");
slow_(0.5, 0.3);
act(v, "grab", 2);
jumpTo(v, 5);
v.ts = 9;
v.tk = 0.1;
act(p, "fin", 2);
jumpTo(p, 6);
p.x = v.x - p.f * 840;
look_("mid", 1000, 1250, 14, 0.09 * p.f);
P_("leaf", p.x, F0 - 1130, 0.5, 700, 900, { al: 0.8, rgb: "200,220,255" });
post.to = 0.3;
SND.wind();
}
],
[
30,
(p, v, k) => {
const x = v.x - p.f * 30,
y = F0 - 1090;
jumpTo(p, 14.6);
k(scene_.o.dmg * 0.85);
crash_(p, x, y, 1, { hs: 20, n: 8 });
sparks_(x, y, 30, 5200, "255,240,220", { an: p.f > 0 ? 0 : Math.PI, sp: 0.5 });
v.ts = 0;
act(v, "fly", 1);
v.y = -20;
v.vy = -1500;
v.vx = p.f * 1500;
stage_("burst", "255,150,60");
look_("mid", 900, 1900, 12);
kanji("返", "#ffc46b", 500);
}
],
[60, () => stage_("burst", "255,150,60", 0)],
[74, () => {}]
),
each(p, v, t) {
if (t < 30 && p.s > 12.5) p.s = 12.5;
if (t > 30 && t < 56) {
v.q.flip = Math.cos((t - 30) * 0.6);
}
}
},
// Hyakuhachi: a hundred and eight blows, as the bell of the new year. The last one is counted
super: {
len: 300,
beats: [218],
k: 3,
steps: () => {
const N = 107,
T = [];
let t = 10;
for (let i = 0; i < N; i++) {
T.push(t);
t += Math.max(0.95, 4.4 - i * 0.09);
}
const end = T[N - 1];
const L = [
[
0,
(p, v) => {
stage_("void");
v.ts = 9;
v.tk = 0.3;
look_("mid", 800, 1700, 14);
p.gT = 1;
act(p, "sp12", 2);
SND.fire();
scene_.n = 0;
}
]
];
T.forEach((t, i) =>
L.push([
t,
(p, v, k) => {
const n = ++scene_.n,
x = v.x - p.f * rnd(0, 150),
y = F0 - rnd(330, 1290);
if (i < 12 ? i % 2 === 0 : i % 7 === 0) {
if (i % 14 === 0) {
const s = i < 10 ? 1 : Math.random() < 0.5 ? 1 : -1;
p.f = s * scene_.f0;
p.x = v.x - p.f * 700;
p.gT = 0.2;
}
act(p, i < 12 ? ["L", "M", "cM", "H"][(i / 2) & 3] : "sp12", 1);
jumpTo(p, i < 12 ? m_(p, ["L", "M", "cM", "H"][(i / 2) & 3]).st : 7);
p.x = v.x - p.f * 700;
}
k(i < 12 ? 4 : 2);
if (i % 2 === 0 || i < 12) {
star_(x, y, i < 12 ? 300 : 190, p.c.glow, rnd(-1, 1));
SND.fist(i < 12 ? 0.9 : 0.5);
}
if (i % 3 === 0) act(v, i % 2 ? "hitH" : "hitL", 1);
P_("shock", x, y, 0.18, 40, i < 12 ? 300 : 170, { rgb: p.c.glow });
for (let j = 0; j < (i < 12 ? 2 : 4); j++)
P_("splash", v.x - p.f * rnd(480, 760), F0 - rnd(330, 1300), rnd(0.07, 0.13), rnd(56, 96), 46, {
vx: p.f * rnd(5000, 8000),
run: 0.011,
asp: 0.62,
rgb: j % 3 ? p.c.glow : "255,255,255"
});
shk = Math.max(shk, i < 12 ? 10 : 7);
jolt_(x, y, 0.3);
if (i === 12) stage_("burst", "255,150,60");
if (i % 9 === 0) {
look_("mid", 820, 1700 - i * 5, 18, (i % 18 ? 1 : -1) * 0.05);
v.y = -Math.min(260, i * 3);
}
kanji(String(n), "rgba(255,214,150,.9)", 200);
}
])
);
L.push(
[
end + 4,
(p, v) => {
stage_("void");
post.to = 0.15;
p.f = scene_.f0;
p.x = v.x - p.f * 880;
act(p, "fin", 3);
v.tk = 0.03;
v.y = 0;
act(v, "stun", 4);
look_(p, 900, 1250, 40);
SND.wind();
fxCharge(p.x - p.f * 280, F0 - 840, 70, p.c.glow, 0.9);
p.aura = 1.4;
}
],
[end + 34, () => look_("mid", 860, 1900, 3)],
[
218,
(p, v, k) => {
const x = v.x - p.f * 20,
y = F0 - 880;
jumpTo(p, 14.6);
k(110);
post.to = 1;
kanji("百八", "#ffc46b", 1300);
SND.gong();
SND.boom(1.4);
crash_(p, x, y, 1.7, { n: 11, hs: 26 });
for (let i = 0; i < 6; i++)
P_("shock", x + p.f * i * 170, y, 0.6, 80, 480 + i * 190, {
asp: 0.36,
rgb: i % 2 ? "255,255,255" : p.c.glow,
w8: i * 0.035
});
v.ts = 0;
act(v, "fly", 1);
v.y = -60;
v.vy = -1500;
v.vx = p.f * 4600;
shk = 46;
stage_("speed", "255,150,60");
look_("mid", 1000, 2900, 10);
}
],
[252, () => stage_("speed", "255,150,60", 0)],
[262, () => {}]
);
return L;
},
each(p, v, t) {
if (t > 150 && t < 218 && p.s > 9) p.s = 9;
}
}
}
};

// ── 影 Kage: a sickle, and a weight at the end of a long chain. She strikes from where no one reaches, binds, pulls, vanishes ──
// ── The weight stays where she sends it ──
// M or H kept down once the chain is out: the weight bites the ground there (2.5 s at most). Let go: it comes back to her
// through whoever stands on its way, from behind: it is guarded away from it, so TOWARDS her. D meanwhile: it pulls HER to it.
// Struck, she loses hold of it. Answers: strike her, jump the chain as it comes back, or step past the weight.
const TIE_KEY = { M: "M", cM: "M", H: "H" },
TIE_BACK = 16;
const kageKit = {
drop(p) {
p.k.tie = null;
p.lock = null;
},
ask(p, o, c) {
const T = p.k.tie;
if (!T) return false;
if (/^b?dash$/.test(c.id) && !T.back && free(p)) {
p.f = T.x > p.x ? 1 : -1;
setSt(p, "dash", "dash", 2);
T.zip = 1;
p.gT = 0.4;
SND.chain(1.2);
did(p, "zip");
return true;
}
// the chain is out: nothing else can be done with it. As it comes back, what is typed waits for it, without growing old
const chain = /^(M|H|sp[1-4]|super)$/.test(c.id) && !(p.c0 && p.c0.down && c.id === "H");
if (!chain || !T.back) return chain;
if (c.t) c.t = Math.max(c.t, 0.1);
return "wait";
},
step(p, o, d, r) {
const k = p.k,
m = p.mv,
b = p.st === "move" && m && TIE_KEY[m.key],
H = (p.c0 && p.c0.hold) || {};
let T = k.tie;
if (!p.combo) k.struck = 0;
if (!T) {
if (b && H[b] && p.y === 0 && p.s >= m.st + (m.ac || 0) && p.s < m.st + (m.ac || 0) + 3) {
// (just behind him when he is within reach: it stays in the picture, on a phone held upright too)
const D = (o.x - p.x) * p.f,
far = m.reach * 0.96;
T = k.tie = { x: cl(p.x + p.f * (D > 0 && D < far ? Math.min(far, D + 420) : far), -ARENA, ARENA), key: b, t: 0, f: p.f };
p.lock = [T.x, F0 - 40];
fxGround(T.x, 0.3, p.c.glow);
SND.chain(1);
did(p, "plant");
}
return;
}
if (p.st === "hit" || p.st === "juggle" || p.st === "down") return kageKit.drop(p);
if (T.zip) {
p.x += Math.sign(T.x - p.x) * Math.min(Math.abs(T.x - p.x), 3600 * d);
if (Math.abs(T.x - p.x) < 160 || p.st !== "dash") kageKit.drop(p);
return;
}
if (!T.back) {
p.lock = p.lock || [T.x, F0 - 40]; // (a scene of hers lets go of the chain)
T.t += d;
if (!H[T.key] || T.t > 2.5) {
T.back = 1;
T.from = T.x;
T.n = 0;
SND.chain(1.5);
SND.swish(1);
}
return;
}
const was = T.x;
T.n += d * 60;
const u = Math.min(1, T.n / TIE_BACK);
T.x = T.from + (p.x - T.from) * u * u;
p.lock = [T.x, F0 - 40 - 620 * Math.sin(u * 2.4)];
if (Math.random() < d * 50) sparks_(T.x, p.lock[1], 2, 700, p.c.glow);
const h = heights(o);
if (!T.hit && h && h[0] < 900 && (o.x - was) * (o.x - T.x) <= 0) {
T.hit = 1;
const s = Math.sign(p.x - T.from) || 1;
// (the second one of a combo stuns less: the same key again and again held him for ever)
if (
land(
p,
o,
{ dmg: 66, hs: k.struck++ ? 14 : 32, bs: 14, rank: 3, big: 1, push: 260, pull: 620, behind: 1, hit: "W" },
{ x: o.x - s * 90, f: s }
)
)
did(p, "back-hit");
}
if (u >= 1) kageKit.drop(p);
},
hurt(p) {
if (p.k.tie) kageKit.drop(p);
},
// where it is planted: a claw of light on the ground that beats faster as it is about to come back
draw(p, o, g, t) {
const T = p.k.tie;
if (!T || T.back || T.zip) return;
const z = 150 + 26 * Math.sin(t * (8 + T.t * 7)),
x0 = p.x + p.f * 260,
e = Math.min(1, T.t * 6);
// the way it will come back, along the chain
g.lineCap = "round";
g.setLineDash([52, 40]);
g.lineDashOffset = -t * 260;
for (const [w, c, al] of [
[34, p.c.glow, 0.22],
[9, "255,255,255", 0.75]
]) {
g.strokeStyle = `rgba(${c},${al * e})`;
g.lineWidth = w;
g.beginPath();
g.moveTo(x0, F0 - 560);
g.quadraticCurveTo((x0 + T.x) / 2, F0 - 250, T.x, F0 - 30);
g.stroke();
}
g.setLineDash([]);
g.save();
g.translate(T.x, F0 + 2);
g.scale(1, 0.24);
g.strokeStyle = `rgba(${p.c.glow},.9)`;
g.lineWidth = 26;
for (let i = 0; i < 3; i++) {
g.beginPath();
g.arc(0, 0, z + 60, i * 2.09 + t * 2, i * 2.09 + t * 2 + 1.3);
g.stroke();
}
g.restore();
},
play(p, o, a, c) {
const T = p.k.tie,
m = p.mv;
if (T) {
// (let go when he is on the way back, or drawn to it to go behind him)
const on = (o.x - p.x) * (o.x - T.x) < 0;
if (T.t < (on ? a.tie : 0.35)) c.hold = { M: true, H: true };
if (T.t > 0.3 && !on && Math.random() < 0.02) c.cmd = { id: "dash" };
} else if (p.st === "move" && m && TIE_KEY[m.key]) {
if (p.s < 2) a.tie = Math.random() < 0.3 + level * 0.15 ? rnd(0.15, 0.8) : 0;
if (a.tie) c.hold = { M: true, H: true };
}
},
against(p, o, a, c) {
const T = p.k.tie;
if (!T || !free(o) || (o.x - p.x) * (o.x - T.x) > 0) return;
if (T.back ? Math.random() < 0.05 + level * 0.09 : Math.random() < 0.004 + level * 0.008) c.cmd = { id: "jump", dir: o.f };
}
};
CH.kage = {
kit: kageKit,
name: "KAGE",
kanji: "影",
style: "Sickle and chain",
line: "She holds you at the end of her chain, pulls you in, and is already behind you.",
superName: "Senja",
// what only he can do, as the menu says it (L M H K S...: his keys; ~: a word between two)
own: {
name: "The planted weight",
keys: ["~hold", "M"],
text: "Medium or heavy kept down: the weight bites the ground behind the other. Let go, it comes back through.",
did: "plant"
},
size: 1,
steel: ["#8f88b8", "#e4e0f8"],
hp: 980,
walk: 800,
back: 720,
jump: 2480,
w: 480,
tall: 1330,
glow: "176,132,255",
core: "236,222,255",
stars: [2, 4, 5],
weapon: { tip: [160, -332], near: [262, -60] },
chain: 1,
spin: 21,
S: { y: -176, p: 14, l: 20, n: -4, tw: -0.1, Su: -62, Sf: 74, w: 38, Nu: 104, Nf: 14, Lx: 190, Rx: -215, Rr: -34, ca: 0, cr: 225, cs: 1 },
C: { y: -400, p: 20, l: 34, n: 2, Su: -44, Sf: 60, w: 26, Nu: 110, Nf: 12, Lx: 215, Rx: -190, Rr: -44, cr: 205 },
AIR: { l: 14, p: 6, Lh: -30, Ln: 88, Rh: -100, Rn: 70, Lr: -24, Rr: -50, cs: 1 },
TUCK: { Lh: 6, Ln: 120, Rh: -20, Rn: 124, l: 24 },
BALL: { Lh: 18, Ln: 132, Rh: 4, Rn: 134, l: 54, n: 40, Su: -60, Sf: 110, w: 80, Nu: -60, Nf: 100 },
DROP: { Lh: -62, Ln: 36, Rh: -94, Rn: 44, Lr: -34, Rr: -44, l: 8 },
GUARD: {
y: -196,
l: 8,
p: 8,
n: 4,
tw: 0.1,
Su: -34,
Sf: 92,
w: 92,
Nu: -34,
Nf: 104,
Nk: 0,
Lx: 170,
Rx: -225,
Rr: -26,
cs: 0,
ca: -88,
cr: 300,
o: "face"
},
CGUARD: { y: -400, l: 22, p: 16, Su: -26, Sf: 88, w: 86, Nu: -26, Nf: 104, cs: 0, ca: -60, cr: 240, o: "face" },
JOLT: { Su: -46, Sf: 106, w: 104 },
PARRY: { y: -190, l: 2, tw: -0.3, Su: -60, Sf: 104, w: 110, Nu: -110, Nf: 50, cs: 0, ca: -90, cr: 260, f: "calm" },
BEAT: [
[{ w: 124 }, { y: -206, l: 22, tw: -0.5, Su: -8, Sf: 26, w: 20, x: 46 }, { w: 6 }],
[{ Su: -80, w: -30 }, { y: -150, l: -4, tw: -0.3, Su: 62, Sf: 26, w: 70, x: 30 }, { w: 84 }],
[{ Su: 0, w: 130 }, { y: -260, l: 34, tw: -0.4, Su: -56, Sf: 24, w: -40, x: 36 }, { w: -56 }]
],
G: { s: 140, up: 36, run: 270, runUp: 130, ghost: 1 },
gait: { bob: 9 },
// she runs bent low, both arms thrown back
RUN: { y: -190, l: 56, p: 24, n: -34, Su: -168, Sf: 10, w: -150, Nu: -176, Nf: 8, cs: 0, ca: 178, cr: 420, o: "far" },
stride: { tw: 0.12, bob: 22 },
last: { move: "sp31", from: 1300, to: 1050, line: 0.4 },
ai: { far: ["M", "sp1", "sp4", "M"] },
rush: { keys: ["L", "cL", "M", "L", "K", "H"], gap: 17, end: "cH" },
po(S, C, c, back) {
return {
stand: cycle(
S,
[
[0, { y: S.y, l: S.l, Nu: S.Nu }],
[0.5, { y: S.y - 12, l: S.l + 2, n: S.n - 2, w: S.w - 4, Nu: S.Nu - 5 }]
],
130
),
// she drops from the sky, stands, lets the weight go round
intro: c(
[
[0, { y: 500, Lk: 1, Rk: 1 }],
[12, { y: -120, Lk: 0, Rk: 0 }],
[15, { y: -470, l: 52, p: 24, n: -16, Lx: 230, Rx: -200 }, "x"],
[34, { y: -460 }],
[50, { y: -170, l: 14, Su: -70, Sf: 50, w: 30, Nu: -60, Nf: 60, cs: 0, ca: -90, cr: 300 }],
[60, { Nu: 80, Nf: 20, cs: 1, cr: 225 }],
[78, S, "s"]
],
80,
{ ...S, y: 500, Nu: -100, Nf: 30, cs: 0, cr: 120, ca: 90, Su: -120, Sf: 30, w: -120 }
),
win: c(
[
[16, { y: -120, cs: 0, ca: -90, cr: 300, Nu: -60, Nf: 70, l: 4 }],
[
30,
{ y: -30, l: -6, p: -2, n: 10, tw: -0.3, Su: -96, Sf: 20, w: -60, Nu: -30, Nf: 120, ca: -90, cr: 200, Lx: 110, Rx: -60, Rr: 0 }
],
[70, { n: 4, f: "closed" }]
],
1e6
)
};
},
blows(S, C) {
const F = this,
B = o => blow(F, o),
D = o => blow(F, o, C),
J = o => blow(F, { air: 1, ...o });
// the chain goes out: hand, arm, weight in one line; then it comes back to her hand
const out = (st, a, d, o) => [
[st - 2.6, { cs: 0, ca: a + 150, cr: 240 }],
[st - 1, { ca: a + 34, cr: 430 }],
[st + 1, { ca: a, cr: d, ...o }, "x"],
[st + 4, { cr: d * 0.98, ca: a - 1 }],
[st + 13, { cr: 260, ca: a - 60 }],
[st + 17, { cr: 225, cs: 1 }]
];
return {
L: B({
st: 5,
ac: 3,
rc: 9,
dmg: 30,
hs: 15,
bs: 11,
keys: [
[3, { tw: 0.1, Su: -20, Sf: 108, w: 140 }],
[5.6, { x: 70, l: 30, p: 14, tw: -0.4, Su: -14, Sf: 14, w: 26, Lx: S.Lx + 66, Rr: -46, y: -206 }, "x"],
[8.5, { Su: -34, w: -14 }]
]
}),
// the weight, straight as an arrow
M: B({
hi: 1,
hit: "C",
st: 10,
ac: 4,
rc: 20,
dmg: 54,
hs: 20,
bs: 14,
push: 560,
keys: [
[6, { y: -190, l: 2, tw: -0.4, Nu: 150, Nf: 20, x: -10 }],
[10.6, { x: 60, l: 32, p: 16, tw: 0.9, Nu: 0, Nf: 3, Lx: S.Lx + 70, Rr: -52, y: -210, f: "shout" }, "x"],
[15, { l: 30 }],
...out(10, -1, 1020)
]
}),
// the whole chain swung round over her head
H: B({
hit: "C",
st: 15,
ac: 5,
rc: 24,
dmg: 92,
hs: 25,
bs: 16,
push: 900,
big: 1,
keys: [
[7, { y: -150, l: -10, p: -4, tw: -0.8, Nu: 158, Nf: 14, cs: 0, ca: 200, cr: 420, x: -30, Lx: S.Lx - 20 }],
[12, { ca: 120, cr: 700, Nu: 110, Lx: S.Lx + 60, Ly: 40 }],
[16, { ca: 8, cr: 880, Nu: 6, Nf: 4, x: 120, Lx: S.Lx + 150, Ly: 0, l: 34, p: 16, tw: 1, y: -230, Rr: -54, f: "shout" }],
[20, { ca: -46, cr: 860, Nu: -40, l: 44, tw: 1.2 }],
[28, { ca: -120, cr: 320, Nu: -30, Nf: 60 }],
[33, { cr: 225, cs: 1 }]
]
}),
// low, a full turn, the heel cuts the legs' height then the ribs
K: B({
kick: 1,
hit: "R",
st: 7,
ac: 4,
rc: 14,
dmg: 48,
hs: 19,
bs: 13,
push: 820,
keys: [
[4.5, { x: 30, y: -240, l: 26, tw: 0.4, Rk: 1, Rh: -30, Rn: 110, Rr: 0, Lx: S.Lx + 40 }],
[
7.6,
{
x: 110,
y: -130,
l: -28,
p: -20,
n: 12,
tw: 0.6,
Rh: 16,
Rn: 2,
Rr: 82,
Rz: 1.06,
Su: -130,
Sf: 30,
w: -120,
o: "far",
f: "shout"
},
"x"
],
[11, { l: -26 }],
[16, { Rh: -20, Rn: 100, Rr: 20, l: 14 }]
]
}),
cL: D({
low: 1,
st: 5,
ac: 3,
rc: 9,
dmg: 28,
hs: 14,
bs: 10,
keys: [
[3, { Su: -10, Sf: 110, w: 120 }],
[5.6, { x: 46, l: 48, tw: -0.4, Su: -34, Sf: 8, w: 4, Lx: C.Lx + 46 }, "x"],
[9, { w: -22 }]
]
}),
// along the grass
cM: D({
hit: "C",
low: 1,
st: 10,
ac: 4,
rc: 19,
dmg: 50,
hs: 20,
bs: 13,
keys: [
[6, { l: 16, tw: -0.4, Nu: 160, Nf: 20 }],
[10.6, { x: 40, l: 48, p: 26, tw: 0.9, Nu: -34, Nf: 6, f: "shout" }, "x"],
[15, { l: 46 }],
...out(10, -9, 880)
]
}),
// both of them upwards: the sickle first, the weight behind it
cH: D({
hit: ["W", "C"],
trace: "W",
up: 1,
st: 8,
ac: 6,
rc: 25,
dmg: 84,
hs: 26,
bs: 16,
launch: -2150,
big: 1,
keys: [
[5, { y: -430, l: 44, tw: 0.3, Su: -130, Sf: 30, w: -150, o: "far", cs: 0, ca: -120, cr: 300 }],
[
9.6,
{ x: 80, y: -120, l: 0, p: -4, tw: -0.6, Su: 40, Sf: 14, w: 60, Lx: C.Lx + 50, Rr: -60, f: "shout", Nu: -10, ca: 10, cr: 460 }
],
[13, { x: 96, y: -10, l: -20, p: -12, n: -18, Su: 86, Sf: 8, w: 112, Nu: 70, ca: 74, cr: 640, Rr: -68 }],
[20, { w: 124, ca: 120, cr: 360, Nu: 96 }],
[26, { cs: 1, cr: 225 }]
]
}),
cK: D({
kick: 1,
hit: "R",
low: 1,
kd: 1,
st: 8,
ac: 4,
rc: 18,
dmg: 50,
hs: 20,
bs: 12,
keys: [
[5, { y: -440, l: 30, p: 10, Rk: 1, Rh: -80, Rn: 110, Rr: -10 }],
[
9,
{ x: 80, y: -460, l: -16, p: -30, tw: 0.6, Rh: -19, Rn: 2, Rr: 64, Rz: 1.06, Su: -150, Sf: 20, w: -160, o: "far", f: "shout" },
"x"
],
[13, { Rh: -15 }],
[17, { Rh: -60, Rn: 90, Rr: 0 }]
]
}),
// over the guard: the weight comes down from behind her
fH: B({
hit: "C",
over: 1,
st: 21,
ac: 4,
rc: 21,
dmg: 84,
hs: 24,
bs: 15,
big: 1,
keys: [
[9, { y: -90, l: -16, p: -8, tw: -0.6, Nu: 140, Nf: 16, cs: 0, ca: 170, cr: 520, x: 20 }],
[17, { ca: 100, cr: 780, Nu: 96, y: -60, l: -20 }],
[22, { x: 120, ca: -14, cr: 820, Nu: 4, Nf: 4, l: 44, p: 20, tw: 1, y: -260, Lx: S.Lx + 140, Rr: -56, f: "shout" }],
[25, { ca: -40, cr: 800, Nu: -26, l: 50 }],
[33, { cr: 300, ca: -110 }],
[38, { cr: 225, cs: 1 }]
],
ev: [
[
23,
p => {
fxGround(p.x + p.f * 1180, 0.5, p.c.glow);
SND.drum(0.6);
shk = Math.max(shk, 10);
}
]
]
}),
jL: J({
st: 5,
ac: 6,
rc: 8,
dmg: 28,
hs: 17,
bs: 11,
keys: [
[3, { Su: 0, Sf: 110, w: 130 }],
[6, { Su: -20, Sf: 10, w: 0, l: 28, tw: -0.4 }, "x"],
[12, { w: -16 }]
]
}),
jM: J({
hit: "C",
st: 8,
ac: 6,
rc: 13,
dmg: 52,
hs: 20,
bs: 13,
keys: [[5, { Nu: 150, Nf: 20, tw: -0.4, l: 0 }], [9, { Nu: -26, Nf: 4, tw: 0.9, l: 36, f: "shout" }, "x"], ...out(8, -28, 760)]
}),
jH: J({
st: 9,
ac: 7,
rc: 14,
dmg: 78,
hs: 24,
bs: 16,
spike: 1,
big: 1,
keys: [
[6, { Su: 110, Sf: 50, w: 190, l: -20, p: -10, Lh: -60, Ln: 110, Rh: -120, Rn: 90 }],
[11, { Su: -8, Sf: 8, w: 16, l: 40, p: 18, tw: -0.6, Lh: 4, Ln: 100, Rh: -70, Rn: 80, f: "shout" }],
[15, { Su: -70, w: -60, l: 56 }]
]
}),
jK: J({
kick: 1,
hit: "L",
st: 5,
ac: 10,
rc: 8,
dmg: 46,
hs: 19,
bs: 12,
keys: [
[3, { Lh: 10, Ln: 120, Rh: -20, Rn: 120 }],
[6, { Lh: -24, Ln: 0, Lr: 34, Rh: -40, Rn: 130, l: -14, p: -12, f: "shout" }, "x"],
[15, { Lh: -26 }]
]
}),
// Hebi: the snake bites and brings back what it holds
...three("sp1", s =>
B({
name: "Hebi",
hit: "C",
st: 12 - s,
ac: 5,
rc: 26,
dmg: 70 + 10 * s,
hs: 34,
bs: 15,
pull: 560,
push: 1,
big: 1,
cine: s === 2 ? "hebi" : 0,
keys: [
[6, { y: -230, l: -4, p: 0, tw: -0.7, Nu: 160, Nf: 30, x: -30, Lx: S.Lx - 10 }],
[12.6 - s, { x: 110, l: 44, p: 22, tw: 1.1, Nu: 1, Nf: 2, Lx: S.Lx + 130, Rx: S.Rx - 20, y: -260, Rr: -60, f: "shout" }, "x"],
[19, { l: 40 }],
[25, { Nu: -150, Nf: 60, l: -10, tw: -0.5, y: -220 }],
...out(12 - s, 0, 1500 + 120 * s).slice(0, 4),
[25, { cr: 260, ca: 160 }],
[36, { cr: 225, cs: 1 }]
],
ev: [
[
12 - s,
p => {
SND.chain(1.2);
const y = F0 - 900;
for (let i = 0; i < 10; i++)
P_("streak", p.x + p.f * rnd(300, 1600), y + rnd(-50, 50), rnd(0.12, 0.3), rnd(60, 190), 20, {
asp: 3,
al: 0.8,
rgb: i % 3 ? p.c.glow : "255,255,255"
});
}
]
]
})
),
// Tsubame: the swallow turns as it rises, sickle and chain around it
...three("sp2", s =>
B({
name: "Tsubame",
hit: ["W", "C"],
trace: "W",
up: 1,
st: 5,
ac: 18,
rc: 28,
gap: 6,
multi: 3,
dmg: 32,
last: { dmg: 52 + 12 * s, hs: 32, big: 1, stage: 1 },
hs: 26,
bs: 15,
launch: -2300,
inv: [0, 8 + 3 * s],
jump: [5, -1950 - 160 * s, 360],
cine: s === 2 ? "swallow" : 0,
keys: [
[3.4, { y: -420, l: 48, p: 18, tw: 0.3, Su: -140, Sf: 20, w: -150, cs: 0, ca: 180, cr: 300 }],
[
6,
{
x: 80,
y: -40,
l: 0,
Lk: 1,
Rk: 1,
Lh: -30,
Ln: 120,
Rh: -100,
Rn: 20,
Rr: -60,
Su: 10,
Sf: 10,
w: 30,
Nu: 170,
Nf: 6,
ca: 176,
cr: 420,
f: "shout",
flip: 1
}
],
[9, { flip: -1 }],
[12, { flip: 1 }],
[15, { flip: -1 }],
[18, { flip: 1, Su: 60, w: 80 }],
[22, { Su: 86, w: 110, Nu: 110 }],
[32, { Lh: -66, Ln: 36, Rh: -96, Rn: 40, l: 12, Su: -50, Sf: 70, w: 40, cs: 1, cr: 225 }]
],
ev: [...Array(4)].map((_, i) => [
6 + i * 4,
p => {
P_("shock", p.x, F0 + p.y - 760, 0.3, 120, 520, { flat: 0.34, rgb: p.c.glow });
SND.swish(0.6);
}
])
})
),
// Kagerō: smoke, no one. Then the blade, from behind
...three("sp3", s =>
B({
name: "Kagerō",
st: 23 - 2 * s,
ac: 4,
rc: 20,
dmg: 84 + 12 * s,
hs: 27,
bs: 15,
kd: 1,
big: 1,
gone: [6, 18 - 2 * s],
inv: [4, 18 - 2 * s],
turnOk: 1,
cine: s === 2 ? "shades" : 0,
keys: [
[5, { y: -330, l: 50, p: 24, tw: 0.6, Su: -30, Sf: 120, w: 120, Nu: -20, Nf: 120, cs: 0, cr: 120, ca: -60 }],
[17, { y: -300, l: 6, tw: 0.4, Su: 80, Sf: 60, w: 170, Nu: -150, Nf: 20, ca: -150, cr: 240 }],
[24 - 2 * s, { x: 110, y: -230, l: 42, p: 18, tw: -0.7, Su: -10, Sf: 8, w: 16, Lx: S.Lx + 110, Rr: -56, f: "shout" }],
[28 - 2 * s, { Su: -60, w: -50, l: 48 }],
[36, { cs: 1, cr: 225 }]
],
ev: [
[5, p => vanish(p)],
[
17 - 2 * s,
p => {
const o = other(p);
p.x = cl(o.x + o.f * -560 * (o.f === p.f ? 1 : 1), -ARENA, ARENA);
const f = o.x > p.x ? 1 : -1;
p.f = f;
vanish(p, 1);
}
]
]
})
),
// Kumo no su: she sends her chain into the ground; it comes out under him
...three("sp4", s =>
B({
name: "Kumo no su",
noHit: 1,
trace: "C",
st: 12,
ac: 3,
rc: 22,
dmg: 0,
keys: [
[7, { y: -130, l: -8, tw: -0.5, Nu: 120, Nf: 20, cs: 0, ca: 110, cr: 420 }],
[12.6, { y: -330, l: 44, p: 22, tw: 0.9, Nu: -50, Nf: 6, ca: -62, cr: 330, x: 40, Lx: S.Lx + 60, Rr: -52, f: "shout" }, "x"],
[22, { y: -320 }],
[32, { cs: 1, cr: 225 }]
],
ev: [
[
13,
p => {
fxGround(p.x + p.f * 420, 0.35, p.c.glow);
SND.chain(1.3);
const o = other(p);
traps = traps.filter(q => q.own !== p);
traps.push({
own: p,
t: 0,
kind: "web",
x: cl(p.x + p.f * (s === 0 ? 700 : s === 1 ? 1150 : Math.max(500, Math.abs(o.x - p.x))), -ARENA, ARENA),
dmg: 66 + 14 * s
});
}
]
]
})
),
super: B({
name: "",
hit: "C",
rank: 5,
super: 1,
st: 8,
ac: 8,
rc: 34,
dmg: 50,
hs: 44,
bs: 24,
big: 1,
inv: [0, 12],
keys: [
[4, { y: -250, l: -10, tw: -0.8, Nu: 164, Nf: 20, x: -20 }],
[8.6, { x: 120, l: 46, p: 22, tw: 1.1, Nu: 2, Nf: 2, Lx: S.Lx + 130, y: -270, Rr: -60, f: "shout" }, "x"],
[18, { l: 44 }],
...out(8, 0, 1700)
]
}),
jS: J({
name: "Hayabusa",
rank: 4,
dive: 1,
ghost: 1,
st: 9,
ac: 34,
rc: 8,
dmg: 76,
hs: 26,
bs: 15,
big: 1,
kd: 1,
ev: DIVE,
keys: [
[5, { ...F.BALL, rot: 180, cs: 0, cr: 200 }],
[
9,
{
rot: 360,
l: 64,
p: 44,
n: -40,
Su: -46,
Sf: 8,
w: -22,
Nu: 150,
Nf: 10,
ca: 140,
cr: 420,
Lh: -120,
Ln: 20,
Rh: -146,
Rn: 10,
Lr: -60,
Rr: -80,
f: "shout"
},
"x"
],
[43, {}]
]
}),
// for her scenes: both arms spread, and the pull
spread: B({
noHit: 1,
st: 8,
ac: 3,
rc: 60,
dmg: 0,
keys: [
[8, { y: -60, l: -14, p: -8, n: -12, tw: 0, Su: 20, Sf: 20, w: 60, Nu: 150, Nf: 20, cs: 0, ca: 120, cr: 300, f: "shout" }, "x"],
[60, { l: -12 }]
]
}),
tug: B({
noHit: 1,
st: 7,
ac: 3,
rc: 40,
dmg: 0,
keys: [
[3, { l: 34, tw: 0.8, Nu: 0, Nf: 10, cs: 0 }],
[8, { y: -250, l: -30, p: -10, tw: -0.7, Nu: -160, Nf: 90, Rx: S.Rx - 80, ca: 0, cr: 900, f: "shout" }, "x"],
[36, { l: -26 }]
]
})
};
},
// the web that comes out of the ground
trap(g, q, t) {
const c = q.own.c.glow,
on = q.t < 0.72,
k = on ? q.t / 0.72 : cl(1 - (q.t - 0.72) / 0.38);
g.lineCap = "round";
for (let i = 0; i < 9; i++) {
const a = (i - 4) / 4,
h = on ? 30 + k * 90 * Math.abs(Math.sin(t * 23 + i)) : 1500 * (1 - Math.pow(1 - cl((q.t - 0.72) / 0.09), 2)),
x0 = q.x + a * 330,
x1 = q.x + a * (on ? 300 : 120) + Math.sin(i * 3) * 40;
for (const [w, cc] of [
[22, "#1a1138"],
[11, on ? `rgba(${c},.9)` : q.own.c.steel[1]]
]) {
g.strokeStyle = cc;
g.globalAlpha = on ? 0.95 : k;
g.lineWidth = w;
g.setLineDash([26, 16]);
g.beginPath();
g.moveTo(x0, F0 + 8);
g.quadraticCurveTo(x0 + a * 90, F0 - h * 0.5, x1, F0 - h);
g.stroke();
}
}
g.setLineDash([]);
g.strokeStyle = `rgba(${c},${on ? 0.35 + 0.5 * k : k})`;
g.lineWidth = on ? 8 : 18;
g.beginPath();
g.ellipse(q.x, F0, on ? 360 - 90 * k : 380, on ? 54 : 62, 0, 0, TAU);
g.stroke();
g.globalAlpha = 1;
return true;
},
scenes: {
// Hebi, stronger: the chain holds, lightning runs along it, she reels him in to the blade
hebi: {
len: 142,
beats: [84],
k: 1.5,
steps: () =>
steps_(
[
0,
(p, v, k) => {
k(24);
stage_("void");
v.ts = 9;
v.tk = 0.3;
p.x = v.x - p.f * 1650;
if (Math.abs(p.x) > ARENA + 200) {
const e = p.x - Math.sign(p.x) * (ARENA + 200);
p.x -= e;
v.x -= e;
}
act(p, "M", 2);
jumpTo(p, 11);
act(v, "held", 2);
SND.chain(1.4);
look_("mid", 820, 2000, 14);
}
],
...[10, 16, 22, 28, 34, 40].map((t, i) => [
t,
(p, v, k) => {
k(6);
const h = p.b.hands.N,
a = at2(p, p.b, h);
fxBolt(a[0], a[1], v.x, F0 - 880, i % 2 ? "255,255,255" : p.c.glow);
shk = Math.max(shk, 8);
sparks_(v.x, F0 - 860, 8, 2600, p.c.glow);
tone(1400 + i * 180, 0.08, 0.15, 0, 300, "sawtooth");
noise(0.12, 3600, "highpass", 0.25);
jolt_(v.x, F0 - 860, 0.3);
}
]),
[
48,
(p, v) => {
act(p, "tug", 2);
act(v, "fly", 2);
SND.chain(1.6);
SND.swish(1.2);
stage_("speed", "176,132,255");
look_("mid", 860, 1500, 9, 0.05 * p.f);
}
],
[
70,
p => {
act(p, "H", 2);
p.anim = p.c.mv.L.anim;
jumpTo(p, 1);
}
],
...cut_(84, "jH", { dmg: 0, lead: 8, d: 430, v: "fly", hs: 16, big: 1, fx: (p, v, x, y) => {} }).map((e, i) =>
i
? [
84,
(p, v, k) => {
const x = v.x,
y = F0 - 860;
act(p, "jH", 1);
jumpTo(p, 11);
v.y = -300;
k(64);
fxSlash(x, y, -1.1 * p.f, 2400, p.c.glow, 1.6);
crash_(p, x, y, 1, { hs: 17 });
v.ts = 0;
act(v, "fly", 1);
v.vy = 2600;
v.vx = p.f * 700;
look_("mid", 820, 2200, 12);
}
]
: e
),
[
92,
(p, v) => {
quake(p, (v.x - p.x) * p.f, 24);
}
],
[100, () => stage_("speed", "176,132,255", 0)]
),
each(p, v, t, f) {
if (t > 4 && t < 70) {
const h = at2(p, p.b, p.b.hands.N);
p.lock = [v.x, F0 + v.y - 880];
} else p.lock = null;
if (t >= 48 && t < 82) {
v.x = glide_(v.x, p.x + p.f * 430, 0.13, f);
v.y = -300 * sm01(48, 58, t);
P_("leaf", v.x + rnd(-200, 200), F0 + v.y - rnd(400, 1200), 0.18, rnd(200, 460), 200, { al: 0.6 });
}
}
},
// Tsubame, stronger: a ring of blades around him, higher at each turn
swallow: {
len: 146,
beats: [86],
k: 1.4,
steps: () =>
steps_(
[
0,
(p, v, k) => {
k(20);
stage_("moon");
act(v, "fly", 2);
v.y = -160;
act(p, "sp22", 2);
jumpTo(p, 6);
SND.wind();
look_(v, () => -v.y + 620, 2300, 9);
}
],
...[8, 17, 26, 35, 44, 53, 62].map((t, i) => [
t,
(p, v, k) => {
k(9);
const y = F0 + v.y - 640,
s = i % 2 ? -1 : 1;
fxSlash(v.x, y, [0.4, -0.5, 1, -0.1, 0.8, -0.9, 0.2][i], 1500, p.c.glow);
p.f = s * scene_.f0;
p.x = v.x - p.f * 480;
p.y = v.y + 120;
act(p, "sp22", 1);
jumpTo(p, 9);
p.gT = 0.3;
SND.steel(0.5);
SND.swish(0.8);
act(v, "fly", 1);
hs = Math.max(hs, 3);
P_("shock", v.x, y, 0.3, 120, 620, { flat: 0.34, rgb: p.c.glow });
}
]),
[
70,
(p, v) => {
p.f = scene_.f0;
act(p, "jH", 2);
p.x = v.x - p.f * 330;
p.y = v.y - 560;
p.gT = 0.6;
slow_(0.35, 0.3);
look_(v, () => -v.y + 760, 1700, 10, 0.07 * p.f);
}
],
[
86,
(p, v, k) => {
const y = F0 + v.y - 600;
jumpTo(p, 11);
k(56);
fxSlash(v.x, y, -1.3 * p.f, 2700, p.c.glow, 1.7);
crash_(p, v.x, y, 0.8, { hs: 15 });
v.vy = 6400;
v.y = Math.min(v.y, -10);
look_(v, () => Math.max(760, -v.y + 500), 2500, 14);
}
],
[
96,
(p, v) => {
quake(p, (v.x - p.x) * p.f, 40);
act(p, "jS", 2);
jumpTo(p, 9);
p.vyS = 1;
}
],
[
108,
p => {
act(p, "heavy", 2);
p.y = 0;
}
],
[118, () => {}]
),
each(p, v, t, f) {
if (t < 86) {
v.y = -160 - 1700 * sm01(0, 68, t);
if (t < 70) p.y = v.y + 120 + Math.sin(t) * 20;
else p.y = v.y - 560 + 160 * sm01(80, 86, t);
} else if (t >= 96 && t < 108) p.y = Math.min(0, p.y + 440 * f);
}
},
// Kagerō, stronger: there are five of her
shades: {
len: 138,
beats: [82],
k: 1.5,
steps: () => {
const at = [
[1, 0],
[-1, 0],
[1, -520],
[-1, -420],
[1, 0],
[-1, -600]
];
return steps_(
[
0,
(p, v) => {
stage_("void");
v.ts = 9;
v.tk = 0.12;
act(v, "stun", 2);
look_("mid", 860, 1900, 14);
post.to = 0.35;
vanish(p);
SND.wind();
}
],
...at.map(([s, y], i) => [
10 + i * 9,
(p, v, k) => {
p.f = s * scene_.f0;
p.y = y;
p.x = v.x - p.f * 440;
vanish(p, 1);
const m = ["L", "cL", "jH", "jL", "L", "jH"][i];
act(p, m, 1);
jumpTo(p, m_(p, m).st);
p.gT = 1;
k(11);
fxSlash(v.x, F0 - 860 + rnd(-240, 240), rnd(-1.2, 1.2), 1700, i % 2 ? "255,255,255" : p.c.glow, 1.2);
hs = Math.max(hs, 4);
shk = 12;
SND.steel(0.6);
act(v, i % 2 ? "hitH" : "hitL", 1);
}
]),
[
66,
(p, v) => {
p.f = scene_.f0;
p.x = v.x + p.f * 760;
p.y = 0;
p.f *= -1;
vanish(p, 1);
act(p, "tug", 2);
act(v, "held", 2);
look_("mid", 820, 1650, 10);
p.f0_ = 1;
SND.chain(1.3);
}
],
[
82,
(p, v, k) => {
k(50);
const y = F0 - 840;
for (let i = 0; i < 6; i++) fxSlash(v.x, y, i * 0.52 - 1.4, 2000, i % 2 ? p.c.glow : "255,255,255", 1.5);
crash_(p, v.x, y, 1, { hs: 18, n: 8 });
post.to = 1;
v.ts = 0;
act(v, "fly", 1);
v.y = -4;
v.vy = -1700;
v.vx = p.f * 500;
stage_("burst", "176,132,255");
}
],
[104, () => stage_("burst", "176,132,255", 0)]
);
},
each(p, v, t) {
p.lock = t > 66 && t < 84 ? [v.x, F0 - 860] : null;
if (t > 112 && p.f0_) {
p.f0_ = 0;
}
}
},
// Senja: a thousand snakes. Chains from everywhere; he hangs in the middle of the web, and she pulls
super: {
len: 300,
beats: [214],
k: 3,
steps: () =>
steps_(
[
0,
(p, v) => {
stage_("void");
v.ts = 9;
v.tk = 0.2;
act(v, "held", 2);
act(p, "M", 2);
jumpTo(p, 11);
p.x = v.x - p.f * 1300;
look_("mid", 820, 2100, 14);
SND.chain(1.5);
scene_.C = [];
}
],
[
16,
p => {
act(p, "spread", 3);
SND.wind();
fxCharge(p.x, F0 - 900, 40, p.c.glow, 0.5);
}
],
...[...Array(22)].map((_, i) => [
30 + i * 4.4 - (i > 8 ? (i - 8) * 1.2 : 0),
(p, v, k) => {
const a = i * 2.4 + 0.4,
r = 2600,
x = v.x + rnd(-110, 110),
y = F0 + v.y - rnd(520, 1150);
scene_.C.push({ a, x, y, X: x + Math.cos(a) * r, Y: y + Math.sin(a) * r * 0.8, t: scene_.t });
k(7);
SND.chain(0.8);
SND.fist(0.5);
sparks_(x, y, 9, 2600, p.c.glow);
star_(x, y, 190, p.c.glow, a);
shk = Math.max(shk, 8);
jolt_(x, y, 0.25);
if (i === 10) look_("mid", 1050, 2500, 6);
if (i % 5 === 0) act(v, "held", 1);
}
]),
[
122,
(p, v) => {
look_(p, 900, 1150, 40, -0.05 * p.f);
act(p, "tug", 9);
p.anim = p.c.mv.spread.anim;
p.s = 10;
stage_("burst", "120,70,200", 0.6);
}
],
...[0, 1, 2, 3, 4, 5].map(i => [
134 + i * 5,
(p, v, k) => {
for (let j = 0; j < 4; j++) {
const c = scene_.C[(i * 4 + j) % 22];
fxBolt(c.X * 0.4 + c.x * 0.6, c.Y * 0.4 + c.y * 0.6, c.x, c.y, j % 2 ? "255,255,255" : p.c.glow);
}
k(7);
SND.beep(200 + i * 40, 0.08, 1.5);
noise(0.12, 3600, "highpass", 0.3);
shk = Math.max(shk, 10);
}
]),
[150, () => look_("mid", 1050, 2500, 9)],
[
176,
(p, v) => {
act(p, "tug", 3);
jumpTo(p, 3);
p.anim = p.c.mv.tug.anim;
slow_(0.3, 0.5);
SND.wind();
}
],
[
214,
(p, v, k) => {
const y = F0 + v.y - 820;
act(p, "tug", 1);
jumpTo(p, 8);
k(104);
scene_.cut = scene_.t;
kanji("千蛇", "#c9a6ff", 1200);
SND.gong();
SND.chain(2);
for (let i = 0; i < 11; i++) fxSlash(v.x, y, i * 0.285 - 1.4, 2900, i % 3 ? p.c.glow : "255,255,255", 1.8);
crash_(p, v.x, y, 1.6, { hs: 25, n: 11 });
v.ts = 0;
act(v, "fly", 1);
v.vy = 5200;
stage_("burst", "176,132,255");
look_("mid", 900, 2500, 12);
}
],
[224, (p, v) => quake(p, (v.x - p.x) * p.f, 40)],
[246, () => stage_("burst", "176,132,255", 0)],
[262, () => {}]
),
each(p, v, t) {
if (t < 214) {
v.y = -460 * sm01(20, 60, t) - 20 * Math.sin(t * 0.12);
if (t > 176 && p.s > 3) p.s = 3;
}
p.lock = t < 16 ? [v.x, F0 + v.y - 860] : null;
},
// the chains themselves, over the picture
over(g, p, v, t) {
const C = scene_.C || [],
q = scene_.cut ? cl((t - scene_.cut) / 14) : 0;
if (q >= 1) return;
g.lineCap = "round";
for (const c of C) {
const u = cl((t - c.t + 2) / 3),
dy = v.y + 0,
x = c.x,
y = c.y + (scene_.cut ? 0 : v.y - (c.v0 === undefined ? (c.v0 = v.y) : c.v0)),
X = lerp(c.X, x, q),
Y = lerp(c.Y, y, q),
ex = lerp(X, x, u),
ey = lerp(Y, y, u);
g.globalAlpha = 1 - q * q;
for (const [w, cc, d] of [
[30, "#1a1138", []],
[17, p.c.steel[0], [34, 20]],
[8, p.c.steel[1], [34, 20]]
]) {
g.strokeStyle = cc;
g.lineWidth = w;
g.setLineDash(d);
g.beginPath();
g.moveTo(X, Y);
g.lineTo(ex, ey);
g.stroke();
}
}
g.setLineDash([]);
g.globalAlpha = 1;
}
}
}
};
// she goes, or comes: a burst of violet smoke and a few leaves of light
const vanish = (p, back) => {
const y = F0 + p.y - 720;
smoke_(p.x, y + 300, back ? 6 : 12, 1500, { s: back ? 130 : 190, rgb: "120,92,190", back: 1 });
for (let i = 0; i < 10; i++)
P_("leaf", p.x + rnd(-120, 120), y + rnd(-500, 500), 0.25, rnd(100, 380), 60, { ro: Math.PI / 2, rgb: p.c.glow, al: 0.8 });
P_("glow", p.x, y, 0.3, 300, 620, { rgb: p.c.glow, al: 0.8 });
SND.swish(1);
noise(0.3, 700, "lowpass", 0.4, 0, 0.8, 0.5);
};

// ── 鬼 Goriki: the giant and his iron club. Slow, armoured, and nothing under his blows stays where it was ──
// ── The ground he breaks ──
// H, -> H and the slam (sp1) that reach the ground leave a stone standing there (two at most, 5 s). His kick (K, low K) with a stone
// in front of him sends it: low and fast. Any blow of the other one breaks it, and so does the wave of a slam.
const STONE_KEY = /^(H|fH|sp1\d)$/,
STONE_AT = 1050,
STONES = [
[
[-150, 0],
[-172, -120],
[-84, -262],
[40, -286],
[150, -170],
[164, -20],
[110, 0]
],
[
[-170, 0],
[-140, -170],
[-30, -232],
[96, -262],
[178, -110],
[150, 0]
]
];
const stoneDraw = (g, x, y, i, ro, al, c) => {
const P = STONES[i % 2];
g.save();
g.translate(x, y);
g.rotate(ro);
g.globalAlpha = al;
for (const [L, f] of [
[P, "#5b5670"],
[[P[1], P[2], P[3], [10, -150], [-60, -110]], "#8f8aa6"],
[[P[3], P[4], P[5] || P[4], [40, -40], [10, -150]], "#3d394f"]
]) {
g.fillStyle = f;
g.beginPath();
L.forEach(q => g.lineTo(q[0], q[1]));
g.closePath();
g.fill();
}
g.strokeStyle = "#1a1530";
g.lineWidth = 11;
g.lineJoin = "round";
g.beginPath();
P.forEach(q => g.lineTo(q[0], q[1]));
g.closePath();
g.stroke();
// the heat of the club still in its cracks
g.strokeStyle = `rgba(${c},.9)`;
g.lineWidth = 9;
g.beginPath();
g.moveTo(-70, -20);
g.lineTo(-30, -100);
g.lineTo(20, -120);
g.lineTo(60, -210);
g.stroke();
g.restore();
};
const gorikiKit = {
mine: p => STAND.filter(q => q.stone && q.own === p && q.t < q.life),
put(p, x) {
const L = gorikiKit.mine(p);
if (L.length > 1) L[0].t = L[0].life + 1;
stand_({
x: cl(x, -ARENA + 100, ARENA - 100),
own: p,
stone: did(p, "stone"),
life: 5,
// the other one's blows break it, if they come low enough
step(q) {
const o = other(p),
m = o.mv;
if (o.st !== "move" || !m || m.noHit || !m.reach || o.s < m.st || o.s > m.st + (m.ac || 0)) return;
const dx = (q.x - o.x) * o.f;
if (dx > -100 && dx < m.reach && (!m.span || m.span[0] < 300)) {
q.t = q.life + 1; // (gone at once: it breaks only once)
did(p, "broken");
}
},
draw: (g, q, u) => stoneDraw(g, q.x, F0 + 10 + 260 * (1 - Math.min(1, q.t * 7)), q.stone, 0, cl(u * q.life * 2), p.c.glow),
end(q) {
if (q.sent) return;
smoke_(q.x, F0 - 120, 10, 900, { s: 120 });
for (let i = 0; i < 9; i++)
P_("rock", q.x + rnd(-120, 120), F0 - rnd(40, 220), rnd(0.5, 0.9), rnd(20, 46), 14, {
vx: rnd(-700, 700),
vy: rnd(-1500, -500),
g: 5200,
vr: rnd(-12, 12),
add: 0
});
SND.drum(0.6);
}
});
},
step(p, o, d) {
const k = p.k,
m = p.mv;
if (p.st !== "move" || !m) {
k.done = null;
return;
}
if (STONE_KEY.test(m.key) && k.done !== m && p.s >= m.st + (m.ac || 0)) {
k.done = m;
gorikiKit.put(p, p.x + p.f * STONE_AT);
}
if (!/^c?K$/.test(m.key) || k.done === m) return;
// his foot finds it: he steps to it while he winds up
const q = gorikiKit.mine(p).find(q => q.t > 0.2 && (q.x - p.x) * p.f > 60 && (q.x - p.x) * p.f < 1250);
if (!q) return;
if (p.s < m.st) p.x += p.f * cl((q.x - p.x) * p.f - 620, 0, 3400 * d);
else if ((q.x - p.x) * p.f < 960) {
k.done = m;
q.sent = 1;
q.t = q.life + 1;
shoot(p, { kind: "stone", x: q.x, v: 3300, h: 190, dmg: 52, hs: 26, bs: 15, low: m.key === "cK", life: 1.3, stone: q.stone });
fxHit(q.x, F0 - 190, 1.2, p.c.glow, p.f);
SND.boom(0.5);
shk = Math.max(shk, 10);
did(p, "kick");
}
},
play(p, o, a, c) {
const q = gorikiKit.mine(p).find(q => (q.x - p.x) * p.f > 60 && (q.x - p.x) * p.f < 1250);
if (q && free(p) && !c.cmd && Math.abs(o.x - p.x) > 700 && Math.random() < 0.02 + level * 0.03) c.cmd = { id: "K", s: 0 };
}
};
CH.goriki = {
kit: gorikiKit,
shot(g, s) {
if (s.kind !== "stone") return false;
stoneDraw(g, s.x, F0 - s.h + 130, s.stone, s.t * 14 * s.f, 1, CH.goriki.glow);
return true;
},
name: "GORIKI",
kanji: "鬼",
style: "Giant iron club",
line: "One blow of his is worth three of yours: he walks through hits, shakes the ground, throws you like a rag.",
superName: "Jigoku-mon",
// what only he can do, as the menu says it (L M H K S...: his keys; ~: a word between two)
own: {
name: "The stones he raises",
keys: ["H", "~then", "K"],
text: "A heavy blow leaves a stone standing. Kick it, and it flies.",
did: "kick"
},
size: 1.07,
under: 1,
hp: 1120,
walk: 560,
back: 460,
jump: 2260,
w: 840,
tall: 1640,
duck: 0.64,
hurt: 380,
glow: "255,84,70",
core: "255,214,170",
stars: [5, 1, 3],
weapon: { tip: [1070, 0], near: [470, 0] },
blunt: 1,
leg: 0.86,
lie: -160,
lieW: -176,
eye: 20,
S: { y: -26, p: 2, l: 12, n: -4, tw: 0.05, Su: -38, Sf: 100, w: 151, Nu: -104, Nf: 46, Lx: 150, Rx: -170, Rr: -14 },
C: { y: -270, p: 12, l: 32, n: -10, Su: -26, Sf: 96, w: 148, Nu: -84, Nf: 60, Lx: 210, Rx: -200, Rr: -34 },
AIR: { l: 14, p: 4, Lh: -46, Ln: 70, Rh: -98, Rn: 66, Lr: -16, Rr: -40, Nu: -20, Nf: 40 },
TUCK: { Lh: -16, Ln: 96, Rh: -44, Rn: 100, l: 22 },
BALL: { Lh: 0, Ln: 112, Rh: -20, Rn: 116, l: 40, n: 26, Nu: -40, Nf: 90 },
DROP: { Lh: -68, Ln: 30, Rh: -98, Rn: 36, Lr: -20, Rr: -32, l: 8 },
// the club stands between him and you
GUARD: {
y: -86,
l: 12,
p: 6,
n: 6,
tw: 0.5,
Su: 4,
Sf: 76,
w: -84,
Nu: -40,
Nf: 86,
N: "open",
Lx: 160,
Rx: -200,
Rr: -20,
wg: 200,
o: "front"
},
CGUARD: { y: -280, l: 26, p: 12, n: 0, Su: 14, Sf: 78, w: -80, Nu: -40, Nf: 90, N: "open", wg: 330, o: "front" },
JOLT: { Su: -6, Sf: 90, w: -92 },
PARRY: { y: -90, l: 0, tw: -0.4, Su: -30, Sf: 116, w: 128, Nu: -70, Nf: 104, N: "open", o: "main" },
BEAT: [
[{ Nu: 40 }, { y: -110, l: 22, tw: 0.9, Nu: -6, Nf: 18, N: "open", x: 40 }, { Nu: -30 }],
[{ Nu: -60 }, { y: -40, l: -6, tw: 0.6, Nu: 58, Nf: 20, N: "open", x: 30 }, { Nu: 80 }],
[{ w: 120 }, { y: -150, l: 28, tw: -0.2, Su: -16, Sf: 14, w: -20, x: 36, o: "front" }, { w: -30 }]
],
G: { s: 118, up: 38, run: 205, runUp: 92, heavy: 1 },
gait: { bob: 16, sway: 3, a: { Nu: -112 }, b: { Nu: -94 } },
RUN: { y: -70, l: 30, p: 12, n: -14, w: 158 },
stride: { bob: 44, tw: 0.16, a: { Nu: -140, Nf: 60 }, b: { Nu: -60, Nf: 80 } },
last: { move: "H", from: 1500, line: -1.1, quake: 900 },
ai: { far: ["sp1", "sp5", "sp3", "sp5"] },
mouth: [-82, 40],
rush: { keys: ["L", "K", "L", "M", "cL", "H"], gap: 21, end: "cH", wait: 32 },
po(S, C, c, back) {
return {
// a mountain that breathes
stand: cycle(
S,
[
[0, { y: S.y, l: S.l, Su: S.Su, Nu: S.Nu }],
[0.5, { y: S.y - 15, l: S.l + 3.4, n: S.n - 4, Su: S.Su - 5, w: S.w - 3, Nu: S.Nu + 7, Nf: S.Nf + 6 }]
],
168
),
// the club falls, the ground answers, up it goes on the shoulder
intro: c(
[
[10, {}],
[18, { Su: -60, w: -52, f: "closed", o: "front" }, "x"],
[34, {}],
[44, { Su: -50, w: -50, l: 26, y: -120 }],
[54, { Su: 40, Sf: 40, w: 96, l: -10, y: -20, f: "shout", o: "front" }],
[62, { o: "main", Su: -30, Sf: 104, w: 156, l: 14, y: -110, f: "calm" }],
[78, S, "s"]
],
80,
{ ...S, y: -10, l: 2, n: -8, Su: -20, Sf: 70, w: 80, Lx: 120, Rx: -130, o: "front" }
),
// both arms wide, he roars
win: c(
[
[12, { y: -140, l: 36, n: -14, Nu: -60, Nf: 100 }],
[
26,
{
y: -20,
l: -16,
p: -6,
n: 22,
tw: 0,
Su: 14,
Sf: 50,
w: 112,
Nu: 24,
Nf: 60,
N: "fist",
Lx: 190,
Rx: -190,
Rr: 0,
f: "shout",
o: "main"
},
"x"
],
[70, { l: -12, n: 18 }],
[96, { ...S, f: "calm" }, "s"]
],
1e6
),
hitH: c(
[
[2.4, { f: "hurt", y: S.y - 14, l: -16, p: -8, n: 26, tw: -0.3, Nu: -60, Nf: 70, Rx: S.Rx - 60, Lr: 8 }, "x"],
[10, { l: -8 }],
[20, { Rx: S.Rx - 60, Lr: 0 }],
[24, { Ry: 18, f: "calm" }],
[29, back, "s"]
],
29
),
heavy: c(
[
[0, { y: S.y - 60 }],
[2.4, { y: -300, l: 44, p: 14, n: -14, Lx: S.Lx + 50, Rx: S.Rx - 60, Nu: -60, Nf: 30, N: "fist" }],
[9, { y: -280 }],
[23, back, "s"]
],
23
)
};
},
blows(S, C) {
const F = this,
B = o => blow(F, o),
D = o => blow(F, o, C),
J = o => blow(F, { air: 1, ...o });
const ground = (at, k) =>
[
p => {
quake(p, at * p.c.size, k);
}
][0];
// earth and stones torn out along the way of the club
const dig = (p, at) => {
const x = p.x + p.f * at;
fxGround(x, 0.9);
for (let i = 0; i < 16; i++)
P_("rock", x + rnd(-160, 160), F0 - 20, rnd(0.5, 1.1), rnd(50, 130), 40, {
vx: p.f * rnd(200, 1800),
vy: -rnd(1200, 3600),
g: 6200,
add: 0,
vr: rnd(-9, 9),
floor: 1
});
smoke_(x, F0 - 30, 14, 1900, { s: 150, up: 600 });
};
return {
// the open hand, as wide as a door
L: B({
hit: "N",
st: 7,
ac: 4,
rc: 12,
dmg: 40,
hs: 17,
bs: 13,
push: 700,
keys: [
[3.4, { x: -10, tw: -0.2, l: 4, Nu: -130, Nf: 110, N: "open" }],
[
6.8,
{ x: 96, Lx: S.Lx + 90, l: 26, p: 10, tw: 0.9, n: 8, Nu: -14, Nf: 6, Nz: 1.12, y: -70, Rr: -30, N: "open", f: "shout" },
"x"
],
[11, { l: 24 }]
]
}),
// straight ahead, from the shoulder
M: B({
hi: 1,
st: 13,
ac: 4,
rc: 20,
dmg: 80,
hs: 22,
bs: 16,
push: 900,
big: 1,
keys: [
[8, { x: -20, y: -90, l: -4, p: -4, tw: 0.4, Su: -6, Sf: 112, w: 138, Nu: -60, Nf: 70 }],
[11, { Lx: S.Lx + 70, Ly: 44 }],
[
14,
{
x: 130,
Lx: S.Lx + 170,
Ly: 0,
y: -130,
l: 28,
p: 10,
tw: -0.4,
Su: -6,
Sf: 10,
w: 6,
Nu: -140,
Nf: 40,
Rr: -36,
o: "front",
f: "shout"
}
],
[17.5, { l: 34, Su: -22, w: -24 }],
[24, { w: -30 }],
[30, { Su: 0, Sf: 70, w: 60 }],
[33, { o: "main" }]
]
}),
// both hands, over the head, into the ground
H: B({
next: "sp51",
st: 19,
ac: 4,
rc: 30,
dmg: 132,
hs: 30,
bs: 20,
push: 1100,
big: 1,
kd: 1,
armor: [9, 20],
keys: [
[7, { y: -150, l: 18, p: 8, tw: 0.2, Su: -20, Sf: 104, w: 146 }],
[13, { x: 0, y: 6, l: -20, p: -8, n: 14, tw: 0, Su: 72, Sf: 54, w: 128, Nk: 1, Ng: -260, Lr: 14, f: "shout" }],
[16, { Lx: S.Lx + 90, Ly: 90, w: 134 }],
[20, { x: 180, Lx: S.Lx + 230, Ly: 0, Lr: 0, y: -240, l: 40, p: 14, n: -10, Su: -12, Sf: 10, w: -8, Rr: -44, o: "front" }],
[22.4, { x: 190, y: -300, l: 54, Su: -34, w: -37 }, "x"],
[34, { y: -280, l: 50 }],
[42, { Nk: 0, Su: -10, Sf: 80, w: 70, l: 20 }],
[45, { o: "main" }]
],
ev: [
[
22,
p => {
quake(p, 1330, 34);
dig(p, 1330);
}
]
]
}),
// a foot like a ram
K: B({
kick: 1,
hit: "R",
st: 10,
ac: 4,
rc: 19,
dmg: 74,
hs: 22,
bs: 16,
push: 1500,
keys: [
[6, { x: 20, y: -20, l: -2, p: -4, Rk: 1, Rh: 0, Rn: 104, Rr: 0, Lx: S.Lx + 30, o: "kick" }],
[10.8, { x: 210, y: 0, l: -20, p: -16, n: 10, Rh: 14, Rn: 2, Rr: 84, Rz: 1.3, Nu: -140, Nf: 50, f: "shout" }, "x"],
[15, { Rh: 0 }],
[21, { Rh: -46, Rn: 90, Rr: 10, l: 16 }],
[27, { o: "main" }]
]
}),
cL: D({
hit: "N",
low: 1,
st: 6,
ac: 4,
rc: 11,
dmg: 36,
hs: 15,
bs: 12,
keys: [
[3.4, { Nu: -150, Nf: 100, N: "open", tw: -0.2 }],
[6.8, { x: 70, l: 50, p: 18, tw: 1, Nu: -32, Nf: 4, N: "open", Nz: 1.1, Lx: C.Lx + 70 }, "x"],
[11, { l: 48 }]
]
}),
// the end of the club, along the ground
cM: D({
low: 1,
st: 13,
ac: 4,
rc: 21,
dmg: 72,
hs: 22,
bs: 15,
push: 900,
big: 1,
keys: [
[7, { x: -40, l: 22, tw: -0.3, Su: -76, Sf: 92, w: -9, Nk: 1, Ng: -230, o: "front", y: -300 }],
[13.6, { x: 150, l: 44, p: 18, tw: 0.4, Su: -26, Sf: 6, w: -17, Lx: C.Lx + 160, Rr: -50, f: "shout" }, "x"],
[19, { l: 42 }],
[29, { Nk: 0, Su: -10, Sf: 80, w: 70 }],
[32, { o: "main" }]
],
ev: [
[
13,
p => {
smoke_(p.x + p.f * 900, F0 - 10, 10, 1500, { flat: 1 });
}
]
]
}),
// torn out of the earth, up to the sky
cH: D({
next: "sp51",
up: 1,
st: 14,
ac: 5,
rc: 31,
dmg: 126,
hs: 30,
bs: 18,
launch: -2700,
big: 1,
armor: [6, 15],
keys: [
[6, { y: -330, l: 48, p: 16, tw: -0.2, Su: -54, Sf: 18, w: -32, o: "front", Nk: 1, Ng: -240 }],
[11, { y: -360, l: 54, w: -37, Su: -60 }],
[15, { x: 70, y: -120, l: 14, p: 0, Su: 10, Sf: 10, w: 24, Lx: C.Lx + 60, f: "shout" }],
[19, { x: 90, y: 20, l: -22, p: -10, n: 18, Su: 82, Sf: 14, w: 116, Lr: -14, Rr: -30 }],
[28, { w: 132, Su: 88 }],
[38, { Nk: 0, Su: 20, Sf: 80, w: 140, y: -120, l: 10 }],
[41, { o: "main" }]
],
ev: [[12.6, p => dig(p, 1150)]]
}),
cK: D({
kick: 1,
hit: "L",
low: 1,
kd: 1,
st: 12,
ac: 4,
rc: 21,
dmg: 76,
hs: 22,
bs: 14,
keys: [
[7, { y: -60, l: -10, p: -6, Lk: 1, Lh: 20, Ln: 76, Lr: 0, o: "main", f: "shout" }],
[12.4, { x: 90, y: -230, l: 30, p: 12, Lk: 0, Lx: S.Lx + 250, Ly: 0, Lr: 0, Lz: 1.12, Rr: -44 }, "x"],
[20, { l: 34 }]
],
ev: [[12.4, p => quake(p, 430, 16)]]
}),
// a whole giant leaves the ground, and comes back
fH: B({
over: 1,
st: 25,
ac: 4,
rc: 26,
dmg: 122,
hs: 28,
bs: 17,
big: 1,
kd: 1,
leap: [8, 24.5, -420],
keys: [
[6, { y: -260, l: 34, p: 14, w: 150, Su: -30 }],
[
11,
{
x: 80,
y: -20,
Lk: 1,
Rk: 1,
Lh: -40,
Ln: 80,
Rh: -90,
Rn: 80,
l: -16,
p: -6,
n: 12,
Su: 76,
Sf: 50,
w: 126,
Nk: 1,
Ng: -260,
f: "shout"
}
],
[20, { x: 300, l: -20, w: 138 }],
[
25.4,
{ x: 420, Lk: 0, Rk: 0, Lx: S.Lx + 440, Rx: S.Rx + 380, y: -330, l: 52, p: 16, Su: -30, Sf: 10, w: -36, o: "front", Rr: -40 },
"x"
],
[38, { y: -310 }],
[46, { Nk: 0, Su: -10, Sf: 80, w: 80, l: 20 }],
[49, { o: "main" }]
],
ev: [
[
8,
p => {
smoke_(p.x, F0 - 10, 12, 1300, { flat: 1 });
SND.drum(0.4);
}
],
[
25,
p => {
quake(p, 1300, 38);
dig(p, 1300);
}
]
]
}),
jL: J({
hit: "N",
st: 6,
ac: 7,
rc: 9,
dmg: 42,
hs: 18,
bs: 12,
keys: [
[3.4, { Nu: 60, Nf: 80, N: "open", tw: -0.2 }],
[7, { Nu: -26, Nf: 8, N: "open", l: 28, tw: 1, Nz: 1.1 }, "x"],
[14, { Nu: -34 }]
]
}),
jM: J({
st: 11,
ac: 6,
rc: 13,
dmg: 72,
hs: 21,
bs: 14,
keys: [
[7, { Su: 30, Sf: 90, w: 130, l: -4 }],
[12, { Su: -16, Sf: 10, w: -10, l: 30, tw: -0.3, o: "front", f: "shout" }],
[17, { Su: -34, w: -40 }],
[24, { Sf: 70, w: 60 }],
[28, { o: "main" }]
]
}),
jH: J({
st: 15,
ac: 7,
rc: 15,
dmg: 118,
hs: 26,
bs: 17,
spike: 1,
big: 1,
keys: [
[9, { Su: 84, Sf: 54, w: 132, Nk: 1, Ng: -260, l: -22, p: -8, n: 14, Lh: -66, Ln: 96, Rh: -118, Rn: 86, f: "shout" }],
[16, { Su: -10, Sf: 10, w: -4, l: 40, p: 14, o: "front", Lh: -6, Ln: 86, Rh: -66, Rn: 76 }],
[20, { Su: -46, w: -58, l: 54 }]
]
}),
// seated on you
jK: J({
kick: 1,
hit: "L",
st: 7,
ac: 12,
rc: 9,
dmg: 70,
hs: 21,
bs: 14,
keys: [
[4, { Lh: 10, Ln: 110, Rh: 4, Rn: 114, l: 10 }],
[8, { Lh: -24, Ln: 4, Lr: 50, Lz: 1.1, Rh: -32, Rn: 8, Rr: 50, l: -10, p: -10, f: "shout" }, "x"],
[19, { Lh: -26 }]
]
}),
// Jinari: the ground growls, and runs at him
...three("sp1", s =>
B({
name: "Jinari",
st: 21 - 2 * s,
ac: 4,
rc: 27,
dmg: 86 + 10 * s,
hs: 26,
bs: 17,
big: 1,
kd: 1,
armor: [8, 21 - 2 * s],
push: 800,
cine: s === 2 ? "earth" : 0,
keys: [
[7, { y: -170, l: 26, p: 10, w: 148 }],
[14 - 2 * s, { y: 16, l: -22, p: -10, n: 16, Su: 84, Sf: 46, w: 124, Nk: 1, Ng: -260, f: "shout", Lr: 16 }],
[18 - 2 * s, { Lx: S.Lx + 60, Ly: 100 }],
[22 - 2 * s, { x: 130, Lx: S.Lx + 190, Ly: 0, Lr: 0, y: -330, l: 56, p: 16, Su: -36, Sf: 8, w: -38, o: "front", Rr: -48 }, "x"],
[36, { y: -310 }],
[44, { Nk: 0, Su: -10, Sf: 80, w: 80, l: 20 }],
[47, { o: "main" }]
],
ev: [
[
22 - 2 * s,
p => {
quake(p, 1300, 36);
dig(p, 1300);
shoot(p, {
kind: "quake",
v: 1250 + 420 * s,
dmg: 62 + 8 * s,
hs: 24,
bs: 17,
low: 1,
kd: 1,
x: p.x + p.f * 1250,
cine: s === 2 ? "earth" : 0
});
}
]
]
})
),
// Daisharin: the great wheel. Shots break on it
...three("sp2", s =>
B({
name: "Daisharin",
hi: 1,
st: 13 - s,
ac: 26 + 4 * s,
rc: 26,
gap: 8,
multi: 3 + s,
dmg: 38,
push: 300,
last: { dmg: 70 + 10 * s, hs: 30, big: 1, kd: 1, push: 1900, stage: 1 },
hs: 22,
bs: 15,
wheel: 1,
armor: [4, 39 + 4 * s],
big: 1,
cine: s === 2 ? "typhoon" : 0,
keys: [
[6, { y: -190, l: 20, p: 8, tw: -0.6, Su: -20, Sf: 30, w: 168, Nu: -150, Nf: 20 }],
[
12 - s,
{ x: 60, y: -140, Su: 0, Sf: 8, w: 8, l: 10, p: 4, Nu: 178, Nf: 10, N: "open", f: "shout", o: "front", Lx: S.Lx + 60 }
],
...[...Array(7 + s)].map((_, i) => [
16 - s + i * 4,
{
flip: i % 2 ? 1 : -1,
x: 110 + i * 70,
Lx: S.Lx + 110 + i * 70,
Rx: S.Rx + 90 + i * 70,
Ly: i % 2 ? 0 : 26,
Ry: i % 2 ? 26 : 0,
y: -140 - (i % 2) * 20,
w: i % 2 ? 6 : -4
},
"l"
]),
[46 + 3 * s, { flip: 1, y: -190, l: 26, w: -26, Su: -24, Ly: 0, Ry: 0 }],
[54 + 3 * s, { Sf: 80, w: 70, Nu: -80, Nf: 60 }],
[58 + 3 * s, { o: "main" }]
],
ev: [...Array(4 + s)].map((_, i) => [
13 - s + i * 8,
p => {
SND.swish(1.4);
smoke_(p.x, F0 - 16, 8, 1700, { flat: 1 });
P_("shock", p.x, F0 - 720, 0.34, 300, 1500, { flat: 0.3, rgb: p.c.glow, al: 0.8 });
}
])
})
),
// Kattobashi: three steps nothing stops, then a home run
...three("sp3", s =>
B({
name: "Kattobashi",
st: 25 - 2 * s,
ac: 5,
rc: 31,
dmg: 138 + 14 * s,
hs: 32,
bs: 19,
launch: -2500,
push: 2300,
big: 1,
wall: 1,
armor: [2, 29],
cine: s === 2 ? "moon" : 0,
keys: [
[6, { y: -150, l: 26, p: 14, n: -10, tw: -0.5, Su: -150, Sf: 36, w: -166, o: "back", Lx: S.Lx + 150, Ly: 50, x: 80 }],
[9, { Lx: S.Lx + 260, Ly: 0, x: 170, Rx: S.Rx + 40 }],
[13, { Rx: S.Rx + 330, Ry: 70, x: 300 }],
[16 - s, { Rx: S.Rx + 440, Ry: 0, x: 400, y: -210, l: 34, tw: -0.8, Su: -164, w: -172 }],
[20 - s, { Lx: S.Lx + 640, Ly: 60, x: 520 }],
[23 - 2 * s, { Su: -110, Sf: 14, w: -96, o: "front", Lx: S.Lx + 720, Ly: 0, x: 600, l: 20, tw: -0.2, Nk: 1, Ng: -220 }],
[26 - 2 * s, { x: 650, y: -120, l: 0, p: -2, tw: 0.6, Su: -2, Sf: 8, w: 20, f: "shout", Rr: -50 }],
[30 - 2 * s, { x: 670, y: -40, l: -18, p: -8, n: 16, tw: 1, Su: 86, Sf: 26, w: 124 }],
[40, { w: 140, Su: 90, Sf: 40 }],
[50, { Nk: 0, Su: 10, Sf: 90, w: 146, l: 8 }],
[53, { o: "main" }]
],
ev: [
[9, p => quake(p, 250, 10)],
[16 - s, p => quake(p, 60, 12)],
[23.4 - 2 * s, p => dig(p, 60)]
]
})
),
// Gōka: he breathes in, and hell comes out of his mouth. The light one goes over whoever is crouched, the others aim at the belly;
// against someone in the air it aims up
...three("sp5", s => {
const st = 27 - 2 * s,
n = s === 2 ? 1 : 5 + s,
ac = s === 2 ? 14 : n * 5 + 2;
return B({
name: "Gōka",
hit: "N",
beam: 0.8 + 0.15 * s,
hi: s ? 0 : 1,
reach: ARENA * 2,
st,
ac,
rc: 30,
gap: 5,
multi: s === 2 ? 0 : n,
dmg: s === 2 ? 120 : 24,
last: { dmg: 62 + 10 * s, hs: 30, big: 1, kd: 1, push: 1500 },
hs: 24,
bs: 13,
push: 240,
big: 1,
armor: s ? [8, st] : 0,
cine: s === 2 ? "goka" : 0,
keys: [
[8, { x: -30, y: -70, l: -14, p: -6, n: 14, Nu: -136, Nf: 96, N: "fist", Su: -30, Sf: 110, w: 146, Lx: S.Lx + 20 }],
[st - 4, { x: -40, l: -21, p: -9, n: 22, y: -50 }],
[st - 0.6, { x: 70, Lx: S.Lx + 130, y: -180, l: 30, p: 12, n: 2, Nu: -150, Nf: 70, Rr: -36, f: "shout" }, "x"],
[st + ac, { x: 20, l: 23, n: 4 }],
[st + ac + 7, { l: 18, n: -8, x: 30 }],
[st + ac + 20, { f: "closed" }]
],
ev: [
[
1,
p => {
SND.wind();
noise(st / 60, 500, "lowpass", 0.5, 0, 1, 0.2);
}
],
[
st - 1,
p => {
const M = mouthOf(p);
SND.fire(1.3);
SND.boom(0.8);
noise(ac / 60 + 0.3, 900, "lowpass", 1, 0, 1, 0.6);
tone(210, ac / 60 + 0.2, 0.22, 0, 70, "sawtooth");
wave_(M[0], M[1], 0.9, 0.6);
jolt_(M[0], M[1], 0.6);
P_("shock", M[0] + p.f * 60, M[1], 0.4, 120, 900, { rgb: p.c.glow });
smoke_(p.x - p.f * 60, F0 - 10, 12, 1900, { flat: 1 });
}
],
[
st + ac + 6,
p => {
const M = mouthOf(p);
smoke_(M[0], M[1], 6, 260, { s: 90, up: 260 });
}
]
]
});
}),
// Onitsukami: no guard holds against that hand
...three("sp4", s =>
B({
name: "Onitsukami",
hit: "N",
st: 9 - s,
ac: 5,
rc: 29,
dmg: 0,
noHit: 1,
trace: "N",
grab: { range: 1020 + 90 * s, dmg: 150 + 22 * s, scene: s === 2 ? "oni" : "slam" },
armor: s ? [2, 12] : 0,
keys: [
[5, { x: -20, tw: -0.4, l: 0, Nu: -150, Nf: 70, N: "open" }],
[
9.4 - s,
{ x: 210, Lx: S.Lx + 230, l: 34, p: 16, tw: 1.1, Nu: -4, Nf: 4, N: "open", Nz: 1.2, y: -170, Rr: -46, f: "shout" },
"x"
],
[14, { N: "fist", l: 36 }],
[24, { l: 30 }]
]
})
),
super: B({
name: "",
rank: 5,
super: 1,
st: 12,
ac: 6,
rc: 40,
dmg: 70,
hs: 44,
bs: 26,
big: 1,
inv: [0, 16],
armor: [0, 18],
keys: [
[6, { y: 20, l: -22, p: -10, n: 16, Su: 84, Sf: 46, w: 124, Nk: 1, Ng: -260, f: "shout" }],
[9, { x: 200, Lx: S.Lx + 240, Ly: 60 }],
[
12.8,
{ x: 420, Lx: S.Lx + 470, Ly: 0, Rx: S.Rx + 240, y: -320, l: 54, p: 16, Su: -32, Sf: 8, w: -34, o: "front", Rr: -48 },
"x"
],
[24, {}],
[40, { Nk: 0, Su: -10, Sf: 80, w: 80 }],
[44, { o: "main" }]
],
ev: [
[
12.6,
p => {
quake(p, 1300, 40);
dig(p, 1300);
}
]
]
}),
jS: J({
name: "Ōiwa",
hit: ["W", "L"],
trace: "W",
rank: 4,
dive: 1,
ghost: 1,
st: 12,
ac: 34,
rc: 14,
dmg: 112,
hs: 28,
bs: 17,
big: 1,
kd: 1,
ev: DIVE,
keys: [
[7, { Su: 84, Sf: 50, w: 128, Nk: 1, Ng: -260, l: -20, p: -8, Lh: -10, Ln: 100, Rh: -30, Rn: 104, f: "shout" }],
[13, { Su: -44, Sf: 6, w: -72, l: 34, p: 12, o: "front", Lh: -30, Ln: 70, Rh: -60, Rn: 80 }, "x"],
[46, {}]
]
}),
// for his scene: he breathes in; it comes out
inhale: B({
noHit: 1,
st: 30,
ac: 3,
rc: 60,
dmg: 0,
keys: [
[14, { x: -20, y: -60, l: -16, p: -7, n: 16, Nu: -130, Nf: 96, N: "fist", Su: -26, Sf: 110, w: 144 }],
[34, { y: -30, l: -24, p: -10, n: 24 }],
[93, { l: -25 }]
]
}),
spit: B({
noHit: 1,
st: 3,
ac: 3,
rc: 200,
dmg: 0,
keys: [
[3, { x: 60, Lx: S.Lx + 130, y: -190, l: 30, p: 12, n: 2, Nu: -150, Nf: 70, Rr: -36, f: "shout", o: "main" }, "x"],
[60, { l: 27 }],
[206, { l: 26 }]
]
}),
// for his scenes: arms up with someone in them, the club planted in the earth, the roar
lift: B({
noHit: 1,
st: 10,
ac: 3,
rc: 90,
dmg: 0,
keys: [
[4, { y: -160, l: 30, tw: 0.9, Nu: -6, Nf: 6, N: "fist", o: "main" }],
[12, { y: -10, l: -12, p: -6, n: 18, tw: 0.6, Nu: 78, Nf: 8, N: "fist", f: "shout" }],
[100, { l: -8 }]
]
}),
dash_: B({
noHit: 1,
st: 6,
ac: 3,
rc: 40,
dmg: 0,
keys: [
[6, { y: -330, l: 62, p: 20, tw: 0.7, Nu: -58, Nf: 4, N: "fist", o: "main", f: "shout", Lx: S.Lx + 80 }, "x"],
[40, {}]
]
}),
plant: B({
noHit: 1,
st: 12,
ac: 3,
rc: 200,
dmg: 0,
keys: [
[7, { y: 20, l: -16, p: -8, n: 16, Su: 80, Sf: 50, w: 96, Nk: 1, Ng: -240, o: "front", f: "shout" }],
[12.6, { y: -190, l: 30, p: 8, n: -8, Su: 0, Sf: 62, w: -90, wg: -60, o: "front" }, "x"],
[60, { y: -180, l: 28 }],
[210, {}]
]
}),
roar: B({
noHit: 1,
st: 10,
ac: 3,
rc: 60,
dmg: 0,
keys: [
[6, { y: -170, l: 38, n: -20, Nu: -60, Nf: 100, N: "fist" }],
[13, { y: -10, l: -18, p: -8, n: 26, tw: 0, Su: 14, Sf: 50, w: 112, Nu: 24, Nf: 60, N: "open", f: "shout" }, "x"],
[60, { l: -14 }]
]
})
};
},
scenes: {
// the plain grab: over his head, then into the ground
slam: {
len: 78,
steps: o => [
[
0,
(p, v) => {
act(p, "lift", 2);
act(v, "held", 2);
v.f = -p.f;
look_("mid", 1000, 2300, 10);
SND.fist();
}
],
[
12,
() => {
SND.wind();
shk = 8;
}
],
[
26,
(p, v) => {
act(p, "dash_", 2);
act(v, "fly", 3);
SND.swish(1.4);
}
],
[
33,
(p, v, k) => {
v.y = 0;
act(v, "fall", 1);
v.s = 3;
k(o.dmg);
quake(p, (v.x - p.x) * p.f, 44);
crash_(p, v.x, F0 - 120, 0.8, { hs: 14, n: 5 });
}
],
[56, () => {}]
],
each(p, v, t) {
if (t <= 26) {
const u = sm01(3, 14, t);
v.x = p.x + p.f * lerp(760, 560, u);
v.y = -760 * u;
v.q.rot = 0;
} else if (t < 33) {
const u = (t - 26) / 7;
v.x = p.x + p.f * (560 + Math.sin(u * Math.PI * 0.5) * 330);
v.y = -860 * (1 - u * u);
}
}
},
// Onitsukami, stronger: a rag doll. Left, right, left, right, then the club
oni: {
len: 196,
beats: [128],
k: 2,
steps: o => {
const T = [34, 48, 60, 71, 81];
return steps_(
[
0,
(p, v) => {
act(p, "lift", 2);
act(v, "held", 2);
v.f = -p.f;
stage_("void");
look_("mid", 1080, 1250, 14, 0.05 * p.f);
SND.fist();
post.to = 0.5;
}
],
[
10,
p => {
P_("flare", p.x + p.f * 150, F0 - 1350, 0.4, 60, 420, { rgb: "255,170,60" });
SND.boom(0.6);
shk = 14;
wave_(p.x, F0 - 1300, 0.6, 0.6);
fxAura(p, 1, p.c.glow, 2);
say4(p, "Onitsukami");
}
],
[
24,
() => {
look_("mid", 820, 2300, 12);
stage_("burst", "160,20,30", 0.8);
}
],
...T.map((t, i) => [
t - 7,
p => {
act(p, "dash_", 1);
p.f = (i % 2 ? -1 : 1) * scene_.f0;
SND.swish(1.5);
}
]),
...T.map((t, i) => [
t,
(p, v, k) => {
k(o.dmg * 0.13);
act(v, "fall", 1);
v.s = 3;
shk = 34 + i * 4;
SND.drum(1);
SND.boom(0.8);
jolt_(v.x, F0 - 200, 0.8);
P_("shock", v.x, F0 - 10, 0.45, 160, 1300, { flat: 0.22, rgb: p.c.glow });
P_("burst", v.x, F0 - 260, 0.16, 300, 900, { rgb: p.c.glow });
P_("crack", v.x, F0 + 14, 2.4, 240, 760, { flat: 0.2, add: 0, fade: 4, back: 1, e: 0.2 });
hs = Math.max(hs, 5);
for (let j = 0; j < 9; j++)
P_("rock", v.x + rnd(-200, 200), F0 - 30, rnd(0.5, 1.2), rnd(50, 140), 30, {
vx: rnd(-1200, 1200),
vy: -rnd(1400, 3800),
g: 6400,
add: 0,
vr: rnd(-9, 9)
});
v.flash = 1;
}
]),
[
92,
(p, v) => {
p.f = scene_.f0;
act(p, "lift", 2);
act(v, "fly", 2);
SND.swish(1.4);
look_(v, () => -v.y + 700, 2500, 10);
}
],
[
100,
p => {
act(p, "sp31", 4);
jumpTo(p, 15);
stage_("void");
SND.wind();
slow_(0.4, 0.45);
}
],
[
128,
(p, v, k) => {
jumpTo(p, 24.6);
const x = v.x,
y = F0 + v.y - 700;
k(o.dmg * 0.6);
kanji("鬼", "#ff5a46", 900);
crash_(p, x, y, 1.4, { hs: 22, n: 9 });
v.ts = 0;
act(v, "fly", 1);
v.vy = -1600;
v.vx = p.f * 3800;
stage_("speed", "255,84,70");
look_("mid", 1000, 2600, 12);
}
],
[156, () => stage_("speed", "255,84,70", 0)],
[164, () => {}]
);
},
each(p, v, t, f) {
const T = [34, 48, 60, 71, 81];
if (t < 28) {
const u = sm01(2, 14, t);
v.x = p.x + p.f * lerp(620, 470, u);
v.y = -560 * u;
return;
}
if (t < 81) {
let i = 0;
while (T[i] < t) i++;
const a = i ? T[i - 1] : 28,
u = (t - a) / (T[i] - a),
s = (i % 2 ? -1 : 1) * scene_.f0,
x0 = i ? -s * 620 : s * 470,
y0 = i ? 0 : -560;
v.x = p.x + lerp(x0, s * 620, u);
v.y = -Math.sin(u * Math.PI) * 1350 + y0 * (1 - u);
return;
}
if (t >= 92 && t < 128) {
const u = (t - 92) / 36;
v.x = glide_(v.x, p.x + p.f * 820, 0.14, f);
v.y = -Math.sin(u * Math.PI * 0.86) * 2100;
v.vy = 0;
if (p.s > 18 && t > 100) p.s = 18;
}
}
},
// Jinari, stronger: the earth opens under him, stones rise, the fire below comes up
earth: {
len: 152,
beats: [92],
k: 1.6,
steps: () =>
steps_(
[
0,
(p, v) => {
act(p, "plant", 2);
stage_("void");
act(v, "stun", 2);
v.ts = 9;
v.tk = 0.2;
look_("mid", 760, 2300, 10);
p.x = v.x - p.f * 1500;
if (Math.abs(p.x) > ARENA) {
const e = p.x - Math.sign(p.x) * ARENA;
p.x -= e;
v.x -= e;
}
}
],
[
12,
p => {
quake(p, 260, 40);
scene_.open = 12;
}
],
...[20, 30, 39, 47, 54].map((t, i) => [
t,
(p, v) => {
const x = lerp(p.x + p.f * 300, v.x, (i + 1) / 5);
fxGround(x, 0.9 + i * 0.12, "255,120,50");
quake(p, (x - p.x) * p.f, 20 + i * 4);
SND.fire(0.5);
for (let j = 0; j < 12; j++)
P_("flame", x + rnd(-120, 120), F0, rnd(0.4, 0.9), rnd(120, 230), 30, { vy: -rnd(1400, 4200), rgb: "255,130,50", al: 0.9 });
}
]),
[
58,
(p, v) => {
act(v, "fly", 3);
look_(v, () => -v.y + 640, 2000, 8);
for (let i = 0; i < 22; i++)
P_("rock", v.x + rnd(-620, 620), F0 - rnd(0, 120), rnd(1, 1.6), rnd(60, 210), 50, {
vy: -rnd(500, 1900),
g: 300,
add: 0,
vr: rnd(-3, 3)
});
SND.wind();
slow_(0.3, 0.6);
}
],
[
92,
(p, v, k) => {
k(74);
const x = v.x;
v.ts = 0;
for (let i = 0; i < 70; i++)
P_("flame", x + rnd(-260, 260), F0 - rnd(0, 2600), rnd(0.4, 1), rnd(180, 420), 40, {
vy: -rnd(1800, 5600),
rgb: i % 3 ? "255,110,40" : "255,220,130",
al: 0.9
});
for (let i = 0; i < 4; i++)
P_("shock", x, F0 - 300 - i * 600, 0.6, 120, 900, { flat: 0.34, rgb: "255,150,60", w8: i * 0.05 });
crash_(p, x, F0 + v.y - 700, 1.3, { hs: 20, n: 8, rgb: "255,84,40", glow: "255,130,50" });
SND.fire(1.4);
v.vy = -3000;
v.vx = 0;
stage_("burst", "255,84,40");
scene_.shut = 92;
}
],
[120, () => stage_("burst", "255,84,40", 0)],
[128, () => {}]
),
each(p, v, t) {
if (t > 58 && t < 92) {
v.y = -620 * sm01(58, 92, t);
if (Math.random() < 0.8) embers_(v.x, F0 - 10, 2, "255,150,60", { w: 300, h: 20 });
}
},
// the crack of light on the ground, from his club to the other one's feet
back(g, p, v, t) {
crackLight(g, p.x + p.f * 300, v.x + p.f * 260, sm01(12, 54, t) * (1 - sm01(110, 140, t)), t);
}
},
// Daisharin, stronger: he turns so fast the air turns with him
typhoon: {
len: 160,
beats: [104],
k: 1.6,
steps: () =>
steps_(
[
0,
(p, v) => {
act(p, "sp22", 2);
jumpTo(p, 12);
stage_("void");
act(v, "fly", 2);
v.y = -60;
look_("mid", 900, 2300, 9);
SND.wind();
v.ts = 9;
v.tk = 0.5;
}
],
...[8, 17, 26, 34, 42, 49, 56, 62, 68, 74, 80].map((t, i) => [
t,
(p, v, k) => {
k(6);
act(p, "sp22", 1);
jumpTo(p, 12);
SND.swish(1.5);
act(v, i % 2 ? "fly" : "hitH", 1);
const x = v.x,
y = F0 + v.y - 640;
star_(x, y, 260, p.c.glow, rnd(-1, 1));
shk = Math.max(shk, 10);
for (let j = 0; j < 3; j++)
P_("shock", p.x, F0 - 300 - j * 560 - i * 30, 0.42, 240, 1100 + i * 70 + j * 200, {
flat: 0.26,
rgb: j % 2 ? "255,255,255" : p.c.glow,
al: 0.8,
w8: j * 0.03
});
jolt_(x, y, 0.3);
}
]),
[
88,
(p, v) => {
act(p, "sp31", 2);
jumpTo(p, 15);
stage_("burst", "160,30,40", 0.7);
slow_(0.35, 0.4);
look_(v, () => -v.y + 600, 1900, 9);
}
],
[
104,
(p, v, k) => {
jumpTo(p, 24.6);
k(66);
const x = v.x,
y = F0 + v.y - 700;
crash_(p, x, y, 1.2, { hs: 18, n: 7 });
v.ts = 0;
act(v, "fly", 1);
v.vy = -700;
v.vx = p.f * 4600;
stage_("speed", "255,84,70");
look_("mid", 900, 2500, 12);
}
],
[132, () => stage_("speed", "255,84,70", 0)],
[138, () => {}]
),
each(p, v, t, f) {
if (t < 88) {
const u = t / 88,
a = t * 0.34 + t * t * 0.0021;
v.x = p.x + Math.cos(a) * (760 - 180 * u);
v.y = -260 - 1300 * u - Math.sin(a) * 90;
p.y = 0;
if (p.s > 42) jumpTo(p, 14);
for (let i = 0; i < 3; i++) {
const h = rnd(0, 2300),
r = 300 + h * 0.32,
b = rnd(0, TAU);
P_("streak", p.x + Math.cos(b) * r, F0 - h, 0.22, rnd(120, 360), 30, {
asp: 3,
al: 0.6,
rgb: i ? "200,205,255" : p.c.glow,
back: Math.sin(b) < 0
});
}
if (Math.random() < 0.5) smoke_(p.x + rnd(-300, 300), F0 - 10, 1, 1400, { flat: 1, s: 130 });
} else if (t < 104) {
v.x = glide_(v.x, p.x + p.f * 900, 0.2, f);
v.y = glide_(v.y, -620, 0.12, f);
v.vy = 0;
if (p.s > 18) p.s = 18;
}
}
},
// Kattobashi, stronger: out of the park
moon: {
len: 196,
beats: [14],
k: 2.4,
steps: () =>
steps_(
[
0,
(p, v) => {
act(p, "sp32", 2);
jumpTo(p, 17);
p.x = v.x - p.f * 960;
stage_("void");
v.ts = 9;
v.tk = 0.05;
act(v, "hitH", 2);
look_("mid", 820, 1900, 20, -0.05 * p.f);
slow_(0.5, 0.3);
SND.wind();
fxCharge(p.x - p.f * 600, F0 - 600, 26, p.c.glow, 0.3);
}
],
[
14,
(p, v, k) => {
const x = v.x,
y = F0 - 820;
k(84);
jumpTo(p, 22);
kanji("本塁打", "#ffd27a", 900);
SND.gong();
SND.steel(1.4);
crash_(p, x, y, 1.5, { hs: 26, n: 11 });
v.ts = 0;
act(v, "fly", 1);
v.y = -200;
scene_.fly = 1;
stage_("speed", "255,84,70");
}
],
[
24,
(p, v) => {
look_(v, () => -v.y + 700, 2600, 20, 0.18 * p.f);
}
],
[
44,
(p, v) => {
stage_("moon", "255,170,190");
look_(v, () => -scene_.top + 700, 2700, 9);
}
],
// a star, far away
[
78,
(p, v) => {
const x = v.x,
y = F0 + v.y - 700;
v.on = false;
P_("flare", x, y, 0.7, 80, 900, { e: 0.4 });
P_("leaf", x, y, 0.6, 200, 1700, { ro: 0 });
P_("leaf", x, y, 0.6, 200, 1100, { ro: Math.PI / 2 });
for (let i = 0; i < 5; i++) setTimeout(() => SND.star(i * 2), i * 45);
SND.bell();
}
],
[
104,
p => {
look_(p, 860, 1700, 40);
stage_("void", "", 0);
act(p, "win", 6);
p.s = 20;
}
],
[
122,
p => {
SND.wind();
look_("mid", 760, 2300, 8);
}
],
[
136,
(p, v, k) => {
v.on = true;
v.y = 0;
act(v, "fall", 1);
v.s = 3;
k(40);
quake(p, (v.x - p.x) * p.f, 46);
crash_(p, v.x, F0 - 80, 0.9, { hs: 12, n: 4 });
for (let i = 0; i < 18; i++)
P_("rock", v.x + rnd(-260, 260), F0 - 20, rnd(0.6, 1.3), rnd(50, 150), 30, {
vx: rnd(-1700, 1700),
vy: -rnd(1600, 4600),
g: 6400,
add: 0,
vr: rnd(-9, 9)
});
}
],
[166, () => {}]
),
each(p, v, t, f) {
if (t >= 14 && t < 44) {
const u = (t - 14) / 30;
v.x += p.f * 120 * (1 - u) * f;
v.y = -200 - 6800 * u;
scene_.top = v.y;
v.vy = 0;
for (let i = 0; i < 2; i++) smoke_(v.x, F0 + v.y - 600, 1, 200, { s: 130 });
} else if (t >= 44 && t < 78) {
v.y -= 52 * f;
v.vy = 0;
scene_.top = v.y + 400;
v.q.rot -= 0;
} else if (t >= 104 && t < 136) {
v.x = cl(p.x + p.f * 1050, -ARENA, ARENA);
v.y = -60 * Math.pow(136 - t, 1.45);
v.vy = 0;
if (t > 124) {
v.on = true;
P_("leaf", v.x, F0 + v.y - 900, 0.16, 500, 300, { ro: Math.PI / 2, rgb: p.c.glow });
}
}
}
},
// Gōka, stronger: the breath, the silence, the beam; it closes to a thread, and then all it went through blows up
goka: {
len: 190,
beats: [136],
k: 2,
steps: () =>
steps_(
[
0,
(p, v) => {
act(p, "inhale", 3);
stage_("void");
act(v, "stun", 2);
v.ts = 9;
v.tk = 0.2;
p.x = v.x - p.f * 1750;
if (Math.abs(p.x) > ARENA) {
const e = p.x - Math.sign(p.x) * ARENA;
p.x -= e;
v.x -= e;
}
p.beam = null;
look_(p, 1180, 1150, 20, 0.05 * p.f);
SND.wind();
hs = 0;
post.to = 0.5;
}
],
[
20,
p => {
const M = mouthOf(p);
P_("leaf", M[0], M[1], 0.4, 200, 1500, { rgb: p.c.glow });
SND.gong();
kanji("業火", "#ff7a3c", 900);
look_(p, 1200, 860, 9, 0.08 * p.f);
}
],
[
36,
() => {
slow_(0.3, 0.35);
post.to = 0.35;
}
],
[
42,
(p, v) => {
act(p, "spit", 1);
p.aim = -0.12;
impact(6, "255,84,40");
look_("mid", 820, 2700, 26);
stage_("burst", "190,40,24", 0.9);
SND.fire(1.6);
SND.boom(1.4);
noise(1.2, 900, "lowpass", 1.2, 0, 1, 0.5);
tone(240, 1.1, 0.3, 0, 60, "sawtooth");
const M = mouthOf(p);
wave_(M[0], M[1], 1.3, 0.8);
jolt_(M[0], M[1], 1);
shk = 44;
smoke_(p.x, F0 - 10, 18, 2600, { flat: 1 });
}
],
...[46, 51, 56, 61, 66, 71, 76, 81, 86, 91].map((t, i) => [
t,
(p, v, k) => {
k(6);
v.ts = 9;
v.tk = 0.4;
act(v, i % 2 ? "hitH" : "hitL", 1);
v.flash = 1;
const y = F0 - 760 + rnd(-160, 160);
star_(v.x - p.f * 60, y, 250 + i * 14, p.c.core, rnd(0, 3));
sparks_(v.x, y, 12, 4200, p.c.glow, { an: p.f > 0 ? 0 : Math.PI, sp: 0.7 });
shk = Math.max(shk, 14 + i * 2);
SND.fire(0.4);
}
]),
// down to a thread; not a sound
[
96,
(p, v) => {
scene_.thin = 96;
look_("mid", 760, 2500, 8);
stage_("void");
SND.bell();
act(v, "stun", 3);
v.ts = 9;
v.tk = 0.12;
}
],
[
108,
p => {
scene_.off = 108;
scene_.line = 108;
}
],
...[114, 118, 122, 126, 130].map((t, i) => [
t,
(p, v, k) => {
const x = lerp(p.x + p.f * 520, v.x - p.f * 160, i / 4.4);
pillar(x, 0.6 + i * 0.1);
fxGround(x, 0.7 + i * 0.08, "255,120,50");
shk = Math.max(shk, 14 + i * 4);
}
]),
[
136,
(p, v, k) => {
k(66);
v.ts = 0;
const x = v.x;
for (let i = -2; i <= 2; i++) pillar(x + i * 230, 1.5 - Math.abs(i) * 0.3, Math.abs(i) * 0.05);
crash_(p, x, F0 - 620, 1.6, { hs: 22, n: 9, rgb: "255,84,40", glow: "255,130,50" });
quake(p, (x - p.x) * p.f, 56);
act(v, "fly", 1);
v.y = -4;
v.vy = -2600;
v.vx = p.f * 900;
stage_("burst", "255,84,40");
look_("mid", 1000, 2900, 14);
for (let i = 0; i < 24; i++)
P_("rock", x + rnd(-420, 420), F0 - 20, rnd(0.7, 1.5), rnd(60, 190), 36, {
vx: rnd(-2200, 2200),
vy: -rnd(1800, 5400),
g: 6200,
add: 0,
vr: rnd(-9, 9)
});
}
],
[
160,
p => {
stage_("burst", "255,84,40", 0);
const M = mouthOf(p);
smoke_(M[0], M[1], 10, 300, { s: 120, up: 320 });
}
],
[168, () => {}]
),
each(p, v, t, f) {
const M = mouthOf(p);
if (t < 40) {
inhale_(p, 3, 1.25);
P_("glow", M[0], M[1], 0.05, 70 + t * 6, 90 + t * 7, { rgb: p.c.glow, al: 0.65 });
shk = Math.max(shk, t * 0.16);
} else if (t >= 42 && t < 108) {
const u = (t - 42) / 54,
thin = scene_.thin ? 1 - sm01(96, 101, t) : 1;
openBeam(p, 1, (1.1 + 0.9 * Math.min(1, u)) * Math.max(0.07, thin));
if (t < 96) {
v.x = cl(v.x + p.f * 9.2 * f, -ARENA, ARENA);
v.y = 0;
shk = Math.max(shk, 9);
}
}
},
back(g, p, v, t) {
crackLight(g, p.x + p.f * 420, v.x + p.f * 200, sm01(96, 107, t) * (1 - sm01(150, 176, t)), t);
}
},
// Jigoku-mon: the gate of hell. The earth opens, the fire climbs, and a club the size of the pagoda comes down from the sky
super: {
len: 330,
beats: [246],
k: 3,
steps: () =>
steps_(
[
0,
(p, v) => {
stage_("void");
act(v, "fall", 2);
v.ts = 0;
act(p, "roar", 3);
look_(p, 1050, 1500, 14);
SND.boom();
SND.wind();
p.x = v.x - p.f * 1500;
if (Math.abs(p.x) > ARENA) {
const e = p.x - Math.sign(p.x) * ARENA;
p.x -= e;
v.x -= e;
}
}
],
[
12,
p => {
wave_(p.x, F0 - 1250, 1.2, 0.9);
jolt_(p.x, F0 - 1250, 1);
shk = 26;
SND.fire(1);
for (let i = 0; i < 5; i++)
P_("ring", p.x + p.f * 150, F0 - 1300, 0.5, 120, 1200 + i * 260, { rgb: p.c.glow, w8: i * 0.05, al: 0.6 });
}
],
[
44,
p => {
act(p, "plant", 4);
look_("mid", 800, 2500, 12);
}
],
[
57,
p => {
quake(p, 250, 50);
scene_.open = 57;
impact(5, "255,60,40");
SND.gong();
}
],
...[66, 74, 81, 88, 94, 100, 106, 112].map((t, i) => [
t,
(p, v) => {
const x = v.x + (i % 2 ? 1 : -1) * (1500 - i * 170);
pillar(x, 0.8 + i * 0.05);
quake(p, (x - p.x) * p.f, 18 + i * 2);
}
]),
[
70,
(p, v) => {
act(v, "stun", 4);
v.ts = 9;
v.tk = 0.4;
}
],
[
118,
(p, v, k) => {
k(60);
v.ts = 0;
act(v, "fly", 2);
pillar(v.x, 1.6);
crash_(p, v.x, F0 - 500, 1, { hs: 12, n: 5, rgb: "255,84,40", glow: "255,130,50" });
stage_("burst", "255,70,30", 0.8);
look_(v, () => -v.y + 500, 2600, 12);
}
],
...[128, 137, 146, 155].map(t => [
t,
(p, v, k) => {
k(14);
act(v, "fly", 1);
pillar(v.x + rnd(-160, 160), 1.2);
SND.fire(0.8);
shk = Math.max(shk, 14);
}
]),
[
170,
(p, v) => {
stage_("void");
act(v, "stun", 4);
v.y = 0;
v.vy = 0;
v.ts = 9;
v.tk = 0.12;
look_("mid", 1450, 3700, 7);
act(p, "roar", 5);
SND.wind();
SND.bell();
}
],
[
186,
() => {
scene_.fall = 186;
kanji("地獄門", "#ff5a46", 1500);
SND.gong();
}
],
[
246,
(p, v, k) => {
scene_.hitT = 246;
k(136);
v.ts = 0;
act(v, "fall", 1);
v.s = 4;
shk = 70;
SND.boom(1.8);
SND.gong();
crash_(p, v.x, F0 - 260, 2, { hs: 32, n: 13, rgb: "255,60,40", glow: "255,110,50" });
quake(p, (v.x - p.x) * p.f, 64);
stage_("burst", "255,84,40");
look_("mid", 900, 3000, 14);
for (let i = -5; i <= 5; i++) if (i) pillar(v.x + i * 340, 1.1, Math.abs(i) * 0.05);
for (let i = 0; i < 40; i++)
P_("rock", v.x + rnd(-900, 900), F0 - 20, rnd(0.8, 1.7), rnd(70, 260), 40, {
vx: rnd(-2600, 2600),
vy: -rnd(2000, 6400),
g: 6200,
add: 0,
vr: rnd(-9, 9)
});
}
],
[282, () => stage_("burst", "255,84,40", 0)],
[290, () => {}]
),
each(p, v, t) {
if (t > 118 && t < 170) {
v.y = -1500 * Math.sin(((t - 118) / 52) * Math.PI);
v.vy = 0;
}
if (t > 57 && t < 246) {
if (Math.random() < 0.9) embers_(v.x, F0 - 10, 2, "255,140,60", { w: 1500, h: 20 });
shk = Math.max(shk, 2.5);
}
if (t >= 246 && p.shown && p.shown.key === "roar" && p.s > 40) p.s = 40;
},
back(g, p, v, t) {
crackLight(g, v.x - p.f * 1900, v.x + p.f * 1700, sm01(57, 92, t) * (1 - sm01(292, 318, t)), t);
},
// the club: his own, seven times as big
over(g, p, v, t) {
if (!scene_.fall) return;
const a = t - scene_.fall,
h = scene_.hitT ? 0 : 1 - 0.42 * sm01(0, 34, a) - 0.58 * Math.pow(cl(a / 60), 7),
q = scene_.hitT ? cl((t - scene_.hitT - 26) / 22) : 0;
if (q >= 1) return;
const S_ = SHEETS.goriki && SHEETS.goriki.front34,
b = S_ && S_.places.blade;
if (!b) return;
const Z = 2.7,
k = IMGS.goriki.width / S_.size[0];
// its shadow grows on the ground
g.save();
g.globalAlpha = 0.55 * (1 - h * 0.8) * (1 - q);
g.fillStyle = "#0b0620";
g.beginPath();
g.ellipse(v.x, F0 + 6, 760 - 260 * h, 90 - 40 * h, 0, 0, TAU);
g.fill();
g.globalAlpha = 1 - q;
g.translate(v.x + p.f * -120, F0 + 60 - h * 3300 - q * 500);
g.scale(p.f, 1);
g.rotate(Math.PI / 2 + 0.12);
g.drawImage(IMGS.goriki, b[0] * k, b[1] * k, b[2] * k, b[3] * k, (b[4] - 1080) * Z, b[5] * Z, b[6] * Z, b[7] * Z);
g.restore();
}
}
}
};
// a pillar of fire out of the ground; a crack in the earth, lit from below
const pillar = (x, k, w8 = 0) => {
for (let i = 0; i < 38 * k; i++)
P_("flame", x + rnd(-110, 110) * k, F0 - rnd(0, 500), rnd(0.45, 0.95), rnd(130, 300) * k, 40, {
vy: -rnd(2600, 6400) * k,
drag: 1.2,
rgb: i % 4 ? "255,96,40" : "255,214,120",
al: 0.9,
w8: w8 + rnd(0, 0.12)
});
P_("shock", x, F0 - 20, 0.45, 80, 620 * k, { flat: 0.24, rgb: "255,130,50", w8 });
SND.fire(0.6);
};
const crackLight = (g, x0, x1, k, t) => {
if (k <= 0.01) return;
const n = 26,
P = [],
r = R(77);
for (let i = 0; i <= n; i++) P.push([lerp(x0, x1, (i / n) * k), (r() - 0.5) * 66]);
const w = i => (16 + 34 * Math.sin((i / n) * Math.PI)) * (0.85 + 0.15 * Math.sin(t * 0.5 + i));
g.save();
g.lineJoin = "round";
for (const [s, c] of [
[2.7, "rgba(20,8,34,.95)"],
[1.7, "#c22a1c"],
[1.1, "#ff7a2e"],
[0.5, "#ffe49a"]
]) {
g.fillStyle = c;
g.beginPath();
P.forEach(([x, y], i) => g[i ? "lineTo" : "moveTo"](x, F0 + 22 + y * 0.5 - w(i) * s * 0.5));
for (let i = n; i >= 0; i--) g.lineTo(P[i][0], F0 + 22 + P[i][1] * 0.5 + w(i) * s * 0.5);
g.closePath();
g.fill();
}
g.restore();
};

// ── 時 Tick: the dandy of a liquid crystal screen. One flat ink, a step every few images, everything he needs out of nowhere ──
// He is drawn in a style of his own (anime/tick-*.js) and he moves in it: his poses jump from one to the next (`step`), the one before
// stays on the glass a moment. His weapon is what he holds: `prop` in a pose.
const PALE_ = "220,233,190",
INK_ = "#171a1f";
// a small picture of his sheet (an egg, a digit, his hammer...), centred on x, y
const lcdPic = (g, n, x, y, z = 1, ro = 0, al = 1, f = 1) => {
const S = SHEETS.tick && SHEETS.tick.front34,
b = S && (S.places["x_" + n] || S.places[n]);
if (!b || !IMGS.tick) return;
const k = IMGS.tick.width / S.size[0];
g.save();
if (CH.tick.px) {
g.imageSmoothingEnabled = false;
ro = (Math.round((ro / TAU) * 16) * TAU) / 16;
}
g.translate(x, y);
if (ro) g.rotate(ro);
if (f < 0) g.scale(-1, 1);
g.globalAlpha = al;
g.drawImage(IMGS.tick, b[0] * k, b[1] * k, b[2] * k, b[3] * k, (-b[6] * z) / 2, (-b[7] * z) / 2, b[6] * z, b[7] * z);
g.restore();
};
const lcdNum = (g, s, x, y, z, al = 1) => {
s = String(s);
for (let i = 0; i < s.length; i++) lcdPic(g, "digit" + s[i], x + (i - (s.length - 1) / 2) * 150 * z, y, z, 0, al);
};
const popLcd = (sp, x, y, z = 1, l = 0.22, ro = 0) => fx.push({ c: "lcd", sp, x, y, z, ro, a: 0, l });
// ── He stops his own image ──
// M or H kept down: the image stops two steps before the blow, up to 42 images. Let go, it strikes; the longer it was
// stopped the harder (up to x1.4, and from 24 images on it bites into the guard). P while stopped: the blow never comes.
// Meanwhile he is a target: any blow that touches him counts as a counter.
const STILL_MAX = 42,
STILL_KEY = { M: "M", cM: "M", H: "H", cH: "H", fH: "H" };
const tickKit = {
ask(p, o, c) {
if (!p.still || c.id !== "parry") return false;
tickKit.go(p);
setSt(p, "idle", "stand", 1);
SND.swish(0.4);
did(p, "feint");
return true;
},
go(p) {
p.still = false;
p.k.n = 0;
},
step(p, o, d, r) {
const k = p.k,
m = p.mv,
b = p.st === "move" && m && STILL_KEY[m.key],
down = b && p.c0 && p.c0.hold && p.c0.hold[b];
if (p.still) {
const was = k.n;
k.n += r * 60;
if (Math.floor(was / 6) !== Math.floor(k.n / 6)) SND.step();
if (was < 24 && k.n >= 24) {
SND.bell();
p.flash = 1;
}
if (p.st !== "move") tickKit.go(p);
else if (!down || k.n >= STILL_MAX) {
// what the wait was worth, on a copy: the blow itself does not change
const u = Math.min(1, k.n / 30);
p.mv = { ...m, dmg: Math.round(m.dmg * (1 + 0.4 * u)), bs: (m.bs || 13) + Math.round(6 * u), held_: k.n };
p.still = false;
k.done = 1;
SND.swish(1);
did(p, k.n >= 24 ? "still-long" : "still");
}
return;
}
if (!b) k.done = 0;
// (never in the middle of a string: only the first blow can be held)
if (b && !k.done && !p.touched && p.chain <= 1 && p.y === 0 && p.s >= m.st - 3 && p.s < m.st) {
if (down) {
p.still = true;
k.n = 0;
} else k.done = 1;
}
},
touch(p, o, m, guarded) {
if (m.held_ >= 24 && guarded) {
o.gd -= 26;
say4(p, "Late!", "good");
}
},
hurt(p) {
if (p.still) tickKit.go(p);
},
// a dial on the ground, round his feet: its marks go dark one by one; from 24 images on they are red and blink
draw(p, o, g, t) {
if (!p.still) return;
const n = p.k.n,
hot = n >= 24,
N = 12;
g.save();
g.translate(p.x, F0 + 4);
g.scale(1, 0.2);
g.fillStyle = `rgba(${PALE_},.5)`;
g.beginPath();
g.arc(0, 0, 470, 0, TAU);
g.arc(0, 0, 300, 0, TAU, true);
g.fill();
for (let i = 0; i < N; i++) {
const on = i / N < n / STILL_MAX,
big = hot && on && Math.floor(t * 12) & 1;
g.save();
g.rotate(-Math.PI / 2 + (i * TAU) / N);
g.fillStyle = on ? (hot ? "#e5302f" : INK_) : "rgba(23,26,31,.25)";
g.fillRect(big ? 300 : 322, big ? -52 : -40, big ? 170 : 126, big ? 104 : 80);
g.restore();
}
g.restore();
},
play(p, o, a, c, d) {
const m = p.mv;
if (p.st !== "move" || !m || !STILL_KEY[m.key]) {
a.wait = 0;
return;
}
// against a guard or a parry he waits longer, against anything else he does not wait
if (!a.wait) a.wait = Math.random() < [0.1, 0.3, 0.45][level] ? rnd(8, o.st === "guard" || o.st === "crouch" ? 34 : 20) : -1;
if (a.wait > 0 && (p.k.n || 0) < a.wait) c.hold = { M: true, H: true };
},
against(p, o, a, c) {
if (!p.still || !free(o) || p.k.n < 14 - level * 4) return;
if (Math.random() > 0.03 + level * 0.05) return;
const D = Math.abs(o.x - p.x);
c.cmd =
D < 700 && Math.random() < 0.4
? { id: "throw" }
: D < o.c.mv.L.reach
? { id: "L", s: 0 }
: D < o.c.mv.M.reach
? { id: "M", s: 0 }
: { id: "bdash" };
}
};
CH.tick = {
name: "TICK",
kanji: "時",
style: "Tricks and time",
line: "A dandy off an old pocket game: an umbrella, a hammer, a frying pan, and one second he can always take back.",
superName: "Time up",
// what only he can do, as the menu says it (L M H K S...: his keys; ~: a word between two)
own: {
name: "The stopped image",
keys: ["~hold", "H"],
text: "Medium or heavy kept down: he stops before the blow, and it grows. Parry calls it off."
},
size: 1.05,
hp: 1110,
power: 1.1,
walk: 760,
back: 700,
jump: 2440,
w: 470,
tall: 1330,
glow: PALE_,
core: "244,250,226",
stars: [2, 3, 5],
blunt: 1,
breath: 0,
step: 3,
past: 1,
kit: tickKit,
lieW: -150,
weapon: { tip: [600, 0], near: [260, 0], tips: (RIGS.tick && RIGS.tick.front34.tips) || {} },
pop: (p, x, y, k) => popLcd("impact", x + rnd(-60, 60), y - 60, 0.7 + 0.55 * k, 0.2, rnd(-0.4, 0.4)),
S: { y: -46, l: 8, p: 4, n: 2, Lx: 130, Rx: -110, Su: -52, Sf: 78, prop: "cane", w: 62, Nu: -128, Nf: -62, Nh: -20, N: "fist" },
C: {
y: -300,
l: 22,
p: 8,
n: -8,
Lx: 120,
Rx: -90,
Rr: -30,
Su: -30,
Sf: 60,
prop: "umbrella",
w: 28,
Nu: -120,
Nf: 70,
Nh: 0,
N: "open"
},
// in the air his umbrella holds him
AIR: {
l: 6,
Lh: -34,
Ln: 70,
Rh: -92,
Rn: 52,
Lr: -20,
Rr: -50,
prop: "",
S: "open",
N: "open",
Su: 20,
Sf: 40,
Nu: 150,
Nf: 30,
o: "front"
},
TUCK: { Lh: 6, Ln: 120, Rh: -20, Rn: 120, l: 30, Su: -50, Sf: 90, Nu: -60, Nf: 90 },
BALL: { Lh: 20, Ln: 134, Rh: 6, Rn: 136, l: 58, n: 34, Su: -60, Sf: 116, Nu: -60, Nf: 110, prop: "" },
DROP: { Lh: -64, Ln: 30, Rh: -96, Rn: 40, Lr: -30, Rr: -40, l: 4 },
GUARD: { y: -120, l: 6, p: 2, n: 4, Lx: 140, Rx: -140, Rr: -20, Su: 2, Sf: 34, prop: "open", w: 14, Nu: -110, Nf: 60, N: "open" },
CGUARD: { y: -310, l: 16, p: 8, Su: 4, Sf: 30, prop: "open", w: 16, Nu: -110, Nf: 60, N: "open" },
JOLT: { Su: -4, Sf: 56, w: 30 },
PARRY: { y: -60, l: -6, tw: -0.2, Su: -20, Sf: 100, prop: "fan", w: 86, Nu: -128, Nf: -62, N: "fist", f: "calm" },
BEAT: [
[{ w: 90 }, { y: -120, l: 18, tw: -0.3, Su: 4, Sf: 20, w: 16, x: 40 }, { w: 0 }],
[{ w: 70 }, { y: -30, l: -4, Su: 60, Sf: 20, w: 96, x: 26, o: "up" }, { w: 110 }],
[{ w: 110 }, { y: -200, l: 30, Su: -44, Sf: 20, w: -30, x: 30 }, { w: -46 }]
],
G: { s: 130, up: 60, run: 250, runUp: 150 },
gait: { bob: 14, a: { Nu: -118 }, b: { Nu: -134 } },
RUN: { y: -40, l: 34, p: 14, n: -18, prop: "", S: "open", N: "open" },
stride: { bob: 30, a: { Su: -150, Sf: 84, Nu: -12, Nf: 84 }, b: { Su: -10, Sf: 84, Nu: -150, Nf: 84 } },
last: { move: "H", from: 1090, line: -1.2, quake: 860 },
ai: { far: ["sp1", "sp1", "sp4", "sp3"] },
rush: { keys: ["L", "M", "K", "cL", "M", "H"], gap: 17, end: "cH" },
po(S, C, c, back) {
return {
// he looks at his watch, twirls his cane
stand: cycle(
S,
[
[0, { y: S.y, w: S.w, l: S.l }],
[0.25, { y: S.y - 10, w: S.w + 10 }],
[0.5, { y: S.y, w: S.w, n: S.n + 4 }],
[0.75, { y: S.y - 10, w: S.w - 10, n: S.n }]
],
96
),
up: c(
[
[0, { ...this.AIR, Lh: -84, Ln: 10, Rh: -100, Rn: 10, Lr: -50, Rr: -60, y: 30 }],
[8, { ...this.AIR, Lh: -10, Ln: 100 }],
[26, { ...this.AIR, prop: "open", S: "grip", Su: 62, Sf: 26, w: 96, o: "up", Nu: -100, Nf: 40, Lh: -50, Ln: 50, Rh: -90, Rn: 40 }]
],
60,
{ ...S, y: 0 }
),
// out of a box of light, one segment after the other; he takes off his hat
intro: c(
[
[10, { y: -300, l: 30 }],
[16, { y: -10, l: 0, Su: 30, Sf: 110, prop: "", S: "open", o: "front" }],
[30, { Su: 60, Sf: 120, l: 26, n: 20, ht: 34, f: "closed" }],
[48, { ht: 0, Su: 20, Sf: 90, l: 4, n: 0, f: "calm" }],
[56, { prop: "cane", S: "", w: 150, Su: -20 }],
[62, { w: -60 }],
[70, { w: -210 }],
[78, { ...S, w: -298 }, "s"]
],
80,
{ ...S, y: -560, l: 60, n: 30, Lk: 0 }
),
// he winds himself up, laughs, bows
win: c(
[
[10, { prop: "", S: "open", N: "open", Su: 60, Nu: 110, Sf: 20, Nf: 20, y: 40, l: -6, f: "shout", o: "up" }],
[22, { y: -60 }],
[32, { y: 40 }],
[44, { y: -60 }],
[56, { ...S, y: -40, l: 44, n: 26, Nu: -170, Nf: 20, N: "open", prop: "", S: "open", Su: -60, Sf: 90, f: "closed" }],
[96, {}],
[106, { ...S, f: "calm" }]
],
1e6
),
held: c(
[
[
3,
{ f: "hurt", l: -10, n: -26, Su: 40, Sf: 40, Nu: 140, Nf: 40, prop: "", S: "open", N: "open", Lr: -30, Rr: -40, y: S.y + 10 },
"x"
]
],
1
),
hitH: c(
[
[
2.4,
{
f: "hurt",
y: S.y - 20,
l: -26,
p: -10,
n: -40,
ht: -24,
Su: 10,
Sf: 36,
prop: "",
S: "open",
Nu: -40,
Nf: 46,
N: "open",
Rx: S.Rx - 80,
Lr: 10
},
"x"
],
[11, { l: -16, n: -22 }],
[18, { Rx: S.Rx - 80, Lr: 0, ht: 0 }],
[22, { Ry: 20, f: "calm" }],
[27, back, "s"]
],
27
),
fly: c(
[
[0, { y: 0 }],
[
4,
{
f: "hurt",
rot: -34,
l: -20,
n: -40,
ht: -40,
Lk: 1,
Rk: 1,
Lh: -24,
Ln: 28,
Rh: -62,
Rn: 44,
Su: 18,
Sf: 22,
Nu: 60,
Nf: 24,
prop: "",
S: "open",
N: "open"
},
"x"
],
[18, { rot: -62, Lh: -14, Rh: -48, Su: 44, Nu: 88 }],
[40, { rot: -96, l: -6, n: -14, Lh: -50, Ln: 34, Rh: -84, Rn: 24, Su: 70, Nu: 104 }]
],
60,
{ ...S, y: 0, Lk: 1, Rk: 1 }
),
lie: cycle(
{
...S,
rot: -88,
y: -560,
p: -4,
l: -3,
n: -8,
Lk: 1,
Lh: -78,
Ln: 22,
Lr: 60,
Rk: 1,
Rh: -96,
Rn: 8,
Rr: 66,
Su: -150,
Sf: 18,
Nu: -40,
Nf: 20,
prop: "",
S: "open",
N: "open",
f: "closed",
wind: "off"
},
[
[0, { l: -3 }],
[0.5, { l: -1 }]
],
110
)
};
},
blows(S, C) {
const F = this,
B = o => blow(F, { ov: 0, ...o }),
D = o => blow(F, { ov: 0, ...o }, C),
J = o => blow(F, { air: 1, ov: 0, ...o });
const food = ["egg", "fish", "bacon"],
// what each plate takes of a guard: one, two, or three and the pan
PLATE = [24, 18, 9],
toss = (p, i, v, vh, gd) => {
shots.push({
own: p,
x: p.x + p.f * 420,
f: p.f,
t: 0,
life: 2.4,
kind: "food",
sp: food[i % 3],
v,
h: 900,
vh,
g: 5200,
dmg: 34,
gd,
hs: 22,
bs: 13,
bounce: 1,
ph: i,
end: q => popLcd("star", q.x, F0 - 60, 0.7)
});
SND.beep(620 + i * 150, 0.06, 1.2);
};
return {
L: B({
hi: 1,
st: 5,
ac: 3,
rc: 9,
dmg: 32,
hs: 15,
bs: 11,
keys: [
[3, { prop: "bell", Su: 20, Sf: 110, w: 110, l: 0 }],
[6, { x: 60, l: 18, p: 6, Lx: S.Lx + 60, Su: 6, Sf: 12, w: 8, y: -80, Nu: -160, Nf: 20, N: "open", f: "shout" }, "x"],
[12, { Su: -8, w: -12 }]
],
ev: [
[
6,
() => {
tone(1318, 0.5, 0.2);
tone(2637, 0.35, 0.1);
}
]
]
}),
M: B({
st: 8,
ac: 4,
rc: 14,
dmg: 62,
hs: 20,
bs: 14,
keys: [
[4, { x: -10, prop: "umbrella", Su: -150, Sf: 80, w: 4, l: -2, y: -120 }],
[
9,
{
x: 130,
y: -215,
l: 40,
p: 18,
n: -26,
tw: -0.3,
Lx: S.Lx + 210,
Rx: S.Rx - 120,
Rr: -26,
Su: 4,
Sf: 2,
w: 2,
Nu: -168,
Nf: 8,
N: "open",
f: "shout"
},
"x"
],
[17, { l: 38 }]
]
}),
H: B({
st: 17,
ac: 5,
rc: 22,
dmg: 106,
hs: 26,
bs: 17,
big: 1,
push: 1000,
kd: 1,
keys: [
[6, { prop: "hammer", y: 20, l: -14, Su: 80, Sf: 50, w: 130, Nu: 120, Nf: 60, N: "open", f: "shout", o: "up" }],
[12, { w: 146, l: -18 }],
[15, { x: 60, Su: 50, Sf: 20, w: 64, Lx: S.Lx + 90 }],
[
18,
{
x: 130,
y: -250,
l: 46,
p: 16,
n: -22,
Lx: S.Lx + 210,
Rx: S.Rx - 60,
Rr: -40,
Su: -14,
Sf: 14,
w: -24,
Nu: 178,
Nf: 10,
o: "main"
},
"x"
],
[30, { y: -240 }]
],
ev: [
[
18,
p => {
quake(p, 800, 20);
popLcd("boom", p.x + p.f * 850, F0 - 170, 1.2, 0.24);
}
]
]
}),
// the pointed shoe
K: B({
kick: 1,
hit: "L",
st: 8,
ac: 4,
rc: 14,
dmg: 50,
hs: 19,
bs: 13,
push: 850,
keys: [
[4, { x: 20, y: -20, prop: "", S: "open", Lk: 1, Lh: -10, Ln: 100, l: -4, N: "open" }],
[8, { x: 80, y: 0, l: -24, p: -16, n: 12, Lh: 20, Ln: 0, Lr: 14, Lz: 1.12, Su: -160, Sf: 20, Nu: 178, Nf: 10, f: "shout" }, "x"],
[15, { Lh: 16 }],
[19, { Lh: -30, Ln: 80 }]
]
}),
cL: D({
low: 1,
st: 5,
ac: 3,
rc: 9,
dmg: 26,
hs: 14,
bs: 10,
keys: [
[2, { prop: "cane", w: 40, Su: -60, Sf: 90 }],
[5, { x: 40, l: 34, Su: -24, Sf: 8, w: -14, Lx: C.Lx + 40 }, "x"],
[10, { w: -20 }]
]
}),
cM: D({
low: 1,
st: 8,
ac: 4,
rc: 14,
dmg: 54,
hs: 20,
bs: 13,
keys: [
[4, { prop: "key", Su: -150, Sf: 40, w: 170, l: 8 }],
[9, { x: 90, l: 44, p: 16, Su: -28, Sf: 6, w: -16, Lx: C.Lx + 110, Rr: -46, f: "shout" }, "x"],
[16, { w: -24 }]
]
}),
// the barbell of the strong man, thrown up at arm's length
cH: D({
up: 1,
st: 9,
ac: 6,
rc: 24,
dmg: 88,
hs: 26,
bs: 16,
launch: -2200,
big: 1,
keys: [
[4, { prop: "weight", Su: -10, Sf: 120, w: 4, wg: -60, y: -360, l: 20, N: "fist", Nu: -10, Nf: 110 }],
[9, { x: 80, y: -20, l: -2, p: 0, Su: 50, Sf: 30, w: 10, wg: 0, Lx: C.Lx + 30, f: "shout", o: "up" }, "x"],
[12, { y: 40, Su: 84, Sf: 6, w: 6, Nu: 92, Nf: 10 }],
[22, { y: 20 }]
]
}),
cK: D({
kick: 1,
hit: "L",
low: 1,
kd: 1,
st: 8,
ac: 4,
rc: 17,
dmg: 50,
hs: 20,
bs: 12,
keys: [
[4, { y: -420, prop: "", S: "open", Lk: 1, Lh: -40, Ln: 90 }],
[8, { x: 70, y: -450, l: 6, p: -10, Lh: -14, Ln: 0, Lr: 60, Lz: 1.1, Su: 4, Sf: 24, Nu: -150, Nf: 30, f: "shout" }, "x"],
[16, { Lh: -14 }],
[20, { Lh: -50, Ln: 80 }]
]
}),
// over the guard: the pan, from high above
fH: B({
over: 1,
st: 21,
ac: 4,
rc: 19,
dmg: 82,
hs: 24,
bs: 15,
big: 1,
keys: [
[6, { prop: "pan", y: 30, l: -10, Su: 84, Sf: 30, w: 110, Nu: 130, Nf: 40, N: "open", o: "up" }],
[15, { y: 50, w: 128, Su: 92, f: "shout" }],
[18, { x: 80, Su: 50, w: 50 }],
[21, { x: 140, y: -190, l: 38, p: 14, Su: -6, Sf: 10, w: -10, Lx: S.Lx + 190, Rr: -44, o: "main" }, "x"],
[30, { w: -18 }]
],
ev: [
[
21,
() => {
tone(330, 0.6, 0.4, 0, 300);
tone(1240, 0.5, 0.12);
}
]
]
}),
jL: J({
st: 5,
ac: 7,
rc: 8,
dmg: 28,
hs: 17,
bs: 11,
keys: [
[2, { prop: "fan", S: "grip", Su: 50, Sf: 90, w: 120 }],
[5, { Su: -16, Sf: 10, w: -10, l: 20 }, "x"],
[12, { w: -24 }]
]
}),
jM: J({
st: 8,
ac: 6,
rc: 12,
dmg: 52,
hs: 20,
bs: 13,
keys: [
[4, { prop: "key", S: "grip", Su: 110, Sf: 40, w: 170 }],
[8, { Su: -12, Sf: 8, w: -14, l: 30, f: "shout" }, "x"],
[15, { w: -40 }]
]
}),
jH: J({
st: 12,
ac: 6,
rc: 14,
dmg: 84,
hs: 24,
bs: 16,
spike: 1,
big: 1,
keys: [
[6, { prop: "hammer", S: "grip", Su: 100, Sf: 40, w: 160, l: -20, f: "shout" }],
[12, { Su: -20, Sf: 8, w: -30, l: 44, p: 14, Lh: 0, Ln: 100, Rh: -60, Rn: 90 }, "x"],
[20, { w: -60 }]
]
}),
jK: J({
kick: 1,
hit: "L",
st: 5,
ac: 10,
rc: 8,
dmg: 46,
hs: 19,
bs: 12,
keys: [
[2, { Lh: 10, Ln: 120 }],
[5, { Lh: -20, Ln: 0, Lr: 20, Lz: 1.1, Rh: -40, Rn: 120, l: -14, p: -12, f: "shout" }, "x"],
[15, { Lh: -24 }]
]
}),
// Breakfast: what comes out of the pan, one after the other
...three("sp1", s =>
B({
name: "Breakfast",
noHit: s < 2,
gd: PLATE[s],
st: 12 - s,
ac: 3,
rc: 22 + 3 * s,
dmg: 40,
hs: 24,
bs: 15,
big: 1,
cine: s === 2 ? "kitchen" : 0,
keys: [
[6, { prop: "pan", Su: -40, Sf: 40, w: -20, y: -140, l: 20 }],
[12 - s, { Su: 26, Sf: 20, w: 50, y: -10, l: -6, f: "shout", N: "open", Nu: 150, Nf: 20, x: 30 }, "x"],
[17 - s, { w: 20, Su: 4, y: -60 }],
[20 - s, { w: 56, Su: 26, y: -10 }],
[24 - s, { w: 20, Su: 4, y: -60 }],
[27 - s, { w: 56, Su: 26, y: -10 }]
],
ev: [
[
1,
p => {
shots = shots.filter(q => q.own !== p);
}
],
...[...Array(s + 1)].map((_, i) => [
12 - s + i * 7,
p => toss(p, i + ((Math.random() * 3) | 0), 1150 + 520 * (i % 3) + 200 * s, 900 - i * 160, PLATE[s])
])
]
})
),
// Up she goes: the open umbrella carries him, and sets him down slowly
...three("sp2", s =>
B({
name: "Parasol",
up: 1,
st: 6,
ac: 16,
rc: 34,
gap: 6,
multi: 3,
dmg: 30,
last: { dmg: 54 + 12 * s, hs: 32, big: 1, stage: 1 },
hs: 26,
bs: 15,
launch: -2300,
inv: [0, 8 + 3 * s],
jump: [6, -1950 - 150 * s, 200],
cine: s === 2 ? "weather" : 0,
keys: [
[3, { y: -380, l: 26, prop: "umbrella", Su: -30, Sf: 80, w: 60 }],
[
6,
{
x: 60,
y: 0,
l: 0,
prop: "open",
Su: 80,
Sf: 10,
w: 92,
Lk: 1,
Rk: 1,
Lh: -60,
Ln: 20,
Rh: -100,
Rn: 20,
Lr: -50,
Rr: -60,
Nu: -110,
Nf: 20,
N: "open",
f: "shout",
o: "up"
},
"x"
],
[26, { Lh: -30, Ln: 60, Rh: -80, Rn: 60 }],
[40, { Lh: -64, Ln: 24, Rh: -92, Rn: 30 }],
[52, { prop: "cane", o: "main" }]
],
ev: [
[
6,
() => {
SND.swish(1);
SND.beep(990, 0.08);
}
],
[
24,
p => {
p.float = 1;
}
]
]
})
),
// Again: he takes the last second back, and leaves something where he stood
...three("sp3", s =>
B({
name: "Again",
noHit: 1,
st: 9,
ac: 3,
rc: 15 - 3 * s,
dmg: 0,
gone: [6, 12],
inv: [4, 19 + 3 * s],
keys: [
[3, { prop: "", S: "point", Su: 60, Sf: 60, y: -20, l: -8, f: "shout", o: "up" }],
[6, { Su: 80 }],
[12, { y: -340, l: 40, n: 10, Su: -20, Sf: 60, S: "open", o: "main", f: "calm" }],
[18, { y: -60, prop: "cane" }]
],
ev: [
[
5,
p => {
const o = other(p),
h = (p.past && p.past[0]) || [0, p.x, 0, p.hp],
// (the stronger form goes back again: from where he was, not from where he has just landed)
x0 = p.again && clk - p.again.t < 0.2 ? p.again.x : p.x,
far = Math.abs(h[1] - x0) < 160;
p.again = { t: clk, x: x0 };
traps = traps.filter(q => q.own !== p);
for (let i = 0; i <= (s === 2 ? 2 : 0); i++)
traps.push({
own: p,
t: s === 2 ? -0.12 * i : 0.12 * s,
kind: "bomb",
x: cl(x0 + p.f * (i * 420), -ARENA, ARENA),
r: 400,
dmg: 74 + 12 * s,
boom: q => {
popLcd("boom", q.x, F0 - 380, 2.6, 0.3);
fxBoom(q.x, F0 - 320, 0.8, PALE_);
SND.boom(0.8);
shk = Math.max(shk, 18);
}
});
SND.beep(1200, 0.05);
SND.beep(900, 0.05);
tone(1500, 0.4, 0.18, 0, 240, "square");
for (let i = 0; i < 4; i++) popLcd("clock", x0 + rnd(-200, 200), F0 - rnd(400, 1200), 0.8, 0.3 + i * 0.05);
p.x = far ? cl(x0 - p.f * 620, -ARENA, ARENA) : h[1];
if (s === 2) p.hp = Math.min(p.max, Math.max(p.hp, p.hp + (h[3] - p.hp) * 0.6));
p.gT = 0.2;
}
],
[
12,
p => {
popLcd("star", p.x, F0 - 760, 1.6, 0.2);
tone(300, 0.25, 0.18, 0, 1300, "square");
}
]
]
})
),
// Wake up: when it rings, time holds its breath for whoever stands there
...three("sp4", s =>
B({
name: "Wake up",
noHit: 1,
trace: "W",
st: 12,
ac: 3,
rc: 18 - 2 * s,
dmg: 0,
keys: [
[6, { prop: "alarm", Su: -140, Sf: 40, w: 170, l: -4, y: -100 }],
[12, { x: 40, Su: -10, Sf: 12, w: 6, l: 26, y: -150, Lx: S.Lx + 60, N: "open", Nu: 160, Nf: 20, f: "shout" }, "x"],
[13, { prop: "", S: "open" }],
[24, {}]
],
ev: [
[
12,
p => {
const o = other(p);
traps = traps.filter(q => q.own !== p);
traps.push({
own: p,
t: 0,
kind: "alarm",
x: cl(p.x + p.f * (s === 0 ? 800 : s === 1 ? 1250 : Math.max(500, Math.abs(o.x - p.x))), -ARENA, ARENA),
r: 380,
dmg: 46 + 10 * s,
slow: 1 + 0.4 * s,
boom: q => {
for (let i = 0; i < 6; i++) tone(i % 2 ? 1760 : 2093, 0.07, 0.2, i * 0.06, undefined, "square");
popLcd("boom", q.x, F0 - 420, 2, 0.3);
popLcd("clock", q.x, F0 - 900, 1.8, 0.5);
ring(q.x, F0 - 500, 900, PALE_, 0.4);
wave_(q.x, F0 - 500, 0.7, 0.6);
const v = other(q.own),
h = heights(v);
const safe = phase !== "fight" || scene_ || v.inv > 0 || v.flurry > 0 || v.st === "block" || v.st === "parry";
if (Math.abs(v.x - q.x) < 520 && h && h[0] < 1300 && !safe) {
v.ts = q.slow;
v.tk = 0.22;
say4(q.own, "Slowed", "good");
}
}
});
}
]
]
})
),
super: B({
name: "",
hit: "W",
rank: 5,
super: 1,
st: 9,
ac: 7,
rc: 36,
dmg: 50,
hs: 44,
bs: 24,
big: 1,
inv: [0, 14],
ghost: 1,
keys: [
[4, { prop: "alarm", Su: 80, Sf: 30, w: 100, y: 20, l: -10, f: "shout", o: "up" }],
[
9,
{
x: 560,
y: -215,
l: 40,
p: 18,
n: -26,
Lx: S.Lx + 640,
Rx: S.Rx + 330,
Rr: -26,
Su: 4,
Sf: 2,
w: 2,
Nu: -168,
Nf: 8,
N: "open",
o: "main"
},
"x"
],
[18, {}]
],
ev: [
[
8,
() => {
for (let i = 0; i < 8; i++) tone(i % 2 ? 1760 : 2093, 0.06, 0.2, i * 0.05, undefined, "square");
}
]
]
}),
jS: J({
name: "Mind the gap",
rank: 4,
dive: 1,
st: 9,
ac: 34,
rc: 8,
dmg: 74,
hs: 26,
bs: 15,
big: 1,
kd: 1,
ev: DIVE,
keys: [
[4, { ...F.BALL, rot: 200 }],
[
9,
{
rot: 360,
prop: "umbrella",
S: "grip",
o: "main",
l: 60,
p: 40,
n: -30,
Su: -40,
Sf: 4,
w: -40,
Nu: -170,
Nf: 10,
Lh: -130,
Ln: 10,
Rh: -150,
Rn: 10,
Lr: -60,
Rr: -70,
f: "shout"
},
"x"
],
[43, {}]
]
}),
// for his scenes
whistle: B({
noHit: 1,
st: 6,
ac: 3,
rc: 240,
dmg: 0,
keys: [
[6, { prop: "open", Su: 66, Sf: 30, w: 94, y: -30, l: -2, f: "calm", o: "up" }],
[40, { y: -50 }],
[60, { y: -30 }],
[80, { y: -50 }],
[100, { y: -30 }],
[250, {}]
]
}),
flip_: B({
noHit: 1,
st: 6,
ac: 3,
rc: 40,
dmg: 0,
keys: [
[3, { prop: "pan", Su: -40, Sf: 30, w: -14, y: -200, l: 26, Lx: S.Lx + 50 }],
[6, { Su: 40, Sf: 10, w: 44, y: 10, l: -8, f: "shout" }, "x"],
[15, { Su: -10, w: 4, y: -90, l: 10 }],
[40, {}]
]
})
};
},
shot(g, s, t) {
if (s.kind !== "food") return false;
lcdPic(g, s.sp, s.x, F0 - s.h, 1.25, ((Math.floor(s.t * 14) * Math.PI) / 4) * s.f);
return true;
},
trap(g, q, t) {
const on = q.t < 0.72,
u = q.t / 0.72,
b = Math.floor(q.t * q.t * 34) & 1;
if (!on) return true;
if (q.kind === "bomb") lcdPic(g, "propBomb", q.x, F0 - 150, 0.8 + b * 0.08, 0, 1);
else if (q.kind === "alarm") lcdPic(g, "propAlarm", q.x, F0 - 190, 0.95, (Math.floor(q.t * 26) & 1 ? 1 : -1) * 0.12 * u);
else return false;
g.strokeStyle = `rgba(${PALE_},${0.4 + 0.5 * u})`;
g.lineWidth = 8;
g.setLineDash([34, 26]);
g.beginPath();
g.ellipse(q.x, F0, (q.r || 380) * (1.1 - 0.1 * b), 56, 0, 0, TAU);
g.stroke();
g.setLineDash([]);
return true;
},
scenes: {
// Breakfast, stronger: an opponent, sunny side up
kitchen: {
len: 158,
beats: [44, 76, 112],
k: 1.2,
steps: () =>
steps_(
[
0,
(p, v) => {
stage_("lcd", "", 0.94);
act(p, "flip_", 2);
act(v, "fly", 2);
v.y = -80;
p.x = v.x - p.f * 560;
look_("mid", 1000, 2300, 12);
SND.beep(700);
}
],
...[10, 44, 76].map((t, i) => [
t,
(p, v, k) => {
k(18 + i * 6);
act(p, "flip_", 1);
jumpTo(p, 6);
SND.fist(1);
tone(330 + i * 60, 0.4, 0.35, 0, 300);
SND.beep(880 + i * 220, 0.08, 1.4);
popLcd("impact", v.x, F0 - 640, 2, 0.24);
shk = 14;
v.flash = 1;
look_("mid", 1100 + i * 160, 2400 + i * 160, 9);
}
]),
[
96,
p => {
act(p, "H", 2);
jumpTo(p, 9);
look_("mid", 900, 2200, 12);
}
],
[
112,
(p, v, k) => {
k(60);
v.y = -10;
jumpTo(p, 18);
act(v, "fall", 1);
v.s = 3;
quake(p, (v.x - p.x) * p.f, 34);
popLcd("boom", v.x, F0 - 300, 3.2, 0.4);
crash_(p, v.x, F0 - 200, 1, { hs: 16, n: 7, rgb: PALE_ });
for (let i = 0; i < 8; i++)
popLcd(["egg", "fish", "bacon", "star"][i & 3], v.x + rnd(-900, 900), F0 - rnd(200, 1300), 1.1, 0.5 + i * 0.05, i);
}
],
[132, () => stage_("lcd", "", 0)],
[138, () => {}]
),
each(p, v, t) {
const q = Math.floor(t / 3) * 3,
T = [10, 44, 76, 112],
i = T.findIndex(a => q < a) - 1;
if (i >= 0) {
const u = (q - T[i]) / (T[i + 1] - T[i]);
v.y = -120 - Math.sin(u * Math.PI) * (900 + i * 300);
v.q.rot = -u * 360 * (i + 1);
v.vy = 0;
}
v.x = p.x + p.f * (i >= 2 ? 760 : 640);
},
over(g, p, v, t) {
if (t < 132) {
const n = Math.min(3, [10, 44, 76].filter(a => t >= a).length);
lcdNum(g, "0" + n + "0", cam.x, F0 - 2050, 1.2);
}
}
},
// Parasol, stronger: a change in the weather. Everything falls, except on him
weather: {
len: 196,
beats: [142],
k: 2,
steps: () => {
const L = [
"propBell",
"egg",
"propKey",
"fish",
"propWeight",
"bacon",
"propPan",
"propAlarm",
"propCane",
"propHammer",
"egg",
"propBomb",
"fish",
"propBell"
];
return steps_(
[
0,
(p, v) => {
stage_("lcd", "", 0.9);
act(p, "whistle", 2);
act(v, "stun", 2);
v.y = 0;
p.x = v.x - p.f * 900;
look_("mid", 900, 2300, 12);
scene_.R = [];
for (let i = 0; i < 5; i++) tone([784, 988, 1175, 988, 1319][i], 0.12, 0.14, i * 0.13, undefined, "square");
}
],
...L.map((n, i) => [
14 + i * 7.4,
(p, v) => {
scene_.R.push({ n, x: v.x + rnd(-170, 170), t0: scene_.t, ro: i, go: i % 2 ? 1 : -1 });
}
]),
...L.map((n, i) => [
14 + i * 7.4 + 14,
(p, v, k) => {
k(9);
act(v, i % 2 ? "hitH" : "hitL", 1);
SND.fist(0.7);
SND.beep(300 + (i % 5) * 110, 0.05, 1.3);
popLcd(i % 3 ? "impact" : "star", v.x + rnd(-140, 140), F0 - rnd(900, 1300), 1.2, 0.2, i);
shk = Math.max(shk, 9);
hs = Math.max(hs, 2);
}
]),
[
128,
(p, v) => {
act(v, "stun", 2);
scene_.big = 128;
look_("mid", 1150, 2700, 9);
SND.wind();
}
],
[
142,
(p, v, k) => {
k(74);
scene_.hitT = 142;
act(v, "fall", 1);
v.s = 3;
v.y = 0;
quake(p, (v.x - p.x) * p.f, 46);
popLcd("boom", v.x, F0 - 420, 4, 0.45);
crash_(p, v.x, F0 - 240, 1.3, { hs: 20, n: 8, rgb: PALE_ });
SND.gong();
}
],
[168, () => stage_("lcd", "", 0)],
[176, () => {}]
);
},
each(p, v, t) {},
over(g, p, v, t) {
if (t > 168) return;
const q = Math.floor(t / 2) * 2;
for (const r of scene_.R || []) {
const u = (q - r.t0) / 14;
if (u < 1) lcdPic(g, r.n, r.x, F0 - 3000 + u * 1950, 1.1, r.ro + u * 3 * r.go);
else if (u < 2)
lcdPic(
g,
r.n,
r.x + r.go * (u - 1) * 620,
F0 - 1050 + Math.sin((u - 1) * Math.PI * 0.8) * -300 + (u - 1) * 900,
1.1,
r.ro + u * 4 * r.go,
u < 1.8 || q % 4 < 2 ? 1 : 0
);
}
for (let i = 0; i < 26; i++) {
const x = p.x + p.f * (-900 + ((i * 379) % 2900)),
d = Math.abs(x - p.x) < 330,
y = (i * 733 + Math.floor(t / 2) * 210) % 3000;
if (!d || y < 1300) lcdPic(g, "rain", x, F0 - 3000 + y, 1, 0, 0.8);
}
// the big one
if (scene_.big) {
const u = scene_.hitT ? 1 : cl((q - scene_.big) / 14);
lcdPic(g, "propWeight", v.x, F0 - 3600 + u * u * 3400, 2.7, 0, scene_.hitT && t - scene_.hitT > 14 && q % 4 < 2 ? 0 : 1);
}
}
},
// Time up: the whole picture becomes the glass he comes from. Three places, a score, and midnight
super: {
len: 330,
beats: [118, 150, 238],
k: 3,
steps: () => {
const T = [];
let t = 26;
for (let i = 0; i < 17; i++) {
T.push(t);
t += Math.max(3.6, 8 - i * 0.34);
}
return steps_(
[
0,
(p, v) => {
stage_("lcd");
v.ts = 0;
SND.gong();
look_(cam.x, 1000, 2900, 60);
scene_.cx = cl((p.x + v.x) / 2, -900, 900);
scene_.n = 0;
for (let i = 0; i < 8; i++) SND.beep(400 + i * 110, 0.05);
act(p, "stand", 1);
act(v, "stun", 1);
wave_(p.x, F0 - 800, 1.2, 0.9);
}
],
...T.map((t, i) => [
t,
(p, v, k) => {
const at = [-1, 1, 0, 1, -1, 0][i % 6],
K = ["L", "M", "K", "cH", "jL", "cM", "H", "jM"][i % 8],
M = m_(p, K),
s = at ? -at : scene_.f0;
k(6 + i * 0.5);
scene_.n += 7 + i * 3;
p.f = s;
act(v, i % 3 === 2 ? "fly" : i % 2 ? "hitH" : "hitL", 0);
v.f = -s;
v.x = scene_.cx + at * 760;
v.y = i % 3 === 2 ? -520 : 0;
act(p, K, 0);
jumpTo(p, M.st);
p.x = v.x - s * Math.max(380, M.reach - 260);
p.y = K[0] === "j" ? -360 : 0;
SND.beep([523, 659, 784, 988, 1047, 1319][i % 6], 0.06, 1.5);
SND.fist(0.6);
popLcd("impact", v.x, F0 + v.y - 760, 1.8, 0.16, i);
shk = Math.max(shk, 8);
hs = Math.max(hs, 2);
}
]),
[
118,
(p, v, k) => {
k(26);
scene_.n += 88;
act(p, "cH", 0);
jumpTo(p, 12);
p.x = v.x - p.f * 420;
p.y = 0;
act(v, "fly", 0);
v.y = -900;
popLcd("star", v.x, F0 - 1500, 2.4, 0.3);
SND.beep(1568, 0.2, 1.6);
shk = 16;
hs = 5;
}
],
[
134,
(p, v) => {
v.x = scene_.cx;
p.x = scene_.cx - p.f * 620;
act(p, "flip_", 0);
jumpTo(p, 3);
}
],
[
150,
(p, v, k) => {
k(26);
scene_.n += 99;
jumpTo(p, 6);
popLcd("impact", v.x, F0 - 800, 2.6, 0.3);
SND.beep(1760, 0.2, 1.6);
tone(330, 0.5, 0.4, 0, 300);
shk = 16;
hs = 5;
v.y = -200;
}
],
// five to midnight: the clock comes down between them
[
176,
(p, v) => {
scene_.clock = 176;
act(v, "stun", 0);
v.y = 0;
v.x = scene_.cx + p.f * 330;
p.x = scene_.cx - p.f * 900;
p.f = scene_.f0;
act(p, "H", 0);
jumpTo(p, 6);
SND.bell();
look_(scene_.cx, 1050, 2700, 8);
}
],
...[186, 196, 206, 216, 226].map((t, i) => [
t,
() => {
SND.beep(i % 2 ? 660 : 880, 0.05, 1.6);
tone(60, 0.12, 0.6, 0, 50);
shk = Math.max(shk, 5);
}
]),
[
238,
(p, v, k) => {
k(134);
scene_.clock = 0;
scene_.n = 999;
scene_.out = 238;
p.x = v.x - p.f * 760;
jumpTo(p, 18);
act(v, "fall", 0);
v.s = 3;
for (let i = 0; i < 10; i++) tone(i % 2 ? 1760 : 2093, 0.09, 0.2, i * 0.07, undefined, "square");
SND.gong();
SND.boom(1.4);
quake(p, (v.x - p.x) * p.f, 60);
popLcd("boom", v.x, F0 - 500, 5, 0.6);
crash_(p, v.x, F0 - 300, 1.6, { hs: 26, n: 12, rgb: PALE_ });
}
],
[
276,
() => {
SND.beep(988, 0.1);
SND.beep(784, 0.1);
}
],
[292, () => stage_("lcd", "", 0)],
[300, () => {}]
);
},
each(p, v, t) {
if (t > 134 && t < 150) v.y = -1100 + Math.floor((t - 134) / 3) * 160;
if (t > 150 && t < 176) v.y = -200 - Math.sin(((Math.floor((t - 150) / 3) * 3) / 26) * Math.PI) * 900;
},
over(g, p, v, t) {
if (t > 294) return;
const x = scene_.cx,
q = scene_.clock ? (t - scene_.clock) / 62 : 0;
lcdNum(g, ("00" + scene_.n).slice(-3), x + 900, F0 - 2080, 1.5, scene_.out && Math.floor(t / 7) & 1 ? 0.15 : 1);
// the places where nobody is now stay on the glass, very pale
if (t < 176)
for (const a of [-1, 0, 1]) {
g.globalAlpha = 0.09;
g.fillStyle = INK_;
g.beginPath();
g.ellipse(x + a * 760, F0 - 700, 190, 620, 0, 0, TAU);
g.fill();
g.globalAlpha = 1;
}
if (scene_.clock) {
const n = Math.min(5, Math.floor(q * 6)),
z = 2.6;
lcdPic(g, "clockFace", x - p.f * 160, F0 - 1650, z);
lcdPic2(g, "clockHour", x - p.f * 160, F0 - 1650, z, -0.09 + n * 0.016);
lcdPic2(g, "clockMinute", x - p.f * 160, F0 - 1650, z, -Math.PI / 6 + (n * Math.PI) / 30);
}
}
}
}
};
// a hand of the clock turns round the point its drawing is told from
const lcdPic2 = (g, n, x, y, z, ro) => {
const S = SHEETS.tick && SHEETS.tick.front34,
b = S && S.places["x_" + n];
if (!b || !IMGS.tick) return;
const k = IMGS.tick.width / S.size[0];
g.save();
if (CH.tick.px) g.imageSmoothingEnabled = false;
g.translate(x, y);
g.rotate(ro);
g.drawImage(IMGS.tick, b[0] * k, b[1] * k, b[2] * k, b[3] * k, b[4] * z, b[5] * z, b[6] * z, b[7] * z);
g.restore();
};

// ── 靫 Utsubo: an old carnivorous plant that learned to dance. She sows the ground, binds with her whip, and drinks ──
// Her own rule: the seeds she throws open into jaws on the ground (`garden_`); whoever walks on one is held, and what she strikes
// while he is held she drinks: a third of it comes back to her (`struck`). A low blow or a heavy one cuts the plant.
// drops of amber drawn from one to the other
const sips_ = (o, p, n) => {
for (let i = 0; i < n; i++) {
const x = o.x + rnd(-120, 120),
y = F0 + o.y - rnd(500, 1100),
l = rnd(0.35, 0.6),
X = p.x + p.f * 60,
Y = F0 + p.y - 1250;
P_("dot", x, y, l, rnd(18, 40), 10, { vx: (X - x) / l, vy: (Y - y) / l - 500 * l, g: 1000, rgb: AMBER_ });
P_("streak", x, y, l, rnd(30, 60), 6, { vx: (X - x) / l, vy: (Y - y) / l - 500 * l, g: 1000, rgb: AMBER_, al: 0.7 });
}
};
// leaves thrown from a point: jade and plum, some petals
const leaves_ = (x, y, n, v, o = {}) => {
for (let i = 0; i < n; i++) {
const a = o.an === undefined ? rnd(0, TAU) : o.an + rnd(-0.9, 0.9),
s = v * rnd(0.3, 1.2);
P_("leaf", x + rnd(-50, 50), y + rnd(-50, 50), rnd(0.5, 1.2), rnd(34, 84), 14, {
add: 0,
vx: Math.cos(a) * s,
vy: Math.sin(a) * s - (o.up || 300),
g: 1300,
drag: 1.6,
ro: rnd(0, 6),
vr: rnd(-9, 9),
asp: rnd(0.28, 0.5),
fade: 3,
floor: 6,
rgb: ["63,154,120", "36,104,88", "107,47,92", "236,224,200"][i % 4]
});
}
};
// one plant: it comes out of the seed, waits with its jaws open, bites once
const GARDEN = 2;
const garden_ = (p, x, life = 9) => {
const L = STAND.filter(q => q.bites && q.own === p);
if (L.length >= GARDEN) L[0].t = Math.max(L[0].t, L[0].life - 0.25);
leaves_(x, F0 - 30, 9, 900, { up: 800 });
smoke_(x, F0 - 20, 3, 500, { flat: 1, rgb: [0.5, 0.4, 0.45], s: 80 });
SND.leaf(1);
stand_({
x: cl(x, -ARENA, ARENA),
own: p,
life,
bites: 1,
step(q, d) {
const o = other(p),
m = o.mv;
if (q.shut !== undefined) {
q.shut += d;
return;
}
// cut: by what sweeps the ground or comes down on it
if (o.st === "move" && m && !m.noHit && o.s >= m.st && o.s <= m.st + m.ac && (m.low || m.over || m.rank > 2)) {
const dx = (q.x - o.x) * o.f;
if (dx > -100 && dx < (m.reach || 700) + 60 && q.t > 0.3) {
q.t = q.life;
q.cut = 1;
return;
}
}
if (phase !== "fight" || scene_ || q.t < 0.42 || o.y < -60 || Math.abs(o.x - q.x) > 175 || o.inv > 0 || down_(o)) return;
q.shut = 0;
q.t = Math.max(q.t, q.life - 1);
SND.leaf(1.6);
SND.fist(0.8);
if (land(p, o, { dmg: 42, hs: 50, bs: 20, rank: 3, low: 1, push: 1, hit: "N" }, { x: q.x - o.f, f: p.f }) && o.st === "hit") {
setSt(o, "hit", "held", 2);
o.stunT = 54;
o.push = 0;
o.bound = 0.95;
o.x += (q.x - o.x) * 0.5;
say4(o, "Bitten", "bad");
}
},
draw(g, q, u) {
const up = 1 - Math.pow(1 - cl(q.t / 0.4), 3),
al = cl(u * q.life * 4),
sway = Math.sin(clk * 2.4 + q.seed) * 0.03;
if (q.shut === undefined) extra_("utsubo", g, "trap", q.x, F0 - 84 * up, up * (1 + sway), sway, al, p.f);
else extra_("utsubo", g, "trapShut", q.x, F0 - 170, 1 + 0.12 * Math.exp(-q.shut * 9) * Math.sin(q.shut * 60), 0, al, p.f);
},
end: q => {
leaves_(q.x, F0 - 90, q.cut ? 22 : 8, q.cut ? 1500 : 600);
if (q.cut) SND.leaf(1.4);
}
});
};
CH.utsubo = {
name: "UTSUBO",
kanji: "靫",
style: "Garden",
line: "She sows jaws on the ground, binds you with her whip, and drinks what you lose.",
superName: "Hyakka",
// what only he can do, as the menu says it (L M H K S...: his keys; ~: a word between two)
own: { name: "The seeds", keys: ["S"], text: "They open into jaws on the ground. She drinks the life of whoever is held in one." },
place: "garden", // her arena (arenas.js)
size: 1.02,
hp: 1100,
power: 1.35, // a short jab, slow blows: what lands hurts
walk: 640,
back: 600,
jump: 2420,
w: 480,
tall: 1430,
glow: AMBER_,
core: "255,240,210",
stars: [2, 3, 5],
weapon: { tip: [300, 6], near: [120, -12] },
chain: 1,
whip: 640,
blunt: 0,
S: { y: -90, p: 4, l: 6, n: 4, tw: 0.1, Su: -50, Sf: 40, w: -35, Nu: -20, Nf: 70, Lx: 120, Rx: -150, Rr: -16, ca: -80, cr: 380, cs: 0 },
C: { y: -330, p: 14, l: 24, n: 2, Su: -40, Sf: 44, w: -6, Nu: -30, Nf: 80, Lx: 170, Rx: -150, Rr: -30, ca: -30, cr: 420 },
AIR: { l: 10, p: 4, Lh: -40, Ln: 60, Rh: -104, Rn: 50, Lr: -20, Rr: -40, ca: -110, cr: 420 },
TUCK: { Lh: -4, Ln: 100, Rh: -36, Rn: 110, l: 16 },
BALL: { Lh: 10, Ln: 120, Rh: -4, Rn: 122, l: 40, n: 30, Su: -60, Sf: 90, w: 60 },
DROP: { Lh: -68, Ln: 26, Rh: -98, Rn: 32, Lr: -30, Rr: -40, l: 6 },
GUARD: { y: -110, l: -2, p: 2, n: 10, tw: 0.1, Su: -34, Sf: 96, w: 60, Nu: -28, Nf: 100, Lx: 110, Rx: -170, ca: -50, cr: 460 },
CGUARD: { y: -330, l: 14, p: 12, n: 10, Su: -28, Sf: 92, w: 84, Nu: -24, Nf: 100, Lx: 160, Rx: -160, ca: -60, cr: 380 },
JOLT: { Su: -48, Sf: 110, w: 104 },
PARRY: { y: -100, l: -6, tw: -0.3, Su: -40, Sf: 100, w: 110, Nu: -50, Nf: 90, f: "closed", ca: -40, cr: 420 },
BEAT: [
[{ w: 120 }, { y: -110, l: 16, tw: 0.5, Su: -6, Sf: 24, w: 20, x: 40, ca: 10, cr: 560 }, { w: 10 }],
[{ Su: -80, w: -30 }, { y: -70, l: -4, tw: 0.2, Su: 60, Sf: 26, w: 64, x: 26, ca: 60, cr: 560 }, { w: 76 }],
[{ Su: 6, w: 126 }, { y: -160, l: 26, tw: 0.4, Su: -56, Sf: 24, w: -44, x: 32, ca: -30, cr: 560 }, { w: -52 }]
],
G: { s: 120, up: 22, run: 220, runUp: 70 },
gait: { bob: 5 },
RUN: { y: -150, l: 34, p: 16, n: -14, Su: -160, Sf: 10, w: -170, Nu: -150, Nf: 20, ca: 178, cr: 600 },
stride: { tw: 0.1, bob: 12 },
last: { move: "H", from: 1300, line: -0.3 },
ai: { far: ["sp1", "sp1", "M", "sp4"] },
rush: { keys: ["L", "M", "K", "L", "cM", "M"], gap: 18, end: "cH" },
struck(p, o, m, d) {
if (!(o.bound > 0)) return;
p.hp = Math.min(p.max, p.hp + d / 3);
sips_(o, p, 7);
},
// the seed on its way
shot(g, s, t) {
if (s.kind !== "seed") return false;
extra_("utsubo", g, "seed", s.x, F0 - s.h, 1, t * 9 * s.f);
if (Math.random() < 0.5) P_("dot", s.x, F0 - s.h, 0.4, 26, 6, { rgb: AMBER_, al: 0.7 });
return true;
},
pop(p, x, y, k) {
leaves_(x, y, (8 * k) | 0, 1300 * k);
},
po(S, C, c, back) {
return {
// she never stands still: a slow figure of eight, from the roots up
stand: cycle(
S,
[
[0, { y: S.y, l: S.l, Su: S.Su, Nu: S.Nu, ca: S.ca }],
[0.25, { l: S.l + 2.4, n: S.n - 3, tw: S.tw + 0.05, ca: S.ca + 14 }],
[0.5, { y: S.y - 12, l: S.l, Su: S.Su + 5, Nu: S.Nu + 6, ca: S.ca + 22, cr: S.cr - 40 }],
[0.75, { l: S.l - 2, n: S.n + 2, tw: S.tw - 0.05, ca: S.ca + 8 }]
],
190
),
// a closed flower on the ground; it rises and opens
intro: c(
[
[18, { y: -420 }],
[44, { y: -120, l: 4, p: 2, n: 20, Su: -60, Sf: 60, Nu: -60, Nf: 60, f: "calm" }],
[56, { y: -60, l: -8, n: -16, Su: 30, Sf: 20, w: 40, Nu: 40, Nf: 20, ca: 60, cr: 520, f: "shout" }, "x"],
[66, {}],
[86, { ...S, f: "calm" }, "s"]
],
88,
{ ...S, y: -440, l: 40, p: 24, n: 40, Su: -40, Sf: 120, w: 100, Nu: -40, Nf: 120, ca: -80, cr: 300, f: "closed" }
),
win: c(
[
[20, { y: -60, Su: -70, Sf: 20, Nu: -70, Nf: 20, w: -40, l: 0, ca: -80 }],
[44, { y: -40, l: -10, n: -20, Su: 50, Sf: 30, w: 60, Nu: 56, Nf: 30, Lx: 70, Rx: -80, Rr: 0, ca: 40, cr: 500, f: "shout" }],
[80, { l: 0, n: 16, Su: -40, Sf: 100, Nu: -40, Nf: 104, w: 90, ca: -80, cr: 420, f: "closed" }]
],
1e6
)
};
},
scenes: {
// Karami, stronger: bound from head to foot, she drinks, and throws away what is left
drink: {
len: 150,
beats: [104],
k: 1.4,
steps: () =>
steps_(
[
0,
(p, v, k) => {
k(26);
stage_("garden");
v.f = -p.f;
act(v, "held", 3);
act(p, "sp31", 2);
jumpTo(p, m_(p, "sp31").st + 2);
look_("mid", 780, 1900, 10);
SND.leaf(1.6);
}
],
[22, p => (act(p, "win", 8), jumpTo(p, 26), look_("mid", 900, 1450, 7))],
...[34, 46, 58, 70].map((t, i) => [
t,
(p, v, k) => {
k(15);
p.hp = Math.min(p.max, p.hp + 10);
v.flash = 0.6;
sips_(v, p, 16);
P_("glow", p.x, F0 - 1280, 0.5, 260 + i * 60, 420 + i * 80, { rgb: AMBER_, al: 0.7 });
SND.star(i);
hs = 3;
}
]),
[84, (p, v) => (act(p, "H", 6), look_("mid", 860, 2000, 9))],
[92, p => jumpTo(p, Math.max(0, m_(p, "H").st - 12))],
[
104,
(p, v, k) => {
k(44);
act(v, "fly", 1);
v.y = -4;
v.vy = -1700;
v.vx = p.f * 1300;
crash_(p, v.x, F0 - 760, 0.8);
leaves_(v.x, F0 - 760, 50, 3000);
look_("mid", 950, 2400, 12);
}
],
[128, () => stage_("garden", "", 0)]
),
each: (p, v, t, f) => {
if (t < 84) {
v.x = glide_(v.x, p.x + p.f * 560, 0.12, f);
p.lock = at2(v, v.b, v.b.hands.N);
} else p.lock = null;
}
},
// Hyakka: a hundred flowers open in the dark, and the ground closes its jaws
super: {
len: 340,
beats: [262],
k: 3,
steps: () => {
const FL = Array.from({ length: 16 }, (_, i) => [
(i % 2 ? 1 : -1) * (260 + (i >> 1) * 330 + (i % 3) * 60),
0.7 + ((i * 7) % 5) * 0.13
]);
return steps_(
[
0,
(p, v) => {
stage_("void");
v.f = -p.f;
v.ts = 9;
v.tk = 0.3;
act(v, "hitH", 2);
scene_.x = v.x;
look_("mid", 780, 1900, 12);
SND.wind();
}
],
// she closes; the light goes out
[16, p => (act(p, "crouch", 8), look_(p, 620, 1300, 7), SND.bell())],
[
44,
p => {
stage_("garden");
act(p, "win", 10);
jumpTo(p, 24);
kanji("花", "#ffd9a0", 700);
look_("mid", 800, 2300, 6);
SND.gong();
}
],
// flowers, one after the other, from her to him and beyond
...FL.map(([dx, z], i) => [
52 + i * 5,
(p, v) => {
const x = scene_.x + dx;
stand_({
x,
life: (262 - 52 - i * 5) / 60,
draw(g, q) {
const up = 1 - Math.pow(1 - cl(q.t / 0.35), 3),
a = Math.sin(clk * 1.7 + q.seed) * 0.05,
h = (330 + ((i * 53) % 260)) * up;
g.strokeStyle = "#1c4a40";
g.lineWidth = 16;
g.beginPath();
g.moveTo(q.x, F0 + 10);
g.quadraticCurveTo(q.x + 40 * Math.sin(q.seed), F0 - h * 0.5, q.x + a * 300, F0 - h);
g.stroke();
extra_("utsubo", g, "flower", q.x + a * 300, F0 - h, z * up, a * 3);
}
});
P_("glow", x, F0 - 420, 0.6, 200, 460, { rgb: AMBER_, al: 0.5 });
SND.star(i % 8);
}
]),
// the vines take him
...[76, 92, 108, 124, 140].map((t, i) => [
t,
(p, v, k) => {
k(13);
p.hp = Math.min(p.max, p.hp + 9);
v.tk = 0.05;
act(v, "held", 3);
sips_(v, p, 14);
leaves_(v.x, F0 + v.y - 500, 10, 1300);
SND.leaf(1.2);
hs = 3;
shk = Math.max(shk, 8);
}
]),
// under him, enormous, it opens
[
156,
(p, v) => {
look_(v, 780, 2500, 5);
SND.drum(1);
SND.fire(1);
stand_({
x: scene_.x,
life: (340 - 156) / 60,
draw(g, q) {
const up = 1 - Math.pow(1 - cl(q.t / 0.5), 3),
s = q.t * 60 + 156;
if (s < 262) extra_("utsubo", g, "trap", q.x + (s > 236 ? rnd(-8, 8) : 0), F0 + 60 - 300 * up, 4.4 * up, 0);
else if (s < 300)
extra_(
"utsubo",
g,
"trapShut",
q.x,
F0 - 640,
4.2 * (1 + 0.08 * Math.exp(-(s - 262) / 7) * Math.sin(s)),
0,
cl((300 - s) / 14)
);
}
});
smoke_(scene_.x, F0 - 20, 14, 1500, { flat: 1, rgb: [0.42, 0.32, 0.4], s: 160 });
}
],
[196, p => (act(p, "stand", 10), look_(p, 1000, 1200, 5, -0.03 * p.f))],
[222, (p, v) => (act(p, "sp21", 6), look_(v, 760, 2300, 9), slow_(0.4, 0.35), SND.slowIn())],
[
262,
(p, v, k) => {
v.ts = 0;
v.tk = 1;
k(120);
p.hp = Math.min(p.max, p.hp + 40);
kanji("喰", "#ffb84c", 900);
stage_("burst", AMBER_);
crash_(p, v.x, F0 - 720, 1.5, { n: 10, hs: 24 });
leaves_(v.x, F0 - 720, 130, 4600, { up: 900 });
petals_(v.x, F0 - 720, 120, 4200, { l: 2.2, s: 1.3 });
SND.gong();
SND.boom(1.1);
act(v, "fly", 1);
v.y = -300;
v.vy = -2100;
v.vx = p.f * 700;
look_("mid", 1050, 2900, 14);
}
],
[304, () => stage_("garden", "", 0)]
);
},
each(p, v, t, f) {
if (t > 76 && t < 262) {
v.x = glide_(v.x, scene_.x, 0.2, f);
v.y = -Math.min(420, (t - 76) * 4.4) - 14 * Math.sin(t * 0.09);
}
}
}
},
blows(S, C) {
const F = this,
B = o => blow(F, o),
D = o => blow(F, o, C),
J = o => blow(F, { air: 1, ...o }),
// the whip goes out: hand, arm and vine in one line; then it falls back in curves
out = (st, a, d, o) => [
[st - 3, { ca: a + 150, cr: 420 }],
[st - 1.2, { ca: a + 46, cr: 560 }],
[st + 1, { ca: a, cr: d, ...o }, "x"],
[st + 4, { cr: d * 0.98, ca: a - 2 }],
[st + 14, { cr: 430, ca: -64 }]
];
return {
// the jaws of her hand, closed on him
L: B({
hit: "N",
hi: 1,
st: 5,
ac: 3,
rc: 10,
dmg: 32,
hs: 15,
bs: 11,
keys: [
[3, { l: 0, tw: -0.4, Nu: -100, Nf: 100, N: "open" }],
[5.6, { x: 60, l: 18, p: 8, tw: 0.7, Nu: 2, Nf: 6, N: "fist", Lx: S.Lx + 56, y: -110 }, "x"],
[9, { Nu: -6 }]
]
}),
M: B({
hit: "C",
st: 11,
ac: 4,
rc: 19,
dmg: 56,
hs: 20,
bs: 14,
push: 420,
keys: [
[6, { l: -10, p: -4, tw: -0.5, Su: 120, Sf: 40, w: 150, Nu: -50, Nf: 40, x: -20 }],
...out(11, -4, 620, { x: 60, l: 22, p: 10, tw: 0.6, Su: 4, Sf: 6, w: 0, Lx: S.Lx + 90, Rr: -34, f: "shout" })
].sort((a, b) => a[0] - b[0])
}),
// round over her head, down, from very far
H: B({
hit: "C",
over: 1,
st: 19,
ac: 4,
rc: 26,
dmg: 98,
hs: 26,
bs: 17,
push: 800,
big: 1,
keys: [
[8, { x: -30, y: -70, l: -16, p: -8, tw: -0.7, Su: 130, Sf: 30, w: 170, Nu: -40, Nf: 60, ca: 190, cr: 560 }],
[15, { Su: 110, w: 120, ca: 120, cr: 620, l: -18 }],
[20, { x: 130, Lx: S.Lx + 170, y: -150, l: 30, p: 14, tw: 0.8, Su: 0, Sf: 4, w: -8, ca: -8, cr: 680, Rr: -46, f: "shout" }],
[23, { l: 42, Su: -40, w: -44, ca: -34 }],
[34, { ca: -64, cr: 430 }]
]
}),
K: B({
kick: 1,
hit: "R",
st: 7,
ac: 4,
rc: 15,
dmg: 52,
hs: 19,
bs: 13,
push: 860,
keys: [
[5, { x: 20, y: -50, l: 0, p: -4, tw: -0.2, Rk: 1, Rh: 4, Rn: 112, Rr: 20 }],
[8, { x: 60, y: -30, l: -20, p: -20, tw: 0.4, Rh: 12, Rn: 4, Rr: 80, f: "shout" }, "x"],
[11.5, { l: -18 }],
[15, { Rh: -8, Rn: 92, Rr: 30, l: 4, p: 0 }]
]
}),
cL: D({
hit: "N",
low: 1,
st: 5,
ac: 3,
rc: 10,
dmg: 28,
hs: 14,
bs: 10,
keys: [
[3, { tw: -0.4, Nu: -110, Nf: 90, N: "open" }],
[5.6, { x: 46, l: 38, tw: 0.8, Nu: -34, Nf: 6, N: "fist", Lx: C.Lx + 40 }, "x"],
[9, { l: 36 }]
]
}),
// the whip runs along the ground
cM: D({
hit: "C",
low: 1,
st: 11,
ac: 4,
rc: 18,
dmg: 52,
hs: 20,
bs: 13,
keys: [
[6, { l: 4, tw: -0.7, Su: -150, Sf: 30, w: 190 }],
...out(11, -8, 640, { x: 60, l: 36, tw: 0.7, Su: -44, Sf: 4, w: -16, Lx: C.Lx + 70, f: "shout" })
].sort((a, b) => a[0] - b[0])
}),
// both sleeves thrown up, and the vine with them
cH: D({
up: 1,
st: 10,
ac: 5,
rc: 26,
dmg: 88,
hs: 26,
bs: 16,
launch: -2150,
big: 1,
keys: [
[6, { y: -370, l: 38, tw: -0.4, Su: -120, Sf: 30, w: -150, Nu: -120, Nf: 40, ca: -150, cr: 460 }],
[
12,
{
x: 80,
y: -80,
l: 0,
p: -4,
tw: 0.4,
Su: 24,
Sf: 10,
w: 34,
Nu: 20,
Nf: 20,
ca: 30,
cr: 480,
Lx: C.Lx + 50,
Rr: -46,
f: "shout"
}
],
[15.5, { x: 92, y: -10, l: -18, p: -10, n: -14, Su: 84, Sf: 8, w: 96, Nu: 80, Nf: 14, ca: 84, cr: 560, o: "up" }],
[24, { ca: 130, cr: 460 }],
[32, { ca: -70, cr: 400 }]
]
}),
cK: D({
kick: 1,
hit: "R",
low: 1,
kd: 1,
st: 8,
ac: 4,
rc: 21,
dmg: 54,
hs: 20,
bs: 12,
keys: [
[5, { y: -390, l: 24, p: 10, Rk: 1, Rh: -70, Rn: 106, Rr: -10 }],
[9, { x: 60, y: -410, l: -8, p: -20, tw: 0.5, Rh: -22, Rn: 2, Rr: 60, f: "shout" }, "x"],
[13, { Rh: -20 }],
[18, { Rh: -60, Rn: 86, Rr: 0 }]
]
}),
// the two jaws come down together
fH: B({
hit: ["N", "S"],
over: 1,
st: 21,
ac: 4,
rc: 20,
dmg: 86,
hs: 24,
bs: 15,
big: 1,
keys: [
[
11,
{
y: -50,
l: -20,
p: -10,
tw: 0,
Su: 110,
Sf: 40,
w: 130,
Nu: 116,
Nf: 40,
N: "open",
x: 30,
Rr: -34,
ca: 150,
cr: 460,
o: "up"
}
],
[18, { l: -24, x: 50 }],
[20, { Lx: S.Lx + 160, Ly: 60, x: 110 }],
[
22,
{
x: 210,
Lx: S.Lx + 240,
Ly: 0,
y: -170,
l: 32,
p: 16,
Su: 0,
Sf: 6,
w: -20,
Nu: 0,
Nf: 6,
N: "fist",
Rr: -48,
f: "shout",
ca: -40
}
],
[24.5, { y: -230, l: 46, Su: -50, Nu: -48, w: -60 }],
[32, {}]
]
}),
jL: J({
hit: "N",
st: 5,
ac: 6,
rc: 9,
dmg: 30,
hs: 17,
bs: 11,
keys: [
[3, { Nu: -90, Nf: 90, N: "open", tw: -0.3 }],
[6, { Nu: -26, Nf: 6, N: "fist", l: 24, tw: 0.7 }, "x"],
[12, {}]
]
}),
jM: J({
hit: "C",
st: 9,
ac: 5,
rc: 13,
dmg: 52,
hs: 20,
bs: 13,
keys: [
[5, { Su: 120, Sf: 40, w: 150, l: -8, tw: -0.5 }],
...out(9, -32, 560, { Su: -20, Sf: 6, w: -26, l: 24, tw: 0.6, f: "shout" })
].sort((a, b) => a[0] - b[0])
}),
jH: J({
hit: ["N", "S"],
st: 10,
ac: 7,
rc: 15,
dmg: 82,
hs: 24,
bs: 16,
spike: 1,
big: 1,
keys: [
[7, { Su: 120, Sf: 40, w: 140, Nu: 124, Nf: 40, N: "open", l: -22, p: -8, ca: 150, o: "up" }],
[12, { Su: -20, Sf: 6, w: -30, Nu: -16, Nf: 6, N: "fist", l: 36, p: 12, f: "shout", ca: -50 }],
[16, { Su: -66, Nu: -60, w: -76, l: 48 }],
[24, {}]
]
}),
jK: J({
kick: 1,
hit: "L",
st: 5,
ac: 10,
rc: 9,
dmg: 50,
hs: 19,
bs: 12,
keys: [
[3, { Lh: 6, Ln: 106, Rh: -30, Rn: 106, l: 6 }],
[6.5, { Lh: -34, Ln: 0, Lr: 36, Rh: -50, Rn: 112, l: -14, p: -12, f: "shout" }, "x"],
[16, { Lh: -36 }]
]
}),
// Tane: a seed thrown in an arc; where it falls, jaws open and wait
...three("sp1", s =>
B({
name: "Tane",
st: 13,
ac: 3,
rc: 22,
dmg: 0,
noHit: 1,
keys: [
[8, { l: -12, p: -4, tw: -0.6, Nu: -140, Nf: 60, N: "fist", x: -20 }],
[13.6, { x: 50, Lx: S.Lx + 60, l: 18, p: 8, tw: 0.7, Nu: 50, Nf: 6, N: "open", f: "shout" }, "x"],
[18, { Nu: 70 }]
],
ev: [
[
13,
p => {
const n = s === 2 ? 2 : 1;
for (let i = 0; i < n; i++)
shots.push({
own: p,
kind: "seed",
x: p.x + p.f * 330,
f: p.f,
t: 0,
life: 2,
v: [560, 1150, 700][s] + i * 760,
h: 1150,
vh: 900,
g: 4200,
dmg: 30,
hs: 18,
bs: 12,
hit: "N",
end: q => garden_(p, q.x)
});
SND.swish(1);
SND.leaf(0.8);
}
]
]
})
),
// Hanagasa: she turns as she rises, sleeves and skirt open like a parasol
...three("sp2", s =>
B({
name: "Hanagasa",
up: 1,
hit: "S",
st: 5,
ac: 15,
rc: 30 + 3 * s,
dmg: 100 + 15 * s,
hs: 30,
bs: 18,
launch: -2250,
big: 1,
reach: 520,
inv: [0, 8 + 2 * s],
jump: [5, -1750 - 180 * s, 260],
keys: [
[3.4, { y: -330, l: 36, p: 14, tw: -0.8, Su: -60, Sf: 80, w: 20, Nu: -60, Nf: 80, ca: -150, cr: 420, f: "closed" }],
[
6,
{
y: 0,
l: 0,
p: 0,
tw: 0.4,
Su: 14,
Sf: 6,
w: 10,
Nu: 170,
Nf: 6,
Lk: 1,
Rk: 1,
Lh: -80,
Ln: 30,
Rh: -96,
Rn: 40,
ca: 10,
cr: 560,
f: "shout"
}
],
[20, { flip: s > 1 ? 5 : 3, ca: 370, l: -8, n: -10 }, "l"],
[24, { Su: -20, Nu: 200, ca: 400 }],
[36, { Lh: -70, Ln: 26, Rh: -98, Rn: 30, l: 12, Su: -40, Sf: 40, Nu: -30, Nf: 60, ca: 290, cr: 420 }]
],
ev: [6, 10, 14, 18].map(t => [t, p => leaves_(p.x, F0 + p.y - 800, 9, 1700)])
})
),
// Karami: the vine goes round him and brings him to her
...three("sp3", s =>
B({
name: "Karami",
hit: "C",
st: 15,
ac: 4,
rc: 28,
dmg: 58 + 10 * s,
hs: 40,
bs: 14,
pull: 520,
cine: s === 2 ? "drink" : 0,
keys: [
[8, { l: -14, p: -6, tw: -0.8, Su: -150, Sf: 30, w: -170, x: -30 }],
...out(15, 0, 760 + 90 * s, {
x: 90,
Lx: S.Lx + 120,
l: 30,
p: 14,
tw: 0.9,
Su: -2,
Sf: 4,
w: 0,
y: -140,
Rr: -46,
f: "shout"
}),
[23, { l: -14, Su: -70, Sf: 80, w: 20, x: 40, cr: 420 }]
].sort((a, b) => a[0] - b[0]),
ev: [
[
17,
p => {
if (!p.touched) return;
const o = other(p);
const k = Math.min(20, o.ki);
o.ki -= k;
gain(p, k);
sips_(o, p, 12);
}
]
]
})
),
// Kafun: a breath of pollen that hangs in the air; whoever stands in it falls half asleep
...three("sp4", s =>
B({
name: "Kafun",
st: 14,
ac: 3,
rc: 22,
dmg: 0,
noHit: 1,
keys: [
[9, { l: -16, p: -8, n: -20, Su: -70, Sf: 60, Nu: -70, Nf: 60, f: "closed" }],
[14.6, { x: 40, Lx: S.Lx + 50, l: 30, p: 14, n: 16, Su: -140, Sf: 10, Nu: -140, Nf: 10, f: "shout" }, "x"],
[24, {}]
],
ev: [
[
14,
p => {
const w = 420 + 90 * s;
STAND = STAND.filter(q => !(q.pollen && q.own === p));
SND.wind();
stand_({
x: cl(p.x + p.f * (560 + 60 * s), -ARENA, ARENA),
own: p,
life: 2.4 + 0.7 * s,
pollen: 1,
step(q, d) {
const o = other(p);
if (Math.random() < d * 46) {
const x = q.x + rnd(-w, w);
P_("dot", x, F0 - rnd(60, 1250), rnd(0.8, 1.6), rnd(10, 26), 4, {
vx: rnd(-90, 90),
vy: rnd(-120, 40),
rgb: AMBER_,
al: 0.9
});
}
if (Math.abs(o.x - q.x) < w && !scene_ && phase === "fight" && !(o.ts > 0.2)) {
o.ts = 0.08;
o.tk = 0.62;
if (!q.told) {
q.told = 1;
say4(o, "Drowsy", "bad");
}
}
},
draw(g, q, u) {
const al = 0.3 * cl(u * 5) * cl(q.t * 5);
for (let i = 0; i < 5; i++) {
const x = q.x + (i - 2) * w * 0.42,
y = F0 - 420 - 160 * Math.sin(clk * 0.9 + i * 1.9),
r = w * (0.62 + 0.08 * Math.sin(clk * 1.3 + i)),
G = g.createRadialGradient(x, y, 0, x, y, r);
G.addColorStop(0, `rgba(${AMBER_},${al.toFixed(3)})`);
G.addColorStop(1, `rgba(${AMBER_},0)`);
g.fillStyle = G;
g.fillRect(x - r, y - r, 2 * r, 2 * r);
}
}
});
}
]
]
})
),
super: B({
name: "",
rank: 5,
super: 1,
hit: "C",
st: 9,
ac: 8,
rc: 40,
dmg: 46,
hs: 40,
bs: 24,
big: 1,
inv: [0, 14],
keys: [
[5, { x: -20, l: -14, tw: -0.8, Su: -150, Sf: 30, w: -170 }],
...out(9, 0, 820, { x: 160, Lx: S.Lx + 190, l: 30, p: 14, tw: 0.9, Su: 0, Sf: 4, w: 0, y: -140, f: "shout" })
].sort((a, b) => a[0] - b[0])
}),
// Ochiba: a dead leaf turning as it falls
jS: J({
name: "Ochiba",
rank: 4,
dive: 1,
hit: "R",
st: 10,
ac: 34,
rc: 8,
dmg: 78,
hs: 26,
bs: 15,
big: 1,
kd: 1,
ev: DIVE,
keys: [
[7, { ...F.BALL, l: -6, n: 0, Su: 120, Nu: 130, o: "up" }],
[
11,
{
l: -24,
p: -14,
Rh: -50,
Rn: 0,
Rr: 50,
Lh: -20,
Ln: 90,
Su: 150,
Sf: 6,
w: 160,
Nu: 160,
Nf: 6,
ca: 150,
cr: 560,
f: "shout",
o: "up"
},
"x"
],
[44, {}]
]
})
};
}
};

// ── 渡 Hyōga: the ferryman of a frozen sea. Slow, heavy, long: his pole keeps you away, the cold does the rest ──
// His own rule: the blows that carry ice (`frost`) leave a mark; three marks and the other one is ice himself for a second (marks.js).
// `slick`: he does not run, he slides on his belly.
const ICE_ = "140,214,255";
// ice bursts out of the ground around x, one bush after another
const burst_ = (x, n, k, dir = 0) => {
for (let i = 0; i < n; i++) {
const at = x + (dir ? dir * i * 190 : (i - (n - 1) / 2) * 260);
if (Math.abs(at) < ARENA + 300) spikes_(at, k * (dir ? 0.7 + (0.5 * i) / n : 1 - Math.abs(i - (n - 1) / 2) * 0.16), 0.8);
}
};
CH.hyoga = {
name: "HYŌGA",
kanji: "渡",
style: "Glacier",
line: "A boatman's long pole, and the cold: three marks of frost and you are ice.",
superName: "Sanzu no Watashi",
// what only he can do, as the menu says it (L M H K S...: his keys; ~: a word between two)
own: {
name: "Three marks of frost",
keys: ["S"],
text: "Blows of ice leave crystals. The third turns the other to ice: strike, and it shatters."
},
place: "ice", // his arena (arenas.js)
size: 1.04,
hp: 1180,
walk: 560,
back: 470,
jump: 2260,
w: 600,
tall: 1360,
hurt: 190,
glow: ICE_,
core: "232,250,255",
stars: [4, 2, 5],
// deep, slide: how far the pole sinks in the ground, how far it slides in his hand (pose.js)
weapon: { tip: [840, 0], near: [330, 0], butt: -440, deep: 24, slide: 330 },
S: { y: -40, p: 2, l: 4, n: 2, tw: 0.1, Su: -58, Sf: 50, w: 28, Nu: -96, Nf: 22, Lx: 110, Rx: -120, Rr: -8 },
C: { y: -150, p: 12, l: 18, n: 8, Su: -46, Sf: 50, w: 12, Nu: -110, Nf: 40, Lx: 140, Rx: -120, Rr: -20 },
AIR: { l: 10, p: 4, Lh: -60, Ln: 40, Rh: -100, Rn: 36, Lr: -20, Rr: -40, Nu: -150, Nf: 10 },
TUCK: { Lh: -40, Ln: 70, Rh: -60, Rn: 76, l: 16 },
BALL: { Lh: -20, Ln: 90, Rh: -30, Rn: 92, l: 34, n: 26, Su: -60, Sf: 80, w: 60 },
DROP: { Lh: -74, Ln: 20, Rh: -98, Rn: 24, Lr: -26, Rr: -34, l: 6 },
GUARD: { y: -56, l: -2, p: 0, tw: 0.2, Su: -40, Sf: 84, w: 84, Nu: -40, Nf: 60, Lx: 110, Rx: -130 },
CGUARD: { y: -160, l: 10, p: 8, Su: -32, Sf: 84, w: 78, Nu: -40, Nf: 70, Lx: 140, Rx: -130, Rr: -20 },
JOLT: { Su: -54, Sf: 98, w: 98 },
PARRY: { y: -50, l: -8, tw: -0.3, Su: -50, Sf: 92, w: 112, Lx: 110, Rx: -140, f: "calm" },
BEAT: [
[{ w: 124 }, { y: -60, l: 14, tw: 0.5, Su: -10, Sf: 30, w: 26, x: 40 }, { w: 18 }],
[{ Su: -80, w: -30 }, { y: -30, l: -4, tw: 0.2, Su: 48, Sf: 30, w: 52, x: 26 }, { w: 62 }],
[{ Su: 8, Sf: 78, w: 128 }, { y: -90, l: 22, tw: 0.4, Su: -52, Sf: 26, w: -38, x: 30 }, { w: -46 }]
],
G: { s: 110, up: 34, run: 170, runUp: 60 },
// on his belly, the pole along his flank, the feet pushing behind
RUN: {
y: -170,
rot: 74,
l: 6,
p: 4,
n: -58,
Su: -80,
Sf: 6,
w: 250,
Nu: -160,
Nf: 6,
Lk: 1,
Rk: 1,
Lh: -92,
Ln: 10,
Rh: -96,
Rn: 14,
Lr: -60,
Rr: -66
},
stride: { a: { Nu: -150, Nf: 10 }, b: { Nu: -168, Nf: 4 } },
last: { move: "H", from: 1100, line: -0.1, quake: 520 },
ai: { far: ["sp1", "sp1", "sp3"] },
rush: { keys: ["L", "K", "M", "L", "cM", "M"], gap: 19, end: "cH", wait: 28 },
// the ice that runs along the ground (sp1) is a row of crystals; the wave itself is not drawn
shot(g, s) {
if (s.kind !== "quake") return false;
const n = Math.floor(Math.abs(s.x - (s.x0 === undefined ? (s.x0 = s.x) : s.x0)) / 175);
while ((s.done = s.done || 0) <= n) {
spikes_(s.x0 + s.f * s.done * 175, (s.k || 0.8) * (0.7 + 0.3 * Math.random()), 0.5);
s.done++;
}
return true;
},
// what flies when he hits: chips of ice, and less light than the others
pop(p, x, y, k) {
chips_(x, y, (12 * k) | 0, 1500 * k);
},
po(S, C, c, back) {
return {
// he breathes slowly; the pole sways as on a boat
stand: cycle(
S,
[
[0, { y: S.y, l: S.l, w: S.w, Nu: S.Nu }],
[0.5, { y: S.y - 8, l: S.l + 2, w: S.w - 3, Nu: S.Nu - 4, n: S.n - 3 }]
],
210
),
// he pushes his boat in, sets the pole down, looks up
intro: c(
[
[22, { Su: -40, Sf: 40, w: -74, l: 22 }],
[40, { Su: -70, Sf: 40, w: -84, l: 34, x: 60, Lx: S.Lx + 60 }],
[56, { Su: 10, Sf: 30, w: 80, l: -4, n: -14, f: "shout" }],
[64, { f: "calm" }],
[84, { ...S }, "s"]
],
86,
{ ...S, y: -24, Su: -30, Sf: 60, w: -66, l: 10, Lx: 90, Rx: -100 }
),
// the pole planted, both flippers down, the head bowed: another one ferried
win: c(
[
[18, { y: -30, Su: -10, Sf: 40, w: 60, l: 0 }],
[34, { y: -18, Su: -30, Sf: 34, w: 92, l: -4, n: -22, Nu: -100, Nf: 8, Lx: 80, Rx: -80, Rr: 0, f: "shout" }],
[60, { n: 18, f: "closed" }]
],
1e6
)
};
},
scenes: {
// Hyōzan, stronger: an iceberg under him, then the pole through it
berg: {
len: 140,
beats: [84],
k: 1.6,
steps: () =>
steps_(
[
0,
(p, v, k) => {
k(34);
stage_("ice");
v.f = -p.f;
v.y = -60;
act(v, "fly", 2);
act(p, "win", 6);
scene_.x = v.x;
look_(v, () => -v.y + 560, 2300, 8);
SND.ice(1.8);
SND.boom(0.7);
burst_(v.x, 5, 1.2);
slow_(0.2, 0.5);
}
],
...[10, 20, 30, 40].map((t, i) => [
t,
(p, v, k) => {
k(11);
stand_({
x: scene_.x + (i - 1.5) * 110,
life: 1.3 - t / 60,
draw(g, q, u) {
const up = 1 - Math.pow(1 - cl(q.t / 0.1), 3);
shard_(g, q.x, F0 + 40, (900 + i * 330) * up, 420 - i * 40, (i - 1.5) * 0.1, cl(u * 8));
}
});
chips_(v.x, F0 + v.y, 12, 1500);
SND.ice(1);
shk = Math.max(shk, 10);
}
]),
[
62,
(p, v) => {
act(p, "H", 4);
p.x = scene_.x - p.f * 700;
look_("mid", 820, 2100, 10);
act(v, "held", 3);
}
],
[70, p => jumpTo(p, Math.max(0, m_(p, "H").st - 14))],
[
84,
(p, v, k) => {
k(56);
crash_(p, v.x, F0 - 700, 1, { n: 7 });
for (let i = 0; i < 5; i++) chips_(scene_.x + (i - 2) * 120, F0 - 300 - i * 260, 26, 3000, { up: 900 });
STAND = STAND.filter(q => q.own); // his ice: the other one's stones stay
SND.ice(2);
act(v, "fly", 1);
v.y = Math.min(v.y, -300);
v.vy = -900;
v.vx = p.f * 1100;
look_("mid", 900, 2400, 12);
}
],
[112, () => stage_("ice", "", 0)]
),
each: (p, v, t, f) => {
if (t < 84) {
v.y = t < 44 ? -60 - 900 * sm01(0, 44, t) : t < 62 ? -960 : -960 + 420 * sm01(62, 82, t);
v.x = glide_(v.x, scene_.x, 0.2, f);
}
}
},
// the blow stopped by his coat of ice: it bursts, and the other one is white with frost
coat: {
len: 74,
steps: () =>
steps_(
[
0,
(p, v) => {
stage_("speed", ICE_);
v.f = -p.f;
act(v, "recoil", 2);
act(p, "beat1", 2);
look_("mid", 800, 1500, 12, 0.04 * p.f);
slow_(0.3, 0.3);
SND.ice(1.4);
}
],
[
20,
(p, v, k) => {
k(scene_.o.dmg);
burst_((p.x + v.x) / 2, 5, 1.1);
crash_(p, (p.x + v.x) / 2, F0 - 600, 0.6);
v.frost = 2;
v.frostT = 5;
act(v, "fly", 1);
v.y = -4;
v.vy = -1500;
v.vx = p.f * 900;
look_("mid", 900, 2200, 12);
}
],
[44, () => stage_("speed", ICE_, 0)]
)
},
// Sanzu no Watashi: the river of the dead freezes. He takes the other one across, in ice, and the pole breaks it
super: {
len: 330,
beats: [250],
k: 3,
steps: () =>
steps_(
[
0,
(p, v) => {
stage_("void");
v.f = -p.f;
act(v, "hitH", 2);
v.ts = 9;
v.tk = 0.3;
look_("mid", 780, 1900, 12);
SND.wind();
p.gT = 0.6;
}
],
// the pole comes down: the cold runs along the ground to him, bush after bush
[14, p => (act(p, "sp11", 3), look_(p, 640, 1450, 9, 0.03 * p.f))],
[
34,
(p, v) => {
quake(p, 420, 24);
kanji("凍", "#d9f2ff", 700);
scene_.x = v.x;
look_("mid", 760, 2100, 7);
}
],
...[38, 43, 48, 53, 58, 63].map((t, i) => [
t,
(p, v) => {
spikes_(lerp(p.x + p.f * 420, v.x, (i + 1) / 6), 0.7 + i * 0.1, 1.2);
shk = Math.max(shk, 8 + i);
}
]),
// the ice takes him, layer after layer
...[66, 76, 86, 96, 106].map((t, i) => [
t,
(p, v, k) => {
k(14);
v.tk = i > 1 ? 0 : 0.1;
if (!i) act(v, "hitH", 2);
const a = [-0.16, 0.18, -0.05, 0.08, 0][i],
h = [900, 980, 1500, 1360, 1820][i],
w = [420, 440, 560, 540, 760][i],
dx = [-250, 260, -110, 130, 0][i];
stand_({
x: v.x + dx,
// the first ones melt into the great one: he is seen in it, stopped in his gesture
life: ((i < 4 ? 112 + i * 3 : 250) - t) / 60,
draw(g, q, u) {
const up = 1 - Math.pow(1 - cl(q.t / 0.12), 3);
shard_(
g,
q.x + (q.t * 60 > 249 - t - 26 ? rnd(-5, 5) : 0),
F0 + 40,
h * up,
w,
a,
i < 4 ? cl(u * 4) : 1,
i < 4 ? 0.5 : 0.3
);
}
});
chips_(v.x, F0 - 300 - i * 200, 16, 1700);
SND.ice(1 + i * 0.2);
hs = 3;
shk = Math.max(shk, 12);
look_(v, 760, 1700 - i * 60, 12, (i % 2 ? 1 : -1) * 0.03);
}
]),
// silence; he turns his back, walks away in the snow
[
126,
p => {
SND.wind();
SND.bell();
stage_("ice");
act(p, "stand", 10);
look_("mid", 820, 2500, 2.2);
}
],
[
186,
(p, v) => {
p.f = scene_.f0;
p.x = v.x - p.f * 760;
act(p, "H", 12);
look_(p, 860, 1500, 5, -0.04 * p.f);
SND.drum(0.6);
}
],
[200, p => jumpTo(p, Math.max(0, m_(p, "H").st - 12))],
[214, (p, v) => (slow_(0.5, 0.25), look_("mid", 800, 1700, 9))],
[
250,
(p, v, k) => {
v.ts = 0;
v.tk = 1;
STAND = STAND.filter(q => q.own); // his ice: the other one's stones stay
k(118);
kanji("渡", "#bfe8ff", 900);
stage_("burst", ICE_);
crash_(p, v.x, F0 - 780, 1.5, { n: 10, hs: 24 });
for (let i = 0; i < 9; i++) chips_(v.x + rnd(-260, 260), F0 - i * 210, 30, 4200, { up: 1100 });
burst_(v.x, 7, 1.3);
SND.ice(2.4);
SND.gong();
SND.boom(1);
act(v, "fly", 1);
v.y = -4;
v.vy = -2100;
v.vx = p.f * 700;
look_("mid", 1050, 2900, 14);
}
],
[290, () => stage_("ice", "", 0)]
),
each(p, v, t) {
// held in the ice, not a hair moves; the strike waits at the top of its swing
if (t > 90 && t < 250) v.s = Math.min(v.s, 5);
if (t > 200 && t < 238 && p.shown) p.s = Math.min(p.s, m_(p, "H").st - 8);
if (t > 238 && t < 250 && p.s < m_(p, "H").st - 7) jumpTo(p, m_(p, "H").st - 7);
// snow
if (t > 40 && t < 300)
for (let i = 0; i < 2; i++)
P_("dot", (p.x + v.x) / 2 + rnd(-2200, 2200), F0 - rnd(600, 2300), 1.6, rnd(8, 22), 6, {
vx: -260,
vy: rnd(240, 520),
add: 0,
fade: 4,
rgb: "236,248,255",
back: i
});
}
}
},
blows(S, C) {
const F = this,
B = o => blow(F, o),
D = o => blow(F, o, C),
J = o => blow(F, { air: 1, ...o });
return {
// the pole pushed out, short: get away from my boat
L: B({
hi: 1,
st: 6,
ac: 3,
rc: 11,
dmg: 34,
hs: 15,
bs: 11,
keys: [
[3, { l: -4, tw: -0.3, Su: -110, Sf: 88, w: 14, x: -6 }],
[6.6, { x: 60, l: 14, p: 6, tw: 0.4, Su: -22, Sf: 16, w: 2, Lx: S.Lx + 56 }, "x"],
[10, { w: -2 }]
]
}),
// the whole length of it, both feet behind
M: B({
st: 10,
ac: 4,
rc: 18,
dmg: 64,
hs: 20,
bs: 14,
push: 760,
keys: [
[6, { x: -40, l: -10, p: -4, tw: -0.6, Su: -140, Sf: 80, w: 10, Nu: -60, Nf: 40, Lx: S.Lx + 10 }],
[8.4, { x: -48 }],
[11, { x: 170, Lx: S.Lx + 190, l: 24, p: 10, tw: 0.7, Su: -8, Sf: 4, w: -2, Nu: -170, Nf: 10, y: -80, Rr: -36, f: "shout" }, "x"],
[15, { x: 180, w: -6 }]
]
}),
// the hook, all the way round over his head, down through the ice
H: B({
frost: 1,
st: 18,
ac: 4,
rc: 26,
dmg: 112,
hs: 27,
bs: 18,
push: 900,
big: 1,
keys: [
[9, { x: -30, y: -30, l: -16, p: -8, tw: -0.7, Su: 100, Sf: 50, w: 168, Nu: -60, Nf: 60 }],
[15.4, { l: -20, w: 178, x: -10, Lx: S.Lx + 60, Ly: 40 }],
[19.4, { x: 170, Lx: S.Lx + 220, Ly: 0, y: -100, l: 28, p: 14, tw: 0.7, Su: -4, Sf: 6, w: -8, Rr: -44, f: "shout" }],
[22, { x: 184, l: 42, Su: -46, w: -48, y: -130 }],
[30, { w: -52 }]
],
ev: [[22, p => chips_(p.x + p.f * 760, F0 - 60, 12, 1500, { up: 900 })]]
}),
// a flipper is a bone sheathed in muscle: the back of it, across the face
K: B({
hit: "N",
st: 8,
ac: 4,
rc: 14,
dmg: 54,
hs: 19,
bs: 13,
push: 760,
keys: [
[5, { x: 10, l: -6, tw: -0.8, Nu: -160, Nf: 30, Su: -80, w: 60 }],
[9, { x: 110, Lx: S.Lx + 120, l: 20, p: 10, tw: 1, Nu: 8, Nf: 4, Su: -110, w: 80, y: -70, Rr: -30, f: "shout" }],
[12, { Nu: 40, tw: 1.15 }],
[16, { Nu: 46 }]
]
}),
cL: D({
low: 1,
hit: "N",
st: 6,
ac: 3,
rc: 11,
dmg: 30,
hs: 14,
bs: 10,
keys: [
[3, { tw: -0.4, Nu: -130, Nf: 40 }],
[6.6, { x: 50, l: 34, tw: 0.8, Nu: -40, Nf: 4, Lx: C.Lx + 40 }, "x"],
[10, { l: 32 }]
]
}),
// the pole along the ground
cM: D({
low: 1,
st: 10,
ac: 4,
rc: 17,
dmg: 58,
hs: 20,
bs: 13,
frost: 1,
keys: [
[6, { l: 2, tw: -0.8, Su: -150, Sf: 40, w: 196, Nu: -60, Nf: 50 }],
[11, { x: 90, l: 34, tw: 0.7, Su: -40, Sf: 4, w: -24, Lx: C.Lx + 90, Nu: -150, f: "shout" }],
[14, { l: 38, tw: 0.9, Su: -54, w: -34 }],
[18, { w: -38 }]
]
}),
// hooked from under, thrown up
cH: D({
up: 1,
st: 11,
ac: 5,
rc: 27,
dmg: 92,
hs: 26,
bs: 16,
launch: -2100,
big: 1,
keys: [
[7, { y: -190, l: 34, tw: -0.5, Su: -110, Sf: 30, w: -150, Lx: C.Lx + 20 }],
[9.4, { w: -156 }],
[13, { x: 80, y: -50, l: 0, p: -4, tw: 0.4, Su: 20, Sf: 10, w: 28, Lx: C.Lx + 50, Rr: -40, f: "shout" }],
[16.5, { x: 90, y: -16, l: -18, p: -10, n: -14, Su: 78, Sf: 10, w: 100, Rr: -44 }],
[23, { w: 110 }]
]
}),
// both feet, a short slide
cK: D({
kick: 1,
hit: "R",
low: 1,
kd: 1,
st: 9,
ac: 5,
rc: 22,
dmg: 54,
hs: 20,
bs: 12,
keys: [
[5, { y: -170, l: 10, Rk: 1, Rh: 0, Rn: 100, Rr: -10 }],
[10, { x: 190, Lx: C.Lx + 150, y: -180, l: -26, p: -16, tw: 0.3, Rh: -16, Rn: 2, Rr: 60, f: "shout" }, "x"],
[15, { x: 220, Lx: C.Lx + 180 }],
[20, { y: -170, Rh: 0, Rn: 100, Rr: 0 }]
]
}),
// he falls forward with all his weight behind the pole
fH: B({
over: 1,
st: 23,
ac: 4,
rc: 23,
dmg: 96,
hs: 25,
bs: 16,
big: 1,
frost: 1,
keys: [
[12, { y: 10, l: -22, p: -10, n: -10, tw: -0.4, Su: 104, Sf: 40, w: 150, x: 20, Rr: -30 }],
[19, { y: 14, l: -26, w: 158, x: 40 }],
[21.6, { Lx: S.Lx + 160, Ly: 60, x: 100 }],
[24, { x: 200, Lx: S.Lx + 240, Ly: 0, y: -110, l: 34, p: 16, tw: 0.5, Su: -6, Sf: 6, w: -14, Rr: -46, f: "shout" }],
[26.5, { x: 214, y: -160, l: 52, Su: -56, w: -60 }],
[35, { w: -64 }]
],
ev: [[26, p => (quake(p, 620, 12), spikes_(p.x + p.f * 760, 0.7, 0.5))]]
}),
jL: J({
hit: "N",
st: 5,
ac: 7,
rc: 9,
dmg: 32,
hs: 17,
bs: 11,
keys: [
[3, { Nu: -170, Nf: 30, tw: -0.4 }],
[6, { Nu: -30, Nf: 4, l: 22, tw: 0.8 }, "x"],
[13, { Nu: -40 }]
]
}),
jM: J({
st: 8,
ac: 6,
rc: 13,
dmg: 58,
hs: 20,
bs: 13,
keys: [
[5, { Su: -150, Sf: 80, w: -16, l: -6, tw: -0.5 }],
[9, { Su: -34, Sf: 6, w: -34, l: 24, tw: 0.6, f: "shout" }, "x"],
[16, { w: -38 }]
]
}),
jH: J({
st: 11,
ac: 7,
rc: 16,
dmg: 88,
hs: 24,
bs: 16,
spike: 1,
big: 1,
frost: 1,
keys: [
[7, { Su: 104, Sf: 40, w: 172, l: -22, p: -8 }],
[9.4, { w: 180, l: -25 }],
[13, { Su: -8, Sf: 6, w: -14, l: 34, p: 12, tw: 0.5, f: "shout" }],
[17, { Su: -62, w: -80, l: 46 }],
[25, { w: -86 }]
]
}),
// both feet first, all his weight
jK: J({
kick: 1,
hit: "L",
st: 6,
ac: 11,
rc: 9,
dmg: 54,
hs: 19,
bs: 12,
keys: [
[3, { Lh: -40, Ln: 70, Rh: -50, Rn: 70, l: 10 }],
[7, { Lh: -44, Ln: 2, Lr: 30, Rh: -56, Rn: 4, Rr: 30, l: -18, p: -10, Nu: 160, Nf: 10, f: "shout" }, "x"],
[17, {}]
]
}),
// Tsurara: the pole struck into the ground, and a row of ice runs under the other one's feet
...three("sp1", s =>
B({
name: "Tsurara",
st: 16 - s,
ac: 3,
rc: 27,
dmg: 0,
noHit: 1,
keys: [
[9, { y: 0, l: -12, p: -6, tw: -0.2, Su: 96, Sf: 30, w: 100, Nu: 120, Nf: 30, x: 10 }],
[13.4 - s, { y: 8, Su: 100 }],
[
17 - s,
{ x: 60, Lx: S.Lx + 70, y: -120, l: 34, p: 16, n: 10, tw: 0.3, Su: -30, Sf: 20, w: -78, Nu: -60, Nf: 20, f: "shout" },
"x"
],
[30, { y: -124 }]
],
ev: [
[
17 - s,
p => {
quake(p, 380, 12);
shoot(p, {
kind: "quake",
x: p.x + p.f * 520,
v: 1350 + 420 * s,
dmg: 58 + 8 * s,
hs: 22,
bs: 15,
low: s === 2 ? 1 : 0,
frost: 1,
k: 0.75 + 0.14 * s,
life: 1.1 + 0.25 * s
});
}
]
]
})
),
// Hyōzan: a mountain of ice right in front of him
...three("sp2", s =>
B({
name: "Hyōzan",
up: 1,
st: 8,
ac: 9,
rc: 34 + 3 * s,
dmg: 100 + 14 * s,
hs: 30,
bs: 18,
reach: 640,
launch: -2250,
big: 1,
frost: 1,
inv: [0, 9 + 2 * s],
cine: s === 2 ? "berg" : 0,
keys: [
[4.6, { y: -130, l: 30, p: 12, Su: -90, Sf: 70, w: 60, Nu: -90, Nf: 70, f: "closed" }],
[9, { x: 40, y: 10, l: -20, p: -10, n: -24, tw: 0.2, Su: 60, Sf: 20, w: 96, Nu: 84, Nf: 10, f: "shout" }, "x"],
[20, { y: 0 }]
],
ev: [[8, p => (burst_(p.x + p.f * 330, 3, 1.3 + 0.2 * s), quake(p, 330, 16))]]
})
),
// Suberi: on his belly, under everything that is high
...three("sp3", s =>
B({
name: "Suberi",
low: 1,
hit: "N",
st: 14 - s,
ac: 13,
rc: 22,
dmg: 84 + 12 * s,
hs: 26,
bs: 15,
kd: 1,
big: 1,
reach: 560,
slide: 1,
keys: [
[7, { y: 20, l: 20, p: 10, Nu: 150, Nf: 10, Su: 120, Sf: 10, w: 170 }],
[13 - s, { ...F.RUN, x: 180 }],
[27 - s, { ...F.RUN, x: 1150 + 220 * s }, "l"],
[36, { ...F.RUN, rot: 40, y: -130, x: 1260 + 220 * s }],
[41, { ...C, rot: 0, x: 1290 + 220 * s, Lk: 0, Rk: 0, Lx: C.Lx + 1290 + 220 * s, Rx: C.Rx + 1290 + 220 * s }]
],
ev: Array.from({ length: 7 }, (_, i) => [
13 - s + i * 2,
p => {
chips_(p.x + p.f * 260, F0 - 30, 5, 900, { up: 700 });
smoke_(p.x, F0 - 20, 2, 500, { flat: 1, rgb: [0.8, 0.92, 1], s: 90 });
}
])
})
),
// Kōri: he waits in a coat of ice; whoever strikes it is covered with frost
...three("sp4", s =>
waits(
F,
"Kōri",
{ y: -60, l: 6, p: 4, n: 16, tw: 0.3, Su: -30, Sf: 90, w: 90, Nu: -20, Nf: 70, f: "closed" },
{ cdmg: 96 + 18 * s, staged: "coat", ev: [[2, p => (chips_(p.x + p.f * 200, F0 - 760, 10, 900), SND.ice(0.8))]] }
)
),
super: B({
name: "",
rank: 5,
super: 1,
st: 9,
ac: 8,
rc: 40,
dmg: 50,
hs: 40,
bs: 24,
big: 1,
reach: 1150,
inv: [0, 14],
keys: [
[5, { x: -30, l: -12, tw: -0.7, Su: -150, Sf: 70, w: 6, y: -60 }],
[9.6, { x: 340, Lx: S.Lx + 360, Rx: S.Rx + 260, l: 28, p: 12, tw: 0.8, Su: -6, Sf: 2, w: 0, Nu: -170, y: -90, f: "shout" }, "x"],
[18, { x: 360 }]
]
}),
// Hirafumi: flat on the ice, from the sky
jS: J({
name: "Hirafumi",
rank: 4,
dive: 1,
hit: "N",
st: 10,
ac: 34,
rc: 10,
dmg: 84,
hs: 27,
bs: 16,
big: 1,
kd: 1,
frost: 1,
ev: DIVE,
keys: [
[7, { ...F.BALL, Nu: 150, Su: 140, w: 150, l: -10 }],
[11, { rot: 58, l: 10, p: 6, n: -40, Nu: 170, Nf: 4, Su: 160, Sf: 6, w: 170, Lh: -90, Ln: 20, Rh: -96, Rn: 24, f: "shout" }, "x"],
[44, {}]
]
})
};
}
};

// ── 銀 Silverine: a silver fork from a drowned banquet. Very upright, slow, then one blow like a spring ──
// Her own rule, on the tines (`kit`): her bow (H) and her long thrust (sp1) keep on the fork the one who did not guard. She lifts him,
// and the arrow held then says where he goes: far away, behind her, up, or into the ground. Her napkin is a chain that her poses lead
// (`ca` where it points, `cs` how much, body.js): it is what L, cL, cM and jL strike with (hit "C").
const SILV_ = "255,232,196", // the light of her candle
SILV_COLD = "186,204,246"; // the shine of the silver
// silver struck: one clear partial, a colder one, and the ring that lasts
Object.assign(SND, {
silver(k = 1, f = 1) {
tone(2350 * f, 0.9, 0.07 * k);
tone(3530 * f, 0.6, 0.05 * k, 0.004);
tone(5210 * f, 0.35, 0.03 * k, 0.008);
noise(0.03, 6400, "highpass", 0.18 * k);
},
cloth(k = 1) {
noise(0.05, 2600, "bandpass", 0.5 * k, 0, 0.9, 2);
noise(0.16, 900, "bandpass", 0.3 * k, 0.012, 0.7, 1.4);
},
cover() {
tone(392, 2.6, 0.22, 0, 388);
tone(1046, 1.9, 0.1);
tone(1661, 1.3, 0.06);
tone(2637, 0.8, 0.04);
noise(0.05, 3000, "bandpass", 0.4);
}
});
// ── the cloche of her service: an extra of her sheet (../anime/silverine-cloche.js), so in the look that is on ──
// Its picture is 960 x 720; the foot of the dome is at 676, its top at 176, as round as clocheR_ says
const clocheR_ = v => 404 * Math.pow(1 - Math.pow(v, 2.35), 0.5) + 26;
let dim__ = null; // the same in the dark: made once for each look
const dimCloche_ = () => {
const I = IMGS.silverine,
D = SHEETS.silverine && SHEETS.silverine[SIDE0],
r = D && D.places.x_cloche;
if (!I || !r) return null;
if (dim__ && dim__.of === I) return dim__.c;
const k = I.width / D.size[0],
c = mk(Math.round(r[2] * k), Math.round(r[3] * k)),
g = c.getContext("2d");
g.drawImage(I, r[0] * k, r[1] * k, r[2] * k, r[3] * k, 0, 0, c.width, c.height);
g.globalCompositeOperation = "source-atop";
g.fillStyle = "rgba(10,7,30,.8)";
g.fillRect(0, 0, c.width, c.height);
dim__ = { of: I, c };
return c;
};
// x, y: the middle of its rim, z its size (1.85 covers a man who ducks). a: how it leans. o.dark: 0 to 1, the hall has gone out;
// o.shine: where the sharp light is on it, from -1 (its left) to 1; o.rim: 0 to 1, how much light escapes under it
const cloche_ = (g, x, y, z, a = 0, al = 1, o = {}) => {
if (al < 0.01) return;
if (o.rim > 0.01) {
const w = 470 * z,
h = (26 + 60 * o.rim) * z;
g.save();
g.globalCompositeOperation = "lighter";
g.translate(x, y);
g.scale(1, h / w);
const q = g.createRadialGradient(0, 0, w * 0.5, 0, 0, w * 1.25);
q.addColorStop(0, "rgba(255,206,130," + 0.95 * o.rim + ")");
q.addColorStop(0.42, "rgba(255,170,84," + 0.5 * o.rim + ")");
q.addColorStop(1, "rgba(255,150,60,0)");
g.fillStyle = q;
g.fillRect(-w * 1.3, -w * 1.3, w * 2.6, w * 2.6);
g.restore();
}
g.save();
g.translate(x, y);
g.rotate(a);
g.scale(z, z);
g.translate(0, -346);
if (!o.dark || o.dark < 1) extra_("silverine", g, "cloche", 0, 0, 1, 0, al);
if (o.dark > 0.01) {
const c = dimCloche_();
g.globalAlpha = al * o.dark;
if (c) g.drawImage(c, -480, -360, 960, 720);
}
// the sharp light slides on the dome as it turns
if (o.shine !== undefined && Math.abs(o.shine) < 1) {
const spot = (u, v) => [
clocheR_(v) * Math.sin((u * Math.PI) / 2),
316 - 500 * v + clocheR_(v) * lerp(0.05, 0.15, v) * Math.cos((u * Math.PI) / 2)
];
g.globalAlpha = al * Math.min(1, 3 * (1 - Math.abs(o.shine)));
g.fillStyle = "#fffdf4";
g.beginPath();
for (let i = 0; i <= 16; i++) g.lineTo(...spot(o.shine + 0.03 * (i / 16), lerp(0.14, 0.93, i / 16)));
for (let i = 16; i >= 0; i--)
g.lineTo(...spot(o.shine + 0.03 * (i / 16) + 0.066 * Math.pow(Math.sin((i / 16) * Math.PI), 0.5), lerp(0.14, 0.93, i / 16)));
g.fill();
}
g.restore();
};
// ── the table cloth: a long width of damask that runs along the ground from her hand ──
// from her hand (x0, y0) to x1, h how high its waves stand, w how far they have run. Each piece is a fold: lit, or in the shade
const drape_ = (g, x0, y0, x1, h, w, al = 1) => {
if (al < 0.01 || Math.abs(x1 - x0) < 40) return;
const N = 46,
top = [],
low = [],
lit = [];
for (let i = 0; i <= N; i++) {
const u = i / N,
x = lerp(x0, x1, u),
e = sm01(0, 0.16, u), // gathered in her hand, then it opens
run = u * 15 - w * 13,
wave = Math.sin(run) * (0.6 + 0.4 * Math.sin(u * 5)),
y = lerp(y0, F0 - 6, 1 - Math.pow(1 - cl(u / 0.3), 2.4)),
t = lerp(12, 74 + 22 * u, e);
top.push([x, y - t - h * e * (1 - 0.4 * u) * Math.max(0, wave)]);
low.push([x, Math.min(F0 + 10, y + 16 - h * 0.45 * e * Math.max(0, wave))]);
lit.push(Math.cos(run) + 0.5 * Math.sin(u * 61));
}
const path = (a, z) => {
g.beginPath();
for (let i = a; i <= z; i++) g.lineTo(top[i][0], top[i][1]);
for (let i = z; i >= a; i--) g.lineTo(low[i][0], low[i][1]);
g.closePath();
};
const oil = CH.silverine.oil;
g.save();
g.globalAlpha = al;
g.lineJoin = "round";
for (let i = 0; i < N; i++) {
const far = i / N,
s = lit[i],
wine = far > 0.86 + 0.03 * Math.sin(i * 2.1) ? 2 : far > 0.77 + 0.03 * Math.sin(i * 1.7) ? 1 : 0;
g.fillStyle = (
oil
? [
["#7b6c58", "#c4b698", "#f6edd4"],
["#5c2c26", "#8d4a3a", "#b98568"],
["#31090f", "#5e121d", "#8a2a2b"]
]
: [
["#8d85ba", "#c9c2e2", "#fff8ec"],
["#7d3c68", "#b35a7c", "#d98a9a"],
["#4e1238", "#7a1b40", "#a32c52"]
]
)[wine][s > 0.55 ? 2 : s > -0.3 ? 1 : 0];
path(i, i + 1);
g.fill();
g.strokeStyle = g.fillStyle;
g.lineWidth = 2;
g.stroke();
}
// the lines of its folds, then its outline
g.strokeStyle = oil ? "rgba(74,54,36,.55)" : "rgba(70,56,120,.55)";
g.lineWidth = 4;
for (const [k, a, z] of [
[0.3, 5, 34],
[0.62, 9, 43]
]) {
g.beginPath();
for (let i = a; i < z; i++) g.lineTo(top[i][0], lerp(top[i][1], low[i][1], k + 0.12 * Math.sin(i * 0.7)));
g.stroke();
}
path(0, N);
g.strokeStyle = oil ? "rgba(46,28,18,.7)" : "#1b1238";
g.lineWidth = oil ? 4 : 8;
g.stroke();
// its lace
const d = Math.sign(x1 - x0);
for (let i = 0; i < 5; i++) {
const y = lerp(top[N][1], low[N][1], (i + 0.5) / 5);
g.fillStyle = oil ? "#5e121d" : "#1b1238";
g.beginPath();
g.arc(x1 + d * 6, y, 15, 0, TAU);
g.fill();
g.fillStyle = oil ? "#a3705a" : "#c2607c";
g.beginPath();
g.arc(x1 + d * 6, y, 7, 0, TAU);
g.fill();
}
g.restore();
};
// ── on the tines ──
// where he hangs, so that his belly is on them
const TINES_ = { T: 740, W: 800 },
// the arrow, as it is asked for: up (or a jump), down, forward, back
whither_ = (p, c) => (c.up || p.k.on.up ? "up" : c.down ? "down" : c.dir === p.f ? "far" : c.dir === -p.f ? "back" : ""),
unhook_ = (p, o, vy = -500) => {
p.k.on = null;
if (o.st !== "hit" || o.po !== "held") return;
o.y = Math.min(o.y, -4);
o.vy = vy;
o.vx = p.f * 260;
setSt(o, "juggle", "fly", 5);
},
// the small lights at the four sides
lozenge_ = (g, x, y, r, a, al, rgb) => {
g.save();
g.translate(x, y);
g.rotate(a);
g.globalAlpha = al;
for (const [z, c] of [
[1.7, `rgba(${rgb},.3)`],
[1, `rgb(${rgb})`],
[0.5, "#fff"]
]) {
g.fillStyle = c;
g.beginPath();
g.moveTo(r * 1.5 * z, 0);
g.quadraticCurveTo(r * 0.1 * z, -r * 0.1 * z, 0, -r * 0.62 * z);
g.quadraticCurveTo(-r * 0.1 * z, -r * 0.1 * z, -r * 0.62 * z, 0);
g.quadraticCurveTo(-r * 0.1 * z, r * 0.1 * z, 0, r * 0.62 * z);
g.quadraticCurveTo(r * 0.1 * z, r * 0.1 * z, r * 1.5 * z, 0);
g.fill();
}
g.restore();
};
const silverineKit = {
// while she holds him, her keys are the four ways out; a skill or the super drops him and strikes him as he falls
ask(p, o, c) {
const N = p.k.on;
if (!N) {
// thrown up: she follows him, as after a launcher
if (c.id === "jump" && p.k.sent > 0 && p.st === "move" && p.s > p.mv.go) {
p.k.sent = 0;
p.jd = c.dir || 0;
p.air = {};
p.hop = true;
p.vx = 0;
setSt(p, "pre", "pre", 2);
return true;
}
return false;
}
if (c.id === "jump") {
N.up = 1;
return true;
}
if (N.way !== undefined) return "wait";
if (/^sp/.test(c.id) || (c.id === "super" && p.ki >= 200)) {
unhook_(p, o, -700);
setSt(p, "idle", "stand", 4);
return false;
}
return "wait";
},
touch(p, o, m, g) {
if (m.skewer && !g && o.hp > 0 && !p.k.had && !o.iced && phase === "fight") {
p.k.on = { by: m.skewer, t: 0 };
p.k.had = 1; // once in a combo
}
if (m.tug && !g) p.k.tug = 1;
},
hurt(p, o) {
if (p.k.on) unhook_(p, o);
p.k.tug = 0;
},
step(p, o, d) {
const K = p.k,
f = d * 60;
if (!p.combo) K.had = 0;
// under her cloche: hidden, but still there (`gone` would let the other one walk through the silver)
const hid = !!(p.mv && p.mv.cover && p.s > 5 && p.s < 17);
if (hid || K.hid) p.on = !hid;
K.hid = hid;
if (K.sent > 0) K.sent -= f;
// the cloth pulled from under him: he falls towards her
if (K.tug) {
K.tug = 0;
if (o.st === "juggle") {
o.vx = -p.f * cl((Math.abs(o.x - p.x) - 520) * 1.5, 0, 1500);
o.vy = -1250;
}
}
// thrown far: the edge of the ground sends him back
if (K.far) {
if (o.st !== "juggle") K.far = 0;
else if (Math.abs(o.x) >= ARENA - 30) {
K.far = 0;
o.vy = -1300;
o.vx = -Math.sign(o.x) * 520;
hs = 8;
shk = 22;
fxBoom(o.x, F0 + o.y - 760, 0.45, p.c.glow);
SND.boom(0.6);
say4(p, "Wall", "good");
}
}
// the dive ends in the ground, on her tines: a moment upside down
if (p.st === "land" && K.dive) {
K.dive = 0;
startMove(p, p.c.mv.plant_);
p.touched = false;
}
if (p.mv && p.mv.key === "jS") K.dive = p.s > 9 ? 1 : 0;
else if (p.st !== "land") K.dive = 0;
const N = K.on;
// (first the stop, on the image where the tines go in)
if (!N || (!N.t && hs > 0)) return;
if (phase !== "fight" || o.hp <= 0 || (N.t && (p.st !== "move" || !p.mv.tines))) {
if (o.hp > 0) unhook_(p, o);
K.on = null;
return;
}
// (the doll opens under the blow: what the fork took is an empty shell)
if (!N.t && o.st === "move") {
K.on = null;
return;
}
if (!N.t) {
// (the blow is over, the stop too: she takes him up)
startMove(p, p.c.mv["on" + N.by + "_"]);
setSt(o, "hit", "held", 4);
o.f = -p.f;
o.vx = o.vy = o.push = 0;
N.y = o.y;
N.x = o.x;
did(p, "caught");
say4(p, "On the tines", "good");
SND.silver(1.2);
}
N.t += f;
o.stunT = 60;
o.push = o.vx = o.vy = 0;
// seen in time, he gets off, as from a throw
if (N.t < 11 && o.techT > 0 && N.way === undefined) {
K.on = null;
o.y = 0;
forget(o);
apart(p, o);
did(p, "off");
return;
}
const at = at2(p, p.b, strikeAt(p.b, N.by, p.c.weapon)),
u = sm01(0, 9, N.t),
z = N.t < 24 ? Math.sin(N.t * 1.3) * 9 * (1 - N.t / 24) : 0;
o.x = lerp(N.x, at[0] + p.f * 30, u) + z;
o.y = Math.min(-30, lerp(N.y, at[1] - F0 + TINES_[N.by] * o.c.size, u));
if (N.way === undefined && N.t >= 20) {
N.way = whither_(p, p.c0 || {});
startMove(p, p.c.mv[(N.way || "set") + N.by + "_"]);
did(p, N.way || "set");
SND.swish(0.5);
}
if (N.way !== undefined && p.s >= p.mv.go) silverineKit.send(p, o, N);
},
// the fork lets him go
send(p, o, N) {
const w = N.way,
f = p.f;
p.k.on = null;
if (!w) {
// let down on his feet; she is the first to move
o.y = 0;
setSt(o, "hit", "hitC", 5);
o.stunT = p.mv.len - p.s + 9;
return;
}
const y = o.y;
o.inv = 0;
land(p, o, {
dmg: { far: 56, back: 46, up: 24, down: 62 }[w],
hs: 24,
rank: 3,
big: 1,
launch: w === "up" ? -2100 : w === "down" ? 0 : -900,
spike: w === "down",
hit: N.by,
push: 1
});
if (scene_ || o.st !== "juggle") return;
o.y = y;
if (w === "far") {
o.vx = f * 2700;
o.vy = -760;
p.k.far = 1;
} else if (w === "back") {
o.vx = -f * 1500;
o.vy = -900;
} else if (w === "up") {
o.vx = f * 190;
p.k.sent = 40;
} else {
o.y = -12;
o.vx = f * 120;
quake(p, (o.x - p.x) * f, 24);
P_("crack", o.x, F0 + 10, 2.4, 200, 520, { add: 0, fade: 4, back: 1, asp: 2.6 });
smoke_(o.x, F0 - 20, 9, 1500, { flat: 1, s: 130 });
}
SND.silver(1.1, 0.7);
},
draw(p, o, g, t) {
const N = p.k.on;
if (N && N.t && p.b) {
const x = o.x,
y = F0 + o.y - TINES_[N.by] * o.c.size,
way = N.way === undefined ? whither_(p, p.c0 || {}) : N.way,
al = cl(N.t / 6);
for (const [w, a] of [
["far", p.f > 0 ? 0 : Math.PI],
["back", p.f > 0 ? Math.PI : 0],
["up", -Math.PI / 2],
["down", Math.PI / 2]
]) {
const on = way === w,
r = 430 + (on ? 40 : 0) + 14 * Math.sin(t * 9);
if (N.way !== undefined && !on) continue;
lozenge_(g, x + Math.cos(a) * r, y + Math.sin(a) * r, on ? 92 : 58, a, al * (on ? 1 : 0.72), p.c.glow);
}
}
// the cloth along the ground
const m = p.mv;
if (m && m.cloth && p.b) {
const [a, b, z, far] = m.cloth,
s = p.s;
if (s > a && s < z) {
const h = at2(p, p.b, p.b.hands.N),
k = s < b ? 1 - Math.pow(1 - (s - a) / (b - a), 3) : 1 - 0.55 * sm01(b + 3, z, s);
drape_(g, h[0], h[1], h[0] + p.f * far * k, 90, s / 60, cl((z - s) / 5));
}
}
// the cloche comes up around her out of the ground, leaps under what falls on her, and goes away as she stands up again
if (m && m.cover) {
const [a, z, k] = m.cover,
s = p.s;
if (s > a && s < z) {
const x = p.x + p.f * 40,
h = 1.42 * k * 720,
off = Math.max(0, s - (z - 9));
g.save();
g.beginPath();
g.rect(x - 1500, F0 - 6000, 3000, 6024);
g.clip();
cloche_(
g,
x,
F0 + 22 + h * Math.pow(1 - cl((s - a) / 3.4), 2) - 230 * Math.sin(cl((s - 6.5) / 7) * Math.PI) - 34 * off * off,
1.42 * k,
0.05 * Math.sin((s - a) * 0.9) * Math.exp(-(s - a) * 0.12) - p.f * off * 0.03,
cl((z - s) / 4),
{ shine: s < a + 14 ? p.f * (0.8 - 1.5 * cl((s - a) / 14)) : undefined, rim: s > 6.5 ? Math.sin(cl((s - 6.5) / 7) * Math.PI) : 0 }
);
g.restore();
}
}
},
// the computer: against the edge he goes far, with room behind him she sends him up, or down when a little is enough
play(p, o, a, c) {
const N = p.k.on;
if (N && N.t) {
if (!N.ai) {
const edge = ARENA - o.x * p.f;
N.ai =
level < 1 ? pick(["", "far", "down"]) : edge < 1100 ? pick(["far", "far", "down"]) : pick(["up", "up", "down", "back", "far"]);
}
c.cmd = null;
c.dir = N.ai === "far" ? p.f : N.ai === "back" ? -p.f : 0;
c.down = N.ai === "down";
c.up = N.ai === "up";
} else if (p.k.sent > 0 && p.st === "move" && p.s > p.mv.go + 1 && Math.random() < 0.2) c.cmd = { id: "jump", dir: p.f, s: 0 };
},
// and the one she holds: he knows a throw when he sees one
against(p, o, a, c) {
const N = p.k.on;
if (!N || !N.t || N.out) return;
if (N.t > 4) {
N.out = 1;
if (Math.random() < [0.02, 0.14, 0.3][level]) c.cmd = { id: "throw", s: 0 };
}
}
};
// ── the things of the table that stand in the room ──
// when the fork is driven in, in Pique
const PIQUES_ = [20, 29, 38];
// a knife, a fork planted in the ground: it comes up (or down from the sky, from: how high), it shivers, it goes back
const planted_ = (n, x, z, life, o = {}) =>
stand_({
x,
life,
own: o.own,
draw(g, q, u) {
const t = q.t,
d = o.from ? o.from * (1 - cl(t / 0.13)) : 0,
up = o.from ? 1 : 1 - Math.pow(1 - cl(t / 0.09), 3),
e = o.from ? cl(u * 9) : cl(u * 7),
a = (o.a || 0) + 0.07 * Math.exp(-7 * Math.max(0, t - 0.12)) * Math.sin(t * 74),
L = n === "knife" ? 520 : 620;
g.save();
g.beginPath();
g.rect(q.x - 900, F0 - 6000, 1800, 6000 + 16 + (o.dy || 0));
g.clip();
extra_(
"silverine",
g,
n,
q.x + Math.sin(a) * L * z * 0.36,
F0 + (o.dy || 0) - d - (L * 0.43 - L * (1 - up * e)) * z,
z,
n === "knife" ? (o.from ? Math.PI / 2 : -Math.PI / 2) + a : (o.from ? Math.PI : 0) + a
);
g.restore();
}
});
// something of the table thrown in the air: it turns and falls
const tossed_ = (n, x, y, vx, vy, z = 0.7, life = 1.1) =>
stand_({
x,
y,
vx,
vy,
life,
vr: rnd(-11, 11),
r: rnd(0, 6),
step(q, d) {
q.vy += 4200 * d;
q.x += q.vx * d;
q.y += q.vy * d;
q.r += q.vr * d;
if (q.y > F0 - 20 && q.vy > 0) {
if (n === "plate" && !q.broke) {
q.broke = 1;
q.t = q.life;
shards_(q.x, F0 - 30, 7, 900);
return;
}
q.y = F0 - 20;
q.vy *= -0.4;
q.vx *= 0.6;
SND.silver(0.4, rnd(0.8, 1.3));
}
},
draw(g, q, u) {
extra_("silverine", g, n, q.x, q.y, z, q.r, cl(u * 6));
}
});
// porcelain that breaks
const shards_ = (x, y, n, v) => {
for (let i = 0; i < n; i++) {
const a = rnd(0, TAU),
s = v * rnd(0.4, 1.3);
P_("rock", x, y, rnd(0.5, 1), rnd(22, 54), 14, {
add: 0,
vx: Math.cos(a) * s,
vy: Math.sin(a) * s - v * 0.6,
g: 3600,
ro: rnd(0, 6),
vr: rnd(-14, 14),
asp: rnd(0.4, 0.8),
fade: 5,
floor: 4,
rgb: i % 3 ? "250,248,255" : "120,146,214"
});
}
noise(0.12, 3600, "highpass", 0.3, 0, 1, 2);
SND.silver(0.5, 1.6);
};
// drops of wax, sparks of a candle
const wax_ = (x, y, n, v, o = {}) => {
for (let i = 0; i < n; i++) {
const a = rnd(0, TAU),
s = v * rnd(0.2, 1.2);
P_(i % 3 ? "dot" : "streak", x, y, rnd(0.25, 0.7), rnd(8, 22), 3, {
vx: Math.cos(a) * s,
vy: Math.sin(a) * s - (o.up || 200),
g: 1500,
drag: 1.4,
run: i % 3 ? 0 : 0.05,
rgb: i % 4 ? "255,206,130" : "255,246,226"
});
}
};
// ── her staged moves ──
// he hangs on what she holds him with (by: "T" the tines, "W" the fork)
const hung_ = (p, v, by, k = 1) => {
if (!p.b) return;
const at = at2(p, p.b, strikeAt(p.b, by, p.c.weapon));
v.x = lerp(v.x, at[0] + p.f * 30, k);
v.y = Math.min(-20, lerp(v.y, at[1] - F0 + TINES_[by] * v.c.size, k));
};
// the table is laid for the guest: larger for a giant
const guest_ = v => Math.max(1, (v.c.tall || 0) / 1420);
// the cloche falls from the sky on x (it is down `down` images later) and stays. What the scene writes on it: hit (it is struck, and
// rings), bump and k (a blow from inside: it jumps by k), up (it goes away). o.dark: the hall is out, one gleam goes round it
const lid_ = (x, life, o = {}) => {
const q = {
x,
life,
hit: -99,
bump: -99,
k: 1,
up: 1e9,
draw(g, q) {
const s = q.t * 60,
down = o.down || 8,
d = 2600 * Math.pow(1 - cl(s / down), 2),
u = Math.max(0, s - q.up),
e = s - q.hit,
b = s - q.bump,
// (it leaves the ground, comes back, and settles on its rim)
j = b < 9 ? Math.sin((b / 9) * Math.PI) * q.k : 0,
a =
0.045 * Math.exp(-e * 0.2) * Math.sin(e * 1.3) +
(b > 0 ? 0.07 * q.k * Math.exp(-b * 0.17) * Math.sin(b * 0.62) : 0) +
0.03 * Math.exp(-Math.max(0, s - down) * 0.3) * Math.sin((s - down) * 1.4) +
u * (o.spin || 0) * 0.02,
since = Math.min(s - down * 0.4, e > 0 ? e : 1e9, b > 0 ? b : 1e9);
cloche_(g, q.x + u * (o.spin || 0) * 16, F0 + 26 - d - 74 * j - u * u * (o.rise || 5) - u * 40, 1.85 * (o.z || 1), a, 1, {
dark: o.dark ? sm01(down + 2, down + 9, s) * (1 - sm01(0, 4, u)) : 0,
shine: since < 16 ? 0.8 - 1.5 * sm01(0, 15, since) : undefined,
rim: s < down ? 0 : u > 0 ? Math.max(0, 1 - u / 9) : Math.max(0.12, Math.min(1, 1.2 * j), 0.8 * Math.exp(-Math.max(0, b) * 0.22))
});
}
};
stand_(q);
return STAND[STAND.length - 1];
};
// the camera on her and on the cloche at x, she `far` from it: as asked, but on an upright phone wide enough for the whole of both
const bothOf_ = (p, x, far, who, y, vh, k) =>
cv.height > cv.width * 1.1 ? look_({ x: x - p.f * (far / 2 - 225) }, y, Math.max(vh, (far + 1450) / 0.8), k) : look_(who, y, vh, k);
// what is under it knocks: it jumps, and the light comes out at its rim
const knock_ = k => {
const q = scene_.lid;
q.bump = q.t * 60;
q.k = k;
SND.drum(0.5 * k);
tone(196, 0.5, 0.2 * k, 0, 188);
SND.silver(0.8 * k, 0.62);
shk = Math.max(shk, 9 * k);
for (const d of [-1, 1]) smoke_(q.x + d * 760, F0 - 10, 3, 900 * k, { flat: 1, s: 90 });
};
// his dish: porcelain as wide as he is tall, an extra too, but laid under his feet: with the fighters, not over the picture
let dish__ = null; // made once for each look
const dishTex_ = () => {
const I = IMGS.silverine,
D = SHEETS.silverine && SHEETS.silverine[SIDE0],
r = D && D.places.x_dish;
if (!I || !r) return null;
if (dish__ && dish__.of === I) return dish__;
const k = I.width / D.size[0],
c = mk(Math.round(r[2] * k), Math.round(r[3] * k));
c.getContext("2d").drawImage(I, r[0] * k, r[1] * k, r[2] * k, r[3] * k, 0, 0, c.width, c.height);
if (dish__) gl.deleteTexture(dish__.t);
return (dish__ = { of: I, t: tex(c), w: r[6], h: r[7] });
};
const plate_ = (x, life, size = 1) =>
stand_({
x,
life,
draw() {},
under(view, u) {
const D = dishTex_(),
k = cl((this.t * 60) / 5),
z = 2.1 * size * (k + 0.12 * Math.sin(k * Math.PI));
if (D) draw(D.t, mul(view, [z, 0, x - (z * D.w) / 2, 0, z, F0 + 36 - (z * D.h) / 2]), D.w, D.h, 0, { al: cl(u * 8), far: 0.001 });
}
});
// a candle that lights: its stick, its flame, its light on what is around
const candle_ = (x, z, life, i) => {
stand_({
x,
life,
draw(g, q, u) {
const e = cl(q.t / 0.08) * cl(u * 7);
extra_("silverine", g, "candle", q.x, F0 + 30 - 210 * z, z, 0, e);
}
});
P_("glow", x, F0 - 400 * z, life, 300 * z, 560 * z, { rgb: "255,176,92", al: 0.7, back: 1 });
wax_(x, F0 - 420 * z, 7, 700);
SND.star(i % 9);
};
const silverine_ = {
// the throw: taken at the collar, one turn of a waltz, and let go
throw: {
len: 76,
steps: o =>
steps_(
[
0,
(p, v) => {
act(p, "waltz", 3);
act(v, "held", 2);
v.f = -p.f;
scene_.x0 = v.x;
look_("mid", 780, 1900, 9);
SND.cloth(1);
}
],
[13, () => (SND.bell(), SND.swish(0.8))],
[
38,
(p, v, k) => {
k(o.dmg);
act(v, "fly", 2);
v.vx = p.f * 1650;
v.vy = -900;
SND.cloth(1.6);
SND.silver(1);
spk(v.x, F0 + v.y - 700, 18, 1500, "hot", 200);
ring(v.x, F0 + v.y - 760, 640, p.c.glow, 0.35);
shk = Math.max(shk, 14);
hs = 5;
look_("mid", 820, 2300, 9);
}
],
[62, () => {}]
),
each(p, v, t) {
if (t >= 38) return;
const a = sm01(10, 34, t) * TAU,
e = sm01(0, 9, t);
v.x = lerp(scene_.x0, p.x + p.f * 420 * Math.cos(a), e);
v.y = -110 * e - 60 * Math.sin(a / 2);
if (t > 14 && t < 34) v.f = -p.f * (Math.cos(a) < 0 ? -1 : 1);
}
},
// Pique, stronger: lifted, turned as on a spit, thrown up, and the fork waits for him to come down
pique: {
len: 132,
beats: [88],
k: 1.5,
steps: () =>
steps_(
[
0,
(p, v, k) => {
k(36);
stage_("speed", SILV_);
v.f = -p.f;
act(v, "held", 2);
act(p, "onW_", 2);
scene_.x = p.x;
look_("mid", 1000, 2200, 10);
crash_(p, v.x, F0 - 800, 0.5, { n: 3, hs: 6 });
SND.silver(1.5);
}
],
// he is on the fork: she drives it further in, three times, each one harder
...PIQUES_.map((t, i) => [
t,
(p, v, k) => {
const y = F0 + v.y - 760;
k(11);
scene_.kick = t;
v.flash = 0.9;
act(v, "hitC", 1);
SND.silver(1.2, 0.8 + i * 0.2);
SND.swish(0.8);
ring(v.x, y, 460 + 170 * i, SILV_, 0.34);
wave_(v.x, y, 0.4 + 0.15 * i, 0.35);
wax_(v.x, y, 18 + 8 * i, 2100 + 300 * i);
hs = 3 + i;
shk = Math.max(shk, 10 + 4 * i);
}
]),
...PIQUES_.map(t => [t + 5, (p, v) => act(v, "held", 3)]),
[46, p => (act(p, "upW_", 3), jumpTo(p, 2), look_("mid", 1330, 3300, 7))],
[
54,
(p, v) => {
scene_.y0 = v.y;
act(v, "fly", 3);
SND.swish(1.2);
ring(v.x, F0 + v.y - 700, 620, SILV_, 0.35);
}
],
[70, () => (slow_(0.3, 0.4), SND.slowIn())],
cut_(88, "sp10", {
dmg: 52,
lead: 11,
hs: 12,
shk: 24,
big: 1,
v: "fly",
fx(p, v, x, y) {
crash_(p, x, y, 1.1, { n: 7 });
wax_(x, y, 50, 3600);
SND.silver(2, 0.7);
v.vy = -800;
v.vx = p.f * 1900;
look_("mid", 900, 2500, 12);
}
}),
[112, () => stage_("speed", SILV_, 0)]
),
each(p, v, t) {
if (t < 54) {
// the fork drawn back, then in; he jumps on it
const next = PIQUES_.filter(q => q > t)[0],
back = next ? sm01(6, 0, next - t) : 0,
j = Math.exp(-(t - (scene_.kick || -99)) * 0.24);
p.x = scene_.x + p.f * (130 * j - 110 * back);
hung_(p, v, "W", t < 8 ? 0.35 : 1);
v.y += 50 * back - 170 * j;
v.x += p.f * 60 * j;
} else if (t < 88) {
const u = (t - 54) / 34;
v.y = lerp(scene_.y0, -130, u * u) - 620 * Math.sin(Math.PI * Math.min(1, u * 1.02)) * (1 - 0.25 * u);
}
}
},
// Service, stronger: the cloche is put on him, she strikes it three times, and takes it off: he is still ringing when she bows
service: {
len: 118,
beats: [76],
k: 1.5,
steps: (o, p) =>
steps_(
[
0,
(p, v, k) => {
k(28);
stage_("void");
v.f = -p.f;
v.y = 0;
act(v, "crouch", 3); // he sees it come
act(p, "beat1", 4);
scene_.x = v.x;
bothOf_(p, v.x, 1850, "mid", 760, 2350, 10);
scene_.lid = lid_(v.x, 110 / 60, { down: 8, spin: 2.2 * p.f, rise: 7, z: guest_(v) });
}
],
[
8,
(p, v, k) => {
k(12);
v.on = false;
quake(p, (v.x - p.x) * p.f, 22);
SND.cover();
smoke_(v.x, F0 - 20, 10, 1500, { flat: 1, s: 130 });
}
],
...[16, 24, 32].map((t, i) =>
cut_(t, "M", {
dmg: 15,
lead: 7,
d: m_(p, "M").reach + 430,
v: 0,
hs: 3,
shk: 12,
fx(p, v) {
const x = v.x - p.f * 480;
scene_.lid.hit = scene_.lid.t * 60;
SND.cover();
SND.silver(1.4, 0.8 + 0.18 * i);
ring(x, F0 - 820, 520 + 160 * i, SILV_, 0.4);
wave_(x, F0 - 820, 0.7, 0.5);
wax_(x, F0 - 820, 16, 2000);
}
})
),
[
34,
p => {
scene_.lid.up = scene_.lid.t * 60;
act(p, "stand", 8);
SND.swish(1.3);
SND.bell();
bothOf_(p, scene_.x, 1850, "mid", 860, 2100, 7);
}
],
// he is seen once it is off the ground, low (or his head would come through the silver), and gets up under it
[
37,
(p, v) => {
v.on = true;
v.y = 0;
act(v, "crouch", 1);
slow_(0.45, 0.4);
}
],
[41, (p, v) => act(v, "stun", 6)],
// it still rings in his head
...[44, 52, 60].map((t, i) => [
t,
(p, v) => (ring(v.x, F0 - 1180, 380 + 110 * i, SILV_COLD, 0.45), SND.silver(0.5, 1.5 - 0.2 * i))
]),
cut_(76, "cH", {
dmg: 52,
lead: 12,
hs: 12,
shk: 24,
big: 1,
v: "fly",
fx(p, v, x, y) {
stage_("burst", SILV_);
crash_(p, x, y, 1.1, { n: 7 });
SND.cover();
SND.silver(2, 0.7);
wax_(x, y, 46, 3300, { up: 900 });
v.y = -60;
v.vy = -2100;
v.vx = p.f * 700;
look_("mid", 1050, 2800, 12);
}
}),
[100, () => stage_("burst", SILV_, 0)]
)
},
// La Nappe, stronger: all that was on the table goes up with him, slowly; then both hands bring him down
nappe: {
len: 132,
beats: [96],
k: 1.5,
steps: () =>
steps_(
[
0,
(p, v, k) => {
k(24);
stage_("speed", SILV_);
v.f = -p.f;
act(p, "sp30", 2);
jumpTo(p, 17);
act(v, "fly", 4);
look_("mid", 1020, 2500, 9);
slow_(0.5, 0.35);
SND.cloth(2);
SND.slowIn();
for (let i = 0; i < 9; i++)
tossed_(
["plate", "knife", "fork"][i % 3],
v.x + (i - 4) * 170,
F0 - 60,
rnd(-300, 300),
-rnd(1500, 2500),
i % 3 ? 0.62 : 1.15,
1.5
);
}
],
[30, p => (act(p, "stand", 8), look_("mid", 1040, 2450, 7))],
cut_(50, "L", { dmg: 14, v: "fly", hs: 4, d: 640 }),
cut_(66, "K", { dmg: 18, v: "fly", hs: 5, d: 700, fx: (p, v, x, y) => (wax_(x, y, 14, 1900), SND.silver(1.2)) }),
[78, () => (stage_("void"), slow_(0.25, 0.4))],
cut_(96, "fH", {
dmg: 54,
lead: 15,
hs: 13,
shk: 26,
big: 1,
v: "fall",
fx(p, v) {
v.y = 0;
v.s = 5;
stage_("burst", SILV_);
crash_(p, v.x, F0 - 160, 1.1, { n: 7 });
quake(p, (v.x - p.x) * p.f, 30);
shards_(v.x, F0 - 60, 26, 2600);
wax_(v.x, F0 - 80, 30, 2600, { up: 900 });
P_("crack", v.x, F0 + 10, 2.4, 260, 700, { add: 0, fade: 4, back: 1, asp: 2.6 });
SND.silver(2, 0.6);
look_("mid", 640, 2100, 12);
}
}),
[116, () => stage_("burst", SILV_, 0)]
),
each(p, v, t) {
if (t < 96) v.y = -40 - 560 * sm01(0, 44, t) - 40 * Math.sin(t * 0.1) + 120 * sm01(84, 96, t);
}
},
// Couverts, stronger: the table is laid around him, piece by piece; she comes down on it, head first
couverts: {
len: 140,
beats: [98],
k: 1.5,
steps: () =>
steps_(
[
0,
(p, v, k) => {
k(20);
stage_("banquet");
v.f = -p.f;
v.y = 0;
act(v, "hitH", 2);
v.ts = 9;
v.tk = 0.4;
scene_.x = v.x;
scene_.p0 = p.x;
plate_(v.x, 128 / 60, guest_(v));
SND.silver(1, 0.7);
bothOf_(p, v.x, Math.abs(v.x - p.x), v, 760, 2100, 10);
}
],
...[10, 17, 24, 31, 38, 45].map((t, i) => [
t,
(p, v, k) => {
k(8);
const s = i % 2 ? 1 : -1;
planted_(i % 3 === 2 ? "knife" : "fork", scene_.x + s * (330 + 150 * (i >> 1)), 1.5 + 0.14 * (i >> 1), (124 - t) / 60, {
from: 2600,
a: s * 0.1,
dy: 10
});
act(v, i % 2 ? "hitL" : "hitH", 1);
SND.silver(1.2, 0.8 + i * 0.1);
SND.star(i);
hs = 3;
shk = Math.max(shk, 9);
}
]),
[50, p => ((p.gT = 0.4), look_("mid", 1190, 2950, 7))],
[
58,
p => {
act(p, "jS", 5);
SND.swish(1.2);
p.gT = 0.5;
}
],
[84, () => (slow_(0.25, 0.4), SND.slowIn())],
[
98,
(p, v, k) => {
v.ts = 0;
v.tk = 1;
k(54);
p.y = 0;
act(p, "plant_", 1);
act(v, "fall", 1);
v.s = 5;
crash_(p, scene_.x, F0 - 260, 1.2, { n: 8 });
quake(p, (scene_.x - p.x) * p.f, 32);
shards_(scene_.x, F0 - 60, 34, 3200);
wax_(scene_.x, F0 - 100, 40, 3000, { up: 900 });
STAND = STAND.filter(q => q.own); // the plate broke, and what stood around it is thrown
for (let i = 0; i < 6; i++)
tossed_(i % 3 === 2 ? "knife" : "fork", scene_.x + (i - 2.5) * 220, F0 - 300, (i - 2.5) * 420, -rnd(1500, 2400), 0.8, 1);
SND.cover();
SND.silver(2, 0.6);
look_("mid", 700, 2200, 12);
}
],
[122, () => stage_("banquet", "", 0)]
),
each(p, v, t, f) {
if (t < 98) v.x = scene_.x;
const to = scene_.x - p.f * 160;
if (t > 50 && t < 98) {
const u = (t - 50) / 48;
p.x = lerp(scene_.p0, to, sm01(0, 0.8, u));
p.y = -1060 * Math.sin(Math.PI * Math.pow(u, 0.8)) - 60 * (1 - u);
if (t < 90 && p.shown) p.s = Math.min(p.s, 14);
}
}
},
// Le Dernier Service: in the dark she lights the candles, the hall comes back; his plate, his knives and forks; then the cover
super: {
len: 352,
beats: [267],
k: 3,
steps: () =>
steps_(
[
0,
(p, v) => {
stage_("void");
v.f = -p.f;
act(v, "hitL", 2);
v.ts = 9;
v.tk = 0.25;
scene_.x = v.x;
scene_.p0 = v.x - p.f * 1040;
look_("mid", 780, 2000, 10);
SND.wind();
SND.silver(1.4, 0.6);
}
],
[12, p => act(p, "beat1", 8)],
// the candles, two by two, from them to the walls
...[18, 26, 34, 42, 50, 58].map((t, i) => [
t,
(p, v) => {
const m = (scene_.p0 + scene_.x) / 2;
for (const s of [-1, 1]) candle_(m + s * (900 + i * 330), 1.5 - i * 0.12, (218 - t) / 60, i + (s > 0 ? 0 : 2));
if (i > 1) look_("mid", 860, 2100 + i * 130, 5);
}
]),
[
66,
(p, v) => {
stage_("banquet");
washIt("255,214,150", 0.35);
SND.gong();
kanji("宴", "#ffe8c4", 800);
act(p, "stand", 10);
v.tk = 0.4;
act(v, "hitH", 6);
wave_((p.x + v.x) / 2, F0 - 900, 1.4, 0.9);
}
],
// his plate
[
88,
(p, v, k) => {
k(10);
plate_(scene_.x, (280 - 88) / 60, guest_(v));
act(p, "sp40", 5);
SND.silver(1.6, 0.7);
SND.drum(0.7);
shk = Math.max(shk, 10);
bothOf_(p, scene_.x, Math.abs(scene_.x - scene_.p0), v, 760, 2100, 7);
}
],
// the silver falls around him, each piece on its note
...[104, 114, 124, 133, 142, 150, 158, 165, 172, 178].map((t, i) => [
t,
(p, v, k) => {
k(9);
const s = i % 2 ? 1 : -1,
n = i >> 1;
planted_(i % 4 > 1 ? "knife" : "fork", scene_.x + s * (300 + 118 * n), 1.35 + 0.16 * n, (220 - t) / 60, {
from: 3000,
a: s * (0.06 + 0.03 * n),
dy: n % 2 ? 26 : 6
});
v.tk = 0.7;
act(v, i % 2 ? "hitL" : "hitH", 1);
SND.silver(1.1, 0.7 + i * 0.08);
SND.star(i);
hs = 3;
shk = Math.max(shk, 9);
P_("glow", scene_.x + s * (300 + 118 * n), F0 - 60, 0.3, 160, 380, { rgb: SILV_ });
if (i === 5) look_("mid", 860, 2500, 6);
}
]),
[196, p => (act(p, "sp40", 6), look_("mid", 900, 2700, 6))],
// the cloche: the hall goes out, one gleam goes round the silver. Something knocks inside
[
206,
(p, v) => {
scene_.lid = lid_(scene_.x, (300 - 206) / 60, { down: 8, dark: 1, rise: 6, z: guest_(v) });
v.tk = 1;
act(v, "crouch", 3);
}
],
[
214,
(p, v, k) => {
k(16);
v.on = false;
v.tk = 0;
quake(p, (scene_.x - p.x) * p.f, 30);
SND.cover();
smoke_(scene_.x, F0 - 20, 16, 2000, { flat: 1, s: 160 });
hs = 4;
}
],
[
217,
p => {
stage_("void");
act(p, "sp40", 10);
bothOf_(p, scene_.x, 860, { x: scene_.x - p.f * 420 }, 760, 2150, 6);
SND.wind();
}
],
[223, () => knock_(0.55)],
[230, p => (knock_(0.8), act(p, "H", 8))],
[237, () => knock_(1.25)],
[
243,
p => {
// it lifts, and the four tines are there
scene_.lid.up = scene_.lid.t * 60;
jumpTo(p, m_(p, "H").st - 6);
SND.swish(1.2);
SND.silver(1.6, 1.4);
SND.drum(0.7);
bothOf_(p, scene_.x, 860, "mid", 860, 1900, 9);
}
],
[
246,
(p, v) => {
v.on = true;
v.tk = 0.5;
act(v, "crouch", 1);
slow_(0.5, 0.3);
}
],
[250, (p, v) => act(v, "stand", 5)],
[
267,
(p, v, k) => {
v.ts = 0;
v.tk = 1;
STAND = STAND.filter(q => q.own);
k(116);
kanji("銀", "#fff0d2", 900);
stage_("burst", SILV_);
crash_(p, v.x, F0 - 780, 1.5, { n: 10, hs: 24 });
shards_(v.x, F0 - 80, 46, 4000);
wax_(v.x, F0 - 780, 90, 5000, { up: 900 });
for (let i = 0; i < 10; i++)
tossed_(
["plate", "knife", "fork"][i % 3],
v.x + (i - 4.5) * 90,
F0 - 400,
(i - 4.5) * 420,
-rnd(1700, 3000),
i % 3 ? 0.9 : 1.3,
1.2
);
SND.cover();
SND.gong();
SND.boom(1.1);
act(v, "fly", 1);
v.y = -4;
v.vy = -2100;
v.vx = p.f * 800;
look_("mid", 1050, 2900, 14);
}
],
[309, () => stage_("banquet", "", 0)]
),
each(p, v, t, f) {
if (t < 267) {
v.x = scene_.x;
p.x = glide_(p.x, scene_.p0, t < 90 ? 0.05 : 0.2, f);
}
// the bow waits, at the top
if (t > 230 && t < 261 && p.shown) p.s = Math.min(p.s, m_(p, "H").st - 5);
if (t > 261 && t < 267 && p.s < m_(p, "H").st - 4) jumpTo(p, m_(p, "H").st - 4);
if (t > 230 && t < 267) p.x = glide_(p.x, scene_.x - p.f * 860, 0.12, f);
}
}
};
CH.silverine = {
name: "SILVERINE",
kanji: "銀",
style: "Fork",
line: "The last banquet's silver: she bows, and you hang on the tines. Then you choose nothing: she does.",
superName: "Le Dernier Service",
// what only she can do, as the menu says it (L M H K S...: her keys; ~: a word between two)
own: {
name: "On the tines",
keys: ["H", "~then an arrow"],
text: "Her bow and her long thrust keep on the fork whoever did not guard. Hold an arrow: far, behind her, up, or into the ground."
},
place: "banquet", // her hall (arenas.js)
size: 0.95,
hp: 1060,
power: 1.13, // slow gestures, few openings: the blow she was waiting for must count
walk: 560,
back: 480,
jump: 2330,
w: 560,
tall: 1430,
hurt: 165,
eye: 190,
leg: 0.8,
lie: -490,
glow: SILV_,
core: "255,250,238",
stars: [4, 3, 4],
// tines: their tips, in the drawing of her head
weapon: { tip: [574, 0], near: [250, 0], butt: -284, deep: 34, slide: 150, tines: [540, -90] },
// a fencer of the court: the point before her, the napkin held away
S: { y: -70, p: -2, l: -4, n: 6, tw: 0.1, Su: -48, Sf: 44, w: 14, Nu: -140, Nf: 44, Lx: 190, Rx: -150, Rr: -6 },
C: { y: -330, p: 8, l: 24, n: 2, tw: 0.1, Su: -40, Sf: 60, w: 12, Nu: -130, Nf: 40, Lx: 180, Rx: -200, Rr: -30 },
AIR: { l: 4, p: 2, n: 0, Lh: -50, Ln: 46, Rh: -112, Rn: 40, Lr: -40, Rr: -56, Su: -30, Sf: 40, w: 20, Nu: 160, Nf: -16 },
TUCK: { Lh: -34, Ln: 80, Rh: -74, Rn: 84, l: 14 },
BALL: { Lh: -16, Ln: 96, Rh: -34, Rn: 98, l: 30, n: 34, Su: -70, Sf: 60, w: 176, Nu: -40, Nf: 90 },
DROP: { Lh: -74, Ln: 14, Rh: -98, Rn: 24, Lr: -30, Rr: -40, l: 4 },
GUARD: { y: -90, l: -8, p: -2, n: 14, tw: 0.1, Su: -26, Sf: 78, w: 100, Nu: -30, Nf: 84, Nk: 1, Ng: 210, Lx: 170, Rx: -170, o: "front" },
CGUARD: { y: -340, l: 12, p: 6, n: 10, Su: -20, Sf: 70, w: 92, Nu: -30, Nf: 84, Nk: 1, Ng: 210, Lx: 190, Rx: -200, Rr: -30, o: "front" },
JOLT: { Su: -34, Sf: 92, w: 114 },
PARRY: { y: -60, l: -12, n: 4, tw: -0.4, Su: -40, Sf: 84, w: 128, Nu: -150, Nf: 40, Lx: 170, Rx: -170, f: "calm" },
BEAT: [
[{ w: 130 }, { y: -90, l: 8, tw: 0.6, Su: -4, Sf: 14, w: 18, x: 40 }, { w: 6 }],
[{ Su: -80, w: -30 }, { y: -50, l: -8, tw: 0.4, Su: 62, Sf: 14, w: 74, x: 26 }, { w: 84 }],
[{ Su: 30, Sf: 60, w: 140 }, { y: -150, l: 20, tw: 0.4, Su: -46, Sf: 12, w: -40, x: 30 }, { w: -48 }]
],
G: { s: 120, up: 26, run: 210, runUp: 76 },
gait: { bob: 5, sway: 0.7 },
RUN: { y: -130, l: 30, p: 14, n: 16, Su: -150, Sf: 30, w: -166, Nu: -170, Nf: 20 },
stride: { bob: 20, tw: 0.12 },
last: { move: "H", from: 1010, line: -0.16, quake: 520 },
ai: { far: ["sp1", "sp4", "sp3", "sp4"] },
rush: { keys: ["L", "M", "K", "L", "cM", "M"], gap: 18, end: "cH" },
kit: silverineKit,
// a knife of the table: the light on the cloth, then the blade
trap(g, s, t) {
if (s.kind !== "knife") return false;
if (s.t < 0) return true;
const k = cl(s.t / 0.72);
if (s.t < 0.72) {
const r = 250 - 130 * k,
c = ["255,120,60", "255,196,96"];
for (let i = 0; i < 2; i++) {
g.fillStyle = `rgba(${c[i]},${(0.2 + 0.5 * k) * (i ? 0.9 : 0.6)})`;
g.beginPath();
g.ellipse(s.x, F0 + 6, r * (i ? 0.55 : 1), (r * (i ? 0.55 : 1)) / 6, 0, 0, TAU);
g.fill();
}
// a slit of light that opens where the blade will come
g.fillStyle = `rgba(255,246,214,${0.35 + 0.65 * k})`;
g.beginPath();
g.moveTo(s.x - 12 - 100 * k, F0 + 6);
g.quadraticCurveTo(s.x, F0 - 12 * k, s.x + 12 + 100 * k, F0 + 6);
g.quadraticCurveTo(s.x, F0 + 6 + 14 * k, s.x - 12 - 100 * k, F0 + 6);
g.fill();
if (Math.random() < 0.3) P_("dot", s.x + rnd(-r, r) * 0.7, F0, 0.4, 14, 3, { vy: -rnd(200, 700), rgb: "255,190,100" });
}
return true;
},
// what flies when she hits: drops of light, and the silver rings
pop(p, x, y, k) {
wax_(x, y, (12 * k) | 0, 1700 * k);
SND.silver(0.7 * k, k > 1.3 ? 0.75 : rnd(0.94, 1.1));
},
po(S, C, c, back) {
return {
// she hardly breathes: the point of the fork draws a small circle, the flame leans
stand: cycle(
S,
[
[0, { y: S.y, l: S.l, n: S.n, w: S.w, Su: S.Su, Nu: S.Nu }],
[0.25, { w: S.w + 3, n: S.n + 1.5 }],
[0.5, { y: S.y - 7, l: S.l + 1, w: S.w + 1, Su: S.Su + 3, Nu: S.Nu - 4, n: S.n + 2 }],
[0.75, { w: S.w - 3, n: S.n }]
],
200
),
// bowed, her light out; it catches, she stands up, the point comes down on him
intro: c(
[
[20, { n: 74 }],
[26, { f: "shout" }],
[34, { l: 34, p: 14, n: 40 }],
[40, { f: "calm" }],
[58, { y: -14, l: -12, p: -4, n: -16, Su: 74, Sf: 10, w: 88, Nu: -150, Nf: 20, Lx: 130, Rx: -120 }, "s"],
[66, { w: 92 }],
[84, { ...S }, "s"]
],
88,
{
...S,
y: -120,
p: 24,
l: 52,
n: 78,
Su: -110,
Sf: 20,
w: -120,
Nu: 172,
Nf: -16,
Lx: 130,
Rx: -170,
Rr: -20,
f: "closed",
o: "bow"
}
),
// the service is over: a deep curtsy, then upright, her light shut
win: c(
[
[16, { y: -20, l: -8, n: -10, Su: -60, Sf: 16, w: -78, Nu: -240, Nf: 20, Lx: 90, Rx: -110, f: "shout" }, "s"],
[22, { f: "calm" }],
[42, { y: -240, p: 14, l: 34, n: 40, Su: -160, Sf: 10, w: -168, Nu: -192, Nf: -10, Lx: 150, Rx: -240, Rr: -46, o: "bow" }, "s"],
[62, { n: 44 }],
[92, { y: -20, p: -2, l: -6, n: 0, Su: -66, Sf: 20, w: 96, Nu: -120, Nf: 60, Lx: 80, Rx: -90, Rr: 0, o: "" }, "s"],
[104, { f: "closed" }]
],
1e6
),
grab: c(
[
[4, { Lx: S.Lx + 110, x: 90, y: -130, l: 14, p: 6, tw: 0.9, Nu: 6, Nf: 8, N: "open", Su: -140, Sf: 30, w: 110, f: "shout" }, "x"],
[12, { Nu: 8 }],
[18, { Lx: S.Lx + 110 }],
[23, { Ly: 20 }],
[29, { ...back, x: 90, Lx: S.Lx + 90, Rx: S.Rx + 90 }, "s"]
],
29
),
// held at the collar: she turns once on herself, as in a waltz, and lets go
waltz: c(
[
[5, { y: -40, l: -8, p: -2, n: 6, tw: 0.8, Nu: 24, Nf: 30, N: "fist", Su: -150, Sf: 20, w: 170, Lx: 120, Rx: -110 }],
[12, { flip: 1, y: -10, Nu: 34, Nf: 10 }],
[17, { flip: 0, l: -4 }],
[22, { flip: -1, y: -30, Lx: 100, Rx: -130 }],
[27, { flip: 0 }],
[32, { flip: 1, y: -10, l: -14, Nu: 40, Nf: 6 }],
[37, { y: -170, l: 34, p: 12, n: 20, tw: 1, Nu: -14, Nf: 2, N: "open", Lx: 300, Rx: -200, Rr: -36, f: "shout" }, "x"],
[46, { Nu: -20, l: 38 }],
[62, { ...back, N: "" }, "s"]
],
62
)
};
},
scenes: silverine_,
blows(S, C) {
const F = this,
// as `blow`; end: an angle that comes home by the other way round
B = (o, base = S) => {
const m = blow(F, o, base),
K = o.keys;
if (o.end) {
const all = [...K, ...home(F, base, K, K[K.length - 1][0], m.len), [m.len, o.end]].sort((a, b) => a[0] - b[0]);
m.anim = compile(base, all, m.len, { ov: 1 });
}
return m;
},
D = o => B(o, C),
J = o => blow(F, { air: 1, ...o }),
// on the tines: what she does with the one she holds. go: the image where she lets him go
tines = (by, base, go, rc, keys) => {
const K = [[0, base], ...keys],
len = go + rc,
all = [...K, ...home(F, S, K, K[K.length - 1][0], len)].sort((a, b) => a[0] - b[0]);
return { hit: by, st: go, ac: 0, rc, len, dmg: 0, noHit: 1, rank: 3, go, tines: 1, anim: compile(base, all, len, { ov: 0.4 }) };
},
// where each of the two catches leaves her, then with him in the air
UP = {
T: {
...S,
x: 0,
y: -70,
p: 4,
l: 8,
n: 46,
tw: 0.1,
Su: -140,
Sf: 14,
w: -150,
Nu: -192,
Nf: -14,
Lx: 200,
Rx: -180,
Rr: 0,
o: "bow",
f: "shout"
},
W: {
...S,
x: 0,
y: -60,
p: -4,
l: -10,
n: -6,
tw: 0.7,
Su: 34,
Sf: 8,
w: 50,
Nu: -150,
Nf: 20,
Lx: 210,
Rx: -200,
Rr: -10,
f: "shout"
}
},
lift = {
T: tines(
"T",
{ ...S, y: -190, p: 30, l: 62, n: 88, Su: -150, w: -160, Nu: -190, Nf: -20, Lx: 300, Rx: -220, Rr: -30, o: "bow", f: "shout" },
60,
6,
[
[4, { y: -210, n: 92 }],
[11, { ...UP.T, n: 38 }],
[15, { n: 50, l: 10 }],
[22, { n: 46, l: 8 }]
]
),
W: tines(
"W",
{ ...S, y: -280, p: 8, l: 18, n: 12, tw: 0.8, Lx: 440, Rx: -380, Rr: -46, Su: 4, Sf: 2, w: 3, Nu: -184, Nf: -14, f: "shout" },
60,
6,
[
[4, { y: -290, w: -2 }],
[11, { ...UP.W, w: 56 }],
[15, { w: 47 }],
[22, { w: 51 }]
]
)
};
return {
// the napkin, snapped in the face
L: B({
hit: "C",
st: 5,
ac: 3,
rc: 10,
dmg: 32,
hs: 15,
bs: 11,
keys: [
[2.6, { l: -8, tw: -0.4, Nu: -232, Nf: 40, ca: -230, cs: 0.7, cr: 300, N: "fist" }],
[
5.8,
{
x: 170,
l: 12,
p: 4,
tw: 0.9,
Nu: -354,
Nf: 2,
ca: -354,
cs: 1,
cr: 370,
y: -130,
Lx: S.Lx + 210,
Rx: S.Rx + 60,
Rr: -34,
Su: -70,
w: 40
},
"x"
],
[8, { ca: -366, cr: 350 }],
[11, { cs: 0, Nu: -376 }]
],
end: { Nu: -500 }
}),
// the carving fork, short and straight
M: B({
st: 9,
ac: 3,
rc: 16,
dmg: 60,
hs: 20,
bs: 14,
push: 640,
keys: [
[5.4, { x: -24, l: -10, p: -4, n: 4, tw: -0.5, Su: -128, Sf: 118, w: 4, Nu: -120, Nf: 60, Lx: S.Lx - 20, y: -60 }],
[7.4, { x: -28 }],
[
9.8,
{
x: 390,
Lx: S.Lx + 500,
Rx: S.Rx + 150,
y: -236,
l: 12,
p: 6,
n: 8,
tw: 0.9,
Su: 0,
Sf: 1,
w: 0,
Nu: -184,
Nf: -12,
Rr: -46,
f: "shout"
},
"x"
],
[14, { w: -2, f: "calm" }]
]
}),
// the bow. She rises, taller than ever; then her head comes down, all four tines
H: B({
hit: "T",
skewer: "T",
st: 17,
ac: 4,
rc: 27,
dmg: 84,
hs: 26,
bs: 18,
push: 420,
big: 1,
keys: [
[9, { y: -8, p: -8, l: -16, n: -26, x: -20, Su: -128, Sf: 16, w: -140, Nu: -210, Nf: 10, Lx: 150, Rx: S.Rx, Rr: -10 }],
[14.6, { y: 0, l: -21, n: -38, x: -24, Lx: 170, Ly: 30 }],
[15, { o: "bow", f: "shout" }],
[
18.2,
{ x: 380, Lx: 690, Rx: S.Rx + 130, Ly: 0, y: -190, p: 30, l: 60, n: 88, Su: -150, Sf: 10, w: -160, Nu: -190, Nf: -20, Rr: -34 }
],
[21, { y: -206, l: 64, n: 100 }],
[27, { f: "calm" }],
[30, { n: 98 }]
],
ov: 0.7
}),
// the thin silver leg, straight from the hip
K: B({
kick: 1,
hit: "L",
st: 8,
ac: 4,
rc: 15,
dmg: 52,
hs: 19,
bs: 13,
push: 760,
keys: [
[
4.8,
{
y: -40,
l: -4,
n: 4,
Lk: 1,
Lh: 6,
Ln: 112,
Lr: -20,
Rx: S.Rx + 40,
Rr: 0,
Su: -130,
Sf: 30,
w: -150,
Nu: -150,
Nf: 30,
o: "kick"
}
],
[
8.8,
{
x: 230,
Rx: S.Rx + 260,
y: -30,
p: -12,
l: -26,
n: 8,
tw: 0.4,
Lh: 12,
Ln: 2,
Lr: 46,
Su: -146,
Nu: -166,
Nf: 16,
f: "shout"
},
"x"
],
[13, { Lh: 10 }],
[17, { Ln: 80, Lh: -6, f: "calm" }]
]
}),
// from the crouch: the napkin at the ankles
cL: D({
low: 1,
hit: "C",
st: 5,
ac: 3,
rc: 11,
dmg: 28,
hs: 14,
bs: 10,
keys: [
[2.6, { tw: -0.4, Nu: -200, Nf: 40, ca: -200, cs: 0.7, cr: 300, N: "fist" }],
[5.8, { x: 150, l: 36, n: -6, tw: 0.9, Nu: -30, Nf: 6, ca: -22, cs: 1, cr: 350, Lx: C.Lx + 150, Rx: C.Rx + 60 }, "x"],
[8, { ca: -28 }],
[11, { cs: 0 }]
]
}),
// the table cloth, all along the ground
cM: D({
low: 1,
hit: "C",
st: 10,
ac: 4,
rc: 18,
dmg: 56,
hs: 20,
bs: 13,
reach: 1290,
cloth: [8.4, 11.5, 24, 1080],
keys: [
[6, { l: 6, tw: -0.8, y: -320, Nu: -210, Nf: 20, ca: -190, cs: 0.8, cr: 330, N: "fist", Su: -120, w: 60 }],
[8.4, { cs: 0 }],
[
11,
{
x: 180,
y: -390,
l: 50,
p: 18,
n: -16,
tw: 1,
Nu: -40,
Nf: 4,
Lx: C.Lx + 240,
Rx: C.Rx + 70,
Rr: -44,
Su: -170,
Sf: 10,
w: 160,
f: "shout"
},
"x"
],
[17, { l: 48, Nu: -34, f: "calm" }]
],
ev: [[9, () => SND.cloth(1.3)]]
}),
// the tines from the ground up
cH: D({
hit: "T",
up: 1,
st: 11,
ac: 5,
rc: 27,
dmg: 88,
hs: 26,
bs: 16,
reach: 960,
launch: -2100,
big: 1,
keys: [
[6, { y: -372, p: 26, l: 66, n: 118, x: 10, Su: -160, Sf: 10, w: -170, Nu: -190, Nf: 0, Lx: C.Lx + 30, o: "bow" }],
[9.6, { n: 124, l: 70 }],
[12.6, { x: 270, y: -150, p: 8, l: 26, n: 58, Lx: C.Lx + 270, Rx: C.Rx + 150, f: "shout" }],
[15.4, { x: 300, y: -4, p: -6, l: -14, n: -22, Su: -120, Sf: 10, w: -130, Nu: -130, Nf: 10, Rr: -50, Lr: -20 }],
[18, { l: -20, n: -34 }],
[25, { l: -18, n: -30, f: "calm" }]
],
ov: 0.6
}),
// low, the leg drawn like a compass
cK: D({
kick: 1,
hit: "L",
low: 1,
kd: 1,
st: 9,
ac: 5,
rc: 22,
dmg: 52,
hs: 20,
bs: 12,
keys: [
[5, { y: -350, l: 8, Lk: 1, Lh: -10, Ln: 120, Lr: -10, Rx: -120, Rr: -30, Su: -150, w: 176, o: "kick" }],
[
10,
{
x: 230,
Rx: 90,
y: -400,
p: -12,
l: -16,
n: 14,
Lh: -22,
Ln: 3,
Lr: 56,
Su: -160,
Sf: 10,
w: -174,
Nu: -120,
Nf: 10,
f: "shout"
},
"x"
],
[16, { x: 240, Lh: -24 }],
[21, { Ln: 100, Lh: -10, f: "calm" }]
]
}),
// both hands, from over her head: a carving, in one stroke
fH: B({
over: 1,
st: 22,
ac: 4,
rc: 25,
dmg: 98,
hs: 25,
bs: 16,
big: 1,
keys: [
[10, { x: 10, y: -6, l: -14, p: -6, n: -8, tw: 0.3, Su: 96, Sf: 22, w: 132, Nu: 92, Nf: 30, Nk: 1, Ng: -170, o: "up", Lx: 150 }],
[19, { x: 24, y: 6, l: -20, w: 146, Lx: 190, Ly: 60, Rr: -30 }],
[20.6, { x: 170, Lx: 560 }],
[21, { o: "front", f: "shout" }],
[23, { x: 380, Lx: 640, Rx: S.Rx + 120, Ly: 0, y: -190, l: 26, p: 12, n: 24, Su: 16, Sf: 4, w: 6, Rr: -44 }],
[25, { x: 390, y: -250, l: 42, n: 34, Su: -30, w: -42 }],
[34, { w: -44, f: "calm" }]
],
ev: [[25, p => (quake(p, 860, 13), SND.silver(1.2, 0.6), wax_(p.x + p.f * 900, F0 - 40, 14, 1500, { up: 700 }))]]
}),
// ── in the air ──
jL: J({
hit: "C",
st: 5,
ac: 7,
rc: 9,
dmg: 30,
hs: 17,
bs: 11,
keys: [
[2.6, { Nu: 190, Nf: 30, tw: -0.4, ca: 170, cs: 0.8, cr: 300, N: "fist" }],
[6, { Nu: -34, Nf: 4, l: 22, tw: 0.9, ca: -30, cs: 1, cr: 350 }, "x"],
[13, { ca: -40, cs: 0.6 }]
]
}),
jM: J({
st: 8,
ac: 6,
rc: 13,
dmg: 56,
hs: 20,
bs: 13,
keys: [
[5, { Su: -110, Sf: 110, w: -20, l: -8, tw: -0.5 }],
[8.8, { Su: -28, Sf: 2, w: -28, l: 20, n: 10, tw: 0.8, Nu: 160, f: "shout" }, "x"],
[16, { w: -31 }]
]
}),
// her head thrown down on him from above
jH: J({
hit: "T",
st: 11,
ac: 7,
rc: 16,
dmg: 86,
hs: 24,
bs: 16,
reach: 700,
spike: 1,
big: 1,
keys: [
[7, { l: -30, p: -12, n: -40, Su: -140, Sf: 20, w: -150, Nu: 140, Nf: 20, Lh: -70, Ln: 70, Rh: -100, Rn: 76 }],
[9.4, { l: -34, n: -46 }],
[10, { o: "bow", f: "shout" }],
[13, { l: 50, p: 24, n: 84, Lh: -96, Ln: 20, Rh: -120, Rn: 40, Nu: 172, Nf: -10 }],
[17, { l: 66, n: 122 }],
[25, { n: 118 }]
],
ov: 0.7
}),
jK: J({
kick: 1,
hit: "L",
st: 6,
ac: 11,
rc: 9,
dmg: 52,
hs: 19,
bs: 12,
keys: [
[3, { Lh: 0, Ln: 100, Rh: -60, Rn: 90, l: 4, o: "kick" }],
[
7,
{ Lh: -34, Ln: 2, Lr: 40, Rh: -70, Rn: 104, Rr: -30, l: -16, p: -8, Su: -140, Sf: 20, w: -150, Nu: 170, Nf: 0, f: "shout" },
"x"
],
[17, {}]
]
}),
// ── on the tines: held, then the four ways, and none ──
onT_: lift.T,
onW_: lift.W,
farT_: tines("T", UP.T, 9, 20, [
[5, { l: -26, p: -8, n: -34, y: -20, x: -20 }],
[9.4, { x: 120, Lx: 360, y: -190, p: 24, l: 54, n: 78, Rr: -36 }, "x"],
[15, { l: 58, n: 86 }]
]),
farW_: tines("W", UP.W, 9, 20, [
[5, { l: -20, Su: 70, Sf: 60, w: 96, x: -20, tw: 0.2 }],
[9.4, { x: 130, Lx: 380, y: -190, l: 22, p: 8, tw: 0.9, Su: 6, Sf: 2, w: 4, Nu: -184, Nf: -10, Rr: -40 }, "x"],
[15, { w: -6 }]
]),
backT_: tines("T", UP.T, 9, 22, [
[4, { l: 14, n: 40, y: -90 }],
[9.4, { y: -30, p: -14, l: -48, n: -86, x: -30, Rx: -260, Su: -60, w: -60, Lr: 10 }, "x"],
[15, { l: -52, n: -92 }]
]),
backW_: tines("W", UP.W, 9, 22, [
[4, { l: 6, w: 34, y: -100 }],
[9.4, { y: -40, p: -8, l: -26, n: -16, tw: 0.1, x: -20, Rx: -250, Su: 128, Sf: 14, w: 160, o: "up" }, "x"],
[15, { w: 172, l: -30 }]
]),
upT_: tines("T", UP.T, 9, 21, [
[5, { y: -230, l: 16, n: 34, p: 6 }],
[9.4, { y: 10, l: -12, p: -6, n: -16, Rr: -50, Lr: -24, Nu: -160, Nf: 10 }, "x"],
[15, { n: -20 }]
]),
upW_: tines("W", UP.W, 9, 21, [
[5, { y: -230, l: 16, w: 24, Su: -10 }],
[9.4, { y: 6, l: -14, p: -6, n: -20, Su: 84, Sf: 4, w: 88, Rr: -50, Lr: -24, o: "up" }, "x"],
[15, { w: 94 }]
]),
downT_: tines("T", UP.T, 9, 24, [
[4.4, { y: 0, l: -18, n: -14, Rr: -30 }],
[9.2, { x: 70, Lx: 330, y: -300, p: 30, l: 74, n: 138, Rr: -46 }],
[12, { y: -316, n: 142 }],
[18, { n: 142 }]
]),
downW_: tines("W", UP.W, 9, 24, [
[4.4, { y: 0, l: -16, Su: 88, Sf: 10, w: 104, o: "up" }],
[6.6, { o: "" }],
[9.2, { x: 70, Lx: 350, y: -300, l: 40, p: 16, n: 30, tw: 0.8, Su: -34, Sf: 4, w: -40, Rr: -46 }],
[12, { y: -310, w: -44 }],
[18, { w: -44 }]
]),
setT_: tines("T", UP.T, 12, 11, [
[10, { y: -120, l: 34, p: 14, n: 62 }],
[14, { l: 32, n: 60 }]
]),
setW_: tines("W", UP.W, 12, 11, [
[10, { y: -120, l: 6, Su: -10, w: 6 }],
[14, { w: 4, x: -30 }]
]),
// the dive ends upside down, her tines in the ground: a moment, then her legs come over
plant_: {
...blow(
F,
{
st: 40,
ac: 0,
rc: 0,
dmg: 0,
noHit: 1,
rank: 4,
ov: 0,
keys: [
[3, { rot: 176, y: 172, l: 4, n: 0, Lh: -84, Ln: 30, Rh: -112, Rn: 50, Lk: 1, Rk: 1, Nu: 150, Su: 150, w: 170 }, "x"],
[8, { Lh: -70, Ln: 20, y: 180 }],
[15, { Lh: -96, Ln: 44, Rh: -84, Rn: 30, y: 178 }, "s"],
[26, { rot: 300, y: 40, Lh: -40, Ln: 70, Rh: -70, Rn: 80, l: 20, n: 20 }],
[32, { rot: 360, y: -190, Lk: 0, Rk: 0, l: 24, f: "calm", o: "" }]
]
},
{
...S,
...F.AIR,
rot: 100,
y: 240,
l: 34,
n: 40,
Lh: -100,
Ln: 30,
Rh: -130,
Rn: 60,
Su: 170,
Sf: 0,
w: 170,
Nu: 190,
Nf: 0,
f: "shout",
o: "bow"
}
),
name: ""
},
// ── her skills ──
// Pique: the whole length of her behind the fork
...three("sp1", s =>
B({
name: "Pique",
skewer: s < 2 ? "W" : 0,
st: 16 - s,
ac: 5,
rc: 28,
dmg: 78 + 8 * s,
hs: 26,
bs: 18,
push: 460,
big: 1,
flash: 1,
cine: s === 2 ? "pique" : 0,
keys: [
[8, { x: -60, y: -130, l: -14, p: -6, n: 4, tw: -0.8, Su: -150, Sf: 130, w: 2, Nu: -30, Nf: 40, Lx: 90, Rx: S.Rx, Rr: 0 }],
[13.4 - s, { x: -70, y: -150, Lx: 80, Ly: 20 }],
[
17 - s,
{
x: 900 + 100 * s,
Lx: 1340 + 100 * s,
Ly: 0,
Rx: 500 + 100 * s,
y: -300,
l: 18,
p: 8,
n: 12,
tw: 0.9,
Su: 3,
Sf: 1,
w: 2,
Nu: -182,
Nf: -14,
Rr: -48,
f: "shout"
},
"x"
],
[24, { w: 0 }],
[31, { x: 900 + 100 * s }]
],
ev: [[8, () => SND.silver(0.5, 1.5)]]
})
),
// Service: the silver cover comes up around her, and what jumps at her is thrown back
...three("sp2", s =>
B({
name: "Service",
hit: "S",
up: 1,
st: 7,
ac: 9,
rc: 32 + 3 * s,
dmg: 96 + 14 * s,
hs: 30,
bs: 18,
reach: 560,
launch: -2250,
big: 1,
inv: [0, 9 + 2 * s],
cine: s === 2 ? "service" : 0,
cover: [2.4, 24, 1 + 0.06 * s], // (under it from 5 to 17 she is not seen: `step`)
keys: [
[3.8, { y: -330, l: 30, p: 10, n: 34, Su: -100, Sf: 50, w: 100, Nu: -100, Nf: 60, f: "closed" }],
[
8,
{
y: 4,
l: -8,
p: -2,
n: -14,
Su: 86,
Sf: 6,
w: 90,
Nu: 96,
Nf: 4,
N: "open",
Rr: -30,
Lx: 130,
Rx: -120,
f: "shout",
o: "up"
},
"x"
],
// low again when it lifts, then up behind it
[13, { y: -330, l: 26, p: 8, n: 30, Su: 30, Sf: 40, w: 60, Nu: 20, Nf: 40, f: "closed" }],
[17, { y: -320 }],
[27, { y: 0, l: -4, p: 0, n: -8, Su: 40, Sf: 20, w: 70, Nu: 60, Nf: 20 }]
],
ev: [
[
5,
p => {
SND.cover();
ring(p.x + p.f * 60, F0 - 20, 900, SILV_, 0.4, 0.16);
wax_(p.x + p.f * 60, F0 - 1000, 14, 1500);
wave_(p.x, F0 - 800, 0.6, 0.4);
}
]
]
})
),
// La Nappe: the cloth is under his feet; she pulls it
...three("sp3", s =>
B({
name: "La Nappe",
hit: "C",
low: 1,
st: 18 - s,
ac: 4,
rc: 25,
dmg: 74 + 10 * s,
hs: 26,
bs: 14,
kd: 1,
tug: s < 2 ? 1 : 0,
big: 1,
reach: 1500 + 160 * s,
cloth: [8, 14 - s, 30, 1420 + 160 * s],
cine: s === 2 ? "nappe" : 0,
keys: [
[5, { y: -120, l: -6, tw: -0.8, Nu: -210, Nf: 20, ca: -200, cs: 0.8, cr: 330, N: "fist", Su: -120, w: 50 }],
[8, { cs: 0 }],
[
12,
{
x: 120,
y: -370,
l: 48,
p: 16,
n: -14,
tw: 1,
Nu: -38,
Nf: 4,
Lx: 420,
Rx: -230,
Rr: -46,
Su: -170,
Sf: 10,
w: 162,
f: "shout"
},
"x"
],
[16.6 - s, { x: 126, l: 50 }],
[20.6 - s, { x: -60, y: -210, l: -34, p: -14, n: -20, tw: -0.8, Nu: -196, Nf: 60, Lx: 340, Lr: 14, Rx: -380, Rr: 0 }, "x"],
[28, { l: -30 }]
],
ev: [
[8, () => SND.cloth(1.4)],
[18 - s, () => SND.cloth(1.8)]
]
})
),
// Couverts: the table is laid where he stands
...three("sp4", s =>
B({
name: "Couverts",
st: 13 - s,
ac: 3,
rc: 26,
dmg: 0,
noHit: 1,
trace: "N",
keys: [
[7, { y: -30, l: -14, n: -12, tw: -0.2, Nu: 110, Nf: 20, N: "open", Su: -110, Sf: 30, w: 100 }],
[11 - s, { Nu: 118, y: -20 }],
[14 - s, { x: 20, y: -170, l: 26, p: 8, n: 30, tw: 0.7, Nu: -34, Nf: 4, N: "open", Lx: S.Lx + 60, f: "shout" }, "x"],
[26, { Nu: -38 }]
],
ev: [
[
14 - s,
p => {
const o = other(p),
x0 = cl(o.x + (o.vx || 0) * 0.2, -ARENA, ARENA);
SND.silver(1, 1.2);
for (let i = 0; i <= s; i++)
traps.push({
own: p,
kind: "knife",
x: cl(x0 + [0, 1, -1][i] * 430, -ARENA - 100, ARENA + 100),
t: 0.36 - i * 0.16,
r: 215,
dmg: 66 + 8 * s,
cine: s === 2 ? "couverts" : 0,
boom(q) {
planted_("knife", q.x, 2.1, 0.75, { own: p });
SND.silver(1.1, 0.8 + 0.2 * i);
wax_(q.x, F0 - 60, 16, 1700, { up: 900 });
P_("streak", q.x, F0 - 620, 0.22, 700, 900, { ro: Math.PI / 2, asp: 0.5, rgb: SILV_ });
}
});
}
]
]
})
),
super: B({
name: "",
rank: 5,
super: 1,
hit: "T",
st: 9,
ac: 8,
rc: 40,
dmg: 50,
hs: 40,
bs: 24,
big: 1,
reach: 1150,
inv: [0, 14],
keys: [
[5, { x: -30, y: 0, l: -20, n: -34, p: -8, Su: -140, Sf: 14, w: -150, Nu: -200, Nf: 0 }],
[6, { o: "bow", f: "shout" }],
[9.6, { x: 330, Lx: 640, Rx: 90, y: -200, p: 30, l: 60, n: 86, Su: -154, w: -164, Nu: -186, Nf: -16, Rr: -40 }, "x"],
[18, { x: 350 }]
]
}),
// Révérence: from the sky, head first
jS: J({
name: "Révérence",
rank: 4,
dive: 1,
hit: "T",
st: 10,
ac: 34,
rc: 10,
dmg: 86,
hs: 27,
bs: 16,
big: 1,
kd: 1,
reach: 420,
ev: DIVE,
keys: [
[7, { ...F.BALL, l: -16, n: -30, Su: 140, Sf: 20, w: 150, Nu: 150, Nf: 0, Lh: -40, Rh: -70 }],
[8, { o: "bow", f: "shout" }],
[11, { rot: 72, l: 36, p: 10, n: 44, Lh: -100, Ln: 24, Rh: -126, Rn: 56, Su: 172, Sf: 0, w: 172, Nu: 190, Nf: 0 }, "x"],
[44, { rot: 80 }]
]
})
};
}
};

// ── 淵 Fuchi: the old wrestler of the deep pool. Low, wide, slow to walk, terribly fast on two steps; nothing in his hands ──
// His own rule: the water he carries in the dish on his skull (`p.k.w`, three thirds). His water skills (sp1, sp2, sp4) take one, a fall
// spills one; empty, he is slower and hits less hard. What he pours out stays on the ground as a puddle: crouched in it, he fills up again.
const POOL_ = "120,226,214";
// the colours of his water: its light, its body, its depth, its line (his own art has others: arts.js)
const wet_ = i => CH.fuchi.wet[i];
// drops thrown from a point
const drops_ = (x, y, n, v, o = {}) => {
for (let i = 0; i < n; i++) {
const a = o.an === undefined ? rnd(0, TAU) : o.an + rnd(-1, 1) * (o.sp || 0.5),
s = v * rnd(0.25, 1.1);
P_("splash", x + rnd(-1, 1) * (o.w || 30), y + rnd(-20, 20), rnd(0.35, 0.95), rnd(9, 30) * (o.s || 1), 4, {
add: 0,
vx: Math.cos(a) * s,
vy: Math.sin(a) * s - (o.up || 0),
g: o.g || 3400,
run: 0.028,
asp: 0.72,
fade: 4,
back: o.back,
w8: o.w8 ? rnd(0, o.w8) : 0,
rgb: wet_([0, 1, 1, 0, 2][i % 5]),
floor: 5
});
}
};
// water struck on the ground: a crown, a ring that runs away on it
const crown_ = (x, k = 1) => {
for (const d of [-1, 1])
drops_(x + d * 60 * k, F0 - 20, (13 * k) | 0, 1500 * Math.sqrt(k), { an: -Math.PI / 2 + d * 0.62, sp: 0.45, w: 90 * k, s: k });
P_("shock", x, F0 + 4, 0.55, 90 * k, 760 * k, { flat: 0.17, rgb: wet_(0), al: 0.75, e: 0.4, back: 1 });
SND.water(k);
};
Object.assign(SND, {
water(k = 1) {
noise(0.38, 1500, "lowpass", 0.5 * k, 0, 0.7, 2);
noise(0.22, 3400, "bandpass", 0.22 * k, 0.03, 0.8, 1.6);
tone(150, 0.2, 0.18 * k, 0, 70);
},
drip(k = 1) {
tone(620, 0.09, 0.09 * k, 0, 1180);
tone(900, 0.07, 0.05 * k, 0.07, 1500);
}
});
// ── what his water looks like ──
// a puddle on the ground at x, r times the usual: his depth, the sky in it, rings that run
const poolDraw = (g, x, r, t, al) => {
if (r < 0.03 || al < 0.01) return;
const W = 350 * r,
shape = (k, dy, w) => {
g.beginPath();
for (let i = 0; i <= 28; i++) {
const a = (i / 28) * TAU,
q = W * k * (1 + 0.07 * Math.sin(a * 3 + x) + 0.05 * Math.sin(a * 5 + t * 1.3 + w));
g.lineTo(Math.cos(a) * q, Math.sin(a) * q + dy);
}
g.closePath();
};
g.save();
g.translate(x, F0 + 20);
g.scale(1, 0.125);
g.globalAlpha = 0.9 * al;
shape(1, 0, 0);
g.fillStyle = `rgb(${wet_(2)})`;
g.fill();
g.lineWidth = 9;
g.strokeStyle = `rgb(${wet_(3)})`;
g.stroke();
g.globalAlpha = 0.75 * al;
shape(0.74, -W * 0.12, 2);
g.fillStyle = `rgb(${wet_(1)})`;
g.fill();
shape(0.6, W * 0.1, 4);
g.fillStyle = `rgb(${wet_(2)})`;
g.fill();
g.strokeStyle = `rgb(${wet_(0)})`;
for (let i = 0; i < 2; i++) {
const u = (t * 0.55 + i * 0.5) % 1;
g.globalAlpha = al * (1 - u) * 0.8;
g.lineWidth = 8;
g.beginPath();
g.ellipse(0, 0, W * (0.2 + 0.7 * u), W * (0.2 + 0.7 * u), 0, 0, TAU);
g.stroke();
}
g.restore();
};
// an eddy: the drawing of his sheet, and its arms that turn
const eddyDraw = (g, x, z, t, al) => {
if (z < 0.03 || al < 0.01) return;
extra_("fuchi", g, "whirl", x, F0 + 12, z * (1 + 0.03 * Math.sin(t * 17)), 0, al, Math.floor(t * 9) & 1 ? 1 : -1);
g.save();
g.translate(x, F0 + 10);
g.scale(z, z * 0.27);
g.rotate(t * 11);
g.lineCap = "round";
for (let i = 0; i < 5; i++) {
g.rotate(TAU / 5);
g.strokeStyle = `rgba(${wet_(i % 2 ? 1 : 0)},${0.9 * al})`;
g.lineWidth = 15;
g.beginPath();
for (let j = 0; j <= 9; j++) {
const u = j / 9,
r = 40 + 225 * u;
g.lineTo(Math.cos(u * 2.3) * r, Math.sin(u * 2.3) * r);
}
g.stroke();
}
g.restore();
};
// a body of water thrown up at x, from `lo` up to `hi`, w wide: a waterfall that goes up. Bands of light and dark run along it, as in the
// old prints; its head breaks outwards, and here and there a crest leaves its side
const FALL_ = [0, 2, 1, 0, 3, 1, 0, 2, 0, 1, 3, 0, 1, 2, 0];
const pillarDraw = (g, x, lo, hi, w, t, al) => {
const h = lo - hi;
if (h < 20 || al < 0.01) return;
const n = 16,
half = u => w * (0.25 + 0.2 * Math.pow(1 - u, 4) + 0.17 * u * u * u) * (1 + 0.035 * Math.sin(u * 11 - t * 21)),
mid = u => x + w * 0.05 * Math.sin(u * 5 - t * 9),
Y = u => lo - (h - w * 0.2) * u,
// the band between a and b of its width, thinner where the current thins it
band = (a, b, k) => {
g.beginPath();
for (let i = 0; i <= n; i++) g.lineTo(mid(i / n) + half(i / n) * a, Y(i / n));
for (let i = n; i >= 0; i--) {
const u = i / n;
g.lineTo(mid(u) + half(u) * (k === undefined ? b : lerp(a, b, 0.62 + 0.38 * Math.sin(u * 8 - t * 19 + k * 2.3))), Y(u));
}
g.closePath();
},
small = Math.min(1, h / (w * 1.3)),
crest = (dx, u, z, d, ro_, a = 1) =>
extra_("fuchi", g, "wave", mid(cl(u)) + dx, Y(u) - 90 * z * small, ((z * w) / 620) * (0.5 + 0.5 * small), d * ro_, al * a, -d);
g.save();
g.globalAlpha = al;
g.lineJoin = g.lineCap = "round";
band(-1, 1);
g.lineWidth = 12;
g.strokeStyle = `rgb(${wet_(3)})`;
g.stroke();
g.fillStyle = `rgb(${wet_(2)})`;
g.fill();
const N = FALL_.length;
for (let i = 0; i < N; i++) {
const a = ((i + 0.1) / N) * 2 - 1;
band(a, a + (i % 3 ? 1.7 : 1.1) / N, i);
g.fillStyle = `rgb(${wet_(FALL_[i])})`;
g.fill();
}
// crests at its sides, never two at the same height
for (const [d, u0, z, v] of [
[-1, 0.1, 0.5, 0.5],
[1, 0.42, 0.42, 0.62],
[-1, 0.63, 0.36, 0.5],
[1, 0.86, 0.46, 0.56]
]) {
const u = (u0 + (t * v * 900) / Math.max(900, h)) % 1;
crest(d * half(u) * 0.95, u, z * Math.min(1, u * 5) * (1 - 0.3 * u), d, 0.15, cl((1 - u) * 6));
}
// its head, then its foot
for (const [d, dx, dy, z, r_] of [
[-1, 0.2, 0.03, 0.66, -0.12],
[1, 0.24, 0.02, 0.72, -0.1],
[-1, 0.52, -0.05, 0.6, 0.34],
[1, 0.56, -0.03, 0.54, 0.4],
[-1, 0.02, 0.05, 0.5, 0.05]
])
crest(d * dx * w, 1 + ((dy + 0.02 * Math.sin(t * 13 + dx * 20)) * w) / h, z, d, r_);
for (const [d, dx, z] of [
[-1, 0.44, 0.58],
[1, 0.4, 0.66],
[1, 0.7, 0.36],
[-1, 0.74, 0.4],
[-1, 0.08, 0.36]
])
extra_(
"fuchi",
g,
"wave",
x + d * dx * w,
lo - ((230 * z * w) / 620) * (0.94 + 0.06 * Math.sin(t * 15 + dx * 30)),
(z * w) / 620,
0,
al,
-d
);
g.restore();
};
// the same, for a while: up in a sixth of a second, then it falls back. o: h its height, w, x, life (to: the image of the scene where it is gone)
const pillar_ = o => {
const l = o.to ? 9 : o.life || 0.7;
stand_({
...o,
life: l,
draw(g, q, u) {
const up = 1 - Math.pow(1 - cl(q.t / 0.15), 3),
down = q.to ? cl((q.to - (scene_ ? scene_.t : q.to)) / 15) : cl(u / 0.45);
pillarDraw(g, q.x, F0 + 26, F0 + 26 - q.h * up * (0.12 + 0.88 * Math.sqrt(down)), q.w * (0.55 + 0.45 * down), clk, cl(u * 7));
},
step(q, d) {
if (q.to && (!scene_ || scene_.t >= q.to)) q.t = l;
if (q.t < l * 0.7 && Math.random() < d * 50) drops_(q.x, F0 - q.h * rnd(0.6, 1), 2, 1100, { up: 500, w: q.w * 0.5 });
}
});
};
// where a throw ends: the ground gives water, no fire
const wham_ = (p, x, k, o = {}) => {
impact(o.n || 6, p.c.glow);
shk = Math.max(shk, 26 * k);
hs = Math.max(hs, o.hs || 14);
SND.boom(k);
jolt_(x, F0 - 160, k);
wave_(x, F0 - 160, k, 0.8);
P_("glow", x, F0 - 120, 0.3, 300 * k, 1100 * k, { rgb: p.c.glow, al: 0.7, e: 0.3, back: 1 });
P_("shock", x, F0, 0.6, 160, 1500 * k, { flat: 0.18, rgb: wet_(0), al: 0.9, e: 0.35 });
for (const d of [-1, 1])
stand_({
x: x + d * 430 * k,
life: 0.5,
step(q, dt) {
q.x += d * 2300 * k * dt * (1 - q.t);
},
draw: (g, q, u) => waveDraw(g, q.x, k * (0.34 + 0.6 * Math.sin(Math.min(1, u * 1.15) * Math.PI * 0.8)), clk, d, cl(u * 5))
});
crown_(x, 1.8 * k);
drops_(x, F0 - 80, (34 * k) | 0, 2900 * Math.sqrt(k), { up: 1500, w: 300 * k, s: 1.3 });
};
// a wave that runs to the f side, k times the usual
const waveDraw = (g, x, k, t, f, al = 1) => {
const z = k * (1 + 0.035 * Math.sin(t * 19));
extra_("fuchi", g, "wave", x - f * 300 * k, F0 - 160 * k + 20, z * 0.64, f * 0.05, al * 0.95, -f);
extra_("fuchi", g, "wave", x, F0 - 260 * z + 26, z, f * 0.03 * Math.sin(t * 15), al, -f);
};
// where the middle of his dish is
const dishAt = (p, dx = 0) => at2(p, p.b, ap(p.b.HAT, 450 + dx, 372));
// ── what only he can do ──
const FALL_W = 3; // thirds in a full dish
const fuchiKit = {
left: p => (p.k.w === undefined ? FALL_W : p.k.w),
pools: p => STAND.filter(q => q.pool && q.own === p && q.wet > 0.4 && q.t < q.life - 0.2),
// his water skills ask for a third: true when there was one
pay(p) {
const w = fuchiKit.left(p);
if (w <= 0) return false;
p.k.w = w - 1;
did(p, "water");
if (p.k.w === 0) say4(p, "Dish empty", "bad");
return true;
},
// his head is gone: it turns over in the air, and what was left in the dish falls out of it, then nothing more
headless(p, o, H) {
p.k.w = 0;
SND.water(1);
// from the middle of the head to its dish, when it is upright
const e = dishAt(p),
dx = e[0] - H.o.x,
dy = e[1] - H.o.y;
stand_({
x: H.o.x,
life: 30,
L: [],
n: 0,
step(q, d) {
const o = H.o,
st = scene_ ? scene_.t : 999,
k = q.st === undefined || !scene_ ? 0 : (Math.min(2, st - q.st) / 60) * (st < 158 ? 0.6 : 1.15), // (as slow as the head: scenes.js)
s = Math.sin(o.a),
c = Math.cos(o.a),
X = o.x + dx * c - dy * s,
Y = o.y + dx * s + dy * c;
q.st = st;
// a little at the blow, then all of it when the dish leans over
q.n += k * (st < 106 ? 160 : st < 152 ? 16 + 80 * Math.abs(s) : 0);
while (q.n > 1) {
q.n--;
const v = rnd(80, 900);
q.L.push({
x: X + rnd(-90, 90) * c,
y: Y + rnd(-90, 90) * s,
vx: H.vx * 0.6 + s * v + rnd(-320, 320),
vy: H.vy * rnd(0.4, 0.8) - c * v,
z: rnd(7, 21) * (Math.random() < 0.2 ? 1.7 : 1),
a: 0
});
}
for (const w of q.L) {
if (w.a) {
w.a += k * 3.4;
continue;
}
w.vy += 4300 * k;
w.x += w.vx * k;
w.y += w.vy * k;
if (w.y > F0) {
w.y = F0 + rnd(0, 34);
w.a = 0.01;
}
}
q.L = q.L.filter(w => w.a < 1);
},
draw(g, q) {
// drops of clear water with an edge of ink, drawn out along their way; each opens a ring on the ground
g.save();
for (const w of q.L) {
g.save();
g.translate(w.x, w.y);
if (w.a) {
g.strokeStyle = `rgba(${wet_(0)},${1 - w.a})`;
g.lineWidth = 7 * (1 - w.a) + 1;
g.beginPath();
g.ellipse(0, 0, w.z * (0.6 + 4 * w.a), w.z * (0.1 + 0.6 * w.a), 0, 0, TAU);
g.stroke();
} else {
const z = w.z,
L = z * (1.5 + Math.hypot(w.vx, w.vy) / 900);
g.rotate(Math.atan2(w.vy, w.vx));
g.beginPath();
g.moveTo(-L, 0);
g.bezierCurveTo(-L * 0.4, -z * 0.35, -z * 0.5, -z, z * 0.15, -z * 0.92);
g.bezierCurveTo(z * 1.25, -z * 0.7, z * 1.25, z * 0.7, z * 0.15, z * 0.92);
g.bezierCurveTo(-z * 0.5, z, -L * 0.4, z * 0.35, -L, 0);
g.lineWidth = 7;
g.strokeStyle = "rgb(10,14,26)";
g.stroke();
g.fillStyle = "rgb(" + wet_(0) + ")";
g.fill();
g.fillStyle = "rgb(" + wet_(1) + ")";
g.beginPath();
g.ellipse(-z * 0.1, z * 0.32, z * 0.75, z * 0.3, 0.15, 0, TAU);
g.fill();
}
g.restore();
}
g.restore();
}
});
},
spill(p) {
if (!fuchiKit.pay(p)) return;
p.kitN.water--;
did(p, "spilt");
drops_(p.x - p.f * 260, F0 - 160, 16, 1100, { up: 700 });
SND.water(0.6);
},
puddle(p, x) {
const L = fuchiKit.pools(p);
if (L.length > 1) L[0].t = Math.max(L[0].t, L[0].life - 0.3);
stand_({
x: cl(x, -ARENA + 60, ARENA - 60),
own: p,
pool: 1,
wet: FALL_W,
r: 0,
life: 8,
step(q, d) {
q.r += ((q.wet > 0 ? 0.46 + (0.54 * q.wet) / FALL_W : 0) - q.r) * Math.min(1, d * 7);
},
draw: (g, q, u) => poolDraw(g, q.x, q.r * Math.min(1, u * 9), clk + q.seed, 1)
});
},
// the eddy under the other one's feet: it follows him, then no longer, and the hands come out of it
eddy(p) {
const o = other(p);
if (STAND.some(q => q.eddy && q.own === p)) return;
SND.water(0.7);
stand_({
x: cl(o.x, -ARENA, ARENA),
own: p,
eddy: 1,
life: 0.62,
step(q, d) {
if (q.t < 0.23) q.x += cl(o.x - q.x, -560 * d, 560 * d);
if (Math.random() < d * 40) drops_(q.x + rnd(-240, 240), F0 - 10, 1, 500, { up: 500, s: 0.7 });
},
draw: (g, q, u) => eddyDraw(g, q.x, 1.1 * cl(q.t / 0.13) * cl(u * 5), clk, cl(q.t * 12) * cl(u * 5))
});
},
step(p, o, d) {
const k = p.k,
m = p.mv,
K = p.body.pick || (p.body.pick = {});
if (k.w === undefined) k.w = FALL_W;
K.dish = k.w > 1 ? "glint" : k.w ? "dishLow" : "dishDry";
p.weak = k.w ? 1 : 0.85;
p.sunk = m && /^sp4/.test(m.key) && p.s > 9 && p.s < m.st + 4 ? F0 + 8 : 0;
// thrown to the ground
if (p.st === "down") {
if (!k.fell && p.hp > 0) fuchiKit.spill(p);
k.fell = 1;
} else if (p.st !== "juggle" && p.st !== "rise") k.fell = 0;
if ((p.st === "idle" || p.st === "run") && !k.w) {
// dry: heavy steps
const run = p.st === "run",
G = p.c.G;
p.x -= p.vx * d * 0.2;
p.walk -= (0.2 * (p.vx * p.f * d * (run ? 0.48 : 0.6))) / (2 * (run ? G.run : G.s) * p.c.size);
} else if (p.st === "dash" && p.stT < 9 && k.w) {
// two steps, terribly fast
const room = (o.x - p.x) * p.f - gapOf();
if (room > 0) p.x += p.f * Math.min(room, 2100 * d);
}
// his shell bounces once
if (p.st === "land" && k.shell) {
k.shell = 0;
p.y = -2;
p.vy = -1650;
p.vx = p.f * (p.touched ? -520 : 420);
quake(p, 0, 16);
startMove(p, p.c.mv.jB);
p.vy = -1650;
} else if (p.y === 0 || !m || !/^j[SB]$/.test(m.key)) k.shell = 0;
// where his wave dies, its water stays
if (k.wave && (k.wave.t >= k.wave.life - d * 2 || shots.indexOf(k.wave) < 0)) {
const x = k.wave.x;
crown_(x, 0.7);
if (k.wave.wet) fuchiKit.puddle(p, x);
k.wave = null;
}
// crouched in a puddle of his: the dish fills, a third at a time
const q = p.st === "crouch" && p.y === 0 && k.w < FALL_W ? fuchiKit.pools(p).find(q => Math.abs(q.x - p.x) < 300 && q.t > 0.25) : null;
if (q) {
k.sip = (k.sip || 0) + d;
if (p.b && Math.random() < d * 34) {
const x = q.x + rnd(-150, 150),
c = dishAt(p, rnd(-60, 60));
P_("dot", x, F0 - 10, 0.34, rnd(9, 20), 8, { x0: x, y0: F0 - 10, to: c, add: 0, rgb: wet_(0) });
}
if (k.sip > 0.36) {
k.sip = 0;
k.w++;
q.wet--;
did(p, "drink");
SND.drip(1);
if (p.b) {
const c = dishAt(p);
drops_(c[0], c[1], 9, 520, { up: 420, s: 0.6 });
ring(c[0], c[1], 210, p.c.glow, 0.3, 0.3);
}
if (k.w === FALL_W) say4(p, "Dish full", "good");
}
} else k.sip = 0;
// it slops over when he moves, it drips when he does not
if (k.w && p.b && p.y === 0 && Math.random() < d * k.w * (Math.abs(p.vx) > 200 || p.st === "dash" ? 4 : p.st === "hit" ? 9 : 0.5)) {
const side = Math.random() < 0.5 ? -1 : 1,
c = dishAt(p, side * 96);
drops_(c[0], c[1] + 16, 1, 160, { up: 60, s: 0.62 });
}
// his entrance: the gourd emptied on his skull
if (p.st === "intro" && p.po === "intro" && p.b && p.s > 17 && p.s < 40 && Math.random() < d * 90) {
const c = dishAt(p, rnd(-30, 30));
drops_(c[0], c[1] - rnd(20, 230), 1, 60, { s: 0.8, g: 2600 });
if (Math.random() < 0.16) SND.drip(0.6);
}
},
hurt(p) {
p.sunk = p.dip = 0;
},
// full, the water stands above the rim
draw(p, o, g, t) {
if (!p.b || !p.on || fuchiKit.left(p) < FALL_W || p.sunk || /^(front|shell|kick)$/.test(p.q.o) || p.st === "down") return;
const M = p.b.HAT,
a = cl((p.vs - p.vx) / 900, -1, 1) * 13 + 4 * Math.sin(t * 5.1),
P = (x, y) => at2(p, p.b, ap(M, x, y)),
A = P(352, 372),
B = P(548, 372),
c1 = P(400, 344 - a),
c2 = P(500, 344 + a);
g.save();
g.beginPath();
g.moveTo(A[0], A[1]);
g.bezierCurveTo(c1[0], c1[1], c2[0], c2[1], B[0], B[1]);
g.closePath();
g.fillStyle = `rgba(${wet_(1)},.92)`;
g.fill();
g.lineWidth = 6;
g.strokeStyle = `rgb(${wet_(0)})`;
g.beginPath();
g.moveTo(A[0], A[1]);
g.bezierCurveTo(c1[0], c1[1], c2[0], c2[1], B[0], B[1]);
g.stroke();
g.restore();
},
// the computer goes and drinks when it has the time; from three steps away, it takes him by the feet
play(p, o, a, c, d) {
const far = Math.abs(o.x - p.x);
if (level && free(p) && !c.cmd && !(a.hold > 0) && !(a.rest > 0) && far > 800 && far < 1700 && !o.y && !down_(o))
if (Math.random() < d * 0.65) c.cmd = { id: "sp4", s: pick([0, 1, 1]) };
if (fuchiKit.left(p) > 1 || !free(p) || a.hold > 0 || (o.mv && !down_(o))) return;
const q = fuchiKit.pools(p).sort((x, y) => Math.abs(x.x - p.x) - Math.abs(y.x - p.x))[0];
if (!q || (far < 820 && !down_(o))) return;
const g = q.x - p.x;
if (Math.abs(g) < 170) {
c.cmd = null;
c.dir = 0;
c.down = true;
} else if (Math.abs(g) < 1300 && level) {
c.cmd = null;
c.down = false;
c.dir = Math.sign(g);
}
},
// the eddy at one's feet: jump
against(p, o, a, c) {
const q = STAND.find(q => q.eddy && q.own === p);
if (!q) return;
if (q.ai === undefined) q.ai = Math.random() < [0.12, 0.5, 0.75][level] ? rnd(0.1, 0.2) : 9;
if (q.t > q.ai && free(o)) {
q.ai = 9;
c.cmd = { id: "jump", s: 0, dir: Math.random() < 0.5 ? -o.f : 0 };
}
}
};
// ── the bottom of the pool, for his super: the water, its shafts of light, the moon that trembles above, weeds, silt ──
const deepT = {};
const deepPics = () => {
const key = wet_(3);
if (deepT[key]) return deepT[key];
const [lite, body, deep, line] = CH.fuchi.wet,
r = R(41),
pic = (w, h, f) => {
const c = mk(w, h),
g = c.getContext("2d");
g.lineCap = g.lineJoin = "round";
f(g);
return tex(c);
},
water = pic(256, 512, g => {
const q = g.createLinearGradient(0, 0, 0, 512);
q.addColorStop(0, `rgb(${body})`);
q.addColorStop(0.22, `rgb(${deep})`);
q.addColorStop(0.7, `rgb(${line})`);
q.addColorStop(1, `rgb(${line})`);
g.fillStyle = `rgb(${line})`;
g.fillRect(0, 0, 256, 512);
g.fillStyle = q;
g.fillRect(0, 0, 256, 512);
g.fillStyle = "rgba(4,8,20,.34)";
g.fillRect(0, 0, 256, 512);
}),
rays = pic(1024, 1024, g => {
for (let i = 0; i < 15; i++) {
const a = -0.62 + (i / 14) * 1.24 + (r() - 0.5) * 0.06,
w = 0.008 + r() * 0.04,
L = 700 + r() * 320,
q = g.createLinearGradient(512, 0, 512 + Math.sin(a) * L, Math.cos(a) * L);
q.addColorStop(0, `rgba(${lite},${0.16 + r() * 0.22})`);
q.addColorStop(1, `rgba(${body},0)`);
g.fillStyle = q;
g.beginPath();
g.moveTo(512 + Math.sin(a - w) * 60, 40);
g.lineTo(512 + Math.sin(a + w) * 60, 40);
g.lineTo(512 + Math.sin(a + w * 1.6) * L, Math.cos(a) * L);
g.lineTo(512 + Math.sin(a - w * 1.6) * L, Math.cos(a) * L);
g.fill();
}
}),
moon = pic(512, 512, g => {
const q = g.createRadialGradient(256, 256, 90, 256, 256, 254);
q.addColorStop(0, `rgba(${lite},.55)`);
q.addColorStop(1, `rgba(${body},0)`);
g.fillStyle = q;
g.fillRect(0, 0, 512, 512);
// cut in slices that the surface has slid over one another
for (let y = -128; y < 128; y += 8) {
const w = Math.sqrt(Math.max(0, 128 * 128 - y * y)),
k = Math.abs(y) / 128,
x = Math.sin(y * 0.21) * 16 * (0.3 + k) + (r() - 0.5) * 10;
g.fillStyle = r() < 0.16 ? `rgba(${body},.9)` : `rgb(${lite})`;
g.beginPath();
g.ellipse(256 + x, 256 + y + 4, w + 6, 5.4, 0, 0, TAU);
g.fill();
}
}),
weeds = pic(1024, 512, g => {
for (let i = 0; i < 34; i++) {
const x = r() * 1024,
h = 120 + r() * 360,
b = (r() - 0.5) * 130,
z = 7 + r() * 15;
g.fillStyle = i % 3 ? `rgba(${line},.96)` : `rgba(${deep},.75)`;
g.beginPath();
g.moveTo(x - z, 512);
g.bezierCurveTo(x - z + b, 512 - h * 0.4, x - b, 512 - h * 0.7, x + b, 512 - h);
g.bezierCurveTo(x + z - b, 512 - h * 0.7, x + z + b, 512 - h * 0.4, x + z, 512);
g.fill();
}
}),
bed = pic(1024, 256, g => {
g.fillStyle = `rgb(${line})`;
g.beginPath();
g.moveTo(0, 256);
for (let x = 0; x <= 1024; x += 16) g.lineTo(x, 34 + 9 * Math.sin((x / 1024) * TAU * 2) + 5 * Math.sin((x / 1024) * TAU * 7));
g.lineTo(1024, 256);
g.fill();
g.strokeStyle = `rgba(${body},.55)`;
g.lineWidth = 5;
g.beginPath();
for (let x = 0; x <= 1024; x += 16) g.lineTo(x, 36 + 9 * Math.sin((x / 1024) * TAU * 2) + 5 * Math.sin((x / 1024) * TAU * 7));
g.stroke();
for (let i = 0; i < 26; i++) {
const x = 40 + r() * 940,
y = 60 + r() * 120,
w = 20 + r() * 60;
g.strokeStyle = `rgba(${i % 2 ? deep : body},.4)`;
g.lineWidth = 3;
g.beginPath();
g.moveTo(x - w, y);
g.quadraticCurveTo(x, y - 9, x + w, y);
g.stroke();
}
g.fillStyle = "rgba(2,5,14,.5)";
const q = g.createLinearGradient(0, 40, 0, 256);
q.addColorStop(0, "rgba(2,5,14,0)");
q.addColorStop(1, "rgba(2,5,14,.8)");
g.fillStyle = q;
g.fillRect(0, 60, 1024, 196);
});
return (deepT[key] = { water, rays, moon, weeds, bed });
};
const deepStage = (W, H, gy, t, al, par) => {
const T = deepPics(),
o = { al, far: 0.001 },
up = (scene_ && scene_.up) || 0, // how near the surface they are
m = Math.min(W, H) * (0.4 + 0.75 * up),
mx = W / 2 + par * 0.05,
my = H * (0.13 + 0.1 * up) + 6 * Math.sin(t * 0.9);
draw(T.water, [W / 256, 0, 0, 0, (H * (1.05 + 0.6 * up)) / 512, 0], 256, 512, 0, o);
const z = (Math.max(W, H) * 1.5) / 1024;
for (const [k, a] of [
[0.05 * Math.sin(t * 0.5), 1],
[-0.07 * Math.sin(t * 0.37 + 1), 0.6]
])
draw(T.rays, mul(tr(mx, my), [z, k * z, -512 * z, 0, z, -40 * z]), 1024, 1024, 0, {
al: al * a * (0.8 + 0.2 * Math.sin(t * 1.3)),
far: 0.001
});
for (const [dx, k, a] of [
[0, 1, 1],
[Math.sin(t * 2.3) * 0.04, 1.06, 0.45]
]) {
const s = (m / 512) * k;
draw(
T.moon,
mul(tr(mx + dx * m, my), [
s,
0.07 * s * Math.sin(t * 3.1 + k * 4),
-256 * s,
0.02 * s * Math.sin(t * 2.2),
s * (0.62 + 0.03 * Math.sin(t * 2.7)),
-160 * s
]),
512,
512,
0,
{ al: al * a, far: 0.001 }
);
}
const s = Math.max(W / 900, H / 620);
for (const [k, dy, x0, h, a] of [
[0.35, -6, 0.2, 0.8, 0.55],
[0.62, 10, 0.62, 1.05, 0.95]
])
for (let i = -2; i < 3; i++) {
const w = 1024 * s,
x = W / 2 + par * k + (i + x0) * w - w / 2,
sw = 0.05 * Math.sin(t * 0.8 + i + k * 9);
if (x < W && x + w > 0)
draw(T.weeds, [s, sw * s, x - 512 * sw * s, 0, s * h, gy + dy * s - 512 * s * h], 1024, 512, 0, { al: al * a, far: 0.001 });
}
const w = 1024 * s;
for (let i = -3; i < 4; i++) {
const x = W / 2 + par + i * w;
if (x < W && x + w > 0) draw(T.bed, [s * 1.002, 0, x, 0, Math.max(s, (H - gy + 60) / 200), gy - 44 * s], 1024, 256, 0, o);
}
};
// silt: it rises slowly from the bottom, and hangs
const MUD_ = [
[0.2, 0.2, 0.12],
[0.26, 0.29, 0.17]
];
const silt_ = (x, k = 1) => {
// a low cloud without edges, that runs along the bottom behind them both and thins away
for (let i = 0; i < 26 * k; i++) {
const z = rnd(90, 190) * Math.sqrt(k);
P_("glow", x + rnd(-170, 170), F0 - rnd(0, 90), rnd(0.8, 1.9), z * 0.6, z * 1.5, {
add: 0,
vx: (i % 2 ? 1 : -1) * rnd(200, 2600) * Math.sqrt(k),
vy: -rnd(10, 190),
drag: 3,
asp: rnd(1.5, 2.4),
rgb: MUD_[i % 3 ? 0 : 1],
al: 0.34,
in: 0.06,
back: 1
});
}
bubbles_(x, F0 - 120, (26 * k) | 0, 420, 1);
P_("shock", x, F0, 0.7, 120, 1300 * k, { flat: 0.2, rgb: wet_(1), al: 0.8 });
};
const bubbles_ = (x, y, n, w = 200, fast = 0) => {
for (let i = 0; i < n; i++)
P_("ring", x + rnd(-w, w), y + rnd(-w, w) * 0.6, rnd(0.8, 2), rnd(8, 26), rnd(14, 40), {
vx: rnd(-90, 90),
vy: -rnd(260, 900) * (1 + fast * 0.7),
drag: 0.4,
rgb: wet_(i % 3 ? 0 : 1),
al: 0.85,
fade: 4,
asp: 1
});
};
// ── his staged moves ──
const fuchiScenes = {
// the throw of the ring: held by the belt, turned over the hip, down on the other side
throw: {
len: 76,
steps: o => [
[
0,
(p, v) => {
act(p, "belt", 2);
act(v, "held", 2);
v.f = -p.f;
look_("mid", 700, 1800, 9);
SND.fist(0.6);
}
],
[
1,
(p, v) => {
p.x = v.x - p.f * 420;
}
],
[
13,
p => {
act(p, "whirl", 3);
SND.swish(1.2);
}
],
[16, (p, v) => act(v, "fly", 3)],
[
28,
(p, v, k) => {
v.y = 0;
act(v, "fall", 1);
v.s = 3;
k(o.dmg);
quake(p, -560, 24);
crown_(v.x, 1);
hs = 9;
}
],
[58, () => {}]
],
each(p, v, t) {
if (t > 1 && t <= 13) v.x = p.x + p.f * (420 - 30 * sm01(4, 12, t));
else if (t > 13 && t <= 28) {
const u = (t - 13) / 15,
e = u * u * (3 - 2 * u);
v.x = p.x + p.f * (390 * Math.cos(e * Math.PI) - 170 * e);
v.y = -Math.sin(Math.min(1, u * 1.06) * Math.PI) * 470;
}
}
},
// Uzu: seized from below, held over his head, thrown down in front of him
uzu: {
len: 82,
steps: o => [
[
0,
(p, v) => {
p.sunk = 0;
act(p, "heave", 3);
act(v, "held", 2);
v.f = -p.f;
pillar_({ x: p.x + p.f * 60, h: 560, w: 420, life: 0.45 });
look_("mid", 940, 2300, 10);
SND.fist();
SND.water(1.4);
}
],
[
22,
p => {
act(p, "dump", 2);
SND.swish(1.5);
}
],
[24, (p, v) => act(v, "fly", 3)],
[
29,
(p, v, k) => {
v.y = 0;
act(v, "fall", 1);
v.s = 3;
k(o.dmg);
quake(p, (v.x - p.x) * p.f, 34);
crown_(v.x, 1.7);
wham_(p, v.x, 0.8, { hs: 11, n: 4 });
}
],
[60, () => {}]
],
each(p, v, t, f) {
if (t <= 22) {
const u = sm01(1, 13, t);
v.x = glide_(v.x, p.x + p.f * 190, 0.2, f);
v.y = -720 * u;
} else if (t < 29) {
const u = (t - 22) / 7;
v.x = p.x + p.f * (190 + 560 * Math.sin((u * Math.PI) / 2));
v.y = -720 * (1 - u * u);
}
}
},
// Uzu, stronger: the eddy opens under both of them and takes the other one round and round, down; then the pool gives them back
maelstrom: {
len: 164,
beats: [124],
k: 2,
steps: o =>
steps_(
[
0,
(p, v) => {
v.f = -p.f;
scene_.x = cl(v.x, -ARENA + 700, ARENA - 700);
p.sunk = F0 + 8;
act(p, "well", 5);
act(v, "held", 2);
stage_("pool");
look_({ x: scene_.x }, 560, 2300, 9);
SND.water(1.5);
stand_({
x: scene_.x,
life: 6,
step(q) {
if (!scene_ || scene_.t > 89) q.t = q.life;
},
draw(g, q) {
const t = scene_ ? scene_.t : 89,
u = cl((89 - t) / 9);
eddyDraw(g, q.x, (1 + 2.3 * sm01(0, 28, t)) * (0.3 + 0.7 * u), clk * 0.9, cl(t / 7) * u);
}
});
}
],
...[14, 30, 44, 56].map((t, i) => [
t,
(p, v, k) => {
k(o.dmg * 0.08);
act(v, i % 2 ? "fly" : "recoil", 5);
drops_(v.x, F0 - 120, 14, 1500, { up: 900 });
SND.water(0.8);
shk = Math.max(shk, 7);
}
]),
[
68,
(p, v, k) => {
k(o.dmg * 0.12);
crown_(scene_.x, 2.2);
v.on = false;
v.sunk = v.dip = 0;
p.dip = 2600;
act(p, "lurk", 1);
SND.boom(0.4);
look_({ x: scene_.x }, 420, 1500, 9);
}
],
[
82,
(p, v) => {
p.sunk = p.dip = 0;
v.on = true;
p.x = scene_.x - p.f * 420;
v.x = scene_.x + p.f * 330;
act(v, "fly", 1);
act(p, "up", 1);
pillar_({ x: scene_.x, h: 2500, w: 700, to: 122 });
crown_(scene_.x, 2.6);
shk = Math.max(shk, 34);
jolt_(scene_.x, F0 - 200, 0.85);
P_("shock", scene_.x, F0, 0.5, 160, 1400, { flat: 0.17, rgb: p.c.glow, e: 0.4, back: 1 });
SND.drum(1);
SND.water(2);
SND.boom(1);
look_("mid", () => -v.y + 500, 2700, 14);
}
],
[
102,
p => {
act(p, "dump", 5);
p.s = 1;
slow_(0.25, 0.4);
}
],
[
124,
(p, v, k) => {
v.y = 0;
act(v, "fall", 1);
v.s = 3;
k(o.dmg * 0.7);
kanji("渦", "rgb(" + p.c.glow + ")", 800);
wham_(p, v.x, 1.3, { hs: 18, n: 7 });
fxGround(v.x, 1.1, p.c.glow);
look_("mid", 760, 2300, 14);
}
],
[130, p => act(p, "heavy", 5)],
[148, () => stage_("pool", "", 0)]
),
each(p, v, t, f) {
const c = scene_.x;
if (t < 68) {
const u = t / 68,
a = (scene_.a0 = scene_.a0 === undefined ? (v.x > c ? 0 : Math.PI) : scene_.a0) + 14.5 * u * u + 2.4 * u,
R_ = 720 * sm01(0, 0.3, u) * (1 - 0.93 * sm01(0.62, 1, u));
p.x = glide_(p.x, c, 0.2, f);
v.x = glide_(v.x, c + Math.cos(a) * R_, 0.4, f);
v.y = -(90 + 90 * Math.sin(a)) * sm01(0, 0.2, u) * (1 - u * 0.8);
// the hands that wait in the middle of it, then take him under
const w = sm01(56, 68, t);
if (t > 56) v.sunk = F0 + 8;
v.dip = 900 * w * w;
p.dip = 60 * Math.sin(t * 0.31) + 700 * w * w;
} else if (t < 82) {
// nothing is left on the water but his dish and his eyes
const u = sm01(67, 71, t) * (1 - sm01(80, 83, t));
p.x = c;
if (p.b) p.dip = F0 - 440 * u - dishAt(p)[1] + 8 * Math.sin(t * 0.5);
} else if (t < 124) {
const u = sm01(82, 100, t),
w = cl((t - 106) / 18);
v.y = -(260 + 1750 * u) * (1 - w * w);
p.y = -(120 + 2150 * u) * (1 - w * w) - 120 * w;
v.x = glide_(v.x, c + p.f * 240, 0.06, f);
p.x = glide_(p.x, v.x - p.f * lerp(640, 430, u), 0.1, f);
} else p.y = Math.min(0, p.y + 26 * f);
}
},
// Nami, stronger: the wave takes the other one up on its shoulder, and Fuchi comes down with it
nami: {
len: 156,
beats: [98],
k: 1.6,
steps: o =>
steps_(
[
0,
(p, v, k) => {
k(o.dmg * 0.2);
stage_("pool");
v.f = -p.f;
act(v, "recoil", 2);
const f = p.f;
scene_.x = cl(v.x, -ARENA + 300, ARENA - 300);
scene_.wx = v.x - f * 420;
look_("mid", 900, 2500, 9);
SND.water(1.6);
SND.boom(0.5);
stand_({
x: 0,
life: 98 / 60 + 0.08,
draw(g, q) {
if (!scene_ || scene_.name !== "nami") return;
const z = 0.9 + 1.7 * sm01(0, 46, scene_.t),
al = cl((100 - scene_.t) / 5);
waveDraw(g, scene_.wx - f * 640, z * 0.7, clk + 2, f, al);
waveDraw(g, scene_.wx, z, clk, f, al);
waveDraw(g, scene_.wx + f * 520, z * 0.42, clk + 1, f, al);
}
});
}
],
[12, (p, v) => act(v, "fly", 4)],
[34, p => (act(p, "leap", 3), (p.gT = 0.4), SND.swish(1.2), look_("mid", 1230, 3200, 5))],
[
74,
p => {
act(p, "fH", 6);
jumpTo(p, 12);
slow_(0.3, 0.4);
}
],
[90, p => jumpTo(p, 21)],
[
98,
(p, v, k) => {
jumpTo(p, 26.4);
p.y = v.y = 0;
act(v, "fall", 1);
v.s = 3;
k(o.dmg * 0.8);
kanji("波", "rgb(" + p.c.glow + ")", 800);
wham_(p, v.x, 1.3, { hs: 18, n: 7 });
for (let i = -2; i < 3; i++) crown_(v.x + i * 330, 1.5);
drops_(v.x, F0 - 900, 60, 2600, { up: 600, w: 700, s: 1.5 });
SND.water(2);
look_("mid", 760, 2300, 14);
}
],
[130, () => stage_("pool", "", 0)]
),
each(p, v, t, f) {
if (t < 98) {
scene_.wx += p.f * 9.5 * f * (1 - 0.6 * sm01(50, 98, t));
scene_.wx = cl(scene_.wx, -ARENA, ARENA);
const u = sm01(6, 46, t),
w = cl((t - 80) / 18);
v.x = glide_(v.x, scene_.wx + p.f * 330 * (1 - 0.4 * u), 0.2, f);
v.y = -(1050 * u + 40 * Math.sin(t * 0.2) * u) * (1 - w * w);
if (t > 34) {
const a = sm01(34, 70, t);
p.x = glide_(p.x, v.x - p.f * lerp(700, 980, w), 0.14, f);
p.y = -1420 * a * (1 - w * w);
}
}
}
},
// Taki, stronger: the fall carries both of them up; he closes his shell over the other one, and comes down on him
taki: {
len: 178,
beats: [112],
k: 1.8,
steps: o =>
steps_(
[
0,
(p, v, k) => {
k(o.dmg * 0.2);
stage_("pool");
v.f = -p.f;
scene_.x = v.x;
act(v, "fly", 2);
act(p, "up", 3);
pillar_({ x: v.x, h: 3300, w: 700, to: 84 });
crown_(v.x, 2.4);
SND.water(2);
SND.boom(0.8);
shk = 20;
look_(v, () => -v.y + 520, 2500, 9);
}
],
[
48,
(p, v) => {
look_("mid", () => -v.y + 1130, 2500, 7, 0.04 * p.f);
slow_(0.35, 0.45);
SND.wind();
}
],
[
58,
p => {
act(p, "shut", 2);
SND.drum(0.7);
ring(p.x, F0 + p.y - 560, 620, p.c.glow, 0.3);
}
],
[72, () => look_("mid", 1230, 3500, 8)],
[
90,
(p, v, k) => {
v.y = 0;
act(v, "fall", 1);
v.s = 3;
k(o.dmg * 0.15);
quake(p, (v.x - p.x) * p.f, 16);
}
],
[
112,
(p, v, k) => {
k(o.dmg * 0.65);
act(v, "fall", 1);
v.s = 2;
kanji("滝", "rgb(" + p.c.glow + ")", 800);
wham_(p, v.x, 1.4, { hs: 20, n: 8 });
fxGround(v.x, 1.3, p.c.glow);
for (let i = -1; i < 2; i++) crown_(v.x + i * 420, 2);
SND.water(1.6);
look_("mid", 780, 2400, 14);
}
],
[130, p => act(p, "leapB", 3)],
[146, p => (act(p, "heavy", 2), quake(p, 0, 9))],
[150, () => stage_("pool", "", 0)]
),
each(p, v, t, f) {
const c = scene_.x;
if (t < 112) {
const u = sm01(0, 46, t),
w = cl((t - 70) / 20),
z = cl((t - 88) / 24);
v.y = t < 90 ? -(80 + 2150 * u) * (1 - w * w) : 0;
p.y = -2480 * sm01(4, 54, t) * (1 - z * z * z) - 40 * sm01(4, 54, t);
p.x = glide_(p.x, c + (t > 50 ? 0 : -p.f * 380), 0.14, f);
v.x = glide_(v.x, c, 0.1, f);
} else if (t < 146) {
const u = (t - 112) / 34;
p.y = -40 * (1 - u) - 780 * Math.sin(u * Math.PI);
p.x = c - p.f * 760 * u;
} else p.y = 0;
}
},
// Harite, stronger: palms without end, a silence, then both hands
harite: {
len: 150,
beats: [92],
k: 1.5,
steps(o) {
const T = [8, 15, 22, 28, 34, 40, 45, 50, 55, 60];
return steps_(
[
0,
(p, v) => {
stage_("speed", p.c.glow);
v.f = -p.f;
act(v, "hitH", 2);
look_("mid", 800, 1650, 10, 0.03 * p.f);
}
],
...T.map((t, i) =>
cut_(t, i % 2 ? "pN" : "pF", { dmg: o.dmg * 0.065, lead: 4, hs: 2, shk: 6, d: i % 2 ? 850 : 960, ghost: i % 3 ? 0 : 1, bl: 1 })
),
[
70,
(p, v) => {
stage_("void");
act(p, "M", 5);
act(v, "stun", 5);
p.x = v.x - p.f * 700;
look_(p, 760, 1500, 7, -0.04 * p.f);
SND.wind();
if (p.b) SND.drip(1.4);
}
],
[
84,
() => {
look_("mid", 780, 1750, 12);
slow_(0.12, 0.4);
}
],
[
92,
(p, v, k) => {
jumpTo(p, p.c.mv.M.st + 1);
k(o.dmg * 0.6);
stage_("burst", p.c.glow);
kanji("掌", "rgb(" + p.c.glow + ")", 800);
crash_(p, v.x - p.f * 80, F0 - 820, 1.2, { hs: 20, n: 8 });
drops_(v.x, F0 - 820, 40, 3000, { an: p.f > 0 ? 0 : Math.PI, sp: 0.7, up: 300, s: 1.3 });
act(v, "fly", 1);
v.y = -4;
v.vy = -1250;
v.vx = p.f * 2300;
look_("mid", 860, 2500, 12);
}
],
[116, () => stage_("burst", scene_.p.c.glow, 0)]
);
},
each(p, v, t, f) {
if (t < 64) v.x = cl(v.x + p.f * 7 * f, -ARENA, ARENA);
if (t > 70 && t < 91 && p.shown) p.s = Math.min(p.s, p.c.mv.M.st - 4 + 0.03 * (t - 70));
}
},
// Fuchi no Soko, the bottom of the pool. He bows, politely; what was in his dish covers the ground, and both of them go down
super: {
len: 358,
beats: [152, 202, 308],
k: 2,
steps: () => {
// one throw on the bottom, at image t: dir, where he is thrown from (1: in front); to: how high he was held
const fling = (t, dir, k_, big) => [
[
t - 24,
(p, v) => {
act(p, "belt", 5);
act(v, "held", 5);
v.f = -p.f;
SND.fist(0.5);
}
],
[
t - 13,
p => {
act(p, dir > 0 ? "dump" : "whirl", 4);
SND.swish(0.9);
}
],
[t - 9, (p, v) => act(v, "fly", 4)],
[
t,
(p, v, k) => {
v.y = 0;
act(v, "fall", 2);
v.s = 3;
k(k_);
silt_(v.x, big ? 1.5 : 1);
shk = Math.max(shk, big ? 30 : 18);
hs = big ? 14 : 8;
SND.boom(big ? 1 : 0.7);
SND.drum(1);
jolt_(v.x, F0 - 200, big ? 1 : 0.6);
wave_(v.x, F0 - 200, big ? 1 : 0.6, 0.8);
if (big) impact(5, p.c.glow);
}
]
];
return steps_(
[
0,
(p, v) => {
v.f = -p.f;
v.ts = 9;
v.tk = 0.3;
act(v, "hitH", 3);
act(p, "bow", 5);
p.x = v.x - p.f * 760;
look_(p, 620, 1350, 9, 0.02 * p.f);
SND.bell();
}
],
[
18,
p => {
p.body.pick.dish = "dishLow";
SND.water(1);
}
],
[
44,
(p, v) => {
p.body.pick.dish = "dishDry";
look_("mid", 560, 2300, 6);
SND.water(1.4);
act(v, "stun", 8);
}
],
[62, () => (SND.boom(0.6), look_("mid", 160, 2300, 3.4))],
[
94,
(p, v) => {
stage_("deep");
scene_.under = 1;
scene_.x = (p.x + v.x) / 2;
act(p, "swim", 1);
act(v, "fly", 1);
v.tk = 0.4;
bubbles_(scene_.x, F0 - 600, 60, 800, 1);
look_("mid", 940, 2500, 14);
SND.slowIn();
}
],
// over one side, then over the other
...fling(152, 1, 34),
...fling(202, -1, 50, 1),
// he takes him once more. The water draws itself in
[
224,
(p, v) => {
act(p, "belt", 8);
act(v, "held", 8);
v.f = -p.f;
look_("mid", 620, 1500, 5);
SND.gong();
}
],
[
246,
(p, v) => {
act(p, "heave", 3);
v.ts = 0;
fxCharge((p.x + v.x) / 2, F0 - 500, 50, p.c.glow, 0.4);
look_("mid", () => -v.y + 520, 2500, 16);
SND.boom(1);
SND.water(2);
shk = 26;
silt_(v.x, 1.6);
}
],
// the whole pool goes up with them
[
272,
(p, v) => {
stage_("deep", "", 0);
bgA = 0;
scene_.under = 0;
scene_.up = 0;
washIt(wet_(0), 0.9);
pillar_({ x: (p.x + v.x) / 2, h: 2700, w: 760, to: 304 });
for (let i = -2; i < 3; i++) crown_(v.x + i * 420, 2.4);
drops_(v.x, F0 - 1600, 70, 3200, { up: 900, w: 700, s: 1.6 });
SND.water(2.4);
look_("mid", () => -v.y * 0.62 + 640, 3900, 14);
shk = 30;
}
],
[286, p => (act(p, "dump", 4), (p.s = 1), slow_(0.22, 0.45))],
[
308,
(p, v, k) => {
v.y = 0;
act(v, "fall", 1);
v.s = 3;
k(112);
kanji("淵", "rgb(" + p.c.glow + ")", 1000);
wham_(p, v.x, 1.7, { hs: 26, n: 11 });
fxGround(v.x, 1.5, p.c.glow);
for (let i = -3; i < 4; i++) crown_(v.x + i * 330, 2);
SND.gong();
p.k.w = FALL_W;
p.body.pick.dish = "glint";
scene_.rain = 1;
look_("mid", 800, 2600, 14);
}
],
[316, p => act(p, "heavy", 6)]
);
},
// what stands before them: the black water that rises
over(g, p, v, t) {
if (t < 22 || t > 104) return;
const w = 5200 * sm01(20, 58, t),
x = scene_.x === undefined ? lerp(p.x + p.f * 300, (p.x + v.x) / 2, sm01(30, 60, t)) : scene_.x,
up = sm01(58, 92, t),
lvl = F0 + 40 - 2900 * up * up,
out = cl((104 - t) / 9);
g.save();
g.globalAlpha = out;
// its skin, that runs outwards on the ground
const h = 46 + 90 * sm01(20, 60, t);
// (they are still seen through it when it has covered them)
g.fillStyle = `rgba(${wet_(3)},${0.97 - 0.4 * up})`;
g.beginPath();
g.ellipse(x, lvl + h * 0.55, w / 2, h, 0, 0, TAU);
g.fill();
if (up > 0) g.fillRect(x - w / 2, lvl + h * 0.55, w, 4200);
for (let i = 0; i < 4; i++) {
const u = (t / 44 + i / 4) % 1;
g.strokeStyle = `rgba(${wet_(i % 2 ? 1 : 0)},${0.7 * (1 - u)})`;
g.lineWidth = 9;
g.beginPath();
g.ellipse(x, lvl + h * 0.5, (w / 2) * u * 0.8, h * u * 0.8, 0, 0, TAU);
g.stroke();
}
// the moon is in it
g.fillStyle = `rgba(${wet_(0)},${0.55 * sm01(34, 56, t)})`;
for (let i = 0; i < 7; i++) {
const c = i / 3 - 1;
g.beginPath();
g.ellipse(
x + 130 + 22 * Math.sin(t * 0.3 + i * 1.7),
lvl + h * (0.5 + 0.3 * c),
210 * Math.sqrt(1.05 - c * c),
h * 0.035,
0,
0,
TAU
);
g.fill();
}
g.restore();
},
each(p, v, t, f) {
const c = scene_.x;
// it runs out of his bowed skull
if (t > 14 && t < 58 && p.b && Math.random() < 0.9 * f) {
const e = dishAt(p, -88);
drops_(e[0], e[1], 3, 160, { up: -120, s: 0.9, w: 26 });
if (t > 24 && Math.random() < 0.3) crown_(p.x + p.f * rnd(320, 460), 0.4);
}
if (t > 62 && t < 94) v.x = glide_(v.x, p.x + p.f * 620, 0.04, f);
if (scene_.under) {
if (Math.random() < 0.5 * f) bubbles_(c + rnd(-1500, 1500), F0 - rnd(0, 900), 1, 60);
if (Math.random() < 0.2 * f && v.b) bubbles_(v.x, F0 + v.y - 1050, 1, 60);
}
const hold = (a, b, x, y) => {
if (t < a || t >= b) return false;
p.x = glide_(p.x, v.x - p.f * 400, 0.1, f);
v.y = glide_(v.y, y, 0.08, f);
v.x = glide_(v.x, x, 0.05, f);
return true;
};
if (t >= 94 && t < 128) {
// slowly down, face to face
const u = sm01(94, 128, t);
v.y = -1050 * (1 - u);
p.y = -900 * (1 - sm01(94, 122, t));
v.x = glide_(v.x, c + p.f * 300, 0.05, f);
p.x = glide_(p.x, v.x - p.f * 420, 0.05, f);
} else if (hold(128, 139, c + p.f * 260, -120) || hold(178, 189, v.x, -140)) {
if (t > 128 && t < 129) look_("mid", 700, 2000, 5);
} else if (t >= 139 && t < 152) {
const u = (t - 139) / 13;
v.x = p.x + p.f * (400 + 330 * Math.sin((u * Math.PI) / 2));
v.y = -120 * (1 - u) - 560 * Math.sin(Math.pow(u, 0.8) * Math.PI);
} else if (t >= 189 && t < 202) {
const e = sm01(189, 202, t);
v.x = p.x + p.f * (400 * Math.cos(e * Math.PI) - 170 * e);
v.y = -Math.sin(e * Math.PI) * 860;
} else if (t >= 224 && t < 246) {
v.x = glide_(v.x, c, 0.05, f);
p.x = glide_(p.x, v.x - p.f * 330, 0.1, f);
v.y = glide_(v.y, -60, 0.1, f);
} else if (t >= 246 && t < 272) {
const u = (t - 246) / 26;
scene_.up = u * u;
v.y = -720 * sm01(0, 0.3, u) - 1500 * u * u;
p.y = -1500 * u * u;
v.x = glide_(v.x, p.x + p.f * 190, 0.2, f);
if (Math.random() < 1.6 * f) bubbles_(v.x + rnd(-900, 900), F0 + v.y + rnd(-900, 500), 2, 60, 1);
for (let i = 0; i < 2; i++)
P_("streak", v.x + rnd(-1500, 1500), F0 + v.y - rnd(600, 2000), rnd(0.2, 0.4), rnd(20, 50), 6, {
vy: rnd(3000, 5200),
run: 0.05,
rgb: wet_(i)
});
} else if (t >= 272 && t < 308) {
const u = sm01(272, 284, t),
w = cl((t - 292) / 16);
v.y = -(2220 + 320 * u) * (1 - w * w);
p.y = -(1500 + 420 * u) * (1 - w * w);
v.x = glide_(v.x, p.x + p.f * lerp(560, 620, w), 0.08, f);
} else if (t >= 308) p.y = 0;
if (scene_.rain && t < 352)
for (let i = 0; i < 3; i++)
P_("streak", v.x + rnd(-2200, 2200), F0 - rnd(1700, 2700), rnd(0.35, 0.6), rnd(12, 26), 10, {
vy: rnd(3400, 4600),
vx: -200,
run: 0.03,
asp: 0.4,
add: 0,
rgb: wet_(i % 2),
al: 0.8 * cl((352 - t) / 30)
});
}
}
};
// in his shell: the dome alone, lying on the ground at y -340
const SHELL_ = { o: "shell", Lk: 1, Rk: 1, y: -340, x: 0, l: 0, p: 0, n: 0, tw: 0, rot: 0 };
// palms one after the other, far hand first: n of them from image st, one every `gap`; a foot is stamped with each
const harite_ = (st, n, gap, S) => {
const L = [];
for (let i = 0; i < n; i++) {
const far = i % 2 === 0,
t = st + i * gap;
if (i)
L.push([
t - 2.4,
{
tw: far ? 0.5 : -0.5,
l: 14,
y: -170,
...(far ? { Su: -70, Sf: 128, Sh: 20, Lx: S.Lx + 90, Ly: 46 } : { Nu: -92, Nf: 124, Nh: 20, Rx: S.Rx + 70, Ry: 40 })
}
]);
L.push([
t + 0.6,
{
x: 80,
y: -200,
l: 28,
p: 10,
n: -8,
f: "shout",
...(far
? { tw: -0.8, Su: i % 4 ? 14 : 24, Sf: 2, Sh: 70, Nu: -100, Nf: 80, Lx: S.Lx + 110, Ly: 0 }
: { tw: 0.9, Nu: i % 4 === 1 ? 6 : -8, Nf: 2, Nh: 70, Su: -80, Sf: 100, Rx: S.Rx + 40, Ry: 0 })
},
"x"
]);
}
return L;
};
CH.fuchi = {
name: "FUCHI",
kanji: "淵",
style: "Wrestler",
line: "An old wrestler of the deep pool: he grabs, he throws, and all his strength is the water on his skull.",
superName: "Fuchi no Soko",
own: {
name: "The water in his dish",
keys: ["S", "~then", "↓"],
text: "His water skills spend it, a fall spills it: empty, he is weak. Crouch in a puddle of his to fill it."
},
kit: fuchiKit,
place: "pool", // his arena (arenas.js)
size: 1.14,
hp: 1220,
power: 1.16, // slow to walk, and his water runs out: once he has hold of you, it must count
walk: 520,
back: 430,
jump: 2260,
w: 700,
tall: 1200,
hurt: 250,
eye: 84,
leg: 0.62,
lie: -95, // on the dome of his shell
knees: { R: -1 },
glow: POOL_,
core: "226,252,246",
wet: ["226,250,246", "104,206,200", "30,104,128", "12,34,58"],
stars: [5, 2, 4],
// (the gourd of his entrance; in a fight his hands are empty: `vis` 0)
weapon: { tip: [330, 0], near: [120, 0] },
S: {
y: -130,
p: 2,
l: 12,
n: 2,
ht: 3,
tw: 0.1,
Su: 2,
Sf: 46,
Sh: 8,
S: "open",
w: -90,
Nu: -62,
Nf: 56,
Nh: 8,
N: "open",
Lx: 250,
Rx: -250,
vis: 0
},
C: { y: -256, p: 4, l: 22, n: -2, Su: -26, Sf: 62, Nu: -76, Nf: 74, Lx: 272, Rx: -272 },
AIR: { l: 18, p: 6, n: -6, Lh: -24, Ln: 74, Lr: -14, Rh: -152, Rn: -76, Rr: -14, Su: 8, Sf: 40, Nu: -30, Nf: 50, o: "main" },
TUCK: { Lh: -6, Ln: 96, Rh: -170, Rn: -96, l: 26 },
BALL: { Lh: 4, Ln: 116, Rh: -176, Rn: -112, l: 40, n: 24, Su: -60, Sf: 96, Nu: -70, Nf: 96 },
DROP: { Lh: -56, Ln: 34, Lr: -20, Rh: -124, Rn: -34, Rr: -20, l: 10 },
GUARD: { y: -164, p: 6, l: 20, n: 10, tw: 0.3, Su: 8, Sf: 80, Sh: 0, Nu: -26, Nf: 100, Nh: 0, N: "fist", Lx: 236, Rx: -250, o: "front" },
CGUARD: { y: -262, p: 8, l: 28, n: 10, Su: 4, Sf: 82, Sh: 0, Nu: -28, Nf: 100, Nh: 0, N: "fist", o: "front" },
JOLT: { Su: -4, Sf: 96, Nu: -36, Nf: 112 },
PARRY: { y: -150, l: 2, tw: -0.3, Su: -24, Sf: 118, Nu: -56, Nf: 108, f: "calm", o: "front" },
BEAT: [
[{ Su: -66, Sf: 116 }, { y: -170, l: 22, tw: -0.5, Su: 10, Sf: 12, Sh: 60, x: 40, o: "main" }, { Su: 24 }],
[{ Nu: -96, Nf: 90 }, { y: -110, l: 0, tw: 0.7, Nu: 58, Nf: 24, N: "open", x: 26 }, { Nu: 76 }],
[{ Nu: -10, Nf: 116 }, { y: -220, l: 30, tw: 0.8, Nu: -54, Nf: 12, N: "open", x: 34 }, { Nu: -66 }]
],
G: { s: 62, up: 22, run: 118, runUp: 40, heavy: 1, f: "leap", b: "leapB" },
gait: { bob: 7, sway: 3, a: { Su: 8, Nu: -54 }, b: { Su: -6, Nu: -70 } },
// he does not run: he charges, low, in small fast steps
RUN: { y: -186, l: 44, p: 18, n: -18, Su: 12, Sf: 34, Nu: -16, Nf: 44 },
stride: { tw: 0.3, bob: 12, a: { Nu: -28 }, b: { Nu: -4 } },
last: { move: "H", from: 1150, line: -0.2, quake: 420, back: 2000 },
ai: { far: ["sp1", "sp4", "sp1", "sp4"] },
rush: { keys: ["L", "M", "L", "cM", "M", "K"], gap: 19, end: "cH", wait: 28 },
// his wave on the ground
shot(g, s, t, k) {
if (s.kind !== "nami") return false;
const out = cl((s.life - s.t) / 0.14);
waveDraw(g, s.x, s.k * (0.4 + 0.6 * k) * (0.35 + 0.65 * out), t, s.f, cl(out * 2));
if (Math.random() < 0.7)
drops_(s.x + s.f * rnd(-60, 160) * s.k, F0 - rnd(60, 520) * s.k, 1, 500, { up: 420, an: s.f > 0 ? 0 : Math.PI, s: 0.8 });
return true;
},
// what flies when he hits: water, more of it when his dish is full
pop(p, x, y, k) {
// (the water opens behind the one who is struck: his face stays seen)
P_("splash", x + p.f * 90, y, 0.26, 150 * k, 360 * k, { rgb: wet_(0), al: 0.8, ro: rnd(0, 6), e: 0.25, back: 1 });
P_("ring", x + p.f * 60, y, 0.32, 90 * k, 430 * k, { rgb: wet_(1), al: 0.7, e: 0.35, back: 1 });
drops_(x, y, ((5 + 3 * fuchiKit.left(p)) * k) | 0, 1900 * k, { an: p.f > 0 ? 0 : Math.PI, sp: 1.1, up: 260 });
},
po(S, C, c, back) {
const A = this.AIR,
T = this.TUCK,
D = this.DROP,
air = { ...S, y: 0, Lk: 1, Rk: 1 },
LIE = {
...S,
Lk: 1,
Rk: 1,
rot: -86,
y: this.lie,
p: -4,
l: -2,
n: 10,
Lh: -40,
Ln: 60,
Lr: 30,
Rh: -70,
Rn: 50,
Rr: 30,
Su: -150,
Sf: 10,
Nu: -30,
Nf: 14,
f: "closed"
};
return {
// he breathes with his whole trunk; his hands never stop feeling for a hold
stand: cycle(
S,
[
[0, { y: S.y, l: S.l, n: S.n, Su: S.Su, Sf: S.Sf, Nu: S.Nu, Nf: S.Nf }],
[0.25, { Su: S.Su + 7, Nu: S.Nu - 2 }],
[0.5, { y: S.y - 10, l: S.l + 2.6, n: S.n - 3, Su: S.Su + 1, Sf: S.Sf + 9, Nu: S.Nu + 6, Nf: S.Nf - 6 }],
[0.75, { Su: S.Su - 6, Nu: S.Nu + 5 }]
],
190
),
pre: c([[3.6, { y: -252, l: 30, p: 12, n: -6, Su: -110, Sf: 20, Nu: -130, Nf: 20 }]], 4),
up: c(
[
[0, { Lh: -72, Ln: 8, Lr: -50, Rh: -112, Rn: -8, Rr: -50, y: 20, l: 4, Su: 62, Sf: 20, Nu: 50, Nf: 20 }],
[6, { Lh: -60, Ln: 30, Rh: -122, Rn: -30, l: 6 }],
[17, { ...A, ...T }],
[30, { ...A }],
[46, { ...A, ...D }]
],
60,
air
),
drop: c(
[
[0, A],
[10, { ...A, ...D }]
],
40,
air
),
// no somersault for him: the long flat leap of a frog, hands first
leap: c(
[
[0, { Lh: -118, Ln: 4, Lr: -60, Rh: -140, Rn: -2, Rr: -60, y: 20, l: 40, p: 20, n: -20, Su: 20, Sf: 12, Nu: 6, Nf: 14 }],
[8, { l: 52, p: 26, n: -30, Lh: -136, Rh: -158, Su: 14, Nu: 0 }],
[22, { ...A, ...T, l: 36, p: 14, n: -14, Su: 0, Nu: -20 }],
[38, { ...A, l: 14 }],
[48, { ...A, ...D }]
],
60,
air
),
leapB: c(
[
[0, { Lh: -52, Ln: 6, Lr: -30, Rh: -84, Rn: -4, Rr: -40, y: 20, l: -8, p: -8, n: 8, Su: 40, Sf: 20, Nu: 20, Nf: 20 }],
[12, { ...A, ...T, l: 6, p: 0, n: 6, Su: 30, Nu: 4 }],
[34, { ...A, l: 8 }],
[48, { ...A, ...D }]
],
60,
air
),
land: c(
[
[0, { y: -160 }],
[2.4, { y: -260, l: 26, p: 8, n: -4, Su: -30, Nu: -90 }],
[12, back, "s"]
],
12
),
heavy: c(
[
[0, { y: -170 }],
[2.4, { y: -268, l: 40, p: 14, n: -10, Lx: S.Lx + 34, Rx: S.Rx - 34, Su: -64, Sf: 6, Nu: -78, Nf: 8 }],
[8, { y: -264 }],
[21, back, "s"]
],
21
),
// two steps, and he is on you
dash: c(
[
[2, { y: -220, l: 34, p: 16, n: -10, Rr: -26 }],
[5, { y: -210, l: 50, p: 22, n: -24, Lx: S.Lx + 170, Ly: 40, Lr: 10, Rx: S.Rx - 90, Rr: -46, Su: 14, Sf: 16, Nu: -8, Nf: 22 }],
[8, { Lx: S.Lx + 130, Ly: 0, Lr: 0, Rx: S.Rx - 40, Ry: 34 }],
[12, { y: -220, l: 40, Lx: S.Lx + 60, Rx: S.Rx + 20, Ry: 0, Rr: 0 }],
[19, back, "s"]
],
19
),
bdash: c(
[
[2, { y: -210, l: 22, p: 8 }],
[7, { y: -70, l: -4, p: -4, n: 6, Lx: S.Lx + 70, Ly: 90, Lr: -20, Rx: S.Rx - 50, Ry: 64, Rr: -16, Su: 24, Nu: -30 }],
[12, { y: -160, Lx: S.Lx + 40, Ly: 14, Lr: -6, Rx: S.Rx - 30, Ry: 0, Rr: 0 }],
[15, { y: -240, l: 20, Ly: 0, Lr: 0 }],
[23, back, "s"]
],
23
),
evade: c(
[
[1.6, { y: -200, l: -8, p: -6, x: -50 }],
[
6,
{
x: -210,
y: -256,
l: -38,
p: -26,
n: 30,
tw: -0.5,
Su: -140,
Sf: 20,
Nu: -150,
Nf: 24,
Lx: S.Lx - 40,
Lr: 16,
Rx: S.Rx - 230
},
"x"
],
[14, { l: -34, Lx: S.Lx - 40, Rx: S.Rx - 230 }],
[24, { ...S, x: -210, Lx: S.Lx - 210, Rx: S.Rx - 210 }, "s"]
],
24
),
fall: c(
[
[0, { ...LIE, y: LIE.y + 70, Lh: 10, Rh: -20, Su: 40, Nu: 50, n: -16, f: "hurt" }],
[3, { ...LIE, l: 8, Lh: -10, Rh: -34, Su: -20, Nu: 20, f: "hurt" }, "x"],
[9, { ...LIE, y: LIE.y + 60, rot: -98, Lh: -30, Rh: -60, Su: -110 }],
[15, LIE, "x"]
],
17,
LIE
),
// he rocks on the dome of his shell
lie: cycle(
LIE,
[
[0, { rot: -86, Lh: -40 }],
[0.5, { rot: -91, Lh: -34 }]
],
120
),
grab: c(
[
[
4,
{
x: 170,
Lx: S.Lx + 180,
y: -196,
l: 36,
p: 12,
n: -10,
tw: 0.3,
Su: -8,
Sf: 20,
Sh: 0,
Nu: -14,
Nf: 18,
Nh: 0,
Rr: -20,
f: "shout"
},
"x"
],
[12, { Su: -6, Sf: 44, Nu: -12, Nf: 44, S: "fist", N: "grip" }],
[19, { Lx: S.Lx + 180, Rx: S.Rx, Ry: 0 }],
[24, { Ry: 24, Rx: S.Rx + 90 }],
[29, { ...S, x: 170, Lx: S.Lx + 170, Rx: S.Rx + 170 }, "s"]
],
29
),
// the gourd over his skull: his dish is filled; then the foot of the ring
intro: c(
[
[10, { Su: -60, Sf: 60, w: -80 }],
[18, { Su: 74, Sf: 74, w: 190, y: -60, n: 6 }],
[38, { Su: 80, Sf: 76, w: 202, n: 10, f: "closed" }],
[47, { Su: 30, Sf: 20, w: 30, n: 0, f: "calm" }],
[50, { vis: 0, S: "open" }],
[57, { y: -30, l: -14, p: -8, n: 8, Rk: 1, Rh: 36, Rn: 44, Rr: 20, Su: 20, Sf: 20, Nu: 170, Nf: 10, N: "open", o: "kick" }],
[61, { Rh: 46, y: -20 }],
[66, { y: -240, l: 26, p: 8, n: -8, Rk: 0, Rx: S.Rx, Rr: 0, Su: -10, Nu: -80, Nf: 30, f: "shout", o: "main" }, "x"],
[72, { y: -236, f: "calm" }],
[86, S, "s"]
],
88,
{ ...S, y: -40, l: 8, Su: -84, Sf: 20, w: -90, S: "grip", vis: 1, Nu: -100, Nf: 20, N: "rest", Lx: 150, Rx: -170 }
),
// the old rite: the foot, then squatting, both arms wide: his hands are empty
win: c(
[
[12, { y: -30, l: -14, p: -8, n: 8, Rk: 1, Rh: 30, Rn: 50, Rr: 20, Su: 20, Sf: 20, Nu: 170, Nf: 10, o: "kick" }],
[20, { Rh: 46, Rn: 40, y: -20 }],
[
26,
{ y: -250, l: 26, p: 8, n: -8, Rk: 0, Rx: -280, Rr: 0, Lx: 280, Su: -50, Sf: 20, Nu: -100, Nf: 20, f: "shout", o: "main" },
"x"
],
[40, { y: -240, l: 16, Su: -70, Sf: 60, Nu: -80, Nf: 90, f: "calm" }],
[58, { y: -246, l: 2, p: 0, n: 2, tw: 0, Su: 10, Sf: -6, Sh: 0, Nu: 170, Nf: 4, Nh: 0, f: "closed" }],
[66, { Su: 6, Nu: 174 }]
],
1e6
),
// for his staged moves: at the belt, up, thrown down, bowed
belt: c(
[
[
3,
{
y: -204,
l: 40,
p: 12,
n: -8,
tw: 0.3,
Su: -20,
Sf: 8,
Sh: 0,
Nu: -24,
Nf: 10,
Nh: 0,
S: "fist",
N: "grip",
Rr: -20,
f: "shout"
},
"x"
],
[14, { y: -240, l: 32, Su: -28, Nu: -32 }],
[40, { l: 30 }]
],
60
),
heave: c(
[
[4, { y: -250, l: 30, p: 10, Su: -20, Sf: 14, Nu: -24, Nf: 16, S: "fist", N: "grip" }],
[12, { y: -30, l: -18, p: -10, n: 14, Su: 56, Sf: 14, Nu: 50, Nf: 14, Rr: -10, f: "shout" }, "x"],
[60, { l: -15 }]
],
90
),
dump: c(
[
[
5,
{ y: -256, l: 64, p: 26, n: -26, tw: 0.6, Su: -56, Sf: 4, Nu: -60, Nf: 4, Lx: S.Lx + 60, Rx: S.Rx - 30, Rr: -40, f: "shout" },
"x"
],
[30, { l: 60 }],
[44, { Lx: S.Lx + 60, Rx: S.Rx - 30 }],
[58, back, "s"]
],
60,
{ ...S, y: -30, l: -16, p: -10, n: 14, Su: 56, Sf: 14, Nu: 50, Nf: 14 }
),
whirl: c(
[
[4, { y: -190, l: 14, p: 4, Su: -10, Sf: 20, Nu: -10, Nf: 20, Rx: S.Rx + 60, Ry: 40 }],
[7, { flip: 0, y: -170, Ry: 0 }],
[11, { flip: -1, y: -210, l: 40, p: 14, Su: -20, Nu: -24 }],
[15, { y: -258, l: 64, p: 26, n: -24, Su: -56, Sf: 4, Nu: -60, Nf: 4, S: "open", N: "open", Rr: -40, f: "shout" }, "x"],
[32, { l: 60 }],
[38, { flip: -1, l: 26, y: -190, Rr: 0 }],
[41, { flip: 0 }],
[44, { flip: 1 }],
[54, back, "s"]
],
56,
{ ...S, y: -230, l: 34, p: 12, n: -8, Su: -26, Sf: 10, Nu: -30, Nf: 12, S: "fist", N: "grip", f: "shout" }
),
bow: c(
[
[
16,
{ y: -60, p: 12, l: 40, n: 60, ht: 16, Su: -76, Sf: 8, Sh: 0, Nu: -84, Nf: 8, Nh: 0, S: "open", N: "rest", f: "closed" },
"s"
],
[60, { l: 44, n: 66 }],
[90, { n: 60 }]
],
1e4,
{ ...S, y: -50, Lx: 180, Rx: -190 }
),
// at the bottom of the water, before he takes hold again
swim: c(
[
[8, { ...A, ...T, l: 30, Su: 10, Sf: 10, Nu: -10, Nf: 20, f: "calm" }],
[30, { Lh: -100, Ln: 10, Lr: -50, Rh: -130, Rn: -10, Rr: -50, l: 50, p: 20, n: -30, Su: 16, Nu: 0 }],
[60, { Lh: -70, Ln: 50, Rh: -140, Rn: -50, l: 34 }]
],
90,
air
),
shut: c([[3, { ...SHELL_ }]], 1e4, air),
// out of sight, down in the eddy
lurk: cycle(
{ ...air, y: -300, l: 6, p: 0, n: -4, Su: -60, Sf: 30, Nu: -60, Nf: 30, f: "calm" },
[
[0, { n: -4 }],
[0.5, { n: 0 }]
],
40
),
well: cycle(
{ ...air, y: -930, l: 0, p: 0, n: 16, Su: 66, Sf: 20, Nu: 60, Nf: 20, f: "shout" },
[
[0, { Su: 60, Sf: 26, Nu: 70, Nf: 8 }],
[0.5, { Su: 78, Sf: 6, Nu: 52, Nf: 30 }]
],
26
)
};
},
scenes: fuchiScenes,
stages: { deep: deepStage },
blows(S, C) {
const F = this,
B = o => blow(F, o),
D = o => blow(F, o, C),
J = o => blow(F, { air: 1, ...o });
return {
// the palm, at the face
L: B({
hi: 1,
hit: "S",
st: 6,
ac: 3,
rc: 11,
dmg: 38,
hs: 16,
bs: 12,
keys: [
[3, { x: -6, l: 4, tw: 0.4, Su: -58, Sf: 122, Sh: 20 }],
[6.6, { x: 80, Lx: S.Lx + 70, l: 26, p: 6, tw: -0.8, Su: 24, Sf: 4, Sh: 66, Nu: -110, Nf: 60, Rr: -14, f: "shout" }, "x"],
[10, { l: 24 }]
]
}),
// both of them, with the step of a wrestler
M: B({
hit: ["S", "N"],
st: 10,
ac: 4,
rc: 18,
dmg: 70,
hs: 21,
bs: 15,
push: 960,
keys: [
[5.6, { x: -10, y: -190, l: -2, tw: 0.1, Su: -96, Sf: 128, Nu: -120, Nf: 116, Lx: S.Lx + 30, Ly: 34 }],
[8.6, { x: 20, l: 4, Lx: S.Lx + 130, Ly: 20 }],
[
11,
{
x: 210,
Lx: S.Lx + 220,
Ly: 0,
y: -190,
l: 34,
p: 14,
n: -10,
tw: 0.1,
Su: 4,
Sf: 4,
Sh: 74,
Nu: -4,
Nf: 2,
Nh: 74,
Rr: -34,
f: "shout"
},
"x"
],
[15, { x: 218, l: 32 }]
]
}),
// the slap that comes from behind him, his whole body with it
H: B({
hit: "N",
st: 17,
ac: 4,
rc: 27,
dmg: 118,
hs: 28,
bs: 18,
push: 1000,
big: 1,
keys: [
[8, { x: -40, y: -110, l: -16, p: -8, n: 8, tw: -0.9, Nu: 168, Nf: 26, Su: 6, Sf: 40, Lx: S.Lx - 20 }],
[14.4, { x: -46, l: -20, Nu: 176, Nf: 14, tw: -1, Lx: S.Lx + 60, Ly: 44, y: -120 }],
[
18,
{
x: 190,
Lx: S.Lx + 220,
Ly: 0,
y: -200,
l: 34,
p: 14,
n: -8,
tw: 1.1,
Nu: 12,
Nf: 2,
Nh: 40,
Su: -140,
Sf: 40,
Rr: -40,
f: "shout"
},
"x"
],
[21, { x: 206, l: 44, Nu: -34 }],
[30, { Nu: -40, l: 42 }]
]
}),
// the foot of the ring: raised high, and the ground shakes under yours
K: B({
kick: 1,
hit: "R",
low: 1,
st: 12,
ac: 4,
rc: 15,
dmg: 58,
hs: 19,
bs: 13,
reach: 760,
keys: [
[7, { x: 10, y: -30, l: -20, p: -10, n: 12, Rk: 1, Rh: 26, Rn: 40, Rr: 34, Su: 30, Sf: 30, Nu: 176, Nf: 10, o: "kick" }],
[9.6, { y: -20, Rh: 38, Rn: 34 }],
[12.6, { x: 90, y: -190, l: 22, p: 10, n: -6, Rk: 0, Rx: 300, Rr: 0, Su: -40, Sf: 20, Nu: -150, f: "shout" }, "x"],
[18, { y: -200 }]
],
ev: [[12.4, p => (quake(p, 420, 13), crown_(p.x + p.f * 420, 0.5))]]
}),
cL: D({
low: 1,
hit: "S",
st: 6,
ac: 3,
rc: 10,
dmg: 32,
hs: 15,
bs: 11,
keys: [
[3, { l: 14, tw: 0.4, Su: -70, Sf: 110 }],
[6.6, { x: 60, Lx: C.Lx + 50, l: 42, p: 10, tw: -0.7, Su: -26, Sf: 2, Sh: 40, Nu: -120 }, "x"],
[10, { l: 40 }]
]
}),
// the long arm, all along the ground
cM: D({
low: 1,
hit: "N",
st: 10,
ac: 4,
rc: 17,
dmg: 62,
hs: 21,
bs: 14,
keys: [
[6, { x: -10, l: 6, tw: -0.9, Nu: -168, Nf: 26, Su: -20, Sf: 60 }],
[
11,
{ x: 120, Lx: C.Lx + 120, l: 58, p: 18, n: -26, tw: 1.1, Nu: -26, Nf: 0, Nh: 0, Su: -150, Sf: 20, Rr: -20, f: "shout" },
"x"
],
[14, { x: 130, tw: 1.2, Nu: -34 }],
[18, { l: 56 }]
]
}),
// the shoulder, up from below
cH: D({
up: 1,
hit: "Nf",
st: 12,
ac: 5,
rc: 26,
dmg: 96,
hs: 26,
bs: 16,
launch: -2100,
big: 1,
reach: 690,
keys: [
[7, { x: -10, y: -268, l: 48, p: 16, n: -20, tw: -0.2, Nu: -90, Nf: 130, Su: -120, Sf: 60, Lx: C.Lx + 20 }],
[9.6, { x: 0, l: 52 }],
[
13,
{
x: 150,
Lx: C.Lx + 110,
y: -120,
l: 22,
p: 8,
tw: 1.1,
n: -10,
Nu: 0,
Nf: 140,
N: "fist",
Su: -150,
Sf: 30,
Rr: -36,
f: "shout"
}
],
[16.5, { x: 170, y: -20, l: -10, p: -6, n: 10, Nu: 58, Nf: 126, Rr: -46 }],
[24, { l: -12 }]
]
}),
// seated on one hand, the leg mows
cK: D({
kick: 1,
hit: "R",
low: 1,
kd: 1,
st: 9,
ac: 5,
rc: 22,
dmg: 58,
hs: 20,
bs: 12,
reach: 640,
keys: [
[
5,
{ y: -250, l: 0, p: -4, tw: -0.4, Lk: 1, Lh: -70, Ln: 60, Rk: 1, Rh: -96, Rn: 40, Nu: -120, Nf: 10, Su: -6, Sf: 60, o: "kick" }
],
// (one leg under his shell, the other level and straight: it is short, nothing may hide it)
[
9,
{
x: 400,
Lk: 1,
Lh: -152,
Ln: 34,
Lr: -120,
y: -228,
l: -52,
p: -34,
n: 36,
tw: 0.4,
Rh: 5,
Rn: 0,
Rr: 20,
Rz: 1.3,
Nu: -146,
Nf: 0,
f: "shout"
},
"x"
],
[17, { x: 426, Lk: 1, Rh: 3, l: -48, p: -34, n: 34, y: -230, Rz: 1.3, Rr: 20 }],
[23, { x: 330, y: -250, Lk: 0, Lx: C.Lx + 200, Lr: 0, Rz: 1, Rh: -60, Rn: 60, Rr: 0, l: -10, p: -6, n: 6 }]
],
// the wet foot throws a sheet of water along the ground before it
ev: [
[
8,
p => {
for (let i = 0; i < 3; i++)
P_("splash", p.x + p.f * (420 + 60 * i), F0 - 50 - 40 * i, 0.26, 90, 40, {
add: 0,
vx: p.f * (2300 + 500 * i),
vy: -120 * i,
drag: 5,
run: 0.12,
asp: 0.4,
rgb: wet_(i)
});
drops_(p.x + p.f * 520, F0 - 50, 9, 1900, { an: p.f > 0 ? -0.2 : Math.PI + 0.2, sp: 0.3, s: 0.9 });
}
]
]
}),
// he lets himself fall on you, one hand flat: no guard of the legs holds that
fH: B({
over: 1,
hit: "S",
st: 23,
ac: 4,
rc: 27,
dmg: 104,
hs: 26,
bs: 17,
big: 1,
keys: [
[11, { x: 0, y: -30, l: -20, p: -10, n: 12, tw: 0.5, Su: 112, Sf: 12, Nu: -150, Nf: 30, Lx: S.Lx - 40, Rx: S.Rx + 20 }],
[18, { x: 30, y: -16, l: -22, Su: 118, Lx: S.Lx + 60, Ly: 70 }],
[21.6, { x: 120, l: 6, Lx: S.Lx + 170, Ly: 40 }],
[24, { x: 300, Lx: S.Lx + 260, Ly: 0, y: -226, l: 62, p: 26, n: -30, tw: -0.8, Su: -10, Sf: 0, Rr: -56, f: "shout" }],
[26.4, { x: 320, y: -262, l: 78, p: 30, n: -44, Su: -40, Rx: S.Rx + 40 }],
[36, { l: 76 }]
],
ev: [[26, p => (quake(p, 860, 15), crown_(p.x + p.f * 860, 0.8))]]
}),
jL: J({
hit: "S",
st: 5,
ac: 7,
rc: 9,
dmg: 36,
hs: 18,
bs: 12,
keys: [
[3, { Su: -50, Sf: 120, tw: 0.4 }],
[6, { Su: -28, Sf: 2, Sh: 50, l: 28, tw: -0.8 }, "x"],
[13, { Su: -32 }]
]
}),
jM: J({
hit: ["S", "N"],
st: 8,
ac: 6,
rc: 13,
dmg: 62,
hs: 21,
bs: 14,
keys: [
[5, { Su: 40, Sf: 110, Nu: 30, Nf: 110, l: -4 }],
[9, { Su: -24, Sf: 4, Sh: 60, Nu: -32, Nf: 2, Nh: 60, l: 36, p: 12, f: "shout" }, "x"],
[16, { l: 34 }]
]
}),
jH: J({
hit: "N",
st: 12,
ac: 7,
rc: 16,
dmg: 96,
hs: 25,
bs: 17,
spike: 1,
big: 1,
keys: [
[7, { Nu: 150, Nf: 30, tw: -0.9, l: -18, p: -8, Su: 10, Sf: 30 }],
[10, { Nu: 164, l: -22 }],
[14, { Nu: 0, Nf: 2, tw: 1.1, l: 36, p: 14, Su: -140, f: "shout" }],
[18, { Nu: -54, l: 48 }],
[25, { Nu: -60 }]
]
}),
// both feet, all of him behind them
jK: J({
kick: 1,
hit: ["L", "R"],
st: 6,
ac: 11,
rc: 9,
dmg: 58,
hs: 20,
bs: 12,
keys: [
[3, { ...F.TUCK, l: 12 }],
[7, { Lh: -34, Ln: 0, Lr: 36, Rh: -46, Rn: 0, Rr: 36, l: -20, p: -14, Su: 150, Sf: 10, Nu: 160, Nf: 10, f: "shout" }, "x"],
[17, {}]
]
}),
// Nami: he drives his water along the ground
...three("sp1", s =>
B({
name: "Nami",
st: 15 - s,
ac: 3,
rc: 26,
dmg: 0,
noHit: 1,
cine: s === 2 ? "nami" : 0,
keys: [
[8, { x: -20, y: -262, l: 26, p: 8, n: 0, tw: -0.8, Nu: -158, Nf: 14, Su: -140, Sf: 30 }],
[12.6 - s, { x: -24 }],
[
16 - s,
{ x: 90, Lx: S.Lx + 90, y: -170, l: 18, p: 8, tw: 0.6, Nu: -2, Nf: 6, Nh: 50, Su: 6, Sf: 6, Sh: 50, Rr: -24, f: "shout" },
"x"
],
[28, { l: 16 }]
],
ev: [
[
14 - s,
p => {
p.k.had = fuchiKit.pay(p);
}
],
[
15 - s,
p => {
const k = p.k.had ? 0.8 + 0.16 * s : 0.62;
crown_(p.x + p.f * 380, 0.8);
shoot(p, {
kind: "nami",
h: 130,
x: p.x + p.f * 420,
v: 1500 + 380 * s,
dmg: 62 + 8 * s,
hs: 22,
bs: 15,
low: 1,
kd: s === 2 ? 1 : 0,
k,
life: p.k.had ? 1 + 0.2 * s : 0.6,
cine: s === 2 ? "nami" : 0,
wet: p.k.had
});
const w = shots[shots.length - 1];
if (w && w.own === p) p.k.wave = w;
SND.water(1.2);
}
]
]
})
),
// Taki: the fall that goes up, and he with it
...three("sp2", s =>
B({
name: "Taki",
up: 1,
hit: ["S", "N"],
st: 8,
ac: 10,
rc: 34 + 3 * s,
dmg: 104 + 14 * s,
hs: 30,
bs: 18,
reach: 640,
launch: -2250,
big: 1,
inv: [0, 8 + 2 * s],
leap: [8, 40, -560 - 120 * s],
cine: s === 2 ? "taki" : 0,
keys: [
[5, { x: -10, y: -266, l: 34, p: 12, n: -4, Su: -70, Sf: 60, Nu: -90, Nf: 60, f: "closed" }],
[
9,
{
x: 110,
y: -20,
l: -8,
p: -6,
n: 12,
tw: 0.3,
Su: 78,
Sf: 6,
Sh: 60,
Nu: 70,
Nf: 6,
Nh: 60,
Lk: 1,
Lh: -78,
Ln: 10,
Lr: -40,
Rk: 1,
Rh: -116,
Rn: -10,
Rr: -40,
f: "shout"
},
"x"
],
[22, { Lh: -40, Ln: 60, Rh: -140, Rn: -60 }],
[36, { Lh: -60, Ln: 30, Rh: -120, Rn: -30, Su: 20, Sf: 30, Nu: 0, Nf: 40 }],
[40, { Lk: 0, Rk: 0, Lr: 0, Rr: 0, y: -240, Lx: S.Lx + 110, Rx: S.Rx + 110 }]
],
ev: [
[
7,
p => {
const x = p.x + p.f * 430,
had = fuchiKit.pay(p);
p.k.had = had;
pillar_({ x, h: had ? 1250 + 180 * s : 620, w: had ? 330 : 210, life: had ? 0.8 : 0.45 });
crown_(x, had ? 1.5 : 0.8);
quake(p, 230, 12);
SND.water(1.6);
}
],
[36, p => p.k.had && fuchiKit.puddle(p, p.x + p.f * 120)]
]
})
),
// Harite: five palms, and a step with each
...three("sp3", s =>
B({
name: "Harite",
hit: ["S", "N"],
st: 9 - s,
ac: 26,
rc: 22,
gap: 6,
multi: 5,
dmg: 22 + 2 * s,
hs: 20,
bs: 11,
push: 420,
big: 0,
mark: 0.5,
reach: 640,
last: { dmg: 48 + 6 * s, hs: 28, big: 1, kd: 1, push: 1500, stage: 1, mark: 0.9 },
cine: s === 2 ? "harite" : 0,
keys: [
[5, { x: -10, y: -190, l: 10, tw: 0.6, Su: -80, Sf: 126, Nu: -30, Nf: 50, Lx: S.Lx + 20 }],
...harite_(9 - s, 5, 6, S),
[40, { l: 28 }]
],
ev: Array.from({ length: 5 }, (_, i) => [
9 - s + i * 6,
p => {
SND.swish(0.7);
p.vx = p.f * 1900;
smoke_(p.x + p.f * 200, F0 - 10, 2, 500, { flat: 1, s: 80 });
if (p.b) drops_(...dishAt(p, 90), 2, 300, { up: 200, s: 0.7 });
}
])
})
),
// Uzu: he goes down in an eddy. It opens again under the other one's feet, and his hands come out of it
...three("sp4", s =>
B({
name: "Uzu",
noHit: 1,
hit: "S",
st: 52 - 5 * s,
ac: 4,
rc: 30,
dmg: 0,
gone: [23, 49 - 5 * s],
inv: [10, 53 - 5 * s],
grab: { range: 470, dmg: 128 + 16 * s, scene: s === 2 ? "maelstrom" : "uzu" },
keys: [
[7, { y: -262, l: 24, p: 6, n: 4, Su: -30, Sf: 10, Nu: -146, Nf: 6, f: "closed" }],
[11, { y: -270, Su: 40, Sf: 20, Nu: 30, Nf: 20, l: 6 }],
[12, { Lk: 1, Rk: 1, Lh: -90, Ln: 0, Rh: -90, Rn: 0 }],
[23, { y: -1520, l: 0, p: 0, n: 0, Su: 86, Sf: 4, Nu: 80, Nf: 4 }],
[48 - 5 * s, { y: -1520, Su: 76, Sf: 14, Nu: 70, Nf: 14, f: "shout" }],
[52 - 5 * s, { y: -420, l: 4, n: 14 }],
[56 - 5 * s, { y: -60, l: -8, p: -6, n: 14, Lk: 0, Rk: 0, Lx: S.Lx, Rx: S.Rx, Su: 66, Sf: 20, Nu: 60, Nf: 20 }, "s"],
[62 - 5 * s, { Su: 62, Sf: 40, Nu: 56, Nf: 40, S: "fist", N: "fist" }],
[70 - 5 * s, { y: -90, S: "open", N: "open" }]
],
ev: [
[
9,
p => {
stand_({
x: p.x,
life: 0.5,
draw: (g, q, u) => eddyDraw(g, q.x, 1.25 * cl(q.t / 0.08) * cl(u * 4), clk, cl(q.t * 20) * cl(u * 4))
});
SND.water(1);
}
],
[
20,
p => {
crown_(p.x, 1);
if (!p.k.dived) p.k.had = fuchiKit.pay(p);
p.k.dived = 1;
if (p.k.had) fuchiKit.puddle(p, p.x);
}
],
[28 - 5 * s, p => fuchiKit.eddy(p)],
[
48 - 5 * s,
p => {
const o = other(p),
q = STAND.find(q => q.eddy && q.own === p),
x = q ? q.x : o.x;
p.f = x > p.x ? 1 : -1;
p.x = cl(x - p.f * 150, -ARENA, ARENA);
p.k.dived = 0;
}
],
[
51 - 5 * s,
p => {
crown_(p.x, 1.4);
shk = Math.max(shk, 10);
SND.water(1.4);
}
]
]
})
),
// (the other palm, for his staged move)
pF: B({
hi: 1,
hit: "S",
mark: 0.4,
st: 6,
ac: 3,
rc: 12,
dmg: 38,
keys: [
[3, { x: 0, l: 6, tw: 0.6, Su: -80, Sf: 126, Sh: 20, Nu: -60, Nf: 90 }],
[6.6, { x: 80, Lx: S.Lx + 110, l: 28, p: 10, n: -8, tw: -0.8, Su: 16, Sf: 2, Sh: 70, Nu: -100, Nf: 80, f: "shout" }, "x"],
[10, { l: 26 }]
]
}),
pN: B({
hi: 1,
mark: 0.4,
hit: "N",
st: 6,
ac: 3,
rc: 12,
dmg: 38,
keys: [
[3, { x: 0, l: 4, tw: -0.5, Nu: -92, Nf: 124, Nh: 20 }],
[6.6, { x: 80, Rx: S.Rx + 60, l: 26, p: 6, tw: 0.9, Nu: -16, Nf: 2, Nh: 68, Su: -70, Sf: 100, f: "shout" }, "x"],
[10, { l: 24 }]
]
}),
super: B({
name: "",
rank: 5,
super: 1,
hit: ["S", "N"],
st: 9,
ac: 8,
rc: 40,
dmg: 50,
hs: 40,
bs: 24,
big: 1,
reach: 1150,
inv: [0, 14],
keys: [
[5, { x: -30, y: -262, l: 20, p: 8, Su: -110, Sf: 60, Nu: -120, Nf: 50 }],
[
9.6,
{
x: 380,
Lx: S.Lx + 400,
Rx: S.Rx + 280,
y: -220,
l: 46,
p: 18,
n: -20,
Su: 2,
Sf: 6,
Nu: -8,
Nf: 6,
Rr: -44,
f: "shout"
},
"x"
],
[18, { x: 400, S: "fist", N: "grip" }]
]
}),
// Kōra: into his shell, straight down; it bounces, once
jS: J({
name: "Kōra",
rank: 4,
dive: 1,
hit: "L",
st: 10,
ac: 40,
rc: 8,
dmg: 88,
hs: 27,
bs: 16,
big: 1,
kd: 1,
reach: 470,
ev: [
[
1,
p => {
p.vy = Math.min(p.vy * 0.1, -260);
p.vx *= 0.3;
p.k.shell = 1;
}
],
[
9,
p => {
p.vy = 3200;
p.vx = p.f * 460;
p.gT = 0.25;
}
]
],
keys: [
[5, { ...F.BALL, y: -120, l: 44 }],
[6, { ...SHELL_, rot: 14 }],
[9, { rot: -8 }],
[13, { rot: 4 }],
[50, { rot: 0 }]
]
}),
jB: J({
hit: "L",
st: 2,
ac: 14,
rc: 40,
dmg: 34,
hs: 20,
bs: 12,
kd: 1,
rank: 4,
reach: 430,
keys: [
[0, SHELL_],
[7, { rot: 13 }],
[15, { rot: -4 }],
[19, { ...F.BALL, y: -60, rot: 0, o: "main" }],
[27, { ...F.AIR, ...F.DROP, y: 0 }]
]
})
};
}
};

// ── 剣 Arnaud: a musketeer, a rapier. Upright, light on his feet, the longest and thinnest line of all; he wins by the distance ──
// ── The measure ──
// The last hand's breadth of his blade is worth more: 1.35 times, a dry high note, a white star, and a guard wears twice.
// Nearer, the blade only pushes. When the other one stands where his thrust (M) would reach with that end, the point shines.
const POINT_ = 250, // how much of the blade it is
PINK_ = "255,170,190";
Object.assign(SND, {
// the steel sings: one high note, short
ting(k = 1) {
tone(2637, 0.3, 0.13 * k);
tone(3951, 0.14, 0.05 * k);
noise(0.02, 6400, "highpass", 0.2 * k);
}
});
// a needle of light from A to B, thin at both ends, brightest two thirds of the way
const needle_ = (g, A, B, w, rgb, al, at = 0.66) => {
const dx = B[0] - A[0],
dy = B[1] - A[1],
L = Math.hypot(dx, dy) || 1,
nx = (-dy / L) * w,
ny = (dx / L) * w,
M = [A[0] + dx * at, A[1] + dy * at];
g.fillStyle = `rgba(${rgb},${al})`;
g.beginPath();
g.moveTo(A[0], A[1]);
g.lineTo(M[0] + nx, M[1] + ny);
g.lineTo(B[0], B[1]);
g.lineTo(M[0] - nx, M[1] - ny);
g.fill();
};
// a star of four needles, thin
const glint_ = (g, x, y, r, rgb, al, ro = 0) => {
for (let i = 0; i < 4; i++) {
const a = ro + (i * Math.PI) / 2,
z = r * (i % 2 ? 0.55 : 1),
E = [x + Math.cos(a) * z, y + Math.sin(a) * z];
needle_(g, [x, y], E, r * 0.075, rgb, al * 0.6, 0.06);
needle_(g, [x, y], [x + (E[0] - x) * 0.7, y + (E[1] - y) * 0.7], r * 0.045, "255,255,255", al, 0.06);
}
};
// where the point of his rapier is, and the way it looks
const point_ = p => {
const A = at2(p, p.b, ap(p.b.blade, 100, -2)),
B = at2(p, p.b, ap(p.b.blade, ...p.c.weapon.tip)),
L = Math.hypot(B[0] - A[0], B[1] - A[1]) || 1;
return { A, B, u: [(B[0] - A[0]) / L, (B[1] - A[1]) / L] };
};
// a thrust seen: the steel is a line of light, it goes on a little after the point. k: how far it has faded
const thrust_ = (g, p, k, z = 1) => {
const { A, B, u } = point_(p),
E = [B[0] + u[0] * 330 * z * k, B[1] + u[1] * 330 * z * k];
needle_(g, A, E, 13 * k * z, p.c.glow, 0.5 * k, 0.8);
needle_(g, A, E, 5 * k * z, "255,255,255", 0.95 * k, 0.8);
};
// his cape open in the air, thrown over the picture (the drawing of his sheet)
const cloak_ = (g, x, y, z, ro, al = 1, f = 1) => extra_("arnaud", g, "cape", x, y, z, ro, al, f);
// in a staged move: the needle of the thrust he is at
const needles_ = g => {
const p = scene_ && scene_.p,
m = p && p.shown;
if (!m || !m.point || !p.b || p.b.q.vis < 0.5) return;
const s = p.s - m.st;
if (s > -1.2 && s < 9) thrust_(g, p, s < 0 ? 0.6 : 1 - s / 9, 1.5);
};
// the eight thrusts of his super: [image, blow, side (-1: from behind him), how far, how high]; the ninth is the lunge
const NINE_ = [
[100, "M", 1, 0, 0],
[118, "down_", 1, 70, -1500],
[134, "jM", 1, 1010, -560],
[148, "jM", -1, 1010, -560],
[160, "cM", 1, 0, 0],
[170, "L", -1, 0, 0],
[179, "jM", -1, 1010, -640],
[187, "L", 1, 0, 0]
];
// what they leave: threads through one point, one for each, then the figure they make, a compass rose. It closes at the end
const ROSE_AT = [0, 90, 45, -45, 22.5, 67.5, -67.5, -22.5].map(a => (a * Math.PI) / 180);
const rose_ = (g, p, x, y, t) => {
const n = scene_.n || 0,
art = p.c.engraved,
shut = cl((t - 252) / 22),
k = 1 - shut * shut * shut * 0.97,
turn = shut * shut * 1.2,
w = 1 / Math.max(0.12, k);
if (!n || t > 274) return;
g.save();
g.translate(x, y);
g.rotate(turn);
g.scale(k, k);
const thread = (a, R_, u) => {
const s = Math.sin(t * 0.21 + a * 5) * 5 * (1 - shut),
c = Math.cos(a) * R_,
e = Math.sin(a) * R_;
for (const [lw, cc] of art
? [
[11, "rgba(246,238,220,.85)"],
[4.4, "rgba(188,52,74,1)"]
]
: [
[30, `rgba(${PINK_},.24)`],
[13, `rgba(${PINK_},.7)`],
[5, "rgba(255,240,244,1)"]
]) {
g.strokeStyle = cc;
g.lineWidth = lw * w * 0.9;
g.beginPath();
g.moveTo(-c, -e);
g.quadraticCurveTo(-Math.sin(a) * s, Math.cos(a) * s, -c + 2 * c * u, -e + 2 * e * u);
g.stroke();
}
};
const made = cl((t - 214) / 26);
// the points of the rose: a light side, a dark one
if (made > 0)
for (let i = 0; i < 16; i++) {
const a = (i * Math.PI) / 8,
z = i % 4 === 0 ? 1 : i % 2 === 0 ? 0.62 : 0.4,
L_ = 640 * z * made,
b = (art ? 104 : 132) * (i % 2 ? 0.8 : 1) * made;
for (const q of [-1, 1]) {
g.fillStyle = art
? q > 0
? `rgba(188,52,74,${0.75 * made})`
: `rgba(246,238,220,${0.9 * made})`
: `rgba(${q > 0 ? "255,232,238" : "214,58,98"},${(q > 0 ? 0.95 : 0.82) * made})`;
g.beginPath();
g.moveTo(0, 0);
g.lineTo(Math.cos(a) * L_, Math.sin(a) * L_);
g.lineTo(Math.cos(a + (q * Math.PI) / 8) * b, Math.sin(a + (q * Math.PI) / 8) * b);
g.fill();
}
}
for (let i = 0; i < Math.min(8, n); i++)
thread(ROSE_AT[i], i < 2 ? 760 : i < 4 ? 640 : 470, 1 - Math.pow(1 - cl((t - NINE_[i][0]) / 7), 3));
if (made > 0)
for (const q of [300, 326]) {
g.strokeStyle = art ? "rgba(188,52,74,.9)" : "rgba(255,232,238,.95)";
g.lineWidth = (q > 310 ? 3 : 6) * (art ? 1 : 1.7) * w;
g.beginPath();
g.arc(0, 0, q, -Math.PI / 2, -Math.PI / 2 + TAU * made);
g.stroke();
}
g.restore();
if (n > 8) glint_(g, x, y, 300 * (0.5 + 0.5 * shut + 0.1 * Math.sin(t * 0.5)), art ? "188,52,74" : PINK_, 1, turn);
};
// ── his hat, when it is not on his head (`bare`, body.js) ──
// where it sits, in the room; how it leans
const hatAt_ = p => {
const J = p.body.look.R.joints.hat;
return at2(p, p.b, ap(p.b.HAT, J[0], J[1] - 14));
};
// the hat alone, its plume behind it. f: the side it looks at
const hat_ = (g, x, y, f, ro) => {
g.save();
g.translate(x, y);
g.rotate(ro);
extra_("arnaud", g, "plume", -f * 250, -110, 2.1, 0, 1, f < 0 ? 1 : -1);
extra_("arnaud", g, "hat", 0, 0, 1.62, 0, 1, f < 0 ? 1 : -1);
g.restore();
};
// the same in ink, for the final blow, where everybody is a shape
let hatInk_ = null;
const hatShape_ = (g, x, y, f, ro, al) => {
if (!hatInk_) {
hatInk_ = mk(640, 480);
const c = hatInk_.getContext("2d");
c.scale(0.5, 0.5);
hat_(c, 640, 560, 1, 0);
c.globalCompositeOperation = "source-in";
c.fillStyle = "rgb(11,8,15)";
c.fillRect(0, 0, 1280, 960);
}
g.save();
g.translate(x, y);
g.rotate(ro);
g.scale(2 * f, 2);
g.globalAlpha = al;
g.drawImage(hatInk_, -320, -280);
g.restore();
};
// in his super: it goes up, out of sight, and is back on his head at HAT_ON
const HAT_ON = 354;
const flying_ = (g, p, t) => {
const h = scene_.hat,
f = p.f;
if (!h) return;
if (h.back) {
const [x, y] = hatAt_(p),
u = cl((t - HAT_ON + 42) / 42);
// (a leaf: it swings, less and less, and lands straight)
if (u > 0)
hat_(g, x + Math.sin(u * 9.4) * 190 * (1 - u), lerp(y - 1350, y, u * (0.8 + 0.2 * u)), f, Math.cos(u * 9.4) * 0.34 * (1 - u));
return;
}
const k = t - h.t;
if (k < 60) hat_(g, h.at[0] - f * k * 5, h.at[1] - 92 * k + 0.52 * k * k, f, -f * k * 0.21);
};
// ── the lamps of the bridge: one light dies at each of the nine thrusts, the great rose of the church last; they are all lit again
// when his hat is back. Over each one the darker of two colours is kept, the picture's or the night's:
// the glass and its glow go out, the bars and the walls that were dark stay as they are
// [thrust, x, y, half width, half height, how far: 0 a pane near us, 1 one in the haze, 2 the glow of a lamp on what is around it] in the
// arena's `main` picture; `near`: in its near one (../arenas/)
const LAMPS_ = [
[0, 602, 660, 19, 32, 1],
[0, 590, 665, 120, 130, 2],
[1, 1551, 655, 19, 32, 1],
[1, 1560, 660, 125, 135, 2],
[2, 376, 356, 34, 31, 0],
[2, 370, 665, 40, 42, 0],
[3, 1648, 521, 30, 31, 0],
[3, 1800, 512, 30, 32, 0],
[3, 1958, 505, 30, 33, 0],
[4, 312, 810, 88, 44, 0],
[4, 20, 632, 32, 50, 0],
[5, 1884, 810, 140, 48, 0],
[5, 1744, 762, 16, 20, 0],
[6, 1604, 650, 36, 43, 0],
[6, 1809, 642, 35, 42, 0],
[6, 2022, 636, 36, 45, 0],
[6, 1739, 378, 34, 12, 0],
[6, 1956, 363, 38, 13, 0],
[6, 1812, 342, 76, 80, 0, 1],
[6, 1812, 342, 200, 200, 2, 1],
[7, 705, 682, 138, 44, 1],
[7, 1262, 716, 52, 38, 1],
[7, 1465, 690, 38, 70, 1],
[7, 887, 744, 9, 11, 1],
[7, 1097, 743, 9, 11, 1],
[7, 935, 790, 9, 11, 1],
[7, 1143, 868, 20, 15, 1],
[7, 1215, 795, 22, 10, 1],
[8, 921, 610, 31, 31, 1],
[8, 867, 628, 13, 31, 1],
[8, 978, 623, 13, 31, 1],
[8, 867, 742, 15, 21, 1],
[8, 922, 737, 15, 27, 1],
[8, 978, 742, 15, 21, 1],
[8, 1122, 624, 64, 38, 1]
],
outs_ = {};
const lamps_ = (W, H, gy, par, al) => {
const T = scene_.t,
n = Math.max(W * 1.16, (H * 2048) / 1152) / 2048,
bs = Math.max(W * 1.12, H * 1.42) / 1536,
s = bs * 0.75;
if (!outs_.t) {
outs_.x = gl.getExtension("EXT_blend_minmax");
// the night's colour in the middle, white at the edges: white changes nothing
outs_.t = [
[66, 74, 104],
[112, 120, 138],
[126, 104, 112]
].map((C, i) => {
const c = mk(64, 64),
g = c.getContext("2d"),
I = g.createImageData(64, 64);
for (let k = 0; k < 4096; k++) {
const x = Math.abs((k % 64) - 31.5) / 31.5,
y = Math.abs((k >> 6) - 31.5) / 31.5,
d = i < 2 ? cl((Math.max(x, y) - 0.78) / 0.22) : cl(Math.hypot(x, y)),
u = d * d * (3 - 2 * d);
C.forEach((v, j) => (I.data[4 * k + j] = lerp(v, 255, u)));
I.data[4 * k + 3] = 255;
}
g.putImageData(I, 0, 0);
return tex(c);
});
}
if (!outs_.x || al < 0.9) return;
gl.blendEquation(outs_.x.MIN_EXT);
LAMPS_.forEach(([i, x, y, w0, h0, far, near], j) => {
const t = T - (i < 8 ? NINE_[i][0] : 212);
// (it flickers once, then it is out; back, they run from one end of the quay to the other)
if (t < 0 || (t > 2 && t < 5) || T > HAT_ON + 2 + j * 0.5) return;
const z = near ? n : s,
w = w0 * 1.2,
h = h0 * 1.2,
X_ = near ? W / 2 - 1024 * n + par * 0.3 : W / 2 - 768 * bs + par * 0.15,
Y_ = near ? Math.min(0, (gy - H * 0.87) * 0.2) - H * 0.1 : gy - 800 * bs;
draw(outs_.t[far], [(z * w) / 32, 0, X_ + z * (x - w), 0, (z * h) / 32, Y_ + z * (y - h)], 64, 64, 0, { far: 0.001 });
});
gl.blendEquation(gl.FUNC_ADD);
};
const GLOVE_LIFE = 6;
const arnaudKit = {
// is the other one at the end of this thrust, neither nearer nor out of it?
measured: (p, o, m) => !!m.point && (o.x - p.x) * p.f > m.reach + (o.c.hurt || 150) - POINT_,
// how far from him his thrust touches, the step it takes included
span: p => {
const m = p.c.mv.M;
return m.reach + (m.step_ = m.step_ || evalAnim(m.anim, m.st + 1, {}).x * p.c.size);
},
touch(p, o, m, g) {
if (m.key === "jS") p.k.hop = 1;
if (!g) arnaudKit.duel(p, o, m);
if (!m.point) return;
const far = arnaudKit.measured(p, o, m);
// (read by land() right after: near, he is pushed back to where the blade is long enough)
m.push = far ? 420 : 2100;
if (!far) return;
did(p, "measure");
if (g) o.gd -= m.gd || (m.big ? 24 : m.rank > 1 ? 14 : 8);
else hurt(p, o, m.dmg * 0.35);
const { B } = point_(p);
SND.ting(m.big ? 1.3 : 1);
P_("flare", B[0], B[1], 0.26, 80, 420, { e: 0.3 });
fx.push({ c: "line", x: B[0], y: B[1], an: Math.PI / 2, k: 0.42, a: 0, l: 0.2, rgb: "255,255,255" });
},
// the glove on the ground: whoever touches the other first hits harder
duel(p, o, m) {
const q = STAND.find(q => q.glove && q.t < q.life && q.down);
if (!q) return;
q.t = q.life + 1;
hurt(p, o, ((m && m.dmg) || 40) * 0.3);
did(p, "duel");
washIt(PINK_, 0.35);
ring(o.x, F0 + o.y - 820, 900, PINK_, 0.45);
P_("shock", o.x, F0 + o.y - 820, 0.4, 100, 760, { rgb: PINK_, e: 0.4 });
SND.ting(1.6);
SND.bell();
say4(p, "Touché", "good");
},
hurt(p, o, m) {
if (m) arnaudKit.duel(o, p, m);
},
// the head is gone, and the hat before it: it goes its own way, and settles on the ground
headless(p, o, H) {
p.body.bare = true;
const [x, y] = hatAt_(p),
f = p.f;
stand_({
x,
y,
a: 0,
vx: H.vx * 0.5 - f * 260,
vy: H.vy * 0.8,
life: 30,
step(q, d) {
if (q.y >= F0 - 60) return;
q.vy = Math.min(q.vy + 3300 * d, 760);
q.x += (q.vx + Math.sin(q.t * 5) * 300 * (q.vy > 0)) * d;
q.y = Math.min(F0 - 60, q.y + q.vy * d);
q.a = q.y < F0 - 60 ? (q.vy < 0 ? q.a - f * 8 * d : Math.cos(q.t * 5) * 0.4) : 0;
},
draw(g, q) {
if (inkT < 0.99) hat_(g, q.x, q.y, f, q.a);
if (inkT > 0.01) hatShape_(g, q.x, q.y, f, q.a, inkT);
}
});
},
step(p, o, d) {
const k = p.k,
m = p.mv;
// (a staged move cut short leaves him his hat)
if (p.body.bare && !p.body.cutAt) p.body.bare = false;
// both boots on his head: he bounces off it, up and back, and may strike again
if (k.hop) {
k.hop = 0;
if (p.st === "move" && m && m.dive) {
setSt(p, "air", "flipB", 3);
p.y = Math.min(p.y, -500);
p.vy = -3300;
p.vx = -p.f * 620;
p.air = {};
SND.swish(0.6);
did(p, "bounce");
}
}
// behind the cape: one blow, one shot, swallowed
if (p.st === "move" && m && m.cloak && p.s >= m.cloak[0] && p.s <= m.cloak[1] && !k.ate) {
const q = shots.find(q => q.own === o && q.t < 9 && Math.abs(q.x - p.x) < 620),
w = o.mv,
blow_ =
o.st === "move" && w && !w.noHit && !w.counter && !w.grab && o.s >= w.st - 1 && o.s <= w.st + (w.ac || 0) && touches(o, p, w);
if (q || blow_) {
k.ate = 1;
if (q) q.t = 99;
else if (o.y === 0) {
setSt(o, "hit", "recoil", 3);
o.stunT = 40;
o.vx = 0;
}
did(p, "swallow");
gain(p, 16);
hs = Math.max(hs, 7);
SND.drum(0.5);
SND.swish(1.4);
say4(p, "Swallowed", "good");
smoke_(p.x + p.f * 300, F0 - 760, 6, 900, { s: 120 });
}
}
if (p.st !== "move") k.ate = 0;
},
draw(p, o, g, t) {
const m = p.mv,
art = p.c.engraved;
if (!p.b || p.b.q.vis < 0.5) return;
if (p.st === "move" && m && m.point) {
const s = p.s - m.st;
if (s > -1.2 && s < 8) thrust_(g, p, s < 0 ? 0.6 : 1 - s / 8, m.big ? 1.3 : 1);
}
// the measure: the point shines while the other one stands where it would bite
const D = (o.x - p.x) * p.f - arnaudKit.span(p) - (o.c.hurt || 150);
k_: if (free(p) && p.y === 0 && phase === "fight" && !down_(o)) {
p.k.lit = (p.k.lit || 0) + ((D < 20 && D > -POINT_ ? 1 : 0) - (p.k.lit || 0)) * 0.3;
if (p.k.lit < 0.05) break k_;
const { B } = point_(p),
z = p.k.lit * (0.86 + 0.14 * Math.sin(t * 17));
glint_(g, B[0], B[1], 230 * z, art ? "150,40,60" : p.c.glow, 0.95 * p.k.lit, 0.12 * Math.sin(t * 3));
} else p.k.lit = 0;
if (p.st === "move" && m && m.cloak) arnaudKit.cloak(p, g, m);
},
// the cape goes over him, from behind his shoulder to the ground on the other side
cloak(p, g, m) {
const [a, z] = m.cloak,
u = (p.s - a + 3) / (z - a + 6);
if (u < 0 || u > 1) return;
const e = u < 0.5 ? 2 * u * u : 1 - Math.pow(2 - 2 * u, 2) / 2,
x0 = p.k.capeX === undefined ? p.x : p.k.capeX,
f = p.k.capeF || p.f;
cloak_(
g,
x0 + f * (-260 + 900 * e),
F0 - 760 - 330 * Math.sin(u * Math.PI),
1.1 + 1.5 * Math.sin(u * Math.PI),
f * (-0.9 + 1.9 * e),
cl(u * 7) * cl((1 - u) * 5),
-f
);
},
play(p, o, a, c, d) {
if (!level || p.y < 0 || !free(p) || p.flurry > 0) return;
const D = Math.abs(o.x - p.x),
far = arnaudKit.span(p) + (o.c.hurt || 150),
at = D < far && D > far - POINT_ + 30,
open = !(o.inv > 0) && !down_(o) && o.y === 0;
// too near for his blade: a boot, or a step back
if (c.cmd && /^[LM]$/.test(c.cmd.id) && !c.down && D < far - POINT_ - 60 && !p.combo && Math.random() < 0.25 + 0.2 * level) {
if (D < 900 && Math.random() < 0.5) c.cmd = { id: "K", s: 0 };
else {
c.cmd = null;
c.dir = a.dir = -p.f;
}
return;
}
if (c.cmd || c.down || a.hold > 0) return;
// at the measure: he does not wait
if (at && open && Math.random() < d * (1.2 + 1.6 * level)) c.cmd = { id: Math.random() < 0.6 ? "M" : "L", s: 0 };
else if (!at && D < far + 420 && D > far && Math.random() < 0.5) c.dir = p.f;
else if (D < far - POINT_ - 200 && c.dir !== p.f && Math.random() < 0.6) c.dir = -p.f;
},
against(p, o, a, c, d) {
// he stands where the point shines: in, under it, or away. While a glove lies there, the first to touch gains by it
if (!level || c.cmd || !free(o) || o.y < 0 || o.flurry > 0) return;
const D = Math.abs(o.x - p.x),
far = arnaudKit.span(p) + (o.c.hurt || 150),
glove = STAND.some(q => q.glove && q.down);
if (D < far + 60 && D > far - POINT_ && Math.random() < d * (0.5 + 0.7 * level) * (glove ? 1.8 : 1)) c.cmd = { id: "dash", s: 0 };
}
};
// the glove, thrown as a challenge: it turns in the air, falls between the two of them and lies there
const glove_ = (p, x1, sec) => {
const x0 = p.x + p.f * 300,
f = p.f;
STAND = STAND.filter(q => !q.glove);
stand_({
glove: 1,
own: p,
x: x1,
life: GLOVE_LIFE + sec,
step(q) {
if (q.t < sec || q.down) return;
q.down = 1;
SND.fist(0.5);
SND.ting(0.5);
smoke_(q.x, F0 - 20, 4, 500, { flat: 1, s: 70 });
ring(q.x, F0 - 6, 420, PINK_, 0.5, 0.18);
},
draw(g, q, u) {
const k = Math.min(1, q.t / sec),
x = lerp(x0, q.x, k),
y = q.down ? F0 - 26 : lerp(F0 - 980, F0 - 26, k * k) - 260 * Math.sin(k * Math.PI),
al = cl((q.life - q.t) * 3);
if (q.down) {
// it is wanted: a ring of rose breathes on the ground around it
const b = 0.5 + 0.5 * Math.sin(q.t * 6);
g.strokeStyle = `rgba(${PINK_},${(0.35 + 0.35 * b) * al})`;
g.lineWidth = 7;
g.beginPath();
g.ellipse(q.x, F0 + 2, 190 + 26 * b, 30 + 4 * b, 0, 0, TAU);
g.stroke();
}
extra_("arnaud", g, "glove", x, y, q.down ? 1.15 : 1.25, q.down ? -0.25 * f : k * 11 * f, al, -f);
}
});
};
CH.arnaud = {
name: "ARNAUD",
kanji: "剣",
style: "Rapier",
line: "The longest and thinnest blade: he strikes from where you cannot answer, and fears you near him.",
superName: "Neuf Points",
own: {
name: "The measure",
keys: ["M"],
text: "Touch with the very end of the blade: it bites harder, and a guard wears twice. The point shines when the other stands there.",
did: "measure"
},
size: 1,
hp: 940,
power: 1.1, // little life, a guard that wears, slow to take his blade back: what lands must count
walk: 780,
back: 690,
jump: 2400,
w: 560,
tall: 1400,
hurt: 140,
exact: 1,
frail: 1.25, // a rapier stops little: his guard wears faster
kit: arnaudKit,
glow: PINK_,
core: "255,240,244",
stars: [3, 5, 2],
// deep: a point that would go in the ground is held flatter (pose.js)
weapon: { tip: [820, 0], near: [600, 0], butt: -78, deep: 4, slide: 0 },
S: { y: -58, p: 3, l: 4, n: -3, tw: 0.15, Su: -34, Sf: 40, w: 8, Nu: -136, Nf: 74, N: "grip", Lx: 150, Rx: -150, Rr: -12 },
C: { y: -330, p: 10, l: 24, n: -18, Su: -22, Sf: 40, w: 14, Lx: 190, Rx: -210, Rr: -30 },
AIR: { l: 10, p: 4, Lh: -40, Ln: 60, Rh: -100, Rn: 56, Lr: -30, Rr: -46, Su: 6, Sf: 36, w: 26, Nu: 150, Nf: 20 },
TUCK: { Lh: 0, Ln: 100, Rh: -30, Rn: 112, l: 18 },
BALL: { Lh: 14, Ln: 122, Rh: -2, Rn: 126, l: 40, n: 26, Su: -50, Sf: 60, w: 40, Nu: -60, Nf: 80 },
DROP: { Lh: -66, Ln: 26, Rh: -98, Rn: 34, Lr: -30, Rr: -42, l: 6 },
GUARD: { y: -76, l: 6, p: 2, n: -4, tw: 0.4, Su: -30, Sf: 104, w: 108, Nu: -24, Nf: 96, Lx: 130, Rx: -165, o: "front" },
CGUARD: { y: -330, l: 20, p: 10, n: -14, tw: 0.4, Su: -20, Sf: 98, w: 104, Nu: -20, Nf: 90, Lx: 180, Rx: -200, Rr: -30, o: "front" },
JOLT: { Su: -44, Sf: 118, w: 122 },
PARRY: { y: -70, l: -4, tw: -0.25, Su: -50, Sf: 92, w: 96, Nu: -150, Nf: 60, Lx: 130, Rx: -165, f: "calm" },
BEAT: [
[{ w: 112 }, { y: -80, l: 12, tw: 0.5, Su: -12, Sf: 26, w: 30, x: 40 }, { w: 22 }],
[{ Su: -80, w: -30 }, { y: -40, l: -4, tw: 0.2, Su: 48, Sf: 30, w: 60, x: 24 }, { w: 72 }],
[{ Su: 10, Sf: 76, w: 120 }, { y: -120, l: 24, tw: 0.4, Su: -52, Sf: 24, w: -34, x: 30 }, { w: -44 }]
],
G: { s: 140, up: 40, run: 240, runUp: 120 },
RUN: { y: -90, l: 30, p: 14, n: 4, Su: -140, Sf: 60, w: -20, Nu: -170, Nf: 30 },
stride: { a: { Nu: -150, Nf: 40 }, b: { Nu: -180, Nf: 20 } },
gait: { bob: 14, sway: 1.2 },
place: "bridge",
last: { move: "H", from: 1500, line: -0.04 },
ai: { far: ["sp1", "sp1", "sp3"] },
rush: { keys: ["L", "M", "cM", "L", "K", "M"], gap: 17, end: "cH" },
shot(g, s, t) {
if (s.kind !== "glove") return false;
extra_("arnaud", g, "glove", s.x, F0 - s.h, 1.4, s.f * s.t * 26, 1, -s.f);
if (Math.random() < 0.5) P_("dot", s.x, F0 - s.h, 0.3, 10, 2, { rgb: PINK_, vx: rnd(-90, 90), vy: rnd(-90, 90) });
return true;
},
po(S, C, c, back) {
return {
// on the balls of his feet: he never quite stands still
stand: cycle(
S,
[
[0, { y: S.y, l: S.l, w: S.w, Su: S.Su, Nu: S.Nu }],
[0.25, { y: S.y + 14, w: S.w + 2 }],
[0.5, { y: S.y - 4, l: S.l + 1.4, w: S.w - 1.5, Su: S.Su - 2, Nu: S.Nu - 3 }],
[0.75, { y: S.y + 12, w: S.w + 1 }]
],
104
),
// the salute: the hilt to his lips, the blade cuts the air, on guard
intro: c(
[
[18, {}],
[30, { Su: -40, Sf: 128, w: 92, l: -4, n: 2 }],
[46, { n: 8, f: "closed" }],
[52, { f: "calm" }],
[57, { Su: -40, Sf: 14, w: -42, l: 4, N: "grip" }, "x"],
[64, { w: -46 }],
[80, { ...S }, "s"]
],
84,
{ ...S, y: 0, p: 0, l: -2, n: 0, tw: 0, Su: -78, Sf: 20, w: -50, Nu: -124, Nf: 60, Lx: 84, Rx: -84, Rr: 0 }
),
// a bow, the near arm open, then up again, the blade on his shoulder
win: c(
[
[16, { y: 0, l: -4, n: 2, Su: -40, Sf: 128, w: 92, Nu: -130, Nf: 20, Lx: 100, Rx: -90, Rr: 0, f: "calm" }],
[30, {}],
[
46,
{ y: -120, l: 50, p: 18, n: 26, ht: 6, Su: 168, Sf: 10, w: 200, Nu: -60, Nf: 60, N: "open", Lx: 220, Rx: -130, f: "closed" }
],
[66, { l: 54 }],
[88, { y: -4, l: -4, p: -2, n: -6, ht: 0, Su: -76, Sf: 26, w: -56, Nu: -124, Nf: 70, N: "rest", Lx: 110, Rx: -80, f: "calm" }]
],
1e6
),
// before a duel: the hilt to his lips, then the blade down
salute_: c(
[
[9, { y: -8, l: -4, n: 2, tw: 0, Su: -40, Sf: 128, w: 92, Nu: -130, Nf: 40, Lx: 96, Rx: -96, Rr: 0 }],
[26, { n: 9, f: "closed" }],
[30, { f: "calm" }],
[35, { Su: -36, Sf: 12, w: -40, n: 0 }, "x"],
[50, { w: -44 }]
],
1e6
),
// two fingers under the brim, and the hat goes up over the houses; he looks at it leave
toss_: c(
[
[7, { y: -30, l: 6, n: 6, Nu: 50, Nf: 84, N: "open", Su: -70, Sf: 30, w: -46, Lx: 110, Rx: -100, Rr: 0, o: "front" }],
[10, { y: -90, l: 8, Nu: 40, Nf: 92 }],
[15, { y: 0, l: -10, n: -16, Nu: 94, Nf: 6, f: "shout", o: "up" }, "x"],
[30, { Nu: 98, n: -20 }],
[44, { ...S, f: "calm", o: "" }, "s"]
],
1e6
),
// the blade goes home along his hip, without a look: the click
sheathe_: c(
[
[10, { y: -30, p: 0, l: 2, n: 4, tw: 0, Su: -30, Sf: 70, w: 70, Nu: -128, Nf: 60, Lx: 100, Rx: -100, Rr: 0 }],
[15, { Su: -40, Sf: 14, w: -34 }, "x"],
[24, { w: -38 }],
[36, { Su: -84, Sf: 96, w: -112, tw: -0.3, n: 14, f: "closed" }],
[40, { w: -126 }],
[41, { vis: 0, S: "grip" }],
[48, { Su: -96, Sf: 92, l: 6 }],
[52, { Su: -98, l: 4 }]
],
1e6
),
// all is over: the hat is back (2), he gives under it, then two fingers to the brim
brim_: c(
[
[1, {}],
[4, { y: -46, l: 6, n: 8, ht: 7 }, "x"],
[9, { y: 0, l: 1, n: -2, ht: -3 }],
[20, { y: -6, n: 8, ht: 2, Nu: 6, Nf: 72, N: "open", o: "front" }],
[34, { n: 14, ht: 5, f: "calm" }]
],
1e6,
{
...S,
y: -10,
p: 0,
l: 2,
n: -6,
tw: 0,
Su: -98,
Sf: 92,
w: -126,
vis: 0,
S: "grip",
Nu: -128,
Nf: 60,
Lx: 100,
Rx: -100,
Rr: 0,
f: "closed"
}
),
// on one knee, the point in the ground
kneel_: c(
[
[2.4, { y: -400, l: 30, n: 10, Su: -66, Sf: 10, w: -84, Lx: 190, Rk: 0.95, Rh: -104, Rn: 92, Rr: -76, Nu: -170, Nf: 20 }, "x"],
[16, { y: -370, l: 22, n: 20, f: "closed" }],
[34, { ...S, Rk: 0, f: "calm" }, "s"]
],
1e6
),
// the dagger goes to look for the other blade
grab: c(
[
[4, { Lx: S.Lx + 110, x: 60, y: -110, l: 20, tw: -0.7, Nu: 2, Nf: 14, Su: -150, Sf: 70, w: 40, f: "shout" }, "x"],
[12, { Nu: -4 }],
[18, { Lx: S.Lx + 110 }],
[23, { Ly: 20 }],
[29, { ...back, x: 60, Lx: S.Lx + 60, Rx: S.Rx + 60 }, "s"]
],
29
),
// it holds: the other arm is pulled down, the hilt goes to the jaw, the boot sends him away
lock_: c(
[
[6, { y: -150, l: 14, tw: -0.8, Nu: -34, Nf: 30, Su: -150, Sf: 100, w: 70 }],
[14, { y: -190, l: 20, tw: -1, Nu: -60, Nf: 34, Su: -158, Sf: 110, w: 76 }],
[19, { y: -60, l: 0, p: -4, n: -8, tw: 0.9, Su: 10, Sf: 64, w: 128, Nu: -110, Nf: 60, Lx: S.Lx + 90, Rr: -40, f: "shout" }, "x"],
[27, { w: 134 }],
[35, { Lk: 1, Lh: 14, Ln: 104, Lr: 10, l: 4, Su: -110, Sf: 60, w: 70, o: "kick" }],
[39, { l: -22, p: -14, n: 10, Lh: 16, Ln: 2, Lr: 30, Su: -132, w: 60 }, "x"],
[46, { l: -20 }],
[52, { Lh: 0, Ln: 90, l: 2, p: 2 }],
[62, { ...back, Lk: 0 }, "s"]
],
62
)
};
},
scenes: {
// the throw: his blade held in the dagger, the hilt in the jaw, the boot
throw: {
len: 74,
steps: o =>
steps_(
[
0,
(p, v) => {
act(p, "lock_", 2);
act(v, "held", 3);
v.f = -p.f;
look_("mid", 800, 1750, 9);
SND.steel(0.8);
}
],
[
19,
(p, v, k) => {
const [x, y] = [v.x - p.f * 40, F0 - 1120];
k(o.dmg * 0.45);
act(v, "hitH", 1);
bang(p, x, y, 1.2, { hit: "S" });
SND.steel(1);
hs = 9;
shk = 14;
}
],
[
39,
(p, v, k) => {
k(o.dmg * 0.55);
bang(p, v.x - p.f * 60, F0 - 760, 1.5, { hit: "L" });
act(v, "fly", 1);
v.y = -4;
v.vy = -1050;
v.vx = p.f * 1300;
hs = 9;
shk = 18;
look_("mid", 760, 2200, 9);
}
],
[66, () => {}]
),
each: (p, v, t, f) => {
if (t < 36) p.x = glide_(p.x, v.x - p.f * (t < 15 ? 560 : 470), 0.2, f);
}
},
// Botte, stronger: the shoulder, the knee, the heart. Three lines of light, then he is still
botte: {
len: 128,
beats: [66],
k: 1.5,
steps: () =>
steps_(
[
0,
(p, v) => {
stage_("speed", PINK_);
v.f = -p.f;
act(v, "hitH", 2);
v.ts = 9;
v.tk = 0.24;
look_("mid", 860, 1700, 12, 0.03 * p.f);
SND.wind();
}
],
cut_(16, "M", { dmg: 22, lead: 5, hs: 5, v: "hitH", fx: (p, v, x, y) => (SND.ting(), line_(x, y, 0, 1.6, "255,255,255", 0.5)) }),
cut_(33, "cM", {
dmg: 22,
lead: 5,
hs: 5,
v: "hitL",
fx: (p, v, x, y) => (SND.ting(1.2), line_(x, y, 0.06, 1.6, "255,255,255", 0.5))
}),
[
40,
(p, v) => {
act(p, "H", 5);
p.x = v.x - p.f * (m_(p, "H").reach + 330);
look_("mid", 860, 1750, 8, -0.05 * p.f);
slow_(0.3, 0.45);
SND.drum(0.6);
}
],
[60, () => look_("mid", 800, 2000, 16)],
[
66,
(p, v, k) => {
k(58);
v.ts = 0;
const y = F0 - 800;
SND.ting(2);
SND.steel(1.2);
bang(p, v.x, y, 1.5, m_(p, "H"));
line_(v.x, y, 0, 3.4, "255,255,255", 0.6);
line_(v.x, y, 0, 2.6, p.c.glow, 0.7);
crash_(p, v.x, y, 0.7, { hs: 15 });
stage_("burst", PINK_);
act(v, "fly", 1);
v.y = -4;
v.vy = -1300;
v.vx = p.f * 1500;
}
],
[90, () => stage_("burst", PINK_, 0)]
),
over: g => needles_(g),
each: (p, v, t) => {
// the last one waits at the end of its wind-up
if (t > 40 && t < 60) p.s = Math.min(p.s, 13.6);
if (t >= 60 && t < 64 && p.s < 14) jumpTo(p, 14);
}
},
// Moulinet, stronger: they rise together, he turns round him, then the point straight down
moulinet: {
len: 146,
beats: [78],
k: 1.5,
steps: () =>
steps_(
[
0,
(p, v) => {
stage_("moon", PINK_);
act(v, "fly", 2);
v.y = Math.min(v.y, -300);
v.vy = 0;
act(p, "sp22", 2);
jumpTo(p, 6);
look_(v, () => -v.y + 640, 2300, 9);
SND.wind();
scene_.y0 = v.y;
}
],
...[9, 16, 23, 30, 37, 44].map((t, i) => [
t,
(p, v, k) => {
const y = F0 + v.y - 640,
an = [-0.5, 0.7, -1.1, 0.15, 1.2, -0.2][i] * p.f;
k(11);
v.flash = 0.6;
hs = 2;
shk = Math.max(shk, 7);
SND.steel(0.5);
SND.swish(0.8);
line_(v.x, y, an, 1.5, "255,255,255", 0.4);
P_("leaf", v.x, y, 0.34, 300, 760, { ro: an, rgb: p.c.glow, al: 0.7, e: 0.25 });
sparks_(v.x, y, 8, 2600, p.c.glow);
if (i % 2) act(v, "fly", 2);
}
]),
[
54,
(p, v) => {
act(p, "down_", 4);
p.gT = 0.6;
slow_(0.42, 0.32);
look_(v, () => -v.y + 1150, 2900, 9, 0.06 * p.f);
SND.slowIn();
}
],
[
78,
(p, v, k) => {
const y = F0 + v.y - 620;
k(52);
SND.ting(1.8);
bang(p, v.x, y, 1.4, { hit: "W" });
line_(v.x, y, Math.PI / 2, 3, "255,255,255", 0.5);
crash_(p, v.x, y, 0.7, { hs: 14 });
v.vy = 6400;
look_(v, () => Math.max(740, -v.y + 500), 2500, 14);
}
],
[
89,
p => {
quake(p, 40, 34);
ring(p.x, F0, 1000, p.c.glow, 0.6, 0.2);
stage_("moon", PINK_, 0);
}
],
[
96,
p => {
p.y = 0;
act(p, "kneel_", 3);
SND.step();
}
],
[116, () => {}]
),
over: g => needles_(g),
each: (p, v, t, f) => {
if (t < 78) {
v.y = scene_.y0 - 1150 * sm01(0, 52, t) - 60 * Math.sin(t * 0.1);
v.vy = 0;
// round and round, from one side to the other
if (t < 52) {
if (p.s > 19.8) jumpTo(p, 6 + ((p.s - 6) % 7.2));
p.y = v.y + 60;
p.x = glide_(p.x, v.x - p.f * 470 * Math.cos(t * 0.22), 0.4, f);
} else {
p.x = glide_(p.x, v.x - p.f * 60, 0.24, f);
p.y = glide_(p.y, v.y - 1080, 0.2, f);
if (t < 74) p.s = Math.min(p.s, 6);
else if (p.s < 7) jumpTo(p, 7);
}
if (t >= 74) p.y = lerp(v.y - 1080, v.y - 860, cl((t - 74) / 4));
} else if (t < 96) p.y = Math.min(0, p.y + 150 * f);
}
},
// La Cape, stronger: it takes the whole picture. When it has passed, he is behind him, and it is over
cape: {
len: 150,
beats: [84],
k: 1.5,
steps: () =>
steps_(
[
0,
(p, v) => {
act(v, "stun", 3);
v.ts = 9;
v.tk = 0.2;
v.f = -scene_.f0;
scene_.x = v.x;
look_("mid", 800, 2100, 12);
SND.swish(1.6);
SND.wind();
}
],
[
15,
(p, v) => {
// under the cloth: he goes round him
stage_("void");
p.f = scene_.f0;
p.x = v.x + p.f * 780;
act(p, "sheathe_", 1);
jumpTo(p, 15);
SND.drum(0.7);
hs = 0;
}
],
[34, p => look_(p, 860, 1300, 4, -0.02 * p.f)],
[58, () => look_("mid", 800, 1700, 9)],
[
59,
() => {
SND.steel(0.7);
SND.ting(0.8);
}
],
...[64, 69, 74].map((t, i) => [
t,
(p, v) => {
const y = F0 - 820 + [-230, 60, -80][i],
an = [0.5, -0.62, 0.05][i] * p.f;
line_(v.x, y, an, 2, "255,255,255", (90 - t) / 60);
P_("leaf", v.x, y, (88 - t) / 60, 700, 860, { ro: an, rgb: p.c.glow, al: 0.6, e: 0.1 });
SND.steel(0.4);
}
]),
[
84,
(p, v, k) => {
k(74);
v.ts = 0;
SND.ting(2);
SND.bell();
stage_("burst", PINK_);
crash_(p, v.x, F0 - 820, 0.9, { n: 7 });
for (let i = 0; i < 3; i++) fxSlash(v.x, F0 - 820, [0.5, -0.62, 0.05][i], 1900, p.c.glow, 1.3);
act(v, "fly", 1);
v.y = -4;
v.vy = -1500;
v.vx = -p.f * 420;
look_("mid", 860, 2200, 10);
}
],
[116, () => stage_("void", "", 0)]
),
over(g, p, v, t) {
// (in the room: from his side of it to the other, wide enough for any window)
if (t > 31) return;
const u = t / 31,
f = scene_.f0,
z = 3 + 6.5 * Math.sin(u * Math.PI),
x = cam.x + f * lerp(-3300, 3300, u < 0.5 ? 2 * u * u : 1 - 2 * (1 - u) * (1 - u));
cloak_(g, x, F0 - 760, z, f * (-0.5 + u * 1.2), 1, -f);
cloak_(g, x - f * 900 * Math.sin(u * Math.PI), F0 - 900, z * 1.05, f * (0.4 + u * 1.1), 1, f);
},
each: (p, v, t) => {
if (t < 84) v.x = scene_.x;
}
},
// Le Gant, in his face: a duel, by the rules, on the quay. The first to touch
gant: {
len: 156,
beats: [92],
k: 1.6,
steps: () =>
steps_(
[
0,
(p, v) => {
v.f = -p.f;
act(v, "hitH", 1);
say4(p, "En garde", "good");
SND.fist(1);
look_(v, 1000, 1350, 14, 0.04 * p.f);
slow_(0.3, 0.4);
scene_.g = { x: v.x - p.f * 120, y: F0 - 1050 };
}
],
[
20,
(p, v) => {
stage_("bridge");
scene_.dusk = 0.2;
scene_.x = v.x;
act(p, "salute_", 5);
act(v, "stand", 8);
look_("mid", 800, 2450, 6);
SND.bell();
}
],
[
62,
p => {
act(p, "H", 7);
look_("mid", 800, 2050, 3);
SND.drum(0.8);
SND.wind();
}
],
[
82,
(p, v) => {
slow_(0.3, 0.35);
// the other one starts too, a moment late
act(v, "M", 5);
}
],
[
92,
(p, v, k) => {
const y = F0 - 800;
k(88);
washIt(PINK_, 0.5);
SND.ting(2);
SND.steel(1.2);
kanji("剣", "rgb(" + PINK_ + ")", 600);
bang(p, v.x, y, 1.5, m_(p, "H"));
line_(v.x, y, 0, 3.6, "255,255,255", 0.7);
crash_(p, v.x, y, 0.8, { hs: 18 });
ring(v.x, y, 1100, PINK_, 0.5);
act(v, "fly", 1);
v.y = -4;
v.vy = -1350;
v.vx = p.f * 1350;
look_("mid", 820, 2300, 12);
}
],
[126, () => stage_("bridge", "", 0)]
),
over(g, p, v, t) {
needles_(g);
const q = scene_.g;
if (!q || t > 60) return;
const k = cl(t / 26),
al = cl((60 - t) / 8);
extra_(
"arnaud",
g,
"glove",
q.x - p.f * 260 * k,
k < 1 ? lerp(q.y, F0 - 26, k * k) - 160 * Math.sin(k * Math.PI) : F0 - 26,
1.3,
-p.f * k * 5.8,
al,
-p.f
);
},
each: (p, v, t, f) => {
if (t > 14 && t < 60) p.x = glide_(p.x, v.x - p.f * (m_(p, "H").reach + 330), 0.12, f);
if (t > 62 && t < 84) p.s = Math.min(p.s, 13.6);
if (t >= 84 && t < 91 && p.s < 14) jumpTo(p, 14);
if (t > 82 && t < 92) v.s = Math.min(v.s, m_(v, "M").st - 3);
}
},
// Neuf Points: he salutes; nine thrusts, each leaves a thread of rose hanging in the air of the quay and a lamp dies; he puts the
// blade away, the threads close on him; then two fingers to the brim of the hat
super: {
len: 404,
beats: [274],
k: 3,
steps: () =>
steps_(
[
0,
(p, v) => {
stage_("bridge");
v.f = -p.f;
act(v, "hitH", 2);
v.ts = 9;
v.tk = 0.16;
scene_.x = v.x;
scene_.dusk = 0;
scene_.n = 0;
scene_.lamps = lamps_;
p.gT = 0.5;
look_("mid", 800, 2300, 10);
SND.wind();
}
],
[
12,
p => {
p.x = scene_.x - p.f * 1750;
act(p, "salute_", 6);
jumpTo(p, 4);
look_(p, 960, 1200, 14, 0.02 * p.f);
SND.bell();
}
],
[40, () => SND.swish(1)],
// his hat, thrown as high as the houses: he will be done before it is back
[50, p => act(p, "toss_", 5)],
[
63,
p => {
p.body.bare = true;
scene_.hat = { t: 63, at: hatAt_(p) };
look_(p, 1250, 1750, 12, 0.03 * p.f);
SND.swish(1.3);
SND.ting(0.8);
}
],
[
84,
p => {
look_("mid", 830, 2050, 12);
act(p, "stand", 6);
SND.drum(0.9);
}
],
// eight, faster and faster
...NINE_.map(([T, key, side, d, y], i) =>
cut_(T, key, {
dmg: 13,
side,
d,
y,
lead: i < 2 ? 6 : 4,
hs: i < 3 ? 6 : 3,
shk: 8,
v: i % 2 ? "hitL" : "hitH",
fx: () => {
scene_.n = i + 1;
scene_.dusk = (i + 1) * 0.07;
SND.ting(0.7 + i * 0.08);
if (i % 2 === 0) look_("mid", 830, 2050 - i * 40, 18, (i % 4 ? 1 : -1) * 0.035);
}
})
),
// the ninth, at the heart of it
[
193,
p => {
p.f = scene_.f0;
p.y = 0;
act(p, "H", 3);
p.x = scene_.x - p.f * (m_(p, "H").reach + 260);
look_("mid", 830, 1900, 10);
}
],
[
212,
(p, v, k) => {
k(24);
scene_.n = 9;
scene_.dusk = 0.72;
hs = 10;
shk = 14;
v.flash = 1;
SND.ting(1.6);
SND.steel(1);
star_(v.x, F0 - 820, 380, p.c.glow);
}
],
// silence
[
224,
(p, v) => {
v.tk = 0;
p.x = v.x - p.f * 900;
act(p, "sheathe_", 8);
jumpTo(p, 8);
look_({ x: v.x - p.f * 330 }, 860, 2350, 3.4);
SND.wind();
}
],
[
266,
() => {
SND.steel(0.8);
SND.star(5);
}
],
[
274,
(p, v, k) => {
const y = F0 - 820;
v.ts = 0;
v.tk = 1;
k(120);
kanji("剣", "rgb(" + PINK_ + ")", 900);
stage_("burst", PINK_);
crash_(p, v.x, y, 1.4, { n: 9, hs: 22 });
for (let i = 0; i < 8; i++) line_(v.x, y, (i * Math.PI) / 8, 3.2, i % 2 ? PINK_ : "255,255,255", 0.55);
petals_(v.x, y, 70, 3600, { l: 1.6 });
SND.gong();
SND.boom(1);
act(v, "fly", 1);
v.y = -4;
v.vy = -1900;
v.vx = p.f * 1150;
look_("mid", 960, 2700, 14);
}
],
[
308,
p => {
stage_("bridge");
scene_.dusk = 0.25;
act(p, "brim_", 4);
look_(p, 1180, 1850, 9);
scene_.hat = { back: 1 };
}
],
// the hat comes down on his head, and the lamps light up again
[
HAT_ON,
p => {
p.body.bare = false;
scene_.hat = null;
jumpTo(p, 2);
SND.fist(0.35);
SND.ting(0.6);
}
],
[390, () => stage_("bridge", "", 0)]
),
over(g, p, v, t) {
flying_(g, p, t);
needles_(g);
rose_(g, p, scene_.x, F0 - 820, t);
},
each(p, v, t) {
// bareheaded, his hands at rest, until it is back
if (t > 309 && t < HAT_ON) p.s = Math.min(p.s, 1);
if (t > 96 && t < 274) v.x = scene_.x;
if (t > 193 && t < 205) p.s = Math.min(p.s, 13.6);
if (t >= 205 && t < 211 && p.s < 14) jumpTo(p, 14);
// the mist runs along the quay
if (Math.random() < 0.25 && t < 267)
P_("smoke", cam.x + rnd(-2200, 2200), F0 - rnd(20, 240), 2.2, 420, rnd(560, 800), {
vx: -220,
add: 0,
al: 0.09,
rgb: "150,170,200",
back: 1,
fade: 3,
in: 0.5,
ro: rnd(0, 6)
});
}
}
},
blows(S, C) {
const F = this,
B = o => blow(F, o),
D = o => blow(F, o, C),
J = o => blow(F, { air: 1, ...o });
return {
// a flick of the wrist
L: B({
point: 1,
st: 6,
ac: 3,
rc: 10,
dmg: 26,
hs: 15,
bs: 10,
keys: [
[3, { x: -12, l: 0, tw: -0.1, Su: -62, Sf: 82, w: 10 }],
[6.2, { x: 80, Lx: S.Lx + 90, l: 15, p: 5, tw: 0.55, Su: -4, Sf: 4, w: -1 }, "x"],
[9.5, { w: -2 }]
]
}),
// the hand at the hip, the arm goes first, then the foot
M: B({
point: 1,
st: 9,
ac: 3,
rc: 17,
dmg: 50,
hs: 20,
bs: 13,
keys: [
[5, { x: -50, y: -120, l: -10, p: -4, n: 4, tw: -0.6, Su: -118, Sf: 108, w: 2, Nu: -70, Nf: 60, Lx: S.Lx - 10 }],
[7, { x: -46, Su: -70, Sf: 66, w: 1 }],
[
9.4,
{ x: 190, Lx: S.Lx + 240, y: -170, l: 20, p: 8, n: -10, tw: 0.75, Su: 0, Sf: 2, w: 0, Nu: -172, Nf: 10, Rr: -40, f: "shout" },
"x"
],
[14, { x: 196, w: -1 }]
]
}),
// the lunge: the blade high and level before his eyes, then all of him behind the point, the back leg stretched
H: B({
point: 1,
st: 17,
ac: 4,
rc: 33,
dmg: 96,
hs: 26,
bs: 17,
big: 1,
keys: [
[8, { x: -60, y: -150, l: -18, p: -8, n: 8, tw: -0.8, Su: 26, Sf: 52, w: -4, Nu: 14, Nf: 20, Lx: S.Lx - 30, Rx: S.Rx - 20 }],
[13.6, { x: -80, y: -190, l: -21, w: -6 }],
[15.4, { Su: 14, Sf: 30, w: -3, Lx: S.Lx + 90, Ly: 50 }],
[
17.4,
{
x: 270,
y: -330,
p: 14,
l: 30,
n: -18,
tw: 0.85,
Su: 4,
Sf: 0,
w: 0,
Nu: -188,
Nf: 8,
Lx: 720,
Ly: 0,
Rx: S.Rx + 10,
Rr: -44,
f: "shout"
},
"x"
],
[26, { x: 284, y: -340, w: -2 }]
]
}),
// a boot at the belly: back to where the blade is long enough
K: B({
kick: 1,
hit: "L",
st: 8,
ac: 4,
rc: 16,
dmg: 46,
hs: 20,
bs: 13,
push: 1700,
keys: [
[
5,
{
x: 20,
y: -40,
l: 4,
p: 4,
Lk: 1,
Lh: 14,
Ln: 104,
Lr: 10,
Su: -120,
Sf: 60,
w: 76,
Nu: -150,
Nf: 40,
Rx: S.Rx + 60,
o: "kick"
}
],
[8, { x: 80, y: -20, l: -22, p: -14, n: 10, Lh: 10, Ln: 2, Lr: 30, Su: -132, Sf: 50, w: 66, f: "shout" }, "x"],
[12, { l: -20 }],
[16, { Lh: 0, Ln: 90, Lr: 10, l: 2, p: 2 }]
]
}),
cL: D({
low: 1,
point: 1,
st: 5,
ac: 3,
rc: 11,
dmg: 24,
hs: 14,
bs: 10,
keys: [
[2.6, { x: -8, l: 18, Su: -44, Sf: 74, w: 2 }],
[5.4, { x: 70, Lx: C.Lx + 70, l: 38, tw: 0.5, Su: -30, Sf: 2, w: -17 }, "x"],
[9, { l: 36 }]
]
}),
// under his blade, at the knee: one hand on the ground, the back leg thrown out behind (the passata sotto of the old masters)
cM: D({
low: 1,
point: 1,
st: 9,
ac: 3,
rc: 18,
dmg: 46,
hs: 20,
bs: 13,
keys: [
[5, { x: -30, l: 10, tw: -0.6, Su: -120, Sf: 104, w: 0, Nu: -70, Nf: 60 }],
[
9.4,
{
x: 150,
Lx: C.Lx + 190,
y: -420,
l: 66,
p: 34,
n: -58,
tw: 0.9,
Su: -8,
Sf: 4,
w: -5,
Nu: -74,
Nf: 8,
Rx: C.Rx - 190,
Rr: -56,
f: "shout"
},
"x"
],
[14, { x: 156, w: -6 }]
]
}),
// from the ground up, the edge this time
cH: D({
up: 1,
st: 9,
ac: 5,
rc: 27,
dmg: 82,
hs: 26,
bs: 16,
launch: -2150,
big: 1,
keys: [
[6, { y: -370, l: 34, tw: -0.6, Su: -128, Sf: 16, w: -146, Nu: -60, Nf: 70, Lx: C.Lx + 10 }],
[7.6, { w: -150 }],
[10.8, { x: 70, y: -80, l: 0, p: -4, tw: 0.5, Su: 14, Sf: 8, w: 18, Lx: C.Lx + 40, Rr: -46, f: "shout" }],
[14, { x: 90, y: 6, l: -18, p: -10, n: -14, Su: 82, Sf: 6, w: 98, Nu: -150, Nf: 20, Rr: -60 }],
[21, { w: 108, y: -14 }]
]
}),
// sitting on his heel, the other leg swept along the ground, the cape after it
cK: D({
kick: 1,
hit: "R",
low: 1,
kd: 1,
st: 9,
ac: 4,
rc: 21,
dmg: 48,
hs: 20,
bs: 12,
keys: [
[5, { y: -390, l: 28, p: 10, Lx: 90, Rk: 1, Rh: -76, Rn: 112, Rr: -10, Su: -40, Sf: 60, w: 60 }],
[
9.4,
{
x: 90,
y: -430,
l: -24,
p: -30,
n: 24,
tw: 0.5,
Lx: 100,
Lr: -40,
Rh: -12,
Rn: 2,
Rr: 66,
Su: -140,
Sf: 40,
w: 60,
Nu: -112,
Nf: 6,
f: "shout"
},
"x"
],
[14, { Rh: -10 }],
[19, { Rh: -62, Rn: 92, Rr: 0, Lr: 0 }]
]
}),
// over his guard: a leap, and the point comes down from above
fH: B({
over: 1,
point: 1,
leap: [8, 24, -430],
st: 21,
ac: 4,
rc: 24,
dmg: 82,
hs: 24,
bs: 15,
big: 1,
keys: [
[6, { x: 10, y: -260, l: 26, p: 10, tw: -0.3, Su: -80, Sf: 90, w: 30, Lr: -20, Rr: -40 }],
[10, { x: 90, y: 10, Lk: 1, Rk: 1, Lh: -50, Ln: 40, Rh: -110, Rn: 20, l: -4, Su: 60, Sf: 60, w: 60 }],
[16.5, { x: 250, l: -16, p: -6, n: 4, tw: -0.8, Su: 92, Sf: 66, w: 12, Nu: 0, Nf: 30, Lh: 4, Ln: 96, Rh: -60, Rn: 100 }],
[19, { x: 300, w: -4 }],
[
21.4,
{
x: 380,
l: 34,
p: 16,
n: -20,
tw: 0.9,
Su: -14,
Sf: 2,
w: -26,
Nu: -184,
Nf: 10,
Lh: -36,
Ln: 14,
Rh: -140,
Rn: 10,
Rr: -70,
f: "shout"
},
"x"
],
[24, { x: 430, Lk: 0, Rk: 0, y: -300, Lx: 700, Rx: 130, Rr: -46 }],
[30, { y: -340, w: -24 }]
]
}),
jL: J({
st: 5,
ac: 7,
rc: 8,
dmg: 28,
hs: 17,
bs: 11,
point: 1,
keys: [
[2.6, { Su: -30, Sf: 96, w: 4, l: 2 }],
[5.6, { Su: -20, Sf: 2, w: -18, l: 26, tw: 0.5 }, "x"],
[12, { w: -20 }]
]
}),
jM: J({
st: 8,
ac: 6,
rc: 13,
dmg: 50,
hs: 20,
bs: 13,
point: 1,
keys: [
[5, { Su: -120, Sf: 110, w: -6, l: -12, tw: -0.7, Nu: 214, Nf: 40, Lh: 4, Ln: 104, Rh: -40, Rn: 104 }],
[
8.6,
{
Su: -16,
Sf: 2,
w: -20,
l: 36,
p: 18,
n: -20,
tw: 0.9,
Nu: 170,
Nf: 8,
Lh: -44,
Ln: 14,
Rh: -150,
Rn: 10,
Rr: -80,
f: "shout"
},
"x"
],
[14, { w: -22 }]
]
}),
// both blades crossed over his head, then down
jH: J({
st: 10,
ac: 7,
rc: 15,
dmg: 78,
hs: 24,
bs: 16,
spike: 1,
big: 1,
keys: [
[7, { Su: 104, Sf: 40, w: 158, Nu: 100, Nf: 50, l: -20, p: -10, n: 2, Lh: -60, Ln: 100, Rh: -110, Rn: 100, o: "up" }],
[8.6, { w: 164, l: -23 }],
[12, { Su: -6, Sf: 8, w: -8, Nu: -20, Nf: 16, l: 38, p: 14, tw: 0.4, Lh: 0, Ln: 90, Rh: -66, Rn: 84, o: "front", f: "shout" }],
[16, { Su: -66, Sf: 10, w: -80, Nu: -84, l: 52 }],
[24, { w: -86 }]
]
}),
jK: J({
kick: 1,
hit: "L",
st: 6,
ac: 10,
rc: 9,
dmg: 46,
hs: 19,
bs: 12,
keys: [
[3.4, { Lh: 10, Ln: 116, Rh: -30, Rn: 116, l: 6, o: "kick" }],
[6.6, { Lh: -20, Ln: 0, Lr: 34, Rh: -56, Rn: 124, l: -18, p: -14, Su: -130, Sf: 40, w: 60, Nu: 190, Nf: 20, f: "shout" }, "x"],
[17, { Lh: -22 }]
]
}),
...three("sp1", s =>
B({
name: "Botte",
point: 1,
ghost: 1,
st: 19 - s,
ac: 4,
rc: 32,
dmg: 80 + 10 * s,
cine: s === 2 ? "botte" : 0,
hs: 28,
bs: 17,
big: 1,
keys: [
[6, { x: -40, y: -170, l: 16, p: 8, n: -8, tw: -0.7, Su: -120, Sf: 100, w: 4, Nu: -60, Nf: 60, Rr: -40 }],
[11, { x: 260, y: -90, l: 30, p: 14, Lk: 1, Lh: 0, Ln: 74, Rx: S.Rx + 330, Rr: -50 }],
[15 - s, { x: 520 + 80 * s, y: -120, Lk: 0, Lx: S.Lx + 760 + 80 * s, Ly: 60, Rx: S.Rx + 560 + 80 * s, Su: -60, Sf: 60 }],
[
19.4 - s,
{
x: 820 + 90 * s,
y: -330,
p: 14,
l: 30,
n: -18,
tw: 0.85,
Su: 4,
Sf: 0,
w: 0,
Nu: -188,
Nf: 8,
Lx: 1270 + 90 * s,
Ly: 0,
Rx: 420 + 90 * s,
Rr: -44,
f: "shout"
},
"x"
],
[30, { x: 834 + 90 * s, w: -2 }]
]
})
),
// Moulinet: he rises, turning, a blade in each hand; what flies at him is swept away
...three("sp2", s =>
B({
name: "Moulinet",
up: 1,
wheel: 1,
st: 5,
ac: 17,
rc: 30 + 3 * s,
multi: 4,
gap: 4,
dmg: 27 + 4 * s,
hs: 26,
bs: 14,
big: 1,
launch: -1500,
last: { dmg: 44 + 6 * s, launch: -2100, stage: 1 },
inv: [0, 7 + 2 * s],
jump: [5, -1800 - 150 * s, 300],
cine: s === 2 ? "moulinet" : 0,
keys: [
[3.4, { y: -340, l: 34, p: 12, tw: -0.8, Su: -120, Sf: 30, w: -140, Nu: -60, Nf: 90, Rr: -40 }],
[
6,
{
x: 60,
y: -40,
l: 4,
p: 0,
tw: 0.4,
Su: -8,
Sf: 6,
w: 0,
Nu: -170,
Nf: -4,
Lk: 1,
Rk: 1,
Lh: -70,
Ln: 20,
Rh: -104,
Rn: 20,
Lr: -40,
Rr: -60,
f: "shout"
}
],
[7.6, { flip: 0 }],
[9.4, { flip: -1, Su: 6, w: 8, Lh: -40, Ln: 80 }],
[11.2, { flip: 0 }],
[13, { flip: 1, Su: 14, w: 18 }],
[14.8, { flip: 0 }],
[16.6, { flip: -1, Su: 24, w: 30 }],
[18.4, { flip: 0 }],
[20.2, { flip: 1, Su: 44, w: 54, Nu: -160 }],
[24, { Su: 80, w: 92, l: -14, n: -10, tw: 0.2 }],
[38, { Su: 10, w: 40, l: 10, Lh: -70, Ln: 26, Rh: -98, Rn: 30, Nu: 150, Nf: 20, f: "calm" }]
]
})
),
// La Cape: it sweeps before him, swallows what comes, and he is on the other side
...three("sp3", s =>
B({
name: "La Cape",
through: 1,
cloak: [3, 14],
inv: [2, 15],
gone: [8, 13],
st: 17,
ac: 3,
rc: 19 - 2 * s,
dmg: 46 + 10 * s,
hs: 24,
bs: 15,
big: 1,
reach: 900,
cine: s === 2 ? "cape" : 0,
ev: [
[
1,
p => {
p.k.capeX = p.x;
p.k.capeF = p.f;
p.k.ate = 0;
SND.swish(1.5);
}
],
[
10,
p => {
// behind him if he is near enough, else as far as a long step goes
const o = other(p),
D = (o.x - p.x) * p.f,
to = D > 0 && D < 1500 + 150 * s ? o.x + p.f * 640 : p.x + p.f * (900 + 120 * s);
p.x = cl(to, -ARENA, ARENA);
if ((o.x - p.x) * p.f < 0) p.f = -p.f;
p.turn = 0;
p.trail.push(null);
smoke_(p.x, F0 - 20, 5, 700, { flat: 1, s: 90 });
}
]
],
keys: [
[4, { y: -130, l: 14, tw: -0.9, Nu: 8, Nf: 30, N: "fist", Su: -120, Sf: 60, w: 30 }],
[8, { y: -200, l: 26, tw: -1, Nu: 60, Nf: 20 }],
[12, { y: -250, l: 10, tw: -0.7, Su: -112, Sf: 104, w: 2, Nu: -60, Nf: 60, N: "grip" }],
[
17.4,
{ x: 60, y: -180, Lx: S.Lx + 90, l: 22, p: 8, tw: 0.8, Su: -2, Sf: 4, w: 0, Nu: -170, Nf: 10, Rr: -36, f: "shout" },
"x"
],
[22, { w: -2 }]
]
})
),
// Le Gant: a challenge
...three("sp4", s =>
B({
name: "Le Gant",
noHit: 1,
st: 13 - 2 * s,
ac: 2,
rc: 18 - 2 * s,
dmg: 0,
keys: [
[7 - s, { x: -20, y: -90, l: -12, tw: 0.5, n: 4, Nu: 150, Nf: 60, N: "fist", Su: -60, Sf: 50, w: 40 }],
[
13 - 2 * s,
{ x: 50, Lx: S.Lx + 60, y: -120, l: 26, p: 8, tw: -0.8, Nu: 6, Nf: 4, N: "open", Su: -140, Sf: 40, w: 50, f: "shout" },
"x"
],
[19 - 2 * s, { Nu: -8, l: 22 }]
],
ev: [
[
13 - 2 * s,
p => {
const o = other(p);
SND.swish(0.9);
if (s === 2) shoot(p, { kind: "glove", v: 2700, dmg: 34, hs: 30, bs: 16, h: 980, vh: 0, g: 0, cine: "gant", life: 0.9 });
else glove_(p, cl((p.x + o.x) / 2, p.x - 700, p.x + 700), 0.42 - 0.1 * s);
}
]
]
})
),
super: B({
name: "",
point: 1,
rank: 5,
super: 1,
ghost: 1,
st: 8,
ac: 7,
rc: 38,
dmg: 50,
hs: 40,
bs: 24,
big: 1,
inv: [0, 14],
keys: [
[4, { x: -30, y: -190, l: -14, tw: -0.8, Su: 26, Sf: 52, w: -4, Nu: 14, Nf: 20 }],
[
8.4,
{
x: 380,
y: -330,
p: 14,
l: 30,
n: -18,
tw: 0.85,
Su: 4,
Sf: 0,
w: 0,
Nu: -188,
Nf: 8,
Lx: 830,
Rx: S.Rx + 100,
Rr: -44,
f: "shout"
},
"x"
],
[16, { x: 560, Lx: 1000, Rx: S.Rx + 280 }]
]
}),
// (of his staged moves only) hung above him, the point straight down
down_: J({
noHit: 1,
trace: "W",
st: 9,
ac: 4,
rc: 24,
dmg: 0,
keys: [
[6, { Su: 96, Sf: 60, w: -80, l: -12, n: 20, tw: -0.4, Nu: 60, Nf: 60, Lh: 0, Ln: 120, Rh: -20, Rn: 124 }],
[
9.4,
{ Su: -84, Sf: 4, w: -89, l: 30, p: 16, n: -4, tw: 0.4, Nu: 150, Nf: 10, Lh: -70, Ln: 70, Rh: -120, Rn: 50, f: "shout" },
"x"
],
[37, {}]
]
}),
// both boots on his head
jS: J({
name: "À Pieds Joints",
kick: 1,
hit: ["L", "R"],
rank: 4,
dive: 1,
ghost: 1,
st: 9,
ac: 34,
rc: 8,
dmg: 74,
hs: 28,
bs: 16,
big: 1,
ev: [
DIVE[0],
[
9,
p => {
p.vy = 3100;
p.vx = p.f * 1150;
}
]
],
keys: [
[6, { Lh: 6, Ln: 126, Rh: -4, Rn: 126, l: 22, p: 8, n: 10, Su: 40, Sf: 40, w: 80, Nu: 130, Nf: 30, o: "kick" }],
[
10,
{ Lh: -74, Ln: 4, Lr: 6, Rh: -82, Rn: 4, Rr: 6, l: -6, p: -6, n: 26, Su: 120, Sf: 10, w: 110, Nu: 60, Nf: 14, f: "shout" },
"x"
],
[43, {}]
]
})
};
}
};

// ── 平 Heike: the armour of a drowned general, and the crab that has lived in it for eight hundred years ──
// His own rules (`kit`). The shell: standing still, he takes a blow from the front on it; it cracks, and at the third crack it falls: bare,
// he is faster for a while, then it grows again (`p.k.cr` its cracks, `p.k.bare` the seconds left; the drawing follows, `states`, body.js).
// The pincer that lands (M, H) holds: M or H shuts it, the throw key sends the one it holds over his shoulders.
// w - Su - Sf of a pose is how open the pincer is: 0 shut, 45 wide.
const HEIKE_ = "255,138,112", // the red of his laces
FOAM_ = "214,240,230";
Object.assign(SND, {
// shell and lacquer: a dry break
crack(k = 1) {
noise(0.05, 2100, "bandpass", 0.8 * k, 0, 1.6, 2);
noise(0.12, 700, "bandpass", 0.5 * k, 0.02, 1.2, 2);
tone(210, 0.09, 0.3 * k, 0, 90);
},
// the pincer shuts: two plates of horn
snap(k = 1) {
noise(0.03, 1300, "bandpass", 0.9 * k, 0, 2.4, 2);
noise(0.04, 2700, "bandpass", 0.6 * k, 0.03, 2, 2);
tone(130, 0.12, 0.45 * k, 0.03, 60);
},
surf(k = 1) {
noise(1.5, 620, "lowpass", 0.55 * k, 0, 0.6, 1.2);
noise(0.9, 2600, "highpass", 0.14 * k, 0.12, 0.7, 1.6);
}
});
// ── his sea ──
// drops of it thrown from a point
const brine_ = (x, y, n, v, o = {}) => {
for (let i = 0; i < n; i++) {
const a = o.an === undefined ? rnd(0, TAU) : o.an + rnd(-1, 1) * (o.sp || 0.5),
s = v * rnd(0.25, 1.1);
P_("splash", x + rnd(-1, 1) * (o.w || 30), y + rnd(-20, 20), rnd(0.35, 0.9), rnd(9, 28) * (o.s || 1), 4, {
add: 0,
vx: Math.cos(a) * s,
vy: Math.sin(a) * s - (o.up || 0),
g: 3400,
run: 0.028,
asp: 0.72,
fade: 4,
back: o.back,
rgb: ["217,240,230", "77,154,156", "29,84,104"][i % 3],
floor: 5
});
}
};
// how far the tide has come up, from 0 to 1
const tideUp_ = q => sm01(0, 0.55, q.t) * sm01(0, 0.7, q.life - q.t);
// the water across the whole place, h high: flat bands, each with its own waves, foam on their backs. The legs are seen through it
const tideDraw_ = (g, t, h, al = 1) => {
if (h < 6) return;
const x0 = cam.x - 4200,
x1 = cam.x + 4200,
line = (y, a, w, v, k) => {
const L = [];
for (let x = x0; x <= x1; x += 70)
L.push([x, y - a * (Math.sin(x / w - t * v + k) + 0.45 * Math.sin((x / w) * 2.3 + t * v * 0.7 + k * 2))]);
return L;
},
fill = (L, c, a) => {
g.globalAlpha = a * al;
g.fillStyle = c;
g.beginPath();
for (const p of L) g.lineTo(p[0], p[1]);
g.lineTo(x1, F0 + 400);
g.lineTo(x0, F0 + 400);
g.fill();
},
foam = (L, c, w, a) => {
g.globalAlpha = a * al;
g.strokeStyle = c;
g.lineWidth = w;
g.beginPath();
for (const p of L) g.lineTo(p[0], p[1]);
g.stroke();
};
const C_ = CH.heike.brine;
g.save();
g.lineJoin = "round";
const A = line(F0 - h, 16, 210, 2.6, 0),
B = line(F0 - h * 0.62, 13, 260, -2, 2),
C = line(F0 - h * 0.2, 12, 330, 3, 4);
fill(A, C_[1], 0.62);
foam(A, C_[3], 13, 0.95);
foam(line(F0 - h + 26, 13, 170, 3.1, 1), C_[2], 7, 0.7);
fill(B, C_[1], 0.5);
foam(B, C_[2], 9, 0.8);
fill(C, C_[0], 0.6);
foam(C, C_[2], 10, 0.6);
g.restore();
};
// pieces of his shell and of his plates, thrown off him
const flakes_ = (x, y, n, v, o = {}) => {
for (let i = 0; i < n; i++) {
const a = rnd(-Math.PI, 0) * 0.9,
s = v * rnd(0.4, 1.2);
stand_({
x: x + rnd(-90, 90),
y: y + rnd(-120, 120),
vx: Math.cos(a) * s + (o.vx || 0),
vy: Math.sin(a) * s - (o.up || 300),
life: rnd(0.8, 1.3),
r: rnd(0, 6),
vr: rnd(-13, 13),
z: rnd(0.55, 1.1) * (o.z || 1),
n: i % 2 ? "shard" : "shardShell",
step(q, d) {
q.vy += 4600 * d;
q.x += q.vx * d;
q.y += q.vy * d;
q.r += q.vr * d;
if (q.y > F0 - 16 && q.vy > 0) {
q.y = F0 - 16;
q.vy *= -0.34;
q.vx *= 0.6;
q.vr *= 0.4;
}
},
draw: (g, q, u) => extra_("heike", g, q.n, q.x, q.y, q.z, q.r, cl(u * 6))
});
}
};
// ── the pincer ──
// the middle of its mouth, in the room
const maw_ = p => at2(p, p.b, ap(p.b.blade, 190, 26)),
// the one it holds: his belly in it. k: how fast he comes to it
bitten_ = (p, o, k, x0 = o.x, y0 = o.y) => {
const m = maw_(p);
o.x = lerp(x0, m[0] + p.f * 40, k);
o.y = Math.min(-10, lerp(y0, m[1] - F0 + 790 * o.c.size, k));
},
unhand_ = (p, o, vy = -500) => {
p.k.on = null;
if (o.st !== "hit" || o.po !== "held") return;
o.y = Math.min(o.y, -4);
o.vy = vy;
o.vx = p.f * 300;
setSt(o, "juggle", "fly", 5);
};
// it shuts on something: the two plates of horn, sparks of bone, what it held gives
const crunch_ = (p, x, y, k = 1) => {
SND.snap(1.2 * k);
SND.crack(0.8 * k);
P_("flare", x, y, 0.22, 120 * k, 520 * k, { e: 0.3, ro: 0.3 });
sparks_(x, y, (22 * k) | 0, 2900 * k, "255,226,196", { up: 200 });
for (const s of [-1, 1]) P_("arc", x - p.f * 60, y + s * 70 * k, 0.2, 150 * k, 330 * k, { rgb: p.c.glow, ro: (s * Math.PI) / 2, e: 0.3 });
wave_(x, y, 0.5 * k, 0.4);
shk = Math.max(shk, 13 * k);
};
// ── the anchor chain: links laid from A to B, hanging by `sag`, shaken by a wave ──
const links_ = (g, A, B, sag = 0, t = 0, z = 1.15, al = 1) => {
const I = IMGS.heike,
D = SHEETS.heike && SHEETS.heike[SIDE0],
P = D && D.places;
if (!I || !P || !P.link) return;
const k = I.width / D.size[0],
L = Math.hypot(B[0] - A[0], B[1] - A[1]),
n = Math.max(1, Math.round(L / (40 * z))),
at = u => [lerp(A[0], B[0], u), lerp(A[1], B[1], u) + Math.sin(u * Math.PI) * (sag + 16 * Math.sin(u * 9 - t * 40))];
g.save();
g.globalAlpha = al;
for (let i = 0; i < n; i++) {
const a = at(i / n),
b = at((i + 1) / n),
r = P[i & 1 ? "linkSide" : "link"];
g.save();
g.translate((a[0] + b[0]) / 2, (a[1] + b[1]) / 2);
g.rotate(Math.atan2(b[1] - a[1], b[0] - a[0]));
g.scale(z, z);
g.drawImage(I, r[0] * k, r[1] * k, r[2] * k, r[3] * k, -r[6] / 2, -r[7] / 2, r[6], r[7]);
g.restore();
}
g.restore();
};
// ── what he carries: the banner of his house, the anchor ──
// the pole in his fan hand; al: how much of it is seen
const flagDraw_ = (p, g, al = 1, a = 0) => {
if (!p.b || al <= 0) return;
const h = at2(p, p.b, p.b.hands.N),
e = at2(p, p.b, ap(p.b.N2, 0, 0)),
an = Math.atan2(h[1] - e[1], h[0] - e[0]) + Math.PI / 2 + a,
z = 1.75,
c = Math.cos(an),
s = Math.sin(an),
dx = p.f * 79 * z,
dy = 60 * z;
// (his fist holds the pole: the picture turns around it)
extra_("heike", g, "banner", h[0] - dx * c + dy * s, h[1] - dx * s - dy * c, z, an, al, -p.f);
};
const anchorDraw_ = (p, g, al = 1) => {
if (!p.b || al <= 0) return;
const x = p.x + p.f * 40,
y = F0 + p.y - 70,
h = at2(p, p.b, p.b.hands.N);
links_(g, h, [x, y - 300], 30, clk, 1.05, al);
extra_("heike", g, "anchor", x, y, 1.35, 0.05 * Math.sin(clk * 20), al, -p.f);
};
// ── the bottom of the strait, for his super: the fleet that burns above, the moon between the hulls, the great pincer ──
const straitT = {};
const straitPics = () => {
const [line, body, lite, foam] = CH.heike.brine,
key = line + body;
if (straitT[key]) return straitT[key];
const r = R(1185),
pic = (w, h, f) => {
const c = mk(w, h),
g = c.getContext("2d");
g.lineCap = g.lineJoin = "round";
f(g);
return tex(c);
},
// one of his pieces alone
piece = n => {
const I = IMGS.heike,
D = SHEETS.heike[SIDE0],
q = D.places["x_" + n],
k = I.width / D.size[0];
return pic(q[6], q[7], g => g.drawImage(I, q[0] * k, q[1] * k, q[2] * k, q[3] * k, 0, 0, q[6], q[7]));
};
return (straitT[key] = {
water: pic(64, 512, g => {
const q = g.createLinearGradient(0, 0, 0, 512);
q.addColorStop(0, "#7a3a24");
q.addColorStop(0.1, "#3c3f4c");
q.addColorStop(0.3, body);
q.addColorStop(0.72, line);
q.addColorStop(1, "#040b14");
g.fillStyle = q;
g.fillRect(0, 0, 64, 512);
}),
// the light of the fires, coming down between the boats
rays: pic(1024, 1024, g => {
for (let i = 0; i < 13; i++) {
const a = -0.66 + (i / 12) * 1.32 + (r() - 0.5) * 0.08,
w = 0.01 + r() * 0.045,
L = 640 + r() * 360,
q = g.createLinearGradient(512, 0, 512 + Math.sin(a) * L, Math.cos(a) * L);
q.addColorStop(0, `rgba(${i % 3 ? "255,170,96" : "240,240,220"},${0.16 + r() * 0.2})`);
q.addColorStop(1, "rgba(120,170,170,0)");
g.fillStyle = q;
g.beginPath();
g.moveTo(512 + Math.sin(a - w) * 60, 30);
g.lineTo(512 + Math.sin(a + w) * 60, 30);
g.lineTo(512 + Math.sin(a + w * 1.7) * L, Math.cos(a) * L);
g.lineTo(512 + Math.sin(a - w * 1.7) * L, Math.cos(a) * L);
g.fill();
}
}),
// the surface seen from below: hulls, oars, and the fire around them
fleet: pic(1024, 420, g => {
const boat = (x, y, w, h) => {
for (const [k, c] of [
[1.9, "rgba(255,96,40,.20)"],
[1.45, "rgba(255,140,60,.34)"],
[1.18, "rgba(255,206,120,.75)"]
]) {
g.fillStyle = c;
g.beginPath();
for (let i = 0; i <= 40; i++) {
const a = (i / 40) * TAU,
q = 1 + 0.13 * Math.sin(a * 5 + x) + 0.07 * Math.sin(a * 11 + y);
g.lineTo(x + Math.cos(a) * w * (1 + (k - 1) * 0.42) * q, y + Math.sin(a) * h * k * q);
}
g.fill();
}
// the oars first, slanted, each with its blade
for (let i = 0; i < 6; i++)
for (const d of [-1, 1]) {
const a = x - w * 0.55 + i * w * 0.24,
b = a - w * 0.2,
e = y + d * (h * 1.75 + 5 * (i & 1));
g.strokeStyle = "#1c1218";
g.lineWidth = 5;
g.beginPath();
g.moveTo(a, y + d * h * 0.5);
g.lineTo(b, e);
g.stroke();
g.lineWidth = 11;
g.beginPath();
g.moveTo(lerp(a, b, 0.72), lerp(y + d * h * 0.5, e, 0.72));
g.lineTo(b, e);
g.stroke();
}
// the hull: a flat stern, a long prow, its planks lit from the sides
const H_ = new Path2D(
`M${x - w} ${y - h * 0.62}C${x - w * 0.3} ${y - h * 1.12} ${x + w * 0.55} ${y - h * 0.86} ${x + w * 1.16} ${y}C${x + w * 0.55} ${y + h * 0.86} ${x - w * 0.3} ${y + h * 1.12} ${x - w} ${y + h * 0.62}Z`
);
g.fillStyle = "#24161c";
g.fill(H_);
g.save();
g.clip(H_);
for (let i = -4; i <= 4; i++) {
const e = Math.abs(i) / 4;
g.strokeStyle = e > 0.7 ? "#e8874a" : e > 0.4 ? "#8a4630" : "#4a2a2a";
g.lineWidth = 4 + 3 * e;
g.beginPath();
g.moveTo(x - w, y + i * h * 0.17);
g.bezierCurveTo(x - w * 0.3, y + i * h * 0.27, x + w * 0.55, y + i * h * 0.22, x + w * 1.16, y);
g.stroke();
}
for (let i = -3; i < 4; i++) {
g.strokeStyle = "rgba(14,8,14,.55)";
g.lineWidth = 4;
g.beginPath();
g.moveTo(x + i * w * 0.27, y - h);
g.quadraticCurveTo(x + i * w * 0.27 + 10, y, x + i * w * 0.27, y + h);
g.stroke();
}
g.restore();
g.strokeStyle = "#0d0910";
g.lineWidth = 9;
g.beginPath();
g.moveTo(x - w * 1.08, y);
g.lineTo(x + w * 1.16, y);
g.stroke();
g.lineWidth = 6;
g.stroke(H_);
};
// the fires' light on the water, first
for (const [x, y, w] of [
[230, 170, 330],
[800, 130, 360],
[560, 330, 220]
]) {
const q = g.createRadialGradient(0, 0, 10, 0, 0, w);
q.addColorStop(0, "rgba(255,150,64,.85)");
q.addColorStop(0.45, "rgba(255,92,36,.42)");
q.addColorStop(1, "rgba(200,50,30,0)");
g.save();
g.translate(x, y);
g.scale(1, 0.46);
g.fillStyle = q;
g.fillRect(-w, -w, w * 2, w * 2);
g.restore();
}
boat(230, 160, 210, 56);
boat(800, 122, 226, 60);
boat(560, 330, 130, 32);
g.lineWidth = 6;
for (let i = 0; i < 46; i++) {
const x = 40 + r() * 940,
y = 20 + r() * 380,
w = 20 + r() * 70;
g.strokeStyle = `rgba(${i % 3 ? "255,190,110" : "230,244,236"},${0.16 + r() * 0.3})`;
g.beginPath();
g.moveTo(x - w, y);
g.quadraticCurveTo(x, y - 14, x + w, y + 3);
g.stroke();
}
}),
moon: pic(512, 512, g => {
const q = g.createRadialGradient(256, 256, 110, 256, 256, 254);
q.addColorStop(0, "rgba(255,240,214,.5)");
q.addColorStop(1, "rgba(255,190,140,0)");
g.fillStyle = q;
g.fillRect(0, 0, 512, 512);
for (let y = -150; y < 150; y += 8) {
const w = Math.sqrt(Math.max(0, 150 * 150 - y * y)),
k = Math.abs(y) / 150,
x = Math.sin(y * 0.19) * 13 * (0.3 + k) + (r() - 0.5) * 9;
g.fillStyle = r() < 0.12 ? "rgba(196,150,130,.9)" : "#fff2d8";
g.beginPath();
g.ellipse(256 + x, 256 + y + 4, w + 5, 5.6, 0, 0, TAU);
g.fill();
}
}),
// what lies there: the ribs of a ship, masts, spears
wreck: pic(1024, 512, g => {
g.fillStyle = g.strokeStyle = line;
g.lineWidth = 26;
for (let i = 0; i < 7; i++) {
const x = 130 + i * 66,
h = 200 + 130 * Math.sin(((i + 1) / 8) * Math.PI);
g.lineWidth = 24 - i;
g.beginPath();
g.moveTo(x, 512);
g.quadraticCurveTo(x - 74, 512 - h * 0.6, x + 12, 512 - h);
g.stroke();
}
g.lineWidth = 30;
g.beginPath();
g.moveTo(70, 470);
g.quadraticCurveTo(330, 500, 640, 440);
g.stroke();
g.lineWidth = 17;
for (const [x, y, a] of [
[742, 90, 0.16],
[838, 210, -0.12],
[918, 150, 0.09],
[968, 280, 0.24]
]) {
g.beginPath();
g.moveTo(x, 512);
g.lineTo(x + a * (512 - y), y);
g.stroke();
g.beginPath();
g.moveTo(x + a * (512 - y) - 13, y + 8);
g.lineTo(x + a * (512 - y) + 6, y - 58);
g.lineTo(x + a * (512 - y) + 16, y + 8);
g.fill();
}
// a banner still on its pole
g.beginPath();
g.moveTo(806, 104);
g.quadraticCurveTo(730, 150, 700, 110);
g.quadraticCurveTo(690, 190, 640, 250);
g.quadraticCurveTo(720, 236, 788, 262);
g.fill();
}),
bed: pic(1024, 256, g => {
const top = x => 34 + 9 * Math.sin((x / 1024) * TAU * 2) + 6 * Math.sin((x / 1024) * TAU * 5);
g.fillStyle = "#081521";
g.beginPath();
g.moveTo(0, 256);
for (let x = 0; x <= 1024; x += 16) g.lineTo(x, top(x));
g.lineTo(1024, 256);
g.fill();
g.strokeStyle = body;
g.lineWidth = 6;
g.beginPath();
for (let x = 0; x <= 1024; x += 16) g.lineTo(x, top(x) + 2);
g.stroke();
for (let i = 0; i < 30; i++) {
const x = 40 + r() * 940,
y = 62 + r() * 130,
w = 20 + r() * 60;
g.strokeStyle = i % 4 ? "rgba(40,92,112,.55)" : "rgba(255,150,90,.28)";
g.lineWidth = 3;
g.beginPath();
g.moveTo(x - w, y);
g.quadraticCurveTo(x, y - 9, x + w, y);
g.stroke();
}
}),
// the arm of the great crab, from the ball of its joint down into the dark
arm: pic(220, 900, g => {
const P = new Path2D("M66 0C20 90 26 210 58 300C24 380 8 520 0 900L220 900C214 540 196 380 160 300C196 210 200 90 154 0Z"),
q = g.createLinearGradient(0, 0, 220, 0);
q.addColorStop(0, "#5a1626");
q.addColorStop(0.35, "#c23c2c");
q.addColorStop(0.62, "#8e2230");
q.addColorStop(1, "#3c0f24");
g.fillStyle = q;
g.fill(P);
g.save();
g.clip(P);
g.strokeStyle = "#ffb08a";
g.lineWidth = 5;
for (const [x, y, h] of [
[62, 40, 200],
[50, 350, 420]
]) {
g.beginPath();
g.moveTo(x, y);
g.quadraticCurveTo(x - 22, y + h / 2, x - 6, y + h);
g.stroke();
}
g.fillStyle = "#e8694a";
for (let i = 0; i < 26; i++) {
g.beginPath();
g.arc(70 + r() * 70, 30 + r() * 700, 3 + r() * 5, 0, TAU);
g.fill();
}
const d = g.createLinearGradient(0, 330, 0, 900);
d.addColorStop(0, "rgba(6,16,28,0)");
d.addColorStop(1, "rgba(6,16,28,.86)");
g.fillStyle = d;
g.fillRect(0, 300, 220, 600);
g.restore();
g.strokeStyle = "#2a0c20";
g.lineWidth = 7;
g.stroke(P);
g.beginPath();
g.moveTo(58, 300);
g.quadraticCurveTo(108, 336, 160, 300);
g.stroke();
}),
claw: piece("claw"),
clawShut: piece("clawShut")
});
};
// where the moon hangs over the bottom of the strait, in the room; the great pincer closes there
const MOON_ = 2520;
const straitStage = (W, H, gy, t, al, par, view) => {
const T = straitPics(),
o = { al, far: 0.001 },
s = Math.max(W / 900, H / 620),
c = scene_ || {},
v = view[0];
draw(T.water, [W / 64, 0, 0, 0, H / 512, 0], 64, 512, 0, o);
const mx = view[0] * (c.x || 0) + view[1] * (F0 - MOON_) + view[2],
my = view[3] * (c.x || 0) + view[4] * (F0 - MOON_) + view[5],
z = (Math.max(W, H) * 1.7) / 1024;
for (const [k, a] of [
[0.05 * Math.sin(t * 0.5), 1],
[-0.07 * Math.sin(t * 0.37 + 1), 0.6]
])
draw(T.rays, mul(tr(W / 2 + par * 0.1, Math.min(0, my)), [z, k * z, -512 * z, 0, z, -40 * z]), 1024, 1024, 0, {
al: al * a * (0.8 + 0.2 * Math.sin(t * 1.3)),
far: 0.001
});
// the fleet, at the height of the moon: it slides with it
for (let i = -2; i < 3; i++) {
const w = 4300 * v,
x = mx - w / 2 + i * w * 0.97,
q = w / 1024;
if (x < W && x + w > 0)
draw(T.fleet, [q, 0.02 * q * Math.sin(t * 1.7), x, 0, q * (1 + 0.03 * Math.sin(t * 2.3 + i)), my - 560 * v], 1024, 420, 0, o);
}
const m = 1500 * v,
shut = c.shut || 0;
for (const [dx, k, a] of [
[0, 1, 1],
[Math.sin(t * 2.3) * 0.03, 1.05, 0.4]
]) {
const q = (m / 512) * k;
draw(
T.moon,
mul(tr(mx + dx * m, my), [q, 0.06 * q * Math.sin(t * 3.1 + k * 4), -256 * q, 0, q * (0.94 + 0.03 * Math.sin(t * 2.7)), -256 * q]),
512,
512,
0,
{
al: al * a * (1 - 0.75 * shut),
far: 0.001
}
);
}
// the pincer: it comes up behind them, open, around the moon
if (c.claw > 0) {
const q = 5.6 * v,
n = shut ? T.clawShut : T.claw,
h = shut ? 230 : 374,
up = (1 - c.claw) * 2500 * v,
a = Math.PI / 2 + 0.05 * Math.sin(t * 1.4) * (1 - shut),
at = shut ? [-115, 4] : [-105, 32]; // the middle of its mouth, in the piece
draw(T.arm, mul(mul(tr(mx, my + up), ro(a - Math.PI / 2)), [q, 0, -110 * q, 0, q, (shut ? 300 : 290) * q]), 220, 900, 0, o);
draw(n, mul(mul(tr(mx, my + up), ro(a)), [q, 0, -(243 + at[0]) * q, 0, q, -(h / 2 + at[1]) * q]), 486, h, 0, o);
}
for (const [k, dy, x0, h, a] of [
[0.35, -8, 0.1, 0.8, 0.6],
[0.62, 12, 0.55, 1.1, 1]
])
for (let i = -2; i < 3; i++) {
const w = 1500 * s,
x = W / 2 + par * k + (i + x0) * w - w / 2;
if (x < W && x + w > 0) draw(T.wreck, [s * h, 0, x, 0, s * h, gy + dy * s - 512 * s * h], 1024, 512, 0, { al: al * a, far: 0.001 });
}
const w = 1024 * s;
for (let i = -3; i < 4; i++) {
const x = W / 2 + par + i * w;
if (x < W && x + w > 0) draw(T.bed, [s * 1.002, 0, x, 0, Math.max(s, (H - gy + 60) / 200), gy - 44 * s], 1024, 256, 0, o);
}
};
// ── the drowned of his house: his own armour, worn by foam. Each has a body of his own, posed as he is ──
const house_ = [];
// q: which one, when he started (t0), when he strikes (at), with which blow, how high he runs; T: the image of the scene
const houseDraw_ = (view, q, T, t) => {
const { p, v } = scene_,
F = p.c,
L = looks.heike,
u = cl((T - q.t0) / (q.at - q.t0)),
out = cl((T - q.at) / 15);
if (!L || out >= 1) return;
if (!house_[q.i] || house_[q.i].sides !== L) house_[q.i] = makeBody(L);
const o = house_[q.i],
m = F.mv[q.key],
lead = 11, // images of the blow that are seen before it lands
hit = T > q.at - lead,
Q = evalAnim(hit ? m.anim : F.po.scuttle_, hit ? Math.min(m.st + 5, m.st + 1.5 + (T - q.at)) : T, { ...FULL }),
dt = cl(t - (o.tt || 0), 0, 0.05);
o.tt = t;
if (!hit) {
// long strides; the pincer behind him, ready
const a = T * 0.42 + q.i * 2;
Object.assign(Q, { y: -170, l: 34, p: 12, n: -6, Lk: 0, Rk: 0, Su: -120, Sf: 116, w: 40, Nu: -150, Nf: 50, sa: 36, f: "shout", o: "" });
Q.Lx = 60 + 330 * Math.cos(a);
Q.Ly = 130 * Math.max(0, -Math.sin(a));
Q.Rx = 60 - 330 * Math.cos(a);
Q.Ry = 130 * Math.max(0, Math.sin(a));
}
Q.x = 0;
const b = face(o, Q.v, 1).fk(Q, t, F),
from = p.x - p.f * 1500,
to = v.x - p.f * (m.reach - 240),
x = lerp(from, to, u * (0.6 + 0.4 * u)) + p.f * 520 * out,
M = [-p.f, 0, x + p.f * 555, 0, 1, v.y + 190 + q.y];
o.mark = "";
setBones(o, b, F);
simBody(o, b, t, Math.max(1e-4, dt), 1.6, -26, 0, 1480 + 400);
skinBody(o);
const s = { look: o.look, order: o.order, flip: o.flip, vb: o.vb, out: o.out },
al = cl(u * 4) * (1 - out);
for (const [d, a, k] of [
[260, 0.12, 0.95],
[130, 0.26, 0.9],
[0, 0.92, 0.56]
])
drawBody(s, mul(view, mul(tr(-p.f * d, 0), M)), al * a, [0.84, 0.97, 0.93, k]);
};
const bub_ = (x, y, n, w = 200, fast = 0) => {
for (let i = 0; i < n; i++)
P_("ring", x + rnd(-w, w), y + rnd(-w, w) * 0.6, rnd(0.8, 2), rnd(8, 26), rnd(14, 40), {
vx: rnd(-90, 90),
vy: -rnd(260, 900) * (1 + fast * 0.7),
drag: 0.4,
rgb: i % 3 ? FOAM_ : "120,190,190",
al: 0.85,
fade: 4,
asp: 1
});
};
// ── his staged moves ──
const heikeScenes = {
// the throw: caught by the neck, lifted, squeezed, hurled before him
throw: {
len: 84,
steps: o => [
[
0,
(p, v) => {
act(p, "hoist_", 3);
act(v, "held", 3);
v.f = -p.f;
scene_.x0 = v.x;
SND.snap(0.8);
look_("mid", 980, 2450, 12);
}
],
[14, () => look_("mid", 1280, 3050, 9)],
[
22,
(p, v) => {
const c = maw_(p);
v.flash = 1;
shk = 8;
SND.crack(0.8);
sparks_(c[0], c[1], 14, 1900, "255,226,196", { up: 200 });
}
],
[
38,
(p, v) => {
act(v, "fly", 3);
SND.swish(1.4);
scene_.out = [v.x, v.y];
look_("mid", 860, 2300, 9);
}
],
[
48,
(p, v, k) => {
v.y = 0;
act(v, "fall", 1);
v.s = 3;
k(o.dmg);
quake(p, (v.x - p.x) * p.f, 26);
smoke_(v.x, F0 - 20, 8, 1400, { flat: 1, s: 130 });
brine_(v.x, F0 - 40, 14, 1500, { up: 700 });
hs = 8;
}
],
[68, () => {}]
],
each(p, v, t) {
if (t > 0 && t < 38) bitten_(p, v, sm01(0, 9, t), scene_.x0, 0);
else if (t >= 38 && t < 48 && scene_.out) {
const u = (t - 38) / 10,
[x, y] = scene_.out;
v.x = lerp(x, p.x + p.f * 1050, u);
v.y = lerp(y, 0, u * u);
}
}
},
// the claw has bitten: the chain tightens, he is dragged through the sea, and the anchor comes down
ikari: {
len: 128,
beats: [44, 84],
k: 1.2,
steps: () =>
steps_(
[
0,
(p, v) => {
act(p, "haulA_", 2);
act(v, "hitC", 2);
v.f = -p.f;
scene_.x0 = v.x;
SND.chain(1.4);
SND.snap(1);
look_(v, 760, 1500, 12, 0.03 * p.f);
}
],
[
16,
(p, v) => {
act(p, "haulB_", 2);
act(v, "fly", 3);
SND.chain(1.2);
SND.swish(1.2);
look_("mid", 780, 2200, 9);
}
],
[36, p => (act(p, "K", 3), jumpTo(p, 3))],
[
44,
(p, v, k) => {
const [x, y] = meet(p, v);
k(30);
hs = 8;
shk = 14;
act(v, "fly", 2);
bang(p, x, y, 1.6, m_(p, "K"));
SND.drum(1);
look_("mid", 1060, 2700, 9);
}
],
[
62,
(p, v) => {
act(p, "drop_", 4);
look_("mid", 1150, 2900, 8);
SND.slowIn();
slow_(0.2, 0.5);
}
],
[
84,
(p, v, k) => {
v.y = 0;
act(v, "fall", 1);
v.s = 3;
k(58);
scene_.down = 1;
kanji("錨", "rgb(" + p.c.glow + ")", 800);
crash_(p, v.x, F0 - 120, 1.2);
fxGround(v.x, 1.1, p.c.glow);
P_("crack", v.x, F0 + 10, 2.4, 260, 760, { add: 0, fade: 4, back: 1, asp: 2.6 });
for (const s of [-1, 1]) brine_(v.x + s * 260, F0 - 40, 24, 2300, { up: 1100, w: 160, s: 1.4 });
SND.surf(1.4);
look_("mid", 760, 2400, 12);
}
]
),
over(g, p, v, t) {
if (t < 34 && p.b && v.b) {
const A = at2(p, p.b, ap(p.b.S2, 246, 690)),
x = v.x - p.f * 60,
y = F0 + v.y - 820;
links_(g, A, [x - p.f * 170, y], 60 * (1 - sm01(0, 12, t)), t / 60, 1.15);
extra_("heike", g, "clawShut", x, y, 1.05, 0, cl((34 - t) / 4), -p.f);
}
if (t > 62) {
const u = cl((t - 66) / 18),
y = scene_.down ? F0 - 330 : lerp(F0 - 3600, F0 - 330, u * u),
al = cl((t - 62) / 4) * cl((126 - t) / 10);
links_(g, [v.x + p.f * 90, y - 3000], [v.x, y - 560], 0, 0, 1.9, al);
extra_("heike", g, "anchor", v.x, y, 2.7, scene_.down ? 0.14 * p.f : 0, al, -p.f);
}
},
each(p, v, t, f) {
if (t >= 16 && t < 44) {
const u = sm01(16, 40, t);
v.x = lerp(scene_.x0, p.x + p.f * 640, u);
v.y = -60 - 260 * Math.sin(u * Math.PI);
if (Math.random() < f) brine_(v.x, F0 - 30, 2, 900, { up: 700 });
} else if (t >= 44 && t < 84) {
const u = cl((t - 44) / 40);
v.x = glide_(v.x, p.x + p.f * 860, 0.05, f);
v.y = -820 * Math.sin(u * Math.PI);
}
}
},
// up with the banner, before the moon: wrapped in it, then planted in the ground with it
hata: {
len: 132,
beats: [34, 52, 96],
k: 1.2,
steps: () =>
steps_(
[
0,
(p, v) => {
act(p, "soar_", 3);
act(v, "fly", 2);
v.f = -p.f;
v.tk = 0.4;
v.ts = 9;
stage_("moon", p.c.glow);
look_("mid", 1900, 2500, 12);
SND.swish(1.4);
SND.drum(0.8);
}
],
...[34, 52].map((T, i) => [
[
T - 7,
p => {
act(p, i ? "lashB_" : "lashA_", 2);
SND.swish(1.1);
}
],
[
T,
(p, v, k) => {
const y = F0 + v.y - 800;
k(22);
hs = 5;
shk = 10;
act(v, i ? "hitH" : "hitL", 1);
bang(p, v.x, y, 1.2, m_(p, "L"));
line_(v.x, y, (i ? 0.7 : -0.7) * p.f, 2.2, p.c.glow, 0.4);
}
]
]),
[
66,
(p, v) => {
act(p, "plant_", 5);
act(v, "fly", 3);
look_("mid", () => -p.y + 760, 3000, 12);
SND.slowIn();
slow_(0.25, 0.45);
}
],
[84, p => (SND.swish(1.6), look_("mid", () => Math.max(900, -p.y + 760), 2800, 18))],
[
96,
(p, v, k) => {
p.y = v.y = 0;
v.ts = 0;
act(v, "fall", 1);
v.s = 3;
k(50);
stage_("moon", p.c.glow, 0);
kanji("旗", "rgb(" + p.c.glow + ")", 800);
crash_(p, v.x, F0 - 160, 1.2);
fxGround(v.x, 1.2, p.c.glow);
scene_.down = 1;
brine_(v.x, F0 - 40, 30, 2400, { up: 1100, w: 200, s: 1.3 });
}
],
[104, p => act(p, "stand", 10)]
),
over(g, p, v, t) {
if (!scene_.down) flagDraw_(p, g, cl(t / 4));
else {
// it stays there, and beats in the wind
const al = cl((130 - t) / 10);
extra_("heike", g, "banner", v.x - p.f * 60, F0 - 440, 1.75, (0.1 + 0.03 * Math.sin(t * 0.5)) * p.f, al, -p.f);
}
},
each(p, v, t, f) {
if (t < 66) {
const u = sm01(0, 22, t),
h = -1250 * u - 60 * Math.sin(t * 0.06);
p.y = h;
v.y = h - 120;
v.x = glide_(v.x, p.x + p.f * 620, 0.08, f);
} else if (t < 96) {
const w = cl((t - 82) / 14);
p.y = -(1250 + 420 * sm01(66, 80, t)) * (1 - w * w) - 2;
v.y = -(1370 + 100 * sm01(66, 80, t)) * (1 - w * w * w) - 1;
v.x = glide_(v.x, p.x + p.f * 560, 0.08, f);
} else p.y = 0;
}
},
// carried away on the shell, sideways, faster and faster; then he stops dead, and the pincer does not
yoko: {
len: 124,
beats: [22, 40, 88],
k: 1.2,
steps: () =>
steps_(
[
0,
(p, v) => {
act(p, "scuttle_", 3);
act(v, "hitC", 2);
v.f = -p.f;
stage_("speed", p.c.glow);
look_("mid", 740, 1900, 10, -0.03 * p.f);
SND.surf(1);
}
],
...[10, 22, 32, 40].map((T, i) => [
T,
(p, v, k) => {
const x = p.x + p.f * 420,
y = F0 - 620 - 90 * (i & 1);
k(9);
v.flash = 1;
shk = 9;
hs = 2;
act(v, i & 1 ? "hitH" : "hitL", 1);
clash(x, y, 0.6);
SND.fist(0.9);
flakes_(x, y, 1, 900, { vx: p.f * 700, z: 0.7 });
}
]),
[
54,
(p, v) => {
act(p, "brake_", 2);
act(v, "fly", 2);
stage_("speed", p.c.glow, 0);
SND.swish(1.4);
smoke_(p.x + p.f * 200, F0 - 10, 8, 1200, { flat: 1, s: 130 });
brine_(p.x + p.f * 260, F0 - 40, 16, 1700, { an: p.f > 0 ? 0 : Math.PI, up: 700 });
look_("mid", 860, 2300, 9);
}
],
[68, p => (act(p, "M", 3), jumpTo(p, 5), slow_(0.16, 0.5))],
[
75,
(p, v) => {
act(v, "held", 2);
v.f = -p.f;
scene_.got = [v.x, v.y];
SND.snap(1);
hs = 6;
}
],
[76, p => act(p, "shutH_", 4)],
[
88,
(p, v, k) => {
const c = maw_(p);
k(48);
crunch_(p, c[0], c[1], 1.6);
kanji("鋏", "rgb(" + p.c.glow + ")", 800);
crash_(p, c[0], c[1], 1.1);
act(v, "fly", 1);
v.vy = -900;
scene_.got = null;
scene_.off = [v.x, v.y];
}
],
[
106,
(p, v) => {
v.y = 0;
act(v, "fall", 2);
v.s = 3;
SND.fist(0.8);
}
]
),
each(p, v, t, f) {
if (t < 54) {
// the ground runs under them; the wall of the place stops nobody here
const s = Math.min(1, t / 10) * 22 * f;
if (Math.abs(p.x + p.f * 700) < ARENA) p.x += p.f * s;
v.x = glide_(v.x, p.x + p.f * 560, 0.3, f);
v.y = -20 - 26 * Math.abs(Math.sin(t * 0.3));
if (Math.random() < 0.8 * f) brine_(p.x - p.f * 200, F0 - 20, 1, 1300, { an: p.f > 0 ? Math.PI : 0, up: 700 });
} else if (t < 75) {
const u = (t - 54) / 21;
v.x = glide_(v.x, p.x + p.f * 980, 0.06, f);
v.y = -40 - 420 * Math.sin(u * Math.PI * 0.8);
} else if (scene_.got) bitten_(p, v, sm01(75, 83, t), scene_.got[0], scene_.got[1]);
else if (scene_.off && t < 106) {
const u = (t - 88) / 18;
v.x = scene_.off[0] + p.f * 420 * u;
v.y = lerp(scene_.off[1], 0, u * u) - 260 * Math.sin(u * Math.PI);
}
}
},
// the great wave: it lifts him, breaks, and something under it takes him by the leg
shio: {
len: 136,
beats: [30, 96],
k: 1.2,
steps: () =>
steps_(
[
0,
(p, v) => {
act(p, "tideA_", 4);
act(v, "fly", 3);
v.f = -p.f;
v.ts = 9;
v.tk = 0.4;
scene_.x0 = v.x;
look_(v, 1230, 2850, 9);
SND.surf(1.8);
}
],
[
30,
(p, v, k) => {
k(24);
shk = 14;
hs = 4;
brine_(v.x, F0 + v.y - 700, 34, 2300, { w: 300, s: 1.4 });
SND.surf(1);
}
],
[
56,
(p, v, k) => {
v.y = 0;
act(v, "fall", 2);
v.s = 3;
k(14);
shk = 18;
for (const s of [-1, 0, 1]) brine_(v.x + s * 420, F0 - 60, 20, 2300, { up: 1000, w: 220, s: 1.4 });
SND.boom(0.7);
look_("mid", 620, 2000, 8);
}
],
[
72,
(p, v) => {
act(p, "scoop_", 3);
v.ts = 0;
SND.slowIn();
slow_(0.2, 0.5);
}
],
[
82,
(p, v) => {
act(v, "held", 3);
v.f = -p.f;
scene_.got = [v.x, v.y];
SND.snap(1);
brine_(v.x, F0 - 260, 20, 1900, { up: 1100, w: 160 });
look_("mid", 900, 2300, 12);
}
],
[
96,
(p, v, k) => {
const c = maw_(p);
k(44);
crunch_(p, c[0], c[1], 1.5);
kanji("潮", "rgb(" + p.c.glow + ")", 800);
crash_(p, c[0], c[1], 1);
act(v, "fly", 1);
scene_.got = null;
scene_.off = [v.x, v.y];
}
],
[
116,
(p, v) => {
v.y = 0;
act(v, "fall", 2);
v.s = 3;
brine_(v.x, F0 - 40, 22, 1800, { up: 800, w: 200 });
SND.fist(0.8);
}
]
),
over(g, p, v, t) {
const h = sm01(0, 14, t) * (1 - sm01(118, 134, t));
if (t < 60) {
const u = sm01(0, 26, t),
w = sm01(34, 56, t),
z = 2.5 + 2.1 * u;
extra_(
"heike",
g,
"wave",
v.x - p.f * lerp(700, 180, u) + p.f * 260 * w,
F0 - 150 * z * (1 - 0.62 * w) + 40,
z,
0.24 * w * p.f,
cl((60 - t) / 12) * 0.94,
-p.f
);
}
tideDraw_(g, t / 60, 400 * h);
},
each(p, v, t, f) {
if (t < 56) {
const u = sm01(0, 28, t),
w = cl((t - 36) / 20);
v.y = -1050 * u * (1 - w * w);
v.x = glide_(v.x, p.x + p.f * 1050, 0.05, f);
if (Math.random() < f) brine_(v.x + rnd(-500, 500), F0 + v.y - rnd(0, 700), 1, 900, { up: 300 });
} else if (t < 82) {
p.x = glide_(p.x, v.x - p.f * 760, 0.12, f);
} else if (scene_.got) bitten_(p, v, sm01(82, 90, t), scene_.got[0], scene_.got[1]);
else if (scene_.off && t < 116) {
const u = (t - 96) / 20;
v.x = scene_.off[0] + p.f * 520 * u;
v.y = lerp(scene_.off[1], 0, u * u) - 360 * Math.sin(u * Math.PI);
}
}
},
// Dan-no-ura: the sea closes over both of them. On the bottom, under the fleet that burns, his house charges with him;
// then the crab it all belongs to takes the moon
super: {
len: 434,
beats: [136, 156, 176, 196, 232, 352],
k: 1.6,
steps: () => {
// a warrior of foam goes through him, at image t; n: which one, y: how high he runs
const pass = (t, n, y) => [
[
t - 34,
() => {
scene_.host.push({ t0: t - 34, at: t, key: ["M", "H", "cH"][n], y, i: scene_.host.length });
SND.surf(0.6);
}
],
[
t,
(p, v, k) => {
k(17);
hs = 4;
shk = 12;
v.flash = 1;
act(v, n === 1 ? "hitH" : "hitL", 1);
line_(v.x, F0 + v.y - 780, [-0.1, -0.8, 0.12][n] * p.f, 2.4, FOAM_, 0.4);
brine_(v.x, F0 + v.y - 780, 16, 2300, { an: p.f > 0 ? 0 : Math.PI, sp: 0.7 });
bub_(v.x, F0 + v.y - 700, 8, 260, 1);
SND.steel(0.8);
SND.flesh();
}
]
];
return steps_(
[
0,
(p, v) => {
scene_.host = [];
scene_.x0 = v.x;
v.f = -p.f;
act(p, "clasp_", 3);
act(v, "held", 3);
look_("mid", 780, 1500, 10, 0.03 * p.f);
SND.snap(1.4);
SND.gong();
}
],
[
30,
() => {
SND.surf(2);
SND.boom(0.6);
look_("mid", 900, 2500, 5);
shk = 14;
}
],
[
76,
(p, v) => {
stage_("strait");
scene_.under = 1;
scene_.x = cl((p.x + v.x) / 2, -1500, 1500);
act(p, "stand", 1);
act(v, "fly", 1);
v.ts = 9;
v.tk = 0.25;
washIt("8,26,44", 0.9);
bub_(scene_.x, F0 - 600, 60, 900, 1);
look_("mid", 1500, 3900, 30);
SND.slowIn();
}
],
// he raises the pincer: they come out of the dark behind him
[
100,
p => {
act(p, "summon_", 6);
look_("mid", 900, 2750, 5);
SND.drum(1);
SND.gong();
}
],
...pass(136, 0, -40),
...pass(156, 1, 60),
...pass(176, 2, -90),
...pass(196, 0, 40),
// and he, last
[
216,
(p, v) => {
act(p, "M", 3);
jumpTo(p, 4);
p.gT = 0.3;
SND.swish(1.4);
look_("mid", 760, 1900, 12);
}
],
[
232,
(p, v, k) => {
const [x, y] = meet(p, v);
k(34);
hs = 11;
shk = 20;
act(v, "fly", 1);
bang(p, x, y, 1.3, m_(p, "M")); // (stronger, it smokes: not under the sea)
crunch_(p, x, y, 1.4);
impact(4, p.c.glow);
scene_.rise = 1;
scene_.off = [v.x, v.y];
look_("mid", 1150, 2900, 14);
}
],
[
246,
(p, v) => {
act(p, "summon_", 8);
p.s = 20;
look_("mid", 1850, 4700, 6);
SND.boom(0.9);
SND.gong();
}
],
[
322,
() => {
slow_(0.4, 0.4);
SND.slowIn();
look_("mid", 2350, 3900, 7);
}
],
// it closes
[
352,
(p, v, k) => {
k(118);
scene_.shut = 1;
const x = v.x,
y = F0 - MOON_;
act(v, "hitH", 1);
act(p, "fist_", 2);
SND.snap(2);
crunch_(p, x, y, 2.4);
crash_(p, x, y, 1.7, { hs: 22, clean: 1 });
kanji("平", "rgb(" + p.c.glow + ")", 1100);
bub_(x, y, 40, 700, 1);
flakes_(x, y, 6, 1700);
}
],
// the sea goes away; he falls out of it
[
384,
(p, v) => {
stage_("strait", "", 0);
bgA = 0;
scene_.under = 0;
scene_.rise = 0;
scene_.claw = 0;
v.ts = 0;
act(v, "fly", 1);
washIt("217,240,230", 0.9);
scene_.off = [v.x, 900];
for (let i = -2; i < 3; i++) brine_(v.x + i * 420, F0 - 60, 16, 2600, { up: 1100, w: 200, s: 1.5 });
SND.surf(2);
look_("mid", 800, 2600, 30);
}
],
[
398,
(p, v) => {
v.y = 0;
act(v, "fall", 1);
v.s = 3;
shk = 14;
brine_(v.x, F0 - 40, 26, 2000, { up: 900, w: 200 });
SND.fist(1);
}
],
[404, p => act(p, "stand", 12)]
);
},
// the drowned pass before them both
front(view, t, wh) {
if (!wh) for (const q of scene_.host || []) houseDraw_(view, q, scene_.t, t);
},
// no dust under the sea: silt, low and dark, along the bottom; a blow higher up only frees bubbles
dust(x, y, n, v) {
if (!scene_.under) return smoke_(x, y, Math.ceil(n * 0.42), v * 1.2, { s: n > 20 ? 130 : 90, flat: y > F0 - 60 ? 1 : 0 });
if (y < F0 - 200) return bub_(x, y, Math.ceil(n * 0.6), 160, 1);
for (let i = 0; i < n; i++)
P_("glow", x + rnd(-150, 150), F0 - rnd(0, 50), rnd(0.7, 1.5), rnd(50, 90), rnd(130, 220), {
add: 0,
vx: (i % 2 ? 1 : -1) * v * rnd(0.3, 1.6),
vy: -rnd(5, 70),
drag: 3,
asp: rnd(1.8, 2.8),
rgb: i % 3 ? [0.03, 0.09, 0.13] : [0.07, 0.17, 0.21],
al: 0.34,
in: 0.06,
back: 1
});
},
// the water that rises over them
over(g, p, v, t) {
if (t > 28 && t < 90) {
const u = sm01(28, 74, t);
tideDraw_(g, t / 60, 60 + 3400 * u * u, cl((90 - t) / 14));
}
if (t > 384) tideDraw_(g, t / 60, 900 * (1 - sm01(384, 420, t)), 0.9);
},
each(p, v, t, f) {
const c = scene_.x;
if (t < 76) bitten_(p, v, sm01(0, 9, t), scene_.x0, 0);
if (scene_.under && Math.random() < 0.5 * f) bub_(c + rnd(-1500, 1500), F0 - rnd(0, 1200), 1, 60);
if (t >= 76 && t < 232) {
const u = sm01(76, 128, t);
p.x = glide_(p.x, c - p.f * 1050, 0.1, f);
p.y = -500 * (1 - sm01(76, 104, t));
v.x = glide_(v.x, c + p.f * (620 + 26 * Math.sin(t * 0.07)), 0.1, f);
v.y = -900 * (1 - u) - 190 - 30 * Math.sin(t * 0.09);
if (t > 216) p.x = glide_(p.x, v.x - p.f * 720, 0.2, f);
}
if (t >= 232 && t < 384 && scene_.off) {
const u = sm01(236, 330, t);
v.x = lerp(scene_.off[0], c, u);
v.y = lerp(scene_.off[1], -(MOON_ - 760), u);
p.x = glide_(p.x, c - p.f * 900, 0.05, f);
scene_.claw = sm01(250, 330, t);
if (t > 250 && t < 330 && Math.random() < 0.8 * f) {
shk = Math.max(shk, 5);
bub_(c + rnd(-900, 900), F0 - 2700 * scene_.claw + rnd(0, 900), 2, 80, 1);
}
}
if (t >= 384 && t < 398) {
const u = (t - 384) / 14;
v.y = -900 * (1 - u * u);
v.x = glide_(v.x, p.x + p.f * 900, 0.12, f);
}
if (t >= 104) p.y = 0;
}
}
};
const heikeKit = {
// how many times it has cracked, and what is left of the bare time
still: p => !(p.k.bare > 0) && !(p.k.sore > 0) && p.k.still > 0.05,
ask(p, o, c) {
const N = p.k.on;
if (!N) return false;
// (first he has it: the key typed ahead waits)
if (N.way || N.t < 6) return "wait";
if (c.id === "M" || c.id === "H") {
N.way = "shut" + c.id + "_";
startMove(p, p.c.mv[N.way]);
did(p, "shut");
return true;
}
if (c.id === "throw") {
N.way = "over_";
startMove(p, p.c.mv.over_);
did(p, "over");
SND.swish(0.8);
return true;
}
if (/^sp/.test(c.id) || (c.id === "super" && p.ki >= 200)) {
unhand_(p, o, -700);
setSt(p, "idle", "stand", 4);
return false;
}
return "wait";
},
// a blow from the front breaks on the shell while he stands still
ward(p, o, m, front, shot) {
const K = p.k;
if (!front || m.super || p.st !== "idle" || p.y < 0 || !heikeKit.still(p)) return false;
const x = p.x + p.f * 300,
y = m.low ? F0 - 330 : F0 - 900;
K.cr = (K.cr || 0) + 1;
K.sore = 0.95;
K.still = 0;
did(p, "shell");
play_(p, p.c.po.taken_, 1);
hs = m.big ? 9 : 6;
shk = Math.max(shk, m.big ? 13 : 8);
gain(p, 9);
gain(o, 5);
if (!shot && o.y === 0) {
// the blow comes back into his arms: he is a moment late
o.push = p.f * 420;
o.ts = 0.42;
o.tk = 0.45;
}
p.push = -p.f * (m.big ? 520 : 300);
SND.crack(1.1);
SND.steel(0.35);
clash(x, y, 0.8);
flakes_(x, y, 3 + K.cr, 900, { vx: p.f * 500, z: 0.8 });
kit_(o, "touch", m, true);
if (K.cr >= 3) {
K.fall = 0.3;
K.sore = 9;
}
say4(p, ["Shell", "It cracks", "It cracks", "It breaks"][K.cr] || "Shell", K.cr > 2 ? "bad" : "good");
return true;
},
// it falls off him: bare, and faster
bare(p) {
const K = p.k,
x = p.x + p.f * 40,
y = F0 + p.y - 1000;
K.cr = 0;
K.fall = 0;
K.sore = 0;
K.bare = 8;
did(p, "bare");
flakes_(x, y, 15, 1700, { up: 700 });
brine_(x, y, 22, 1500, { up: 500 });
SND.crack(1.6);
SND.boom(0.5);
wave_(x, y, 0.8, 0.5);
ring(x, y, 760, p.c.glow, 0.4);
say4(p, "Bare", "bad");
},
touch(p, o, m, g) {
const K = p.k;
if (m.grip && !g && o.hp > 0 && o.y === 0 && !K.had && !o.iced && phase === "fight") {
K.on = { t: 0 };
K.had = 1; // once in a combo
}
if (m.crunch) {
K.on = null;
const c = maw_(p);
crunch_(p, c[0], c[1], m.big ? 1.3 : 1);
}
},
hurt(p, o, m) {
const K = p.k;
if (K.on) unhand_(p, o);
heikeKit.drop(p);
// (nothing protects him any more)
if (m && m.dmg && K.bare > 0) hurt(o, p, m.dmg * 0.12);
},
// the claw comes home at once
drop(p) {
const K = p.k;
if (K.claw) K.claw.t = 99;
K.claw = K.back = null;
},
step(p, o, d) {
const K = p.k,
f = d * 60,
m = p.mv;
if (!p.combo) K.had = 0;
// ── the shell
K.still = p.st === "idle" && p.y === 0 && Math.abs(p.vx) < 170 && !(p.c0 && p.c0.dir) && phase === "fight" ? (K.still || 0) + d : 0;
if (K.sore > 0) K.sore -= d;
if (K.fall > 0 && (K.fall -= d) <= 0) heikeKit.bare(p);
if (K.bare > 0) {
K.bare -= d;
if (K.bare <= 0) {
// it has grown again
K.bare = 0;
SND.surf(0.5);
brine_(p.x, F0 + p.y - 900, 16, 700, { up: 500, w: 240 });
ring(p.x, F0 + p.y - 900, 620, FOAM_, 0.5);
}
// faster: his steps, his blows
if (p.st === "idle" || p.st === "run") {
const run = p.st === "run",
G = p.c.G;
p.x += p.vx * d * 0.26;
p.walk += (0.26 * (p.vx * p.f * d * (run ? 0.48 : 0.6))) / (2 * (run ? G.run : G.s) * p.c.size);
} else if (p.st === "move" && m && !m.jump && !m.air) p.s += f * 0.13;
}
p.body.mark = K.bare > 0 ? "B" : K.cr ? "" + Math.min(3, K.cr) : "";
// (the jolt of a blow taken is over: he breathes again)
if (p.st === "idle" && p.anim === p.c.po.taken_ && p.s > 17) play_(p, p.c.po.stand, 6);
heikeKit.wade(p, o);
// ── the claw at the end of its chain
if (K.claw) {
const q = K.claw;
if (p.st !== "move" || !m || !m.claw) heikeKit.drop(p);
else if (!K.back && (q.t >= 9 || q.t >= q.life - d * 2 || shots.indexOf(q) < 0)) {
K.back = { x: cl(q.x, -ARENA - 200, ARENA + 200), s: p.s };
SND.chain(0.9);
// it holds: he comes with it
if (o.st === "hit" && o.y === 0 && Math.abs(o.x - q.x) < 320) {
o.push = (p.x + p.f * 760 - o.x) * 8.4;
o.pulled = 1;
K.back.got = 1;
did(p, "drawn");
}
q.t = 99;
}
}
// ── the one in the pincer
const N = K.on;
if (!N || (!N.t && hs > 0)) return;
if (phase !== "fight" || o.hp <= 0 || (N.t && (p.st !== "move" || !p.mv.holds))) {
if (o.hp > 0) unhand_(p, o);
K.on = null;
return;
}
// what the blow set off comes first: he is no longer there to be held (Varvara opens)
if (!N.t && o.st === "move") {
K.on = null;
return;
}
if (!N.t) {
startMove(p, p.c.mv.grip_);
setSt(o, "hit", "held", 4);
o.f = -p.f;
o.vx = o.vy = o.push = 0;
N.x = o.x;
N.y = o.y;
did(p, "held");
say4(p, "In the pincer", "good");
SND.snap(0.8);
}
N.t += f;
o.stunT = 60;
o.push = o.vx = o.vy = 0;
// seen in time, he gets out, as from a throw
if (N.t < 11 && o.techT > 0 && !N.way) {
K.on = null;
o.y = 0;
forget(o);
apart(p, o);
did(p, "off");
return;
}
bitten_(p, o, sm01(0, 7, N.t), N.x, N.y);
if (!N.way && N.t >= 32) {
N.way = "let_";
startMove(p, p.c.mv.let_);
}
if (N.way === "let_" && p.s >= p.mv.go) {
// let go, on his feet; he is the first to move
K.on = null;
o.y = 0;
setSt(o, "hit", "hitC", 5);
o.stunT = p.mv.len - p.s + 8;
} else if (N.way === "over_" && p.s >= p.mv.go) {
K.on = null;
o.y = 0;
land(p, o, { dmg: 88, hs: 24, rank: 3, big: 1, launch: -620, hit: "W", push: 1 });
if (scene_ || o.st !== "juggle") return;
o.vx = -p.f * 620;
quake(p, (o.x - p.x) * p.f, 24);
P_("crack", o.x, F0 + 10, 2.2, 200, 500, { add: 0, fade: 4, back: 1, asp: 2.6 });
smoke_(o.x, F0 - 20, 8, 1400, { flat: 1, s: 130 });
brine_(o.x, F0 - 40, 18, 1500, { up: 700 });
}
},
// the tide: the sea comes up to the knees. The other one jumps lower and dashes shorter in it; the crab is at home
tide(p, sec) {
STAND = STAND.filter(q => !q.tide || q.own !== p);
SND.surf(1.4);
SND.drum(0.8);
shk = Math.max(shk, 10);
for (const s of [-1, 1]) brine_(p.x + s * 300, F0 - 40, 16, 1700, { up: 900, w: 120 });
did(p, "tide");
stand_({ tide: 1, own: p, x: p.x, life: sec, draw: (g, q, u) => tideDraw_(g, clk, 330 * tideUp_(q)) });
},
// what the water takes from the one who is not at home in it
wade(p, o) {
const K = p.k,
q = STAND.find(q => q.tide && q.own === p),
wet = q && tideUp_(q) > 0.5;
if (!wet) {
K.ox = undefined;
return;
}
if (o.st === "air" && !K.low && o.vy < -900) {
o.vy *= 0.8;
K.low = 1;
did(p, "waded");
brine_(o.x, F0 - 260, 12, 1100, { up: 700 });
}
if (o.y === 0) K.low = 0;
if ((o.st === "dash" || o.st === "bdash" || o.st === "run") && K.ox !== undefined) {
o.x -= (o.x - K.ox) * 0.38;
if (Math.random() < 0.4) brine_(o.x, F0 - 280, 1, 700, { up: 500 });
}
K.ox = o.x;
},
draw(p, o, g, t) {
const m = p.mv;
heikeKit.clawDraw(p, g, t);
if (m && m.flag) flagDraw_(p, g, cl((p.s - m.flag[0]) / 3) * cl((m.flag[1] - p.s) / 6));
if (m && m.anchor) anchorDraw_(p, g, cl((p.s - 4) / 3));
},
clawDraw(p, g, t) {
const K = p.k,
q = K.claw;
if (!q || !p.b) return;
const A = at2(p, p.b, ap(p.b.S2, 246, 690)),
y = F0 - q.h0,
u = K.back ? sm01(K.back.s, p.mv ? p.mv.home : K.back.s + 9, p.s) : 0,
X = K.back ? lerp(K.back.x, A[0], u) : q.x,
Y = K.back ? lerp(y, A[1], u) : lerp(A[1], y, cl(q.t * 9));
links_(g, A, [X - p.f * 170, Y], K.back ? 90 * (1 - u) : 20, t);
extra_("heike", g, K.back ? "clawShut" : "claw", X, Y, 1.05, K.back ? 0.1 * Math.sin(t * 30) * p.f : 0, 1, -p.f);
},
// the computer: it uses the shell, and what the pincer holds
play(p, o, a, c, d) {
const K = p.k,
N = K.on;
if (N) {
c.cmd = null;
c.down = false;
if (!N.t || N.way) return;
if (!N.ai) {
const edge = ARENA + p.x * p.f; // the room behind him
N.ai = level < 1 ? pick(["", "M", "H"]) : edge < 1500 ? pick(["throw", "throw", "H"]) : pick(["H", "H", "M", "throw"]);
N.at = rnd(7, 16);
}
if (N.ai && N.t > N.at) c.cmd = { id: N.ai, s: 0 };
return;
}
// it has broken on him: the other one is open
if (K.sore > 0.72 && K.sore < 1 && level && free(p) && !c.cmd && Math.abs(o.x - p.x) < 1150) {
c.down = false;
c.dir = 0;
c.cmd = { id: pick(["M", "M", "H", "K"]), s: 0 };
return;
}
// a blow comes from the front: now and then he lets it break on him rather than guard (decided once for each blow)
const m = o.st === "move" && o.mv && !o.mv.grab && !o.mv.super && !o.mv.noHit && o.s < o.mv.st + (o.mv.ac || 0) ? o.mv : null,
D = Math.abs(o.x - p.x);
if (m && D < (m.reach || 800) + 260 && level && free(p) && !(K.bare > 0) && !(K.sore > 0)) {
if (a.saw !== m || !a.shell) {
a.saw = m;
a.shell = Math.random() < [0, 0.6, 0.75][level] ? 1 : 2;
}
if (a.shell === 1) {
c.dir = 0;
c.down = false;
c.cmd = null;
}
} else if (!m) a.shell = 0;
// he comes forward a few steps at a time and stands: what is thrown at him between two steps breaks on the shell
if (level && free(p) && !c.cmd && c.dir === p.f && !(K.bare > 0) && !(K.sore > 0) && D < o.c.mv.M.reach + 420 && D > 760) {
a.pace = (a.pace || 0) + d;
if (a.pace > 0.75) a.pace = 0;
if (a.pace > 0.3) c.dir = 0;
}
// someone shorter comes in: the pincer is there first
const far = p.c.mv.M.reach + (o.c.hurt || 150);
if (
level &&
free(p) &&
!c.cmd &&
o.c.mv.M.reach < p.c.mv.M.reach &&
o.vx * o.f > 200 &&
D > far - 260 &&
D < far + 160 &&
Math.random() < d * 5
) {
c.down = false;
c.dir = 0;
c.cmd = { id: pick(["M", "M", "H"]), s: 0 };
return;
}
// from afar, the sea first: he is at home in it
if (level && free(p) && !c.cmd && D > 1400 && !(a.hold > 0) && Math.random() < d * 0.35 && !STAND.some(q => q.tide && q.own === p))
c.cmd = { id: "sp4", s: pick([0, 1, 1]) };
},
against(p, o, a, c, d) {
const N = p.k.on;
// in the pincer: he knows a throw when he sees one
if (N) {
if (N.t > 4 && !N.out) {
N.out = 1;
if (Math.random() < [0.02, 0.14, 0.3][level]) c.cmd = { id: "throw", s: 0 };
}
return;
}
// he does not move: a hand on him, or a string of blows; bare, one goes for him
if (!level || !free(o) || o.y < 0 || o.flurry > 0) return;
const D = Math.abs(o.x - p.x);
if (c.cmd) return;
if (heikeKit.still(p) && p.k.still > 0.4 && D < 800 && Math.random() < d * (0.4 + 0.5 * level)) c.cmd = { id: "throw", s: 0 };
}
};
// how he stands when the pincer holds someone before him
const heldBy_ = S => ({
...S,
x: 0,
y: -110,
p: 0,
l: 2,
n: 0,
tw: 0.7,
Su: 6,
Sf: 12,
w: 36,
Nu: -130,
Nf: 40,
Lx: 300,
Rx: -260,
Rr: -10,
sa: 24,
f: "calm"
});
CH.heike = {
name: "HEIKE",
kanji: "平",
style: "Pincer",
line: "A drowned general's armour, and the crab that wears it: stand before him, and the sea shuts on you.",
superName: "Dan-no-ura",
own: {
name: "The shell",
keys: ["~stand still"],
text: "Standing still, a blow from the front breaks on his shell. Three cracks and it falls. Medium and heavy hold: strike again to shut the pincer, throw to send him over.",
did: "shell"
},
states: 1, // his shell whole, cracked, gone: the orders of the drawing with "1", "2", "3", "B" after their name
kit: heikeKit,
size: 1,
hp: 1150,
power: 1.13,
walk: 600,
back: 600, // sideways: the same pace both ways
jump: 2300,
w: 700,
tall: 1430,
duck: 0.68,
hurt: 210,
leg: 0.77,
lie: -340,
lieW: -120,
eye: 96,
exact: 1, // his pincer goes where it is seen
glow: HEIKE_,
core: "255,240,222",
brine: ["#0c2438", "#1d5468", "#4d9a9c", "#d9f0e6"], // his sea: its depth, its body, its light, its foam
stars: [4, 4, 1],
weapon: { tip: [380, -70], near: [90, -40] },
place: "pool",
S: { y: -120, p: 4, l: 12, n: 4, tw: 0.15, Su: -62, Sf: 88, w: 46, Nu: -116, Nf: 48, Lx: 250, Rx: -230, Rr: -4, sa: -20 },
C: { y: -320, p: 12, l: 28, n: 4, Su: -50, Sf: 96, w: 62, Nu: -108, Nf: 60, Lx: 270, Rx: -250, Rr: -22, sa: -26 },
AIR: { l: 12, p: 4, Lh: -36, Ln: 70, Rh: -92, Rn: 64, Lr: -30, Rr: -50, Su: -10, Sf: 66, w: 78, Nu: -150, Nf: 30, sa: 34 },
TUCK: { Lh: -16, Ln: 96, Rh: -50, Rn: 96, l: 22 },
BALL: { Lh: 0, Ln: 108, Rh: -24, Rn: 110, l: 38, n: 24, Su: -30, Sf: 110, w: 84, Nu: -60, Nf: 90, sa: -30 },
DROP: { Lh: -68, Ln: 28, Rh: -98, Rn: 34, Lr: -26, Rr: -38, l: 8 },
// the pincer, shut, stands before his face; the thin legs close on him
GUARD: { y: -150, l: 12, p: 6, n: 14, tw: 0.4, Su: -28, Sf: 112, w: 88, Nu: -86, Nf: 80, Lx: 240, Rx: -230, Rr: -8, sa: -30, o: "front" },
CGUARD: {
y: -340,
l: 28,
p: 12,
n: 14,
tw: 0.4,
Su: -22,
Sf: 110,
w: 92,
Nu: -90,
Nf: 70,
Lx: 270,
Rx: -250,
Rr: -22,
sa: -30,
o: "front"
},
JOLT: { Su: -40, Sf: 122, w: 86 },
PARRY: { y: -110, l: 2, tw: -0.3, Su: -36, Sf: 96, w: 66, Nu: -130, Nf: 50, Lx: 230, Rx: -230, sa: 10 },
BEAT: [
[{ w: 70 }, { y: -140, l: 20, tw: 0.7, Su: -6, Sf: 20, w: 18, x: 40, sa: 30 }, { w: 14 }],
[{ Su: -70, w: 10 }, { y: -80, l: -6, tw: 0.5, Su: 54, Sf: 30, w: 88, x: 26, sa: 36, o: "up" }, { w: 84 }],
[{ Su: 6, Sf: 80, w: 90 }, { y: -190, l: 28, tw: 0.6, Su: -48, Sf: 20, w: -22, x: 30, sa: 26 }, { w: -28 }]
],
// small quick steps, sideways: his body slides, only the legs run
G: { s: 92, up: 44, run: 150, runUp: 64, heavy: 1 },
gait: { bob: 4, sway: 0.6, a: { sa: 4 }, b: { sa: -8 } },
RUN: { y: -150, l: 24, p: 10, n: 4, Su: -48, Sf: 104, w: 66, Nu: -140, Nf: 44, sa: 24 },
stride: { bob: 10, tw: 0.1 },
last: { move: "H", from: 1480, line: -0.2 },
ai: { far: ["sp1", "sp1", "sp3", "sp4"] },
rush: { keys: ["L", "M", "cL", "K", "L", "M"], gap: 20, end: "cH", wait: 30 },
// his claw in the air is drawn with its chain (heikeKit.clawDraw); the wave of the great tide
shot(g, s) {
if (s.kind !== "surge") return s.kind === "claw";
const z = 2.7 * sm01(0, 0.22, s.t),
al = cl((s.life - s.t) * 6);
extra_("heike", g, "wave", s.x - s.f * 90 * z, F0 - 150 * z + 30, z, 0.03 * Math.sin(s.t * 14), al, -s.f);
if (Math.random() < 0.6) brine_(s.x + s.f * 200, F0 - rnd(300, 260 * z + 20), 1, 900, { an: s.f > 0 ? 0 : Math.PI, sp: 0.8, up: 300 });
return true;
},
pop(p, x, y, k) {
brine_(x, y, (10 * k) | 0, 1900 * k, { an: p.f > 0 ? 0 : Math.PI, sp: 1.1, up: 260 });
},
po(S, C, c, back) {
const F_ = {
shell: {
...S,
y: -330,
p: 10,
l: 30,
n: 22,
tw: 0.5,
Su: -24,
Sf: 112,
w: 92,
Nu: -100,
Nf: 40,
Lx: 270,
Rx: -250,
Rr: -20,
sa: -30,
f: "closed"
}
},
H_ = heldBy_(S),
AIR_ = { ...S, ...this.AIR, Lk: 1, Rk: 1, y: 0 };
return {
// he hardly breathes: only the pincer opens and shuts, slowly, and the thin legs stir
stand: cycle(
S,
[
[0, { y: S.y, l: S.l, w: S.w, Su: S.Su, Nu: S.Nu, sa: S.sa }],
[0.3, { w: S.w - 14, sa: S.sa - 6 }],
[0.5, { y: S.y - 9, l: S.l + 1.4, w: S.w - 10, Su: S.Su + 2, Nu: S.Nu - 3, n: S.n + 2 }],
[0.8, { w: S.w + 9, sa: S.sa + 3 }]
],
170
),
// the shell is all there is; it opens, he stands up, and the pincer shuts twice
intro: c(
[
[0.1, { ...F_.shell, sa: -30 }],
[22, { ...F_.shell, y: -324 }],
[30, { y: -330, sa: 34, f: "calm" }, "x"],
[44, { ...S, y: -100, l: 2, sa: 38, w: 60, Su: -20 }],
[54, { Su: -6, Sf: 60, w: 96, f: "shout" }],
[57, { w: 56 }, "x"],
[61, { w: 98 }],
[64, { w: 54 }, "x"],
[72, { w: 60 }],
[84, S, "s"]
],
88
),
// the pincer raised to the moon, the fan open at his side
win: c(
[
[12, { y: -140, l: 18, n: 12, Su: -90, Sf: 80, w: 0, f: "closed" }],
[26, { y: -50, l: -8, p: -2, n: -12, tw: 0.3, Su: 86, Sf: 14, w: 142, Nu: -140, Nf: 60, sa: 38, o: "up", f: "shout" }],
[29, { w: 104 }, "x"],
[34, { w: 140 }],
[37, { w: 102 }, "x"],
[62, { w: 104, f: "calm" }]
],
62
),
grab: c(
[
[
4,
{
Lx: S.Lx + 160,
Rx: S.Rx + 40,
x: 90,
y: -190,
l: 22,
p: 6,
tw: 0.9,
Su: 14,
Sf: 6,
w: 62,
Nu: -150,
Nf: 40,
sa: 26,
f: "shout"
},
"x"
],
[7, { w: 34 }],
[12, { Su: 16 }],
[18, { Lx: S.Lx + 160 }],
[23, { Ly: 20 }],
[29, { ...back, x: 90, Lx: S.Lx + 90, Rx: S.Rx + 90 }, "s"]
],
29
),
// ── in his staged moves ──
hoist_: c(
[
[0.1, H_],
[10, { ...H_, y: -90, l: -8, Su: 14, w: 42 }],
[20, { w: 48 }],
[22, { w: 26, l: 2 }, "x"],
[28, { y: -60, l: -18, p: -8, n: -10, Su: 60, Sf: 14, w: 108, sa: 38, o: "up" }],
[34, { l: -22 }],
[
38,
{ x: 130, y: -230, Lx: 470, l: 32, p: 12, tw: 0.95, Su: -6, Sf: 0, w: 36, Nu: 172, Nf: 20, Rr: -38, o: "", f: "shout" },
"x"
],
[44, { l: 38, Su: -20, w: 30 }],
[62, { f: "calm" }],
[78, S, "s"]
],
84
),
clasp_: c(
[
[0.1, { ...H_, x: 60, Lx: 420, y: -200, l: 20 }],
[16, { ...H_, w: 30, f: "shout" }],
[40, { l: -4, Su: 12, w: 38 }],
[80, { w: 42 }]
],
90
),
haulA_: c(
[
[
0.1,
{
...S,
x: 60,
y: -210,
l: 26,
p: 10,
tw: 0.9,
Su: 4,
Sf: 0,
w: 4,
vis: 0,
Nu: 4,
Nf: 20,
N: "fist",
Lx: 420,
Rx: -330,
Rr: -40,
sa: 24,
f: "shout"
}
],
[15, { l: 20, y: -240, Lx: 440 }]
],
20
),
haulB_: c(
[
[
4,
{
x: -40,
y: -190,
l: -20,
p: -8,
n: -4,
tw: -0.4,
Su: -30,
Sf: 60,
w: 30,
vis: 0,
Nu: -60,
Nf: 80,
N: "fist",
Lx: 330,
Lr: 14,
Rx: -250,
f: "shout"
},
"x"
],
[12, { l: -26 }],
[18, { l: -10 }]
],
20
),
// an arm called down: what hangs over him falls
drop_: c(
[
[10, { y: -50, l: -12, p: -6, n: -14, Su: 84, Sf: 14, w: 132, Nu: 84, Nf: 10, N: "open", sa: 38, f: "shout", o: "up" }],
[18, { l: -16 }],
[21.5, { y: -290, l: 32, p: 12, n: 4, Su: -40, Sf: 20, w: 4, Nu: -50, Nf: 10, Lx: S.Lx + 60, sa: 6, o: "" }, "x"],
[44, { f: "calm" }],
[60, S, "s"]
],
64
),
soar_: c(
[
[
2,
{ ...AIR_, x: 0, tw: 0.8, Nu: 74, Nf: 8, N: "fist", Su: -50, Sf: 100, w: 60, l: -8, n: -12, sa: 38, f: "shout", o: "front" },
"x"
],
[20, { Nu: 88, Lh: -44, Ln: 60, Rh: -90, Rn: 40 }],
[40, { Nu: 92 }]
],
60
),
lashA_: c(
[
[4, { ...AIR_, Nu: 120, Nf: 30, N: "fist", l: -12, tw: -0.2, Su: -50, Sf: 100, w: 60, sa: 30, o: "front" }],
[7.4, { Nu: -30, Nf: 0, l: 26, tw: 0.9, f: "shout" }, "x"],
[18, { Nu: -40 }]
],
30
),
lashB_: c(
[
[4, { ...AIR_, Nu: -110, Nf: 20, N: "fist", l: 22, tw: -0.1, Su: -50, Sf: 100, w: 60, sa: 30, o: "front" }],
[7.4, { Nu: 60, Nf: 6, l: -10, tw: 0.9, f: "shout" }, "x"],
[18, { Nu: 72 }]
],
30
),
plant_: c(
[
[
10,
{ ...AIR_, Nu: 104, Nf: 16, N: "fist", l: -20, p: -8, n: -8, tw: 0.2, Su: 60, Sf: 40, w: 128, sa: 38, f: "shout", o: "front" }
],
[22, { l: -24, Nu: 108 }],
[
30.4,
{
Lk: 0,
Rk: 0,
Lr: 0,
x: 20,
y: -330,
l: 38,
p: 14,
n: -4,
tw: 0.8,
Nu: -30,
Nf: -10,
Su: -70,
Sf: 60,
w: 0,
Lx: 330,
Rx: -280,
Rr: -36
},
"x"
],
[48, { f: "calm" }]
],
60
),
// his legs only: the shell before him does not move
scuttle_: cycle(
{ ...F_.shell, x: 0, y: -240, sa: 30, Lx: 330, Rx: -270 },
[0, 1, 2, 3].map(i => [
i / 4,
{
Lx: i & 1 ? 200 : 400,
Ly: i & 1 ? 50 : 0,
Rx: i & 1 ? -170 : -330,
Ry: i & 1 ? 0 : 50,
y: i & 1 ? -226 : -246,
sa: i & 1 ? 36 : 18
}
]),
10
),
brake_: c(
[
[
4,
{
...S,
y: -260,
l: -24,
p: -6,
n: 10,
Lx: 430,
Lr: 26,
Rx: -160,
Su: -110,
Sf: 110,
w: 30,
Nu: 150,
Nf: 30,
sa: 38,
f: "shout"
},
"x"
],
[14, { l: -16, y: -230 }]
],
20
),
tideA_: c(
[
[8, { y: -40, l: -14, p: -6, n: -12, tw: 0.2, Nu: 96, Nf: 10, N: "open", Su: 60, Sf: 40, w: 130, sa: 38, f: "shout", o: "up" }],
[40, { l: -17, Nu: 92 }],
[50, { y: -280, l: 34, p: 14, n: 6, Nu: -50, Nf: 10, Su: -46, Sf: 30, w: 6, Lx: S.Lx + 30, sa: 10, o: "" }, "x"],
[70, { f: "calm" }]
],
80
),
// the pincer under the water, then up with what it has found
scoop_: c(
[
[7, { ...C, l: 44, p: 16, tw: 0.5, Su: -70, Sf: 20, w: -36, Nu: 170, Nf: 20, sa: -20 }],
[10, { w: -30 }],
[18, { ...H_, y: -60, l: -10, Su: 14, w: 46, f: "shout", sa: 38 }],
[22, { w: 52 }],
[24.2, { w: 8, l: 8, y: -170 }, "x"],
[44, { f: "calm" }],
[62, S, "s"]
],
64
),
summon_: c(
[
[10, { y: -240, l: 26, p: 8, n: 18, Su: -80, Sf: 80, w: 0, Nu: -110, Nf: 60, sa: -30, f: "closed" }],
[
22,
{ y: -40, l: -12, p: -4, n: -16, tw: 0.2, Su: 84, Sf: 12, w: 141, Nu: 150, Nf: 20, N: "open", sa: 38, f: "shout", o: "up" },
"x"
],
[60, { w: 134, l: -14 }],
[110, { w: 141 }]
],
400
),
// the same arm shuts its pincer, and the other one does as it does
fist_: c(
[
[
0.1,
{ y: -40, l: -12, p: -4, n: -16, tw: 0.2, Su: 84, Sf: 12, w: 141, Nu: 150, Nf: 20, N: "open", sa: 38, f: "shout", o: "up" }
],
[2.4, { w: 96, y: -90, l: -4, sa: 10 }, "x"],
[60, { w: 98 }]
],
80
),
// a blow has broken on the shell: he sinks a little behind it, and has not moved
taken_: c(
[
[2, { y: S.y - 40, l: S.l + 10, n: 20, Su: -44, Sf: 108, w: 66, Nu: -100, Nf: 70, sa: -30, f: "closed" }, "x"],
[9, { l: S.l + 6 }],
[12, { f: "calm" }],
[18, S, "s"]
],
18
)
};
},
scenes: heikeScenes,
stages: { strait: straitStage },
blows(S, C) {
const F = this,
B = o => blow(F, o),
D = o => blow(F, o, C),
J = o => blow(F, { air: 1, ...o }),
// from another pose than his stance: he holds someone
from = (base, o) => {
const len = o.st + o.ac + o.rc,
K = [[0, base], ...o.keys],
all = [...K, ...home(F, S, K, K[K.length - 1][0], len)].sort((a, b) => a[0] - b[0]);
return { hit: "W", rank: 3, dmg: 0, holds: 1, ...o, len, anim: compile(base, all, len, { ov: 0.5 }) };
},
HELD = heldBy_(S);
return {
// the iron fan, shut, in the ribs
L: B({
mark: 0.45, // a small star: the fan, that opens as it strikes, stays seen
hit: "N",
st: 7,
ac: 3,
rc: 11,
dmg: 38,
hs: 16,
bs: 12,
reach: 860,
keys: [
[3.4, { x: -14, l: 6, tw: -0.2, Nu: -150, Nf: 110, N: "grip", Su: -110, o: "back" }],
[
7.4,
{
x: 200,
Lx: S.Lx + 200,
Rx: S.Rx + 90,
l: 26,
p: 8,
tw: 0.9,
Nu: -4,
Nh: -78,
Nf: 4,
N: "rest",
Su: -140,
Sf: 96,
w: -14,
Rr: -20,
sa: 12,
o: "back"
},
"x"
],
[11, { l: 24, Nh: -70 }]
]
}),
// the pincer, straight from the hip: it opens on the way and holds what it meets
M: B({
grip: 1,
st: 11,
ac: 3,
rc: 18,
dmg: 62,
hs: 22,
bs: 15,
keys: [
[6, { x: -30, y: -120, l: -4, p: -2, n: 4, tw: -0.4, Su: -128, Sf: 118, w: 26, Nu: -96, Nf: 60, Lx: S.Lx - 20, sa: -28 }],
[8.6, { x: 20, w: 32, Lx: S.Lx + 150, Ly: 46 }],
[
11.6,
{
x: 430,
Lx: S.Lx + 480,
Ly: 0,
Rx: S.Rx + 210,
Ry: 26,
y: -210,
l: 22,
p: 8,
n: 0,
tw: 0.9,
Su: 4,
Sf: -2,
w: 36,
Nu: -160,
Nf: 40,
Rr: -40,
sa: 26,
f: "shout"
},
"x"
],
[13.4, { w: 8, Rx: S.Rx + 260, Ry: 0 }],
[18, { x: 436, w: 4, f: "calm" }]
]
}),
// from behind his head, wide open, then all his weight falls forwards with it
H: B({
grip: 1,
st: 19,
ac: 4,
rc: 29,
dmg: 108,
hs: 28,
bs: 18,
big: 1,
keys: [
[10, { x: -30, y: -70, p: -6, l: -18, n: -6, tw: 0.3, Su: 92, Sf: 44, w: 172, Nu: -150, Nf: 60, Lx: S.Lx - 40, sa: 36, o: "up" }],
[15, { x: -50, y: -56, l: -23, w: 181, Lx: S.Lx + 20, Ly: 50 }],
[17.6, { x: 200, Su: 60, Sf: 26, w: 122, Lx: S.Lx + 400, Ly: 70, Rx: S.Rx + 60, Rr: -30, f: "shout" }],
[18.4, { o: "" }],
[
19.8,
{
x: 600,
y: -300,
p: 14,
l: 40,
n: -14,
tw: 0.95,
Su: -12,
Sf: 0,
w: 30,
Nu: 178,
Nf: 20,
Lx: 970,
Ly: 0,
Rx: S.Rx + 330,
Rr: -46
}
],
[21.4, { w: 0 }],
[30, { x: 612, y: -310, w: -8, f: "calm" }]
]
}),
// the sole of an armoured boot
K: B({
kick: 1,
hit: "L",
st: 10,
ac: 4,
rc: 17,
dmg: 58,
hs: 20,
bs: 13,
push: 1300,
keys: [
[
6,
{
x: 40,
y: -60,
l: 2,
p: 0,
n: 6,
Lk: 1,
Lh: 34,
Ln: 104,
Lr: 10,
Rx: S.Rx + 90,
Su: -70,
Sf: 96,
w: 46,
Nu: -150,
Nf: 50,
sa: 10,
o: "kick"
}
],
[10.4, { x: 190, y: -50, p: -14, l: -20, n: 12, Lh: 10, Ln: 4, Lr: 36, Rx: S.Rx + 230, sa: 30, f: "shout" }, "x"],
[15, { Lh: 8 }],
[19, { Lh: 6, Ln: 90, l: 0, p: 0, f: "calm" }]
]
}),
cL: D({
mark: 0.45,
low: 1,
hit: "N",
st: 7,
ac: 3,
rc: 11,
dmg: 34,
hs: 15,
bs: 11,
reach: 840,
keys: [
[3.4, { l: 22, tw: -0.1, Nu: -150, Nf: 90, N: "grip", Su: -100, o: "back" }],
[
7.4,
{
x: 190,
Lx: C.Lx + 190,
Rx: C.Rx + 90,
l: 48,
p: 16,
n: -10,
tw: 0.9,
Nu: -14,
Nh: -70,
Nf: 4,
N: "rest",
Su: -146,
Sf: 110,
w: 4,
sa: 10,
o: "back"
},
"x"
],
[11, { l: 46 }]
]
}),
// the pincer along the ground, at the ankles
cM: D({
low: 1,
st: 11,
ac: 3,
rc: 19,
dmg: 60,
hs: 21,
bs: 13,
keys: [
[6, { x: -20, l: 16, tw: -0.3, Su: -132, Sf: 100, w: 6, Nu: -90, Nf: 60, sa: -28 }],
[
11.6,
{
x: 340,
Lx: C.Lx + 380,
y: -390,
p: 18,
l: 54,
n: -22,
tw: 0.95,
Su: -30,
Sf: 14,
w: 20,
Nu: 178,
Nf: 20,
Rx: C.Rx + 150,
Rr: -44,
sa: 30,
f: "shout"
},
"x"
],
[13.4, { w: -14 }],
[18, { w: -16, f: "calm" }]
]
}),
// from under him, up over his own head
cH: D({
up: 1,
st: 12,
ac: 5,
rc: 27,
dmg: 98,
hs: 26,
bs: 16,
launch: -2150,
big: 1,
keys: [
[7, { y: -380, l: 40, tw: -0.3, Su: -140, Sf: 100, w: 6, Nu: -90, Nf: 70, sa: -28 }],
[10, { y: -390, w: 12 }],
[12.8, { x: 190, Lx: C.Lx + 190, Rx: C.Rx + 90, y: -170, l: 10, p: 0, tw: 0.8, Su: -4, Sf: 8, w: 34, f: "shout" }],
[15.4, { x: 210, y: -50, l: -16, p: -8, n: -14, Su: 78, Sf: 10, w: 104, Nu: -150, Nf: 30, Rr: -40, sa: 36, o: "up" }],
[17, { w: 90 }],
[25, { l: -14, w: 92, f: "calm" }]
]
}),
// on one hand almost, the back leg swept along the ground
cK: D({
kick: 1,
hit: "R",
low: 1,
kd: 1,
st: 10,
ac: 4,
rc: 23,
dmg: 52,
hs: 20,
bs: 12,
keys: [
[6, { y: -370, l: 30, p: 10, Lx: 150, Rk: 1, Rh: -80, Rn: 100, Rr: -10, Nu: -90, Nf: 30 }],
[
10.4,
{
x: 130,
y: -400,
l: -16,
p: -24,
n: 20,
tw: 0.4,
Lx: 130,
Lr: -30,
Rh: -14,
Rn: 4,
Rr: 60,
Su: -40,
Sf: 90,
w: 60,
Nu: -120,
Nf: 6,
sa: 20,
f: "shout"
},
"x"
],
[15, { Rh: -12 }],
[20, { Rh: -60, Rn: 90, Rr: 0, Lr: 0, f: "calm" }]
]
}),
// shut, it is a hammer: both feet leave the ground, and it comes down
fH: B({
over: 1,
leap: [10, 24, -260],
st: 24,
ac: 4,
rc: 26,
dmg: 108,
hs: 26,
bs: 17,
big: 1,
keys: [
[7, { y: -260, l: 26, p: 8, tw: 0, Su: -70, Sf: 60, w: -8, Nu: -80, Nf: 60, sa: -28 }],
[
15,
{
x: 230,
y: 10,
Lk: 1,
Rk: 1,
Lh: -40,
Ln: 80,
Rh: -90,
Rn: 70,
l: -16,
p: -8,
n: -6,
tw: 0.4,
Su: 96,
Sf: 30,
w: 126,
Nu: 88,
Nf: 30,
sa: 38,
o: "up"
}
],
[21, { x: 430, l: -20, Su: 100, w: 132 }],
[22.4, { f: "shout" }],
[
24.6,
{
x: 610,
y: -280,
Lk: 0,
Rk: 0,
Lx: 870,
Rx: 330,
Rr: -40,
l: 40,
p: 14,
n: -6,
tw: 0.8,
Su: -18,
Sf: 2,
w: -14,
Nu: -60,
Nf: 20,
o: ""
}
],
[26, { y: -320, l: 48, Su: -36, w: -34 }],
[36, { w: -34, f: "calm" }]
],
ev: [[26, p => (quake(p, 700, 20), SND.crack(0.8), brine_(p.x + p.f * 700, F0 - 20, 14, 1300, { up: 700 }))]]
}),
jL: J({
mark: 0.45,
hit: "N",
st: 6,
ac: 7,
rc: 9,
dmg: 34,
hs: 17,
bs: 11,
reach: 640,
keys: [
[3, { Nu: 150, Nf: 60, tw: -0.1, N: "grip" }],
[6.6, { Nu: -30, Nh: -60, Nf: 4, l: 24, tw: 0.9, N: "rest" }, "x"],
[13, { Nu: -36 }]
]
}),
jM: J({
st: 9,
ac: 6,
rc: 13,
dmg: 62,
hs: 20,
bs: 13,
keys: [
[5.6, { Su: -120, Sf: 116, w: 30, l: -6, tw: -0.3 }],
[9.4, { Su: -24, Sf: 2, w: 14, l: 28, n: -6, tw: 0.9, Nu: 170, f: "shout" }, "x"],
[11, { w: -20 }],
[16, { w: -22 }]
]
}),
jH: J({
st: 12,
ac: 7,
rc: 16,
dmg: 98,
hs: 25,
bs: 16,
spike: 1,
big: 1,
keys: [
[8, { Su: 104, Sf: 34, w: 142, Nu: 90, Nf: 30, l: -20, p: -10, Lh: -50, Ln: 90, Rh: -104, Rn: 90, o: "up" }],
[10.4, { w: 146, l: -23 }],
[14, { Su: 0, Sf: 6, w: 8, Nu: -30, l: 34, p: 12, tw: 0.8, f: "shout", o: "" }],
[17, { Su: -52, w: -44, l: 46 }],
[26, { w: -48 }]
]
}),
jK: J({
kick: 1,
hit: "L",
st: 7,
ac: 11,
rc: 9,
dmg: 52,
hs: 19,
bs: 12,
keys: [
[3.6, { Lh: 10, Ln: 110, Rh: -40, Rn: 110, l: 8, o: "kick" }],
[7.4, { Lh: -24, Ln: 2, Lr: 34, Rh: -60, Rn: 110, l: -14, p: -10, Su: -40, Sf: 90, w: 60, f: "shout" }, "x"],
[18, { Lh: -26 }]
]
}),
// ── in the pincer ──
grip_: from(HELD, {
noHit: 1,
st: 60,
ac: 0,
rc: 6,
keys: [
[0.1, { x: 0, y: -220, l: 22, Su: 2, Sf: 0, w: 16, Lx: 460, Rx: -390, Rr: -36 }],
[9, { ...HELD, w: 34 }],
[18, { w: 30, Su: 8 }],
[28, { w: 34, Su: 6 }]
]
}),
// it shuts
shutM_: from(HELD, {
crunch: 1,
st: 8,
ac: 2,
rc: 20,
dmg: 58,
hs: 24,
bs: 14,
reach: 1000,
kd: 1,
keys: [
[5.4, { w: 50, Su: 10, l: -4, sa: 34 }],
[8.2, { w: 4, Su: 0, Sf: 2, l: 14, y: -180, sa: -10, f: "shout" }, "x"],
[14, { w: 2, f: "calm" }]
]
}),
// it shuts, with the whole weight of him, on the ground
shutH_: from(HELD, {
crunch: 1,
st: 14,
ac: 2,
rc: 26,
dmg: 92,
hs: 28,
bs: 16,
reach: 1000,
big: 1,
kd: 1,
keys: [
[9, { y: -40, l: -20, p: -8, n: -8, Su: 62, Sf: 16, w: 118, sa: 38, o: "up" }],
[11, { w: 122, l: -22 }],
[14.2, { x: 60, Lx: 360, y: -250, l: 36, p: 12, tw: 0.9, Su: -20, Sf: 4, w: -14, Nu: 172, Nf: 20, Rr: -36, o: "", f: "shout" }],
[22, { l: 38, f: "calm" }]
]
}),
// over his shoulders, on the ground behind him
over_: from(HELD, {
noHit: 1,
st: 19,
go: 19,
ac: 0,
rc: 23,
keys: [
[5, { y: -240, l: 20, Su: -8, Sf: 14, w: 26 }],
[12, { y: -30, l: -14, p: -6, n: -10, tw: 0.4, Su: 86, Sf: 12, w: 122, sa: 38, o: "up", f: "shout" }],
[19, { y: -170, l: -44, p: -14, n: -20, tw: 0, Su: 158, Sf: 14, w: 190, Rx: -330, Lr: 14 }],
[27, { w: 200, f: "calm" }]
]
}),
let_: from(HELD, {
noHit: 1,
st: 9,
go: 9,
ac: 0,
rc: 13,
keys: [
[7, { y: -150, l: 12, Su: -8, Sf: 10, w: 26 }],
[10, { w: 46 }],
[14, { w: 44 }]
]
}),
// ── his skills ──
// the claw leaves his arm at the end of its anchor chain, and comes back with what it took
...three("sp1", s =>
B({
name: "Ikari-zume",
noHit: 1,
claw: 1,
reach: 900,
st: 17 - s,
ac: 0,
rc: 41 - 2 * s,
home: 46 - 3 * s,
dmg: 0,
keys: [
[8, { x: -40, y: -130, l: -14, p: -6, n: 2, tw: -0.4, Su: -146, Sf: 108, w: 0, Nu: -40, Nf: 50, Lx: S.Lx - 30, sa: -28 }],
[14 - s, { x: -48, l: -17 }],
[
17 - s,
{ x: 90, Lx: S.Lx + 190, y: -210, l: 28, p: 10, tw: 0.9, Su: 4, Sf: 0, w: 30, Nu: 176, Nf: 20, Rr: -42, sa: 28, f: "shout" },
"x"
],
[17.2 - s, { vis: 0 }],
[27 - s, { l: 26 }],
[36 - 2 * s, { x: 40, l: -12, p: -8, tw: -0.2, Su: -30, Sf: 40, w: 20, Nu: -60, Nf: 60, f: "calm" }],
[46 - 3 * s, { vis: 1, x: 20, l: -6, w: 14 }],
[48 - 3 * s, { l: -16, Su: -60, Sf: 70, w: 14 }]
],
ev: [
[
17 - s,
p => {
const h = at2(p, p.b, ap(p.b.blade, 150, 0)),
v = 4300 + 200 * s;
shoot(p, {
kind: "claw",
v,
life: (1250 + 260 * s) / v,
x: h[0],
dmg: 62 + 10 * s,
hs: 34,
bs: 16,
hit: "W",
h0: 830,
cine: s === 2 ? "ikari" : 0
});
p.k.claw = shots[shots.length - 1];
p.k.back = null;
SND.chain(1.3);
SND.swish(1.2);
}
],
[46 - 3 * s, () => SND.snap(0.7)]
]
})
),
// the torn banner planted in the air: he goes up with it
...three("sp2", s =>
B({
name: "Akahata",
up: 1,
hit: "N",
st: 7,
ac: 14,
rc: 34 + 3 * s,
multi: 2,
gap: 8,
dmg: 40 + 5 * s,
hs: 28,
bs: 15,
big: 1,
reach: 620,
launch: -1700,
last: { dmg: 56 + 8 * s, launch: -2150, stage: 1 },
inv: [0, 9 + 2 * s],
jump: [7, -1750 - 150 * s, 240],
flag: [4, 34],
cine: s === 2 ? "hata" : 0,
keys: [
[4.6, { y: -340, l: 36, p: 12, tw: -0.2, Nu: -110, Nf: 60, N: "fist", Su: -50, Sf: 100, w: 60, sa: -30 }],
[
8,
{
x: 40,
y: -40,
l: 0,
tw: 0.8,
Nu: 40,
Nf: 20,
Lk: 1,
Rk: 1,
Lh: -66,
Ln: 24,
Rh: -104,
Rn: 20,
Lr: -36,
Rr: -56,
sa: 20,
f: "shout"
},
"x"
],
[12, { Nu: 84, Nf: 6, l: -14, p: -6, n: -12, sa: 38, o: "front" }],
[26, { Nu: 90, Lh: -44, Ln: 60, Rh: -90, Rn: 40 }],
[40, { Nu: 20, Nf: 40, l: 8, Lh: -70, Ln: 28, Rh: -98, Rn: 32, f: "calm" }]
]
})
),
// sideways, all legs out, the shell before him: one blow breaks on it
...three("sp3", s =>
B({
name: "Yokobashiri",
hit: "S",
st: 13 - s,
ac: 22,
rc: 26,
dmg: 82 + 9 * s,
hs: 28,
bs: 18,
reach: 420,
big: 1,
wall: 1,
armor: [4, 34 - s],
cine: s === 2 ? "yoko" : 0,
keys: [
[
7,
{
x: -60,
y: -260,
p: 12,
l: 24,
n: 20,
tw: 0.3,
Su: -30,
Sf: 116,
w: 88,
Nu: -110,
Nf: 60,
Lx: S.Lx - 40,
sa: -30,
f: "closed"
}
],
[11 - s, { x: -70 }],
[13 - s, { x: 60, l: 34, sa: 34, Lx: S.Lx + 190, Ly: 40 }],
[18 - s, { x: 420 + 40 * s, Lx: S.Lx + 330, Ly: 0, Rx: S.Rx + 520, Ry: 40 }],
[23 - s, { x: 720 + 80 * s, Lx: S.Lx + 860, Ly: 40, Rx: S.Rx + 560, Ry: 0, f: "shout" }],
[28 - s, { x: 940 + 110 * s, Lx: S.Lx + 1000 + 110 * s, Ly: 0, Rx: S.Rx + 900, Ry: 40 }],
[34 - s, { x: 1060 + 130 * s, Lx: S.Lx + 1090 + 130 * s, Rx: S.Rx + 1010 + 130 * s, Ry: 0, l: 26, sa: 20 }],
[42 - s, { f: "calm" }]
],
ev: [[12 - s, () => SND.surf(0.7)]]
})
),
// the tide
...three("sp4", s =>
B({
name: "Shio",
noHit: 1,
trace: "",
st: 19 - 2 * s,
ac: 0,
rc: 23 - s,
dmg: 0,
keys: [
[
10,
{ y: -40, l: -14, p: -6, n: -12, tw: 0.2, Nu: 96, Nf: 10, N: "open", Su: 60, Sf: 40, w: 130, sa: 38, f: "shout", o: "up" }
],
[16 - 2 * s, { y: -30, l: -17 }],
[20 - 2 * s, { y: -300, l: 34, p: 14, n: 6, Nu: -50, Nf: 10, Su: -46, Sf: 30, w: 6, Lx: S.Lx + 30, sa: 10, o: "" }, "x"],
[28 - 2 * s, { f: "calm" }]
],
ev: [
[19 - 2 * s, p => heikeKit.tide(p, 5 + s)],
[
22 - 2 * s,
p => {
if (s < 2) return;
shoot(p, {
kind: "surge",
v: 2300,
life: 1.35,
x: p.x - p.f * 300,
dmg: 86,
hs: 34,
bs: 20,
h: 420,
launch: -1100,
cine: "shio"
});
}
]
]
})
),
super: B({
name: "",
rank: 5,
super: 1,
st: 11,
ac: 8,
rc: 42,
dmg: 50,
hs: 40,
bs: 24,
big: 1,
inv: [0, 16],
keys: [
[6, { x: -40, y: -150, l: -10, p: -4, tw: -0.4, Su: -128, Sf: 118, w: 34, Nu: -96, Nf: 60, sa: -28 }],
[
11.4,
{
x: 420,
Lx: 760,
Rx: 60,
y: -290,
l: 34,
p: 14,
n: -8,
tw: 0.95,
Su: 2,
Sf: -2,
w: 40,
Nu: 178,
Nf: 20,
Rr: -46,
sa: 34,
f: "shout"
},
"x"
],
[14, { w: 6 }],
[22, { x: 440 }]
]
}),
// Ikari: he jumps with the anchor in his arms, as Tomomori did
jS: J({
name: "Ikari",
rank: 4,
dive: 1,
hit: ["L", "R"],
kick: 1,
anchor: 1,
st: 10,
ac: 34,
rc: 12,
dmg: 90,
hs: 28,
bs: 17,
big: 1,
kd: 1,
reach: 420,
ev: [
DIVE[0],
[
9,
p => {
p.vy = 3400;
p.vx = p.f * 900;
SND.chain(1);
}
]
],
keys: [
[7, { ...F.BALL, l: 20, n: 14, Su: -40, Sf: 90, w: 60, Nu: -50, Nf: 80, N: "fist" }],
[11, { Lh: -76, Ln: 8, Lr: 4, Rh: -86, Rn: 8, Rr: 4, l: 6, p: 0, n: 16, sa: -30, f: "shout" }, "x"],
[44, {}]
]
})
};
}
};

// ── 娃 Varvara: a nesting doll as big as a woman, a wood-turner's chisel in her hand. She glides, she spins ──
// Her own rule, the doll within (`kit`): under two thirds of her life, then under one third, she opens. The halves of what she was fly off
// (they strike) and another steps out, smaller: .86 then .74 of her size, quicker, lower, shorter, and hitting less hard (`forms`,
// postures.js; `become`, engine.js). Parry held for a second opens her sooner. Her empty shell (sp4) takes one blow in her place.
// Her skirt is three hard rings on a chain that her poses lead (`ca` where it points, `cs` how much); `sa` parts them, `wind: "s"` spins them.
const VERM_ = "255,92,58", // her lacquer, lit
LEAF_ = "255,196,96"; // her gold
// wood: a dry knock; the lathe that turns; the shell that opens, one pop and its echo; three notes of a music box
Object.assign(SND, {
wood(k = 1, f = 1) {
noise(0.05, 1150 * f, "bandpass", 0.9 * k, 0, 3, 2);
tone(235 * f, 0.1, 0.5 * k, 0, 150 * f, "triangle");
tone(610 * f, 0.05, 0.2 * k, 0, 520 * f);
},
lathe(k = 1, l = 0.4) {
noise(l, 780, "bandpass", 0.32 * k, 0, 2.4, 1);
tone(92, l, 0.13 * k, 0, 210, "sawtooth");
},
opens(k = 1) {
tone(150, 0.16, 0.7 * k, 0, 480, "triangle");
noise(0.09, 1700, "bandpass", 0.7 * k, 0.03, 1.4, 2);
tone(330, 0.3, 0.2 * k, 0.09, 300, "triangle");
},
toybox(i = 0, k = 1) {
const f = [659, 784, 740, 659, 587, 659, 494, 440][i % 8];
tone(f * 2, 0.9, 0.08 * k);
tone(f * 4.01, 0.4, 0.035 * k, 0.004);
}
});
// ── what flies: curls of wood, chips, berries, and the halves of a shell ──
// an extra thrown: it turns, falls, bounces a little, lies there and goes
const flung_ = (n, x, y, vx, vy, z = 0.7, life = 1, w = rnd(-11, 11)) =>
stand_({
x,
y,
life,
ro: rnd(0, TAU),
draw: (g, q, u) => extra_("varvara", g, n, q.x, q.y, z, q.ro, cl(u * 5)),
step(q, d) {
vy += 3900 * d;
q.x += vx * d;
q.y += vy * d;
q.ro += w * d;
if (q.y > F0 - 16 && vy > 0) {
q.y = F0 - 16;
vy *= -0.32;
vx *= 0.5;
w *= 0.4;
}
}
});
// chips of lacquer: red, gold, black, pale wood
const flecks_ = (x, y, n, v, o = {}) => {
for (let i = 0; i < n; i++) {
const a = rnd(0, TAU),
s = v * rnd(0.25, 1);
P_("rock", x, y, rnd(0.35, 0.85), rnd(7, 26) * (o.s || 1), 5, {
vx: Math.cos(a) * s + (o.vx || 0),
vy: Math.sin(a) * s - (o.up === undefined ? 260 : o.up),
g: 3300,
ro: rnd(0, 6),
vr: rnd(-16, 16),
asp: rnd(0.4, 1),
add: 0,
fade: 4,
floor: 6,
rgb: ["206,40,30", "236,176,72", "38,30,66", "240,214,170", "206,40,30"][i % 5]
});
}
};
const curls_ = (x, y, n, v, up = 700) => {
for (let i = 0; i < n; i++)
flung_(
i % 4 === 3 ? "berry" : "shaving",
x,
y,
rnd(-1, 1) * v,
-rnd(0.3, 1) * up - 200,
i % 4 === 3 ? 0.42 : rnd(0.42, 0.75),
rnd(0.6, 1)
);
};
// an extra of her sheet laid behind the fighters, by the same draw() as the scenery
const extraUnder_ = (view, n, x, y, z, an = 0, al = 1, f = 1) => {
const L = looks.varvara && looks.varvara[SIDE0],
r = L && L.D.places["x_" + n];
if (!r || al < 0.01) return;
const k = r[6] / r[2];
draw(
L.tex,
mul(view, mul(mul(tr(x, y), ro(an)), [z * f * k, 0, -z * f * (r[0] * k + r[6] / 2), 0, z * k, -z * (r[1] * k + r[7] / 2)])),
L.D.size[0],
L.D.size[1],
0,
{ box: [r[0], r[1], r[2], r[3]], al }
);
};
// the two halves of her shell. Their pictures are smaller than she is drawn; `up`: how high the middle of each is in her, `z`: her size
const HALF_ = {
shellTop: { k: 1 / 0.833, up: 1052 },
shellBottom: { k: 1 / 0.6, up: 428 }
};
// a shell closed at x, y (its foot): an: how it leans on its foot, open: how high its top half is lifted
const shell_ = (put, x, y, z, f, an = 0, open = 0, al = 1) => {
for (const n of ["shellBottom", "shellTop"]) {
const H = HALF_[n],
h = (H.up + (n === "shellTop" ? open : 0)) * z;
put(n, x + Math.sin(an) * h, y - Math.cos(an) * h, z * H.k, an, al, -f);
}
};
const above_ = g => (n, x, y, z, an, al, f) => extra_("varvara", g, n, x, y, z, an, al, f),
below_ = view => (n, x, y, z, an, al, f) => extraUnder_(view, n, x, y, z, an, al, f);
// one half thrown (behind: never over them). hit: what it does to the first it meets (none: it only falls); once it lies there it is behind them, then goes
const half_ = (p, n, x, y, z, o = {}) => {
const H = HALF_[n],
r = n === "shellTop" ? 250 * z : 330 * z; // its height above the ground once it lies
let vx = o.vx || 0,
vy = o.vy || 0,
w = o.w || 0,
rest = 0,
gone = 0; // since when it rolls away
const f = p.f, // (as she faces now: they do not turn over with her)
way = Math.sign(vx) || f;
stand_({
half: 1,
of: p,
x,
y: y - H.up * z,
ro: o.ro || 0,
life: o.life || 1.5,
draw: (g, q, u) => !rest && !gone && !o.behind && extra_("varvara", g, n, q.x, q.y, z * H.k, q.ro, cl(u * 4), -f),
under(view, u) {
if (rest || gone || o.behind) extraUnder_(view, n, this.x, this.y, z * H.k, this.ro, cl(u * 3) * (1 - sm01(0.2, 0.34, gone)), -f);
},
step(q, d) {
// it has met him, or it is about to stop: it goes on behind them and is out of the way in twenty images
if (o.hit && (gone || q.met || (q.t > 0.12 && Math.abs(vx) < 700))) {
gone += d;
vx = way * Math.max(Math.abs(vx), 2100);
w = (vx / r) * 0.8;
if (gone > 0.34) q.t = q.life;
}
vy += 4600 * d;
q.x = cl(q.x + vx * d, -ARENA - 500, ARENA + 500);
q.y += vy * d;
q.ro += w * d;
const lo = F0 - (o.lies ? lerp(o.lies, r, cl(gone * 9)) : r);
if (q.y > lo) {
if (vy > 500) {
SND.wood(0.7, 0.8);
spk(q.x, F0, 8, 520, "dust", 90);
}
q.y = lo;
vy *= -0.3;
if (!gone) {
w *= Math.exp(-d * 9);
vx *= Math.exp(-d * 3.4);
}
if (Math.abs(vx) < 260 && Math.abs(vy) < 200) rest = 1;
}
const v = other(p),
h = heights(v),
up = F0 - q.y;
if (
o.hit &&
!q.met &&
!rest &&
!gone &&
h &&
Math.abs(v.x - q.x) < 210 * z + (v.c.hurt || 150) &&
h[0] < up + 260 * z &&
h[1] > up - 260 * z
)
if (land(p, v, { hs: 22, bs: 14, rank: 2, hit: "S", push: 900, ...o.hit }, { x: q.x, f: way })) {
q.met = 1;
flecks_(q.x, q.y, 12, 1500);
}
}
});
};
// her waist, the seam of gold where she opens
const seam_ = p => [p.x, F0 + p.y - (768 + p.q.y) * p.c.size];
// ── the painted bird: she throws it, it turns round and comes home. Pressed again while it is out, the skill calls it back ──
const birdOf_ = p => shots.filter(q => q.own === p && q.kind === "bird" && q.t < 9)[0];
// The bird is painted once in pieces (body, wing, two tail feathers), then put together at each image: its wings beat, its tail trails
// behind it and waves. It is made here and not with her other pieces: nothing of it would move there
let birdT_ = {};
const birdPics_ = () => {
const gold = !!CH.varvara.lines, // (as an icon: leaf, cinnabar, and no blue)
key = gold ? "gold" : "lacquer";
if (birdT_[key]) return birdT_[key];
const C = gold
? { ink: "#2a1408", red: "#b8341c", deep: "#6f1a10", or: "#e6ae48", pale: "#fff0c0", eye: "#7a5a26" }
: { ink: "#150d26", red: "#e23a22", deep: "#8c1414", or: "#f6b23c", pale: "#ffeaae", eye: "#2f7f96" },
make = (w, h, x, y, fn) => {
const c = mk(w, h),
g = c.getContext("2d");
g.translate(x, y);
g.lineJoin = g.lineCap = "round";
fn(g);
return { c, x, y };
},
fill = (g, a, b, x0, y0, x1, y1) => {
const q = g.createLinearGradient(x0, y0, x1, y1);
q.addColorStop(0, a);
q.addColorStop(1, b);
g.fillStyle = q;
g.fill();
g.strokeStyle = C.ink;
g.lineWidth = 6;
g.stroke();
},
// a feather from 0, 0 along +x: its blade, its spine, a fine white light on its upper edge
feather = (g, l, w, a, b) => {
g.beginPath();
g.moveTo(0, 0);
g.bezierCurveTo(l * 0.3, -w, l * 0.8, -w * 0.9, l, 0);
g.bezierCurveTo(l * 0.8, w * 0.7, l * 0.3, w * 0.8, 0, 0);
fill(g, a, b, 0, 0, l, 0);
g.strokeStyle = C.pale;
g.lineWidth = 2.5;
g.beginPath();
g.moveTo(l * 0.12, -w * 0.3);
g.quadraticCurveTo(l * 0.55, -w * 0.78, l * 0.9, -w * 0.18);
g.stroke();
},
// a long feather of the tail: a bent stem with barbs, and an eye at its end
plume = (l, k) => g => {
const Y = x => -62 * k * Math.sin((x / l) * 2.7),
side = (s, w) => {
for (let i = 0; i <= 12; i++) {
const u = s > 0 ? 1 - i / 12 : i / 12,
x = u * (l - 70);
g.lineTo(x, Y(x) + s * (8 + w * Math.sin(u * Math.PI)));
}
};
g.beginPath();
side(-1, 11 * k);
side(1, 11 * k);
g.closePath();
fill(g, C.red, C.or, 0, 0, l, 0);
g.lineWidth = 4;
for (let x = 60; x < l - 90; x += 22) {
g.strokeStyle = x % 44 ? C.or : C.red;
for (const s of [-1, 1]) {
g.beginPath();
g.moveTo(x, Y(x));
g.quadraticCurveTo(x + 24, Y(x + 24) + s * 14, x + 48, Y(x + 48) + s * 31 * k);
g.stroke();
}
}
g.translate(l - 96, Y(l - 96));
g.rotate(0.24 * k);
feather(g, 96, 50 * k, C.red, C.or);
for (const [r, c] of [
[25, C.ink],
[19, C.or],
[12, C.eye],
[4, C.pale]
]) {
g.fillStyle = c;
g.beginPath();
g.ellipse(44, 0, r * 1.15, r * k, 0, 0, TAU);
g.fill();
}
};
return (birdT_[key] = {
// seven long feathers opened like a hand, the short ones laid over them, gold dots on the black of the shoulder
wing: make(420, 330, 50, 180, g => {
for (let i = 0; i < 7; i++) {
g.save();
g.rotate(0.62 - i * 0.17);
feather(g, 205 + i * 24, 27, i % 2 ? C.or : C.red, i % 2 ? C.red : C.deep);
g.restore();
}
for (let i = 0; i < 5; i++) {
g.save();
g.rotate(0.5 - i * 0.22);
feather(g, 118 + i * 14, 25, C.ink, C.or);
g.restore();
}
g.beginPath();
g.ellipse(26, -8, 52, 35, -0.35, 0, TAU);
fill(g, C.ink, C.deep, 0, -30, 60, 30);
g.fillStyle = C.or;
for (let i = 0; i < 6; i++) {
g.beginPath();
g.arc(26 + 30 * Math.cos(i * 1.05), -8 + 18 * Math.sin(i * 1.05), 4.5, 0, TAU);
g.fill();
}
}),
long: make(620, 220, 20, 140, plume(570, 1)),
short: make(440, 190, 20, 120, plume(390, 0.86)),
body: make(420, 260, 170, 140, g => {
// the crest, then the body in one line from the beak to the tail
for (let i = 0; i < 3; i++) {
g.save();
g.translate(128, -58);
g.rotate(-2.05 - i * 0.36);
feather(g, 74 - i * 7, 12, C.or, C.red);
g.restore();
}
g.beginPath();
g.moveTo(-150, 6);
g.bezierCurveTo(-80, -44, 10, -52, 72, -58);
g.bezierCurveTo(92, -86, 150, -88, 166, -48);
g.lineTo(166, -18);
g.bezierCurveTo(140, 24, 76, 74, 0, 62);
g.bezierCurveTo(-60, 52, -110, 32, -150, 6);
fill(g, C.red, C.deep, 0, -60, 0, 70);
// the beak
g.beginPath();
g.moveTo(163, -52);
g.quadraticCurveTo(212, -52, 222, -6);
g.quadraticCurveTo(198, -26, 161, -20);
g.closePath();
fill(g, C.or, C.pale, 160, 0, 224, 0);
// scales of gold on its breast
g.strokeStyle = C.or;
g.lineWidth = 4;
for (let j = 0; j < 4; j++)
for (let i = 0; i < 3 - (j > 2); i++) {
g.beginPath();
g.arc(92 - j * 36 - (i % 2) * 8, -10 + i * 24, 14, -0.6, 2.2);
g.stroke();
}
// the eye: long, dark, a point of light in it
g.fillStyle = C.ink;
g.beginPath();
g.moveTo(112, -58);
g.quadraticCurveTo(136, -68, 156, -42);
g.quadraticCurveTo(134, -36, 112, -58);
g.fill();
g.fillStyle = C.or;
g.beginPath();
g.arc(136, -50, 6.5, 0, TAU);
g.fill();
g.fillStyle = C.ink;
g.beginPath();
g.arc(137, -50, 3, 0, TAU);
g.fill();
g.strokeStyle = C.pale;
g.lineWidth = 3;
g.beginPath();
g.moveTo(-110, -14);
g.quadraticCurveTo(-10, -40, 74, -46);
g.stroke();
})
});
};
// x, y its breast, f where it goes, t its time in seconds, an: how it leans; fold: its wings closed (in her hand)
const birdDraw_ = (g, x, y, f, t, z = 1, al = 1, an = 0, fold = 0) => {
if (al < 0.01) return;
const T = birdPics_(),
b = t * 17,
beat = Math.sin(b), // 1: wings up
put = (n, X, Y, a, sx = 1, sy = 1) => {
g.save();
g.translate(X, Y);
g.rotate(a);
g.scale(sx, sy);
g.drawImage(T[n].c, -T[n].x, -T[n].y);
g.restore();
},
// up and back, then down; edge on for a moment as it passes the level
wing = (o, k) => {
const u = Math.sin(b - o),
l = 1.05 * Math.max(0.2, Math.abs(u));
if (fold) put("wing", 20 - k * 16, -20, 3.02, 0.82, -0.6);
else put("wing", 20 - k * 22, -24, u > 0 ? -1.95 : 1.9, l, u > 0 ? 1 : -0.9);
};
g.save();
g.translate(x, y - (fold ? 0 : 20 * beat * z));
g.scale(z * f, z);
g.rotate(an * f);
g.globalAlpha = al;
// the far wing in the shade
wing(0.25, 1);
for (let i = 0; i < 5; i++) {
const w = Math.sin(t * 9 - i * 0.9);
put(
i % 2 ? "short" : "long",
-128,
4,
Math.PI + (i - 2) * (fold ? 0.06 : 0.17) + 0.08 * w + (fold ? -0.5 : 0.04),
fold ? 0.72 : 1,
(i > 1 ? 1 : -1) * (0.85 + 0.35 * w)
);
}
put("body", 0, 0, 0);
wing(0, 0);
g.restore();
};
const birdTrail_ = (x, y, f, z = 1) => {
P_("flame", x - f * 90 * z, y + rnd(-26, 26), 0.32, 120 * z, 26, {
vx: -f * 300,
vy: -90,
rgb: pick([LEAF_, VERM_, VERM_]),
ro: rnd(0, 6),
al: 0.34
});
if (Math.random() < 0.5) P_("dot", x, y + rnd(-60, 60), 0.6, 12, 3, { vy: rnd(-60, 200), rgb: LEAF_ });
};
// back to her hand without touching anybody
const birdHome_ = (p, x, y) =>
stand_({
x,
y,
life: 1.6,
draw: (g, q, u) => birdDraw_(g, q.x, q.y, p.x > q.x ? 1 : -1, q.t, 1.05 * p.c.size, cl(u * 6)),
step(q, d) {
const X = p.x - q.x,
Y = F0 + p.y - 820 * p.c.size - q.y,
D = Math.hypot(X, Y) || 1,
v = 900 + 2600 * q.t;
q.x += (X / D) * v * d;
q.y += (Y / D) * v * d;
if (D < 160) q.t = q.life;
}
});
// ── what only she can do ──
const LAST_ = 2; // the doll nothing is inside of
const varvaraKit = {
form: p => p.k.form || 0,
ask(p, o, c) {
if (c.id === "sp1" && free(p) && birdOf_(p)) {
const q = birdOf_(p);
if (!q.home) {
q.v = 0;
did(p, "called");
SND.toybox(2);
}
return true;
}
return false;
},
// she opens: what she was stands there an instant, closed, then its halves go. hand: she did it herself
open(p, o, to, hand) {
const K = p.k,
z = p.c.size;
if (p.combo) endCombo(p);
endCombo(o);
K.was = { z, x: p.x, y: p.y };
K.form = to;
K.hold = 0;
did(p, hand ? "opened" : "open" + to);
p.vx = p.vy = p.push = 0;
p.iced = p.frost = p.bound = 0;
p.ts = 0;
p.gd = 100;
p.f = o.x > p.x ? 1 : -1;
become(p, to);
startMove(p, p.c.mv.open_);
p.bt = p.bl;
SND.wood(1.2, 0.7);
say4(p, to === LAST_ ? "The last one" : "The doll within", "good");
},
step(p, o, d) {
const K = p.k,
m = p.mv,
key = m && m.key,
now = varvaraKit.form(p);
// ── the doll within ──
const by = p.hp < p.max / 3 ? 2 : p.hp < (p.max * 2) / 3 ? 1 : 0;
if (phase === "fight" && p.hp > 0 && by > now && key !== "open_") return varvaraKit.open(p, o, now + 1);
if (p.c0.parry && phase === "fight" && now < LAST_ && p.y === 0 && (free(p) || p.st === "parry")) {
K.hold = (K.hold || 0) + d;
if (Math.random() < d * (12 + 40 * K.hold)) {
const [x, y] = seam_(p);
P_("dot", x + rnd(-190, 190) * p.c.size, y + rnd(-16, 16), 0.5, 15, 3, { vy: -rnd(100, 600), rgb: LEAF_ });
}
if (K.hold > 0.35 && Math.floor(K.hold * 9) !== Math.floor((K.hold - d) * 9)) SND.wood(0.25 + K.hold * 0.4, 0.8 + K.hold * 0.5);
if (K.hold >= 1) return varvaraKit.open(p, o, now + 1, 1);
} else K.hold = 0;
if (key === "open_") {
// out of the air she comes down by herself, on her feet
if (p.y < 0) {
p.vy = 0;
p.y = K.was.y * (1 - sm01(7, 22, p.s));
if (p.y > -4) p.y = 0;
}
}
// ── the tumbler: closed, she rolls ──
if (m && m.roll) {
const [a, b, v] = m.roll;
if (p.s >= a && p.s < b) {
if (K.out) {
K.out = 0;
jumpTo(p, b);
} else {
const room = Math.max(0, (o.x - p.x) * p.f - gapOf() + 60),
go = v * d * (m && p.c.haste ? p.c.haste : 1);
p.x += p.f * (o.y > -500 && !down_(o) && (o.x - p.x) * p.f > 0 ? Math.min(go, room) : go);
K.roll = (K.roll || 0) + (p.f * go) / (430 * p.c.size);
if (Math.random() < d * 30) spk(p.x - p.f * 200, F0, 3, 520, "dust", 120);
if (Math.floor(p.s / 5) !== Math.floor((p.s - d * 60) / 5)) SND.wood(0.5, 0.7);
}
}
} else {
K.roll = 0;
K.out = 0;
}
// ── the bird ──
const q = birdOf_(p);
if (q) {
if (!q.home) {
q.v -= q.brake * d;
if (q.v <= 0 || Math.abs(q.x) > ARENA + 260) {
q.home = 1;
q.v = 200;
q.t = 0;
SND.toybox(4);
}
} else {
q.f = p.x > q.x ? 1 : -1;
q.v = Math.min(2700, q.v + 3400 * d);
q.h += (820 * p.c.size - p.y - q.h) * Math.min(1, d * 5);
if (Math.abs(p.x - q.x) < 190) {
q.t = 99;
did(p, "caught");
gain(p, 5);
SND.toybox(6);
}
}
K.bird = q.t < 9 ? [q.x, F0 - q.h] : null;
if (Math.random() < d * 70 && q.t < 9) birdTrail_(q.x, F0 - q.h, q.f, p.c.size);
} else if (K.bird) {
// it met somebody: it comes home all the same
birdHome_(p, K.bird[0], K.bird[1]);
K.bird = null;
}
},
touch(p) {
if (p.mv && p.mv.roll) p.k.out = 1;
},
hurt(p) {
p.k.hold = 0;
},
// ── the empty shell: it stands where she was, and the next blow is for it ──
leave(p) {
for (const q of STAND) if (q.decoy && q.own === p) q.t = q.life;
did(p, "shell");
SND.opens(0.7);
const z = p.c.size,
f = p.f;
stand_({
decoy: 1,
own: p,
x: p.x,
z,
life: 5,
under(view, u) {
const q = this,
s = q.t < 0.4 ? 0.1 * Math.sin(q.t * 34) * (1 - q.t / 0.4) : 0.012 * Math.sin(q.t * 2.6);
shell_(below_(view), q.x, F0 + 6, z, f, s, 0, cl(u * 14));
},
draw() {},
step(q) {
const o = other(p),
m = o.mv;
if (scene_ || phase !== "fight") return;
// a blow that reaches it before her stops in the wood
if (
m &&
!m.noHit &&
!m.counter &&
!m.super &&
!m.beam &&
o.s >= m.st &&
o.s <= m.st + (m.ac || 0) &&
(o.hits || 0) < (m.multi || 1)
) {
const D = (q.x - o.x) * o.f,
her = (p.x - o.x) * o.f,
b = band(o, m);
if (D > -100 && D < (m.reach || 900) + 120 * z && (her < 0 || her > D - 60) && b[0] < 1300 * z) {
o.hits = m.multi || 1;
return varvaraKit.shatter(p, q, o.f);
}
}
for (const r of shots)
if (r.own === o && r.t < 9 && r.kind !== "quake" && Math.abs(r.x - q.x) < 190) {
r.t = 99;
return varvaraKit.shatter(p, q, r.f);
}
}
});
},
shatter(p, q, f, x = q.x) {
q.t = q.life;
did(p, "taken");
hs = Math.max(hs, 7);
shk = Math.max(shk, 12);
SND.wood(1.6, 0.6);
SND.crack(0.8);
half_(p, "shellTop", x, F0, q.z, { vx: f * 700, vy: -1300, w: f * 7, life: 1.1, behind: 1 });
half_(p, "shellBottom", x, F0, q.z, { vx: f * 420, vy: -300, w: f * 2, life: 1.1, behind: 1 });
flecks_(x, F0 - 760 * q.z, 34, 2300);
curls_(x, F0 - 700 * q.z, 5, 900);
fxHit(x, F0 - 760 * q.z, 1.2, LEAF_, f);
ring(x, F0 - 760 * q.z, 620, LEAF_, 0.35);
},
// the blow was on her: she is where the shell stood, and it is the shell that breaks
ward(p, o, m) {
const q = STAND.filter(q => q.decoy && q.own === p && q.t < q.life)[0];
if (!q || m.super || p.y < 0) return false;
const x = p.x;
varvaraKit.shatter(p, q, o.f, x);
p.x = cl(q.x, -ARENA, ARENA);
p.f = o.x > p.x ? 1 : -1;
p.vx = p.push = 0;
setSt(p, "idle", "stand", 1);
p.inv = 0.3;
p.gT = 0.25;
did(p, "swapped");
say4(p, "Empty", "good");
P_("burst", p.x, F0 - 700 * p.c.size, 0.3, 200, 700, { rgb: LEAF_, al: 0.6, back: 1 });
return true;
},
// ── over the picture ──
draw(p, o, g, t) {
const K = p.k,
m = p.mv,
z = p.c.size;
if (!m) {
if (K.hold > 0.1) {
// the seam lets the light through
const [x, y] = seam_(p),
k = cl(K.hold);
g.save();
g.globalCompositeOperation = "lighter";
g.fillStyle = `rgba(${LEAF_},${0.7 * k})`;
g.beginPath();
g.ellipse(x + rnd(-6, 6) * k, y, 150 * z * (0.6 + k), (9 + 15 * k) * z, 0, 0, TAU);
g.fill();
g.restore();
}
return;
}
// it sits on her palm before it goes
if (m.bird && p.s < m.st - 1 && p.b && !birdOf_(p)) {
const c = at2(p, p.b, p.b.hands.N);
birdDraw_(g, c[0] + p.f * 20, c[1] - 70 * z, p.f, t, 0.75 * z * cl(p.s / 4), 1, 0, 1);
}
if (m.roll && !p.on) shell_(tumble_(g, p.x, F0 - 440 * z, K.roll || 0), p.x, F0 - 440 * z + 630 * z * 0.72, z * 0.72, p.f);
if (m.key === "open_" && !p.on) {
const W = K.was,
k = cl(p.s / 7);
shell_(above_(g), W.x + rnd(-14, 14) * k, F0 + W.y, W.z, p.f, 0.05 * Math.sin(p.s * 2.4) * (1 + k), 26 * k * k);
g.save();
g.globalCompositeOperation = "lighter";
g.fillStyle = `rgba(255,226,160,${0.85 * k})`;
g.beginPath();
g.ellipse(W.x, F0 + W.y - 800 * W.z, 420 * k * W.z, 34 * k * W.z, 0, 0, TAU);
g.fill();
g.restore();
}
},
// ── the computer ──
// far away and whole, it sometimes opens her itself
play(p, o, a, c, d) {
const K = p.k,
D = Math.abs(o.x - p.x),
m = c.cmd;
// (what `think` knows by heart are sp1 and sp3 at their strongest: near him, any of the four, and more often the two it knows less. An empty shell is left from afar, never thrown there)
if (m && m.s === 2 && (m.id === "sp1" || m.id === "sp3") && D < 720) m.id = pick(["sp1", "sp2", "sp2", "sp3", "sp4", "sp4"]);
else if (m && m.id === "sp4" && D > 900) m.s = Math.min(m.s, 1);
if (K.will > 0) {
K.will -= d;
if (D < 900 || p.st === "hit" || p.st === "block" || varvaraKit.form(p) === LAST_) K.will = 0;
else {
c.cmd = null;
c.dir = 0;
c.down = false;
c.parry = true;
}
} else if (free(p) && !c.cmd && D > 1500 && p.hp > p.max * 0.4 && varvaraKit.form(p) < 1 && Math.random() < d * 0.12 * (level + 0.5))
K.will = 1.2;
},
// facing her: he breaks the shell, or throws her behind it
against(p, o, a, c, d) {
const q = STAND.filter(q => q.decoy && q.own === p)[0];
if (!q || !free(o) || c.cmd || level < 1) return;
const D = (q.x - o.x) * o.f;
if (D > 0 && D < o.c.mv.M.reach && Math.random() < d * 4) c.cmd = { id: pick(["M", "K"]), s: 0 };
else if (Math.abs(p.x - o.x) < 700 && Math.random() < d * 3) c.cmd = { id: "throw", s: 0 };
}
};
// the closed shell turned about its middle: what `shell_` puts is turned by a, round x, y
const tumble_ = (g, x, y, a) => (n, X, Y, z, an, al, f) => {
const c = Math.cos(a),
s = Math.sin(a),
dx = X - x,
dy = Y - y;
extra_("varvara", g, n, x + dx * c - dy * s, y + dx * s + dy * c, z, an + a, al, f);
};
// ── the winter hall of the Seven Sisters: a stove of painted tiles, three frosted windows, a round rug ──
let hallT_ = null;
const hallPics_ = () => {
if (hallT_) return hallT_;
const r = R(4711),
pic = (w, h, f) => {
const c = mk(w, h);
f(c.getContext("2d"), w, h);
return tex(c);
},
// a flower of the stencil on the walls and the tiles
bloom = (g, x, y, s, c) => {
g.save();
g.translate(x, y);
g.scale(s, s);
g.strokeStyle = g.fillStyle = c;
g.lineWidth = 2.4;
for (let i = 0; i < 8; i++) {
g.save();
g.rotate((i / 8) * TAU);
g.beginPath();
g.moveTo(0, -6);
g.quadraticCurveTo(9, -20, 0, -32);
g.quadraticCurveTo(-9, -20, 0, -6);
i % 2 ? g.stroke() : g.fill();
g.restore();
}
g.beginPath();
g.arc(0, 0, 4.5, 0, TAU);
g.fill();
g.restore();
};
return (hallT_ = {
night: pic(8, 512, (g, w, h) => {
const q = g.createLinearGradient(0, 0, 0, h);
q.addColorStop(0, "#0b1530");
q.addColorStop(0.62, "#29487a");
q.addColorStop(1, "#8db4d6");
g.fillStyle = q;
g.fillRect(0, 0, w, h);
}),
snow: pic(512, 512, (g, w, h) => {
for (let i = 0; i < 150; i++) {
const z = 1 + r() * r() * 5,
x = r() * w,
y = r() * h;
g.fillStyle = `rgba(236,246,255,${0.35 + 0.6 * r()})`;
for (const dx of [-w, 0, w])
for (const dy of [-h, 0, h]) {
g.beginPath();
g.arc(x + dx, y + dy, z, 0, TAU);
g.fill();
}
}
}),
// a bay of the wall: one window, open on the night (nothing is painted there)
wall: pic(1024, 1024, (g, w, h) => {
const q = g.createLinearGradient(0, 0, 0, h);
q.addColorStop(0, "#06141c");
q.addColorStop(0.45, "#12323b");
q.addColorStop(1, "#1d4a50");
g.fillStyle = q;
g.fillRect(0, 0, w, h);
for (let j = 0; j < 9; j++)
for (let i = 0; i < 9; i++) bloom(g, 57 + i * 114 + (j % 2 ? 57 : 0), 60 + j * 84, 0.72, "rgba(214,176,96,.17)");
// the panel of wood below
g.fillStyle = "#2b1712";
g.fillRect(0, 780, w, 244);
for (let i = 0; i < 8; i++) {
const x = i * 128,
k = g.createLinearGradient(x, 0, x + 128, 0);
k.addColorStop(0, "#1b0d0a");
k.addColorStop(0.12, "#5a3020");
k.addColorStop(0.9, "#3d2016");
k.addColorStop(1, "#160a08");
g.fillStyle = k;
g.fillRect(x + 6, 806, 116, 200);
g.strokeStyle = "rgba(232,176,92,.4)";
g.lineWidth = 2;
g.strokeRect(x + 20, 824, 88, 160);
bloom(g, x + 64, 904, 1, "rgba(220,96,52,.55)");
}
g.fillStyle = "#c08a3c";
g.fillRect(0, 776, w, 7);
g.fillStyle = "rgba(0,0,0,.4)";
g.fillRect(0, 783, w, 14);
// the frieze above
g.fillStyle = "#4b1613";
g.fillRect(0, 26, w, 74);
g.fillStyle = "#c08a3c";
g.fillRect(0, 22, w, 5);
g.fillRect(0, 100, w, 5);
for (let i = 0; i < 16; i++) bloom(g, 32 + i * 64, 63, 0.82, i % 2 ? "rgba(240,190,96,.8)" : "rgba(228,90,56,.85)");
// the window
const arch = d => {
g.beginPath();
g.moveTo(352 - d, 690 + d);
g.lineTo(352 - d, 330);
g.arc(512, 330, 160 + d, Math.PI, 0);
g.lineTo(672 + d, 690 + d);
g.closePath();
};
arch(46);
g.fillStyle = "#3a1d15";
g.fill();
arch(34);
g.strokeStyle = "#d29c4a";
g.lineWidth = 5;
g.stroke();
for (let i = 0; i < 9; i++) {
const a = Math.PI + (i / 8) * Math.PI;
bloom(g, 512 + Math.cos(a) * 183, 330 + Math.sin(a) * 183, 0.42, "rgba(240,190,96,.9)");
}
g.globalCompositeOperation = "destination-out";
arch(0);
g.fill();
g.globalCompositeOperation = "source-over";
// frost grown from the edges of the panes, then the bars
g.save();
arch(0);
g.clip();
g.strokeStyle = "rgba(226,242,255,.6)";
for (let i = 0; i < 90; i++) {
const side = r();
let x = side < 0.33 ? 352 : side < 0.66 ? 672 : 352 + r() * 320,
y = side < 0.66 ? 330 + r() * 360 : 690,
a = side < 0.33 ? rnd(-1, 0.3) : side < 0.66 ? Math.PI + rnd(-0.3, 1) : -Math.PI / 2 + rnd(-0.6, 0.6);
g.lineWidth = 1 + r() * 2;
g.beginPath();
g.moveTo(x, y);
for (let j = 0; j < 5; j++) {
a += rnd(-0.35, 0.35);
x += Math.cos(a) * 18;
y += Math.sin(a) * 18;
g.lineTo(x, y);
g.moveTo(x - 9 * Math.cos(a + 0.9), y - 9 * Math.sin(a + 0.9));
g.lineTo(x, y);
}
g.stroke();
}
const f = g.createLinearGradient(0, 480, 0, 690);
f.addColorStop(0, "rgba(220,238,255,0)");
f.addColorStop(1, "rgba(226,242,255,.75)");
g.fillStyle = f;
g.fillRect(352, 480, 320, 210);
g.restore();
g.fillStyle = "#2a130e";
g.fillRect(505, 172, 14, 518);
for (const y of [330, 450, 570]) g.fillRect(352, y - 5, 320, 10);
g.fillStyle = "#6d3b26";
g.fillRect(292, 700, 440, 24);
g.fillStyle = "#e8f3fb";
g.beginPath();
g.ellipse(512, 692, 158, 11, 0, Math.PI, 0);
g.fill();
// a pillar between two windows
for (const x of [-46, w - 46]) {
const k = g.createLinearGradient(x, 0, x + 92, 0);
k.addColorStop(0, "#120705");
k.addColorStop(0.35, "#83311f");
k.addColorStop(1, "#1d0b08");
g.fillStyle = k;
g.fillRect(x, 105, 92, 680);
g.fillStyle = "#c08a3c";
for (const y of [105, 140, 430, 470, 750]) g.fillRect(x - 4, y, 100, 7);
}
}),
// the stove: white tiles painted in blue, a cornice, the fire behind its little door
stove: pic(640, 1024, (g, w, h) => {
const tile = (x, y, a, b, n) => {
const q = g.createLinearGradient(x, y, x + a, y + b);
q.addColorStop(0, "#fbf7ea");
q.addColorStop(1, "#c9d3d8");
g.fillStyle = q;
g.fillRect(x + 2, y + 2, a - 4, b - 4);
g.strokeStyle = "#2c5b9c";
g.lineWidth = 3;
g.strokeRect(x + 9, y + 9, a - 18, b - 18);
if (n % 3) bloom(g, x + a / 2, y + b / 2, Math.min(a, b) / 92, n % 3 === 1 ? "#23539a" : "#b8452c");
else {
// a bird on its branch
g.save();
g.translate(x + a / 2, y + b / 2);
g.scale(a / 100, b / 100);
g.fillStyle = "#23539a";
g.beginPath();
g.ellipse(-2, 0, 20, 11, -0.35, 0, TAU);
g.arc(18, -13, 7, 0, TAU);
g.fill();
g.beginPath();
g.moveTo(-14, 4);
g.quadraticCurveTo(-36, 0, -34, 22);
g.quadraticCurveTo(-24, 12, -8, 10);
g.fill();
g.strokeStyle = "#c8902e";
g.beginPath();
g.moveTo(-34, 30);
g.quadraticCurveTo(0, 18, 36, 28);
g.stroke();
g.restore();
}
};
g.fillStyle = "#24384c";
g.fillRect(60, 60, 520, 950);
g.fillRect(20, 560, 600, 460);
let n = 1;
for (let j = 0; j < 4; j++) for (let i = 0; i < 5; i++) tile(70 + i * 100, 130 + j * 100, 100, 100, n++ * 2 + j);
for (let j = 0; j < 4; j++)
for (let i = 0; i < 6; i++) if (!(i > 1 && i < 4 && j > 0 && j < 3)) tile(20 + i * 100, 600 + j * 100, 100, 100, n++ * 2 + j);
for (const [x, y, a, b] of [
[36, 60, 568, 34],
[52, 94, 536, 26],
[4, 548, 632, 26],
[14, 574, 612, 22],
[0, 1000, 640, 24]
]) {
const q = g.createLinearGradient(0, y, 0, y + b);
q.addColorStop(0, "#fffbe9");
q.addColorStop(0.5, "#5f8fc4");
q.addColorStop(1, "#1d3b66");
g.fillStyle = q;
g.fillRect(x, y, a, b);
}
g.fillStyle = "#fffbe9";
for (let i = 0; i < 12; i++) {
g.beginPath();
g.arc(60 + i * 47, 58, 22, Math.PI, 0);
g.fill();
}
// the mouth of the fire
g.fillStyle = "#1a0d0a";
g.beginPath();
g.moveTo(228, 896);
g.lineTo(228, 780);
g.arc(320, 780, 92, Math.PI, 0);
g.lineTo(412, 896);
g.fill();
const f = g.createRadialGradient(320, 880, 8, 320, 850, 130);
f.addColorStop(0, "#fff0b0");
f.addColorStop(0.35, "#ff9a34");
f.addColorStop(1, "rgba(150,30,10,0)");
g.fillStyle = f;
g.beginPath();
g.moveTo(240, 892);
g.lineTo(240, 782);
g.arc(320, 782, 80, Math.PI, 0);
g.lineTo(400, 892);
g.fill();
g.strokeStyle = "#c08a3c";
g.lineWidth = 9;
g.beginPath();
g.moveTo(228, 898);
g.lineTo(228, 780);
g.arc(320, 780, 92, Math.PI, 0);
g.lineTo(412, 898);
g.closePath();
g.stroke();
g.lineWidth = 6;
for (const x of [275, 320, 365]) {
g.beginPath();
g.moveTo(x, 706 + Math.abs(x - 320) * 0.3);
g.lineTo(x, 896);
g.stroke();
}
}),
// a crown of candles hung from the beams
crown: pic(768, 512, (g, w, h) => {
g.strokeStyle = "#8a6128";
g.lineWidth = 5;
for (const x of [150, 384, 618]) {
g.beginPath();
g.moveTo(384, 0);
g.lineTo(x, 330);
g.stroke();
}
g.lineWidth = 26;
g.strokeStyle = "#3b2010";
g.beginPath();
g.ellipse(384, 340, 290, 52, 0, 0, TAU);
g.stroke();
g.lineWidth = 7;
g.strokeStyle = "#d8a24c";
g.beginPath();
g.ellipse(384, 334, 290, 52, 0, 0, TAU);
g.stroke();
for (let i = 0; i < 9; i++) {
const a = (i / 9) * TAU + 0.2,
x = 384 + Math.cos(a) * 290,
y = 334 + Math.sin(a) * 52;
g.fillStyle = "#f6ead0";
g.fillRect(x - 9, y - 66, 18, 62);
const f = g.createRadialGradient(x, y - 88, 2, x, y - 88, 52);
f.addColorStop(0, "rgba(255,244,200,1)");
f.addColorStop(0.25, "rgba(255,190,90,.8)");
f.addColorStop(1, "rgba(255,140,50,0)");
g.fillStyle = f;
g.fillRect(x - 54, y - 142, 108, 108);
}
}),
floor: pic(1024, 256, (g, w, h) => {
const q = g.createLinearGradient(0, 0, 0, h);
q.addColorStop(0, "#1c0e0b");
q.addColorStop(0.2, "#4a2a1b");
q.addColorStop(1, "#1d0f0b");
g.fillStyle = q;
g.fillRect(0, 0, w, h);
g.strokeStyle = "rgba(10,4,3,.7)";
g.lineWidth = 3;
for (let i = -16; i < 34; i++) {
g.beginPath();
g.moveTo(512 + (i - 8) * 64, 0);
g.lineTo(512 + (i - 8) * 150, h);
g.stroke();
}
g.fillStyle = "rgba(255,190,110,.09)";
for (let i = 0; i < 26; i++) g.fillRect(r() * w, r() * h, 60 + r() * 120, 3);
}),
// the rug under the dance: rings of colour, seen from the side
rug: pic(1024, 128, (g, w, h) => {
const C = ["#3a0f12", "#c23a26", "#e0a448", "#17363e", "#c23a26", "#e8d6a8", "#5a1416", "#e0a448", "#a92a1e"];
C.forEach((c, i) => {
g.fillStyle = c;
g.beginPath();
g.ellipse(512, 64, 510 - i * 54, 63 - i * 6.6, 0, 0, TAU);
g.fill();
});
for (let i = 0; i < 44; i++) {
const a = (i / 44) * TAU;
bloom(g, 512 + Math.cos(a) * 372, 64 + Math.sin(a) * 45, 0.3, "#f6e3b4");
}
}),
// a shaft of light, narrow above, wide below, soft at its edges
lamp: pic(256, 512, (g, w, h) => {
for (let y = 0; y < h; y += 2) {
const e = 34 + 90 * (y / h),
q = g.createLinearGradient(128 - e, 0, 128 + e, 0),
a = 0.28 + 0.5 * (y / h);
q.addColorStop(0, "rgba(255,214,140,0)");
q.addColorStop(0.3, `rgba(255,222,160,${0.6 * a})`);
q.addColorStop(0.5, `rgba(255,238,204,${a})`);
q.addColorStop(0.7, `rgba(255,222,160,${0.6 * a})`);
q.addColorStop(1, "rgba(255,214,140,0)");
g.fillStyle = q;
g.fillRect(0, y, w, 2);
}
}),
glow: pic(256, 256, (g, w) => {
const f = g.createRadialGradient(128, 128, 0, 128, 128, 128);
f.addColorStop(0, "rgba(255,170,80,.75)");
f.addColorStop(0.4, "rgba(255,130,50,.26)");
f.addColorStop(1, "rgba(255,110,40,0)");
g.fillStyle = f;
g.fillRect(0, 0, w, w);
})
});
};
const hallStage_ = (W, H, gy, t, al, par, view) => {
const T = hallPics_(),
c = scene_ || {},
o = { al, far: 0.001 },
v = view[0],
// the place of a thing in the hall: it is a room behind them, it slides a little less than they do
X = x => (x - (c.x || 0)) * v * 0.86 + view[0] * (c.x || 0) + view[2],
Y = y => view[4] * (F0 - 60 - y) + view[5],
dark = 1 - 0.72 * (c.dark || 0);
draw(T.night, [W / 8, 0, 0, 0, H / 512, 0], 8, 512, 0, o);
for (const [k, z, s] of [
[0.7, 1.7, 30],
[1, 2.6, 62]
]) {
const w = 512 * z * v * 1.6,
dx = (par * k * 0.4 + 40 * Math.sin(t * 0.5 * k)) % w,
dy = (t * s * v * 6) % w;
for (let x = dx - w; x < W; x += w)
for (let y = dy - w; y < H; y += w) draw(T.snow, [w / 512, 0, x, 0, w / 512, y], 512, 512, 0, { al: al * 0.9, far: 0.001 });
}
const bay = 2350,
q = (bay * v * 0.86) / 1024,
h = (bay * 1.04 * v) / 1024;
for (let i = -3; i < 4; i++) {
const x = X((c.x || 0) + (i - 0.5) * bay);
if (x < W && x + bay * v > 0) draw(T.wall, [q * 1.002, 0, x, 0, h, Y(0) - 1024 * h], 1024, 1024, 0, o);
}
// above the wall, the dark of the roof
const top = Y(0) - 1024 * h;
if (top > 0) draw(X_dark_(), [W / 4, 0, 0, 0, (top + 2) / 4, 0], 4, 4, 0, o);
const sx = X((c.x || 0) + bay * 0.5 * (c.side || 1)),
z = (2050 * v) / 1024;
draw(T.stove, [z, 0, sx - 320 * z, 0, z, Y(-20) - 1024 * z], 640, 1024, 0, o);
const w = 1400 * v * (1 + 0.05 * Math.sin(t * 11) + 0.04 * Math.sin(t * 17.3));
draw(T.glow, [w / 256, 0, sx - w / 2, 0, w / 256, Y(300) - w / 2], 256, 256, 0, { al: al * (0.75 + 0.12 * Math.sin(t * 9)), far: 0.001 });
const k = (1500 * v) / 768;
draw(T.crown, mul(tr(X(c.x || 0), Y(2650)), mul(ro(0.02 * Math.sin(t * 1.1)), [k, 0, -384 * k, 0, k, 0])), 768, 512, 0, {
al: al * dark,
far: 0.001
});
const f = (3000 * v) / 1024,
fy = Y(4);
for (let i = -2; i < 3; i++)
draw(T.floor, [f * 1.002, 0, X(c.x || 0) + (i - 0.5) * 3000 * v, 0, Math.max(0.2, (H - fy + 4) / 256), fy], 1024, 256, 0, o);
const g = (2900 * v) / 1024;
draw(T.rug, [g, 0, view[0] * (c.x || 0) + view[2] - 512 * g, 0, g * 0.9, gy - 52 * g], 1024, 128, 0, o);
if (c.dark) draw(X_dark_(), [W / 4, 0, 0, 0, H / 4, 0], 4, 4, 0, { al: al * 0.66 * c.dark, far: 0.001 });
for (const s of c.ring || []) if (s.back) sisterDraw_(view, s, t);
c.upright = H > W;
};
const X_dark_ = () => X.dark;
// ── her sisters: her own drawing, each with a body of her own, at her size ──
const sisters_ = [];
// s: { i, z its size, x, y, f, anim, s the image of it, al, lit }
const sisterDraw_ = (view, s, t, wh = 0) => {
const F = CH.varvara,
L = looks.varvara;
if (!L || !s.anim || s.al < 0.02) return;
if (!sisters_[s.i] || sisters_[s.i].sides !== L) sisters_[s.i] = makeBody(L);
const o = sisters_[s.i],
Q = evalAnim(s.anim, s.s, { ...FULL }),
z = s.z,
dt = cl(t - (o.tt || 0), 1e-4, 0.05);
o.tt = t;
Q.Lx -= Q.x;
Q.Rx -= Q.x;
Q.x = 0;
const b = face(o, Q.v, Q.flip).fk(Q, t, F),
dx = o.px === undefined ? 0 : cl(s.x - o.px, -120, 120);
o.px = s.x;
setBones(o, b, F);
simBody(o, b, t, dt, 0.6, (-dx * s.f) / z, 0, 1480 - s.y / z);
skinBody(o);
drawBody(
{ look: o.look, order: o.order, flip: o.flip, vb: o.vb, out: o.out },
mul(view, [-s.f * z, 0, s.x + s.f * 555 * z, 0, z, F0 * (1 - z) + s.y]),
s.al,
wh === 1
? [0.02, 0.01, 0.05, 1]
: wh
? [1, 0.77, 0.36, 1]
: s.lit
? [0, 0, 0, 0]
: [0.05, 0.04, 0.13, lerp(s.row ? 0.12 : s.back ? 0.42 : 0, 0.66, scene_ ? scene_.dark || 0 : 0)]
);
};
// ── her staged moves ──
// a bird that crosses the scene: from a to b in the images t0..t1, along a curve
const flight_ = (g, t, t0, t1, a, b, up, z) => {
if (t < t0 || t > t1) return null;
const u = (t - t0) / (t1 - t0),
x = lerp(a[0], b[0], u),
y = lerp(a[1], b[1], u) - up * Math.sin(u * Math.PI),
f = b[0] >= a[0] ? 1 : -1,
an = Math.atan2(b[1] - a[1] - up * Math.PI * Math.cos(u * Math.PI), Math.abs(b[0] - a[0]) || 1);
birdDraw_(g, x, y, f, t / 14, z, 1, cl(an, -1.4, 1.4) * f);
birdTrail_(x, y, f, z);
return [x, y];
};
// a ring of her skirt, loose: turning on itself, tilted by a
const loose_ = (g, x, y, z, t, a = 0, al = 1) => extra_("varvara", g, Math.floor(t * 0.7) % 2 ? "ring" : "ringB", x, y, z, a, al);
const PASSES_ = [16, 28, 39, 49],
SKITTLES_ = [24, 46],
KNOCKS_ = [30, 44, 58];
// when each of the seven strikes; then the last one again
const SEVEN_ = [112, 132, 150, 166, 180, 192, 204],
LASTLY_ = 312,
LEAP_ = 26, // how long the last one is in the air
HOME_ = 344,
SIZES_ = [1, 0.86, 0.74, 0.63, 0.53, 0.44, 0.36],
STEPS_ = ["", "M", "fH", "cM", "H", "K", "jS"];
// how far from him the i-th of the row stands, at size 1: her own skirt, a gap, the skirts of all the smaller ones
const rowAt_ = i => {
let x = 900;
for (let j = 5; j > i; j--) x += 800 * SIZES_[j] + 80;
return x + 400 * SIZES_[i];
};
// the light on the last one: it comes down from the roof, and lies on the rug at her feet
const lampOn_ = (view, s, k) => {
const T = hallPics_(),
w = 620,
h = 3400;
gl.blendFunc(gl.ONE, gl.ONE);
draw(T.lamp, mul(view, [w / 256, 0, s.x - w / 2, 0, h / 512, F0 - h + 20]), 256, 512, 0, { al: 0.5 * k, far: 0.001 });
draw(T.glow, mul(view, [900 / 256, 0, s.x - 450, 0, 150 / 256, F0 - 70]), 256, 256, 0, { al: 0.9 * k, far: 0.001 });
gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
};
// where the shell of `skittles` is at image t: through him and out, back from there, back again, then one great bounce.
// (Told by the time alone: the rules need it on images that nobody draws)
const bounce_ = (p, t) => {
const X = scene_.x,
f = scene_.f0,
y = F0 - 440 * p.c.size;
if (t < 12) return [X + f * lerp(-100, 1500, t / 12), y];
if (t < 36) return [X + f * lerp(1500, -1500, sm01(0, 1, (t - 12) / 24) * 0.4 + ((t - 12) / 24) * 0.6), y];
if (t < 56) return [X + f * lerp(-1500, 700, (t - 36) / 20), y];
const u = cl((t - 56) / 22);
return [X + f * lerp(700, -200, u), y - 1900 * Math.sin((u * Math.PI) / 2)];
};
const varvaraScenes = {
// the throw: he is turned on the lathe, held by the collar, and her chisel takes its curls; then one palm sends him off
throw: {
len: 88,
steps: o =>
steps_(
[
0,
(p, v) => {
act(p, "lathe_", 3);
act(v, "held", 2);
v.f = -p.f;
scene_.x0 = v.x;
look_("mid", 780, 1800, 9);
SND.wood(1);
}
],
[12, () => SND.lathe(1.2, 0.75)],
...[18, 24, 30, 36, 41].map((t, i) => [
t,
(p, v, k) => {
k(o.dmg * 0.1);
const x = v.x - p.f * 130,
y = F0 + v.y - 720 * p.c.size;
sparks_(x, y, 12, 1700, LEAF_, { up: 300 });
flung_("shaving", x, y, -p.f * rnd(300, 1100), -rnd(700, 1500), 0.75, 0.9);
flecks_(x, y, 5, 1100);
shk = Math.max(shk, 5 + i);
if (i === 2) SND.lathe(1.5, 0.5);
}
]),
[
50,
(p, v, k) => {
k(o.dmg * 0.5);
act(v, "fly", 2);
v.f = -p.f;
v.vx = p.f * 1750;
v.vy = -1000;
SND.fist(1.3);
SND.wood(1.4, 0.6);
curls_(v.x, F0 + v.y - 700, 6, 900);
star_(v.x, F0 + v.y - 760, 460, p.c.glow);
shk = Math.max(shk, 16);
hs = 6;
look_("mid", 820, 2300, 9);
}
],
[74, () => {}]
),
each(p, v, t) {
if (t >= 50) return;
const e = sm01(0, 10, t),
a = Math.pow(Math.max(0, t - 9), 1.75) * 0.045;
v.x = lerp(scene_.x0, p.x + p.f * 470 * p.c.size, e);
v.y = -190 * e * p.c.size;
if (t > 9) v.f = -p.f * (Math.cos(a) < 0 ? -1 : 1);
}
},
// the bird, stronger: it goes through him four times, takes him up, and falls on him alight
firebird: {
len: 142,
beats: [98],
k: 1.5,
steps: () =>
steps_(
[
0,
(p, v, k) => {
k(20);
stage_("speed", VERM_);
v.f = -p.f;
v.y = -60;
act(v, "fly", 2);
act(p, "call_", 6);
scene_.x = v.x;
look_("mid", 900, 2300, 10);
SND.toybox(0, 1.4);
}
],
...PASSES_.map((t, i) => [
t,
(p, v, k) => {
const y = F0 + v.y - 720;
k(9);
act(v, i % 2 ? "hitL" : "hitH", 1);
v.f = (i % 2 ? 1 : -1) * scene_.f0;
hs = 3;
shk = Math.max(shk, 9 + 2 * i);
star_(v.x, y, 360, p.c.glow, i % 2 ? Math.PI : 0);
line_(v.x, y, (i % 2 ? -0.35 : 0.35) * p.f, 1.2, LEAF_, 0.3);
flecks_(v.x, y, 8, 1500);
SND.toybox(i + 1, 1.5);
SND.swish(1);
}
]),
[
58,
(p, v) => {
stage_("void");
act(v, "stun", 5);
look_("mid", 1180, 3100, 6);
SND.wind();
}
],
[76, () => (slow_(0.25, 0.45), SND.slowIn())],
[90, p => act(p, "send_", 5)],
[
98,
(p, v, k) => {
k(54);
stage_("burst", VERM_);
v.f = -p.f;
v.y = 0;
act(v, "fall", 1);
v.s = 5;
crash_(p, v.x, F0 - 260, 1.2, { n: 7, hs: 13 });
fxBoom(v.x, F0 - 200, 0.9, "255,130,50");
quake(p, (v.x - p.x) * p.f, 30);
embers_(v.x, F0 - 200, 46, "255,160,70", { w: 700, h: 500 });
flecks_(v.x, F0 - 160, 40, 3000, { up: 900 });
SND.fire(1.6);
SND.toybox(7, 2);
look_("mid", 700, 2300, 12);
}
],
[122, () => stage_("burst", VERM_, 0)]
),
each(p, v, t) {
if (t < 98) {
v.x = scene_.x;
v.y = -60 - 620 * sm01(4, 60, t) - 26 * Math.sin(t * 0.12);
}
},
over(g, p, v, t) {
const f = scene_.f0,
X = scene_.x,
Y = u => F0 - 780 - 620 * sm01(4, 60, u);
let side = 1;
PASSES_.forEach((T, i) => {
const A = [X - f * side * (i ? 900 : 200), Y(T) + (i % 2 ? -260 : 200)],
B = [X + f * side * 900, Y(T) + (i % 2 ? 260 : -200)];
flight_(g, t, i ? T - 6 : 0, T + 6, A, B, 0, 1.1 + 0.08 * i);
side = -side;
});
// up out of sight, then straight down, alight
if (t > 55 && t < 78) flight_(g, t, 55, 78, [X - f * 900, F0 - 900], [X - f * 80, F0 - 3300], 0, 1.4);
if (t > 82 && t < 98) {
const u = (t - 82) / 16,
y = lerp(F0 - 3500, F0 - 700, u * u);
for (let i = 0; i < 4; i++)
P_("flame", X + rnd(-150, 150), y - rnd(0, 380), 0.34, rnd(260, 420), 60, {
vy: -900,
rgb: i % 2 ? VERM_ : LEAF_,
ro: rnd(0, 6),
al: 0.8
});
birdDraw_(g, X, y, f, t / 9, 1.8, 1, 1.35 * f);
}
if (t > 104 && t < 136) flight_(g, t, 104, 136, [X, F0 - 300], [p.x, F0 - 860 * p.c.size], 700, 0.8);
}
},
// the spindle, stronger: the rings leave her skirt, take him in the air one above the other, and she comes up through them
rings: {
len: 130,
beats: [90],
k: 1.5,
steps: () =>
steps_(
[
0,
(p, v, k) => {
k(20);
stage_("void");
v.f = -p.f;
act(v, "fly", 2);
act(p, "whirl_", 3);
scene_.x = v.x;
scene_.y = Math.min(v.y, -120);
look_("mid", 1000, 2300, 10);
SND.lathe(1.4, 1);
}
],
...[22, 34, 46].map((t, i) => [
t,
(p, v, k) => {
const y = F0 + v.y - 420 - 330 * i;
k(12);
act(v, "held", 2);
hs = 4;
shk = Math.max(shk, 10 + 3 * i);
SND.wood(1.5, 0.7 + 0.16 * i);
SND.toybox(i * 2, 1.4);
ring(v.x, y, 520, LEAF_, 0.35, 0.3);
sparks_(v.x, y, 18, 2100, LEAF_, { up: 120 });
flecks_(v.x, y, 8, 1500);
}
]),
[
62,
(p, v, k) => {
k(9);
act(v, "hitC", 2);
SND.lathe(1.8, 0.5);
slow_(0.35, 0.45);
look_("mid", 1000, 2900, 7);
}
],
cut_(90, "cH", {
dmg: 52,
lead: 11,
hs: 13,
shk: 26,
big: 1,
v: "fly",
d: 460,
fx(p, v, x, y) {
scene_.off = 1;
stage_("burst", VERM_);
crash_(p, x, y, 1.2, { n: 7 });
for (let i = 0; i < 3; i++)
flung_(
i % 2 ? "ring" : "ringB",
v.x,
F0 + v.y - 420 - 330 * i,
(i - 1) * 1700 + rnd(-300, 300),
-rnd(1300, 2300),
1,
1.1,
rnd(-9, 9)
);
curls_(x, y, 9, 1500, 1500);
flecks_(x, y, 40, 3000);
v.vy = -1900;
v.vx = p.f * 800;
look_("mid", 1050, 2800, 12);
}
}),
[112, () => stage_("burst", VERM_, 0)]
),
each(p, v, t) {
if (t < 90) {
v.x = scene_.x;
v.y = scene_.y + (-460 - scene_.y) * sm01(0, 30, t) - 24 * Math.sin(t * 0.14);
}
},
over(g, p, v, t) {
if (scene_.off) return;
for (let i = 0; i < 3; i++) {
const T = 22 + i * 12;
if (t < T - 14) continue;
const u = sm01(T - 14, T, t),
tight = 1 - 0.28 * sm01(56, 64, t) + 0.03 * Math.sin(t * 0.9 + i),
y = F0 + v.y - 420 - 330 * i;
loose_(
g,
lerp(p.x, v.x, u),
lerp(F0 - 300 - 170 * i, y, u) - 260 * Math.sin(u * Math.PI),
lerp(0.7, 1.25, u) * tight,
t + i,
0.08 * Math.sin(t * 0.3 + i * 2)
);
}
}
},
// the tumbler, stronger: she goes through him like a ball through skittles, comes back, bounces, opens in the sky and falls out of it
skittles: {
len: 134,
beats: [96],
k: 1.5,
steps: () =>
steps_(
[
0,
(p, v, k) => {
k(20);
stage_("speed", LEAF_);
v.f = -p.f;
p.on = false;
act(p, "stand", 1);
scene_.x = v.x;
scene_.lift = 0;
act(v, "fly", 1);
look_("mid", 900, 2300, 10);
SND.wood(1.6, 0.6);
crash_(p, v.x, F0 - 600, 0.5, { n: 3, hs: 5 });
}
],
...SKITTLES_.map((t, i) => [
t,
(p, v, k) => {
k(14);
scene_.lift = t;
act(v, i ? "hitH" : "fly", 1);
v.f = i ? -p.f : p.f;
hs = 5;
shk = Math.max(shk, 15);
SND.wood(1.8, 0.7 + 0.2 * i);
SND.fist(1.1);
star_(v.x, F0 + v.y - 420, 420, p.c.glow, i ? 0 : Math.PI);
flecks_(v.x, F0 + v.y - 400, 14, 1900);
}
]),
[62, () => (stage_("void"), look_("mid", 1500, 3500, 7), SND.swish(1.3))],
[
78,
(p, v) => {
// it opens up there
const [x, y] = bounce_(p, 78);
SND.opens(1.4);
slow_(0.3, 0.4);
scene_.open = 1;
for (const [n, s] of [
["shellTop", -1],
["shellBottom", 1]
])
half_(p, n, x, y + 700 * p.c.size, p.c.size, { vx: s * p.f * 1250, vy: -700, w: s * 5, life: 1.2 });
P_("burst", x, y, 0.5, 300, 1300, { rgb: LEAF_, e: 0.3 });
curls_(x, y, 8, 1500);
p.on = true;
p.y = y - F0 + 640 * p.c.size;
act(p, "jS", 1);
jumpTo(p, 9);
}
],
[
96,
(p, v, k) => {
k(54);
p.y = 0;
p.x = v.x - p.f * 260;
v.y = 0;
act(v, "fall", 1);
v.s = 5;
act(p, "heavy", 2);
stage_("burst", LEAF_);
crash_(p, v.x, F0 - 220, 1.25, { n: 7, hs: 13 });
quake(p, 200, 34);
P_("crack", v.x, F0 + 10, 2.4, 260, 700, { add: 0, fade: 4, back: 1, asp: 2.6 });
flecks_(v.x, F0 - 120, 44, 3200, { up: 1000 });
SND.wood(2, 0.5);
look_("mid", 640, 2100, 12);
}
],
[118, () => stage_("burst", LEAF_, 0)]
),
each(p, v, t) {
if (t < 96) {
v.x = scene_.x;
const L = Math.max(0, t - (scene_.lift || 0)),
T = scene_.lift === SKITTLES_[1] ? 50 : 22;
v.y = -20 - (scene_.lift === SKITTLES_[1] ? 420 : 300) * Math.sin(cl(L / T) * Math.PI);
}
if (t >= 78 && t < 96) {
const u = (t - 78) / 18;
p.x = lerp(scene_.x - p.f * 420, v.x - p.f * 260, u);
p.y = lerp(bounce_(p, 78)[1] - F0 + 640 * p.c.size, -40, u * u);
}
},
over(g, p, v, t) {
if (scene_.open) return;
const f = scene_.f0,
z = 0.72 * p.c.size,
X = scene_.x,
[x, y] = bounce_(p, t),
a = (x - X) / (430 * p.c.size) + (t > 56 ? t * 0.3 : 0);
shell_(tumble_(g, x, y, a), x, y + 630 * z, z, f);
if (t < 56 && Math.random() < 0.7) spk(x, F0, 4, 700, "dust", 200);
}
},
// the empty shell, stronger: it closes on him. She knocks, listens, and opens it her own way
nested: {
len: 146,
beats: [104],
k: 1.5,
steps: (o, p) =>
steps_(
[
0,
(p, v, k) => {
k(16);
stage_("void");
v.f = -p.f;
v.y = 0;
act(v, "crouch", 3);
act(p, "call_", 5);
scene_.x = v.x;
scene_.z = 1.08 * Math.max(0.95, (v.c.tall || 1420) / 1330);
scene_.hit = -99;
look_("mid", 860, 2500, 10);
SND.opens(1);
}
],
[
12,
(p, v, k) => {
k(12);
v.on = false;
v.ts = 9;
v.tk = 0;
scene_.shut = 1;
quake(p, (v.x - p.x) * p.f, 22);
SND.wood(2, 0.45);
smoke_(v.x, F0 - 20, 10, 1500, { flat: 1, s: 130 });
flecks_(v.x, F0 - 800 * scene_.z, 12, 1300);
}
],
...KNOCKS_.map((t, i) =>
cut_(t, "L", {
// (at the wood, not at him)
dmg: 12,
lead: 6,
d: 300 + m_(p, "L").reach * 0.7,
v: 0,
hs: 3,
shk: 9 + 3 * i,
fx(p, v) {
const x = v.x - p.f * 300 * scene_.z;
scene_.hit = scene_.t;
scene_.amp = 0.1 + 0.05 * i;
v.flash = 0;
SND.wood(1.6, 0.9 - 0.12 * i);
ring(x, F0 - 800, 360 + 120 * i, LEAF_, 0.35);
flecks_(x, F0 - 800, 8 + 4 * i, 1500);
}
})
),
// she listens
[
70,
p => {
act(p, "listen_", 9);
look_("mid", 900, 1750, 5);
SND.wind();
}
],
[84, () => (SND.wood(0.5, 1.5), (scene_.hit = 84), (scene_.amp = 0.03))],
[90, () => slow_(0.2, 0.5)],
cut_(104, "H", {
dmg: 54,
lead: 12,
hs: 14,
shk: 28,
big: 1,
v: 0,
fx(p, v) {
const z = scene_.z;
v.on = true;
v.ts = 0;
v.tk = 1;
scene_.gone = 1;
stage_("burst", LEAF_);
crash_(p, v.x, F0 - 780, 1.3, { n: 7 });
half_(p, "shellTop", v.x, F0, z, { vx: p.f * 900, vy: -2300, w: p.f * 9, life: 1.1 });
half_(p, "shellBottom", v.x, F0, z, { vx: -p.f * 300, vy: -500, w: -p.f * 2.4, life: 1.1 });
curls_(v.x, F0 - 700, 10, 1700, 1500);
flecks_(v.x, F0 - 700, 50, 3300);
SND.wood(2, 0.5);
SND.crack(1.5);
act(v, "fly", 1);
v.y = -60;
v.vy = -1500;
v.vx = p.f * 1400;
look_("mid", 900, 2700, 12);
}
}),
[128, () => stage_("burst", LEAF_, 0)]
),
each(p, v, t) {
if (t < 104) v.x = scene_.x;
},
over(g, p, v, t) {
if (scene_.gone) return;
const z = scene_.z,
X = scene_.x,
f = scene_.f0,
put = above_(g);
if (!scene_.shut) {
// the bell of wood slides under him, the head comes down over it
const u = sm01(0, 9, t),
w = sm01(3, 12, t);
extra_("varvara", g, "shellBottom", X + f * 900 * (1 - u), F0 - 428 * z + 6, z / 0.6, 0, u, -f);
extra_("varvara", g, "shellTop", X, F0 - 1052 * z + 6 - 1500 * (1 - w * w), z / 0.833, 0.3 * (1 - w) * f, w, -f);
return;
}
const e = t - scene_.hit,
a = e < 26 ? scene_.amp * Math.sin(e * 0.5) * Math.exp(-e * 0.1) * f : 0;
shell_(put, X, F0 + 6, z, f, a);
// the gold of the seam, brighter as the end comes
const k = sm01(70, 104, t);
if (k > 0) {
g.save();
g.globalCompositeOperation = "lighter";
g.fillStyle = `rgba(255,214,130,${0.8 * k})`;
g.beginPath();
g.ellipse(X, F0 - 800 * z, 190 * z * k, 16 * z * k, 0, 0, TAU);
g.fill();
g.restore();
}
}
},
// Seven Sisters: they step out of one another, dance around him, and each strikes once; the last, no bigger than a child, once more
super: {
len: 384,
beats: [204, LASTLY_],
k: 2.4,
// a carpet, no dust: chips of lacquer
dust: (x, y, n, v) => flecks_(x, y, Math.ceil(n * 0.4), v * 1.4, { s: 0.8, up: 300 }),
steps: () =>
steps_(
[
0,
(p, v, k) => {
k(16);
v.f = -p.f;
v.y = 0;
act(v, "hitH", 2);
v.ts = 9;
v.tk = 0.35;
stage_("void");
scene_.x = cl(v.x, -ARENA + 500, ARENA - 500);
scene_.side = -p.f;
scene_.ring = [];
scene_.dark = 0;
// where the camera is: he is always in it, and the row as it forms
scene_.eye = { x: scene_.x };
act(p, "whirl_", 6);
look_("mid", 800, 2100, 9);
SND.lathe(1.6, 1.2);
}
],
[
16,
(p, v) => {
stage_("hall");
washIt("255,244,220", 0.6);
SND.gong();
SND.wind();
kanji("娃", "#ffd48a", 900);
look_(scene_.eye, 900, 2700, 7);
}
],
// out of one another
...[1, 2, 3, 4, 5, 6].map((i, n) => [
26 + n * 9,
p => {
SND.opens(0.8 + 0.05 * i);
SND.toybox(i, 1.4);
const y = F0 - 780 * p.c.size;
P_("burst", p.x, y, 0.35, 160, 620, { rgb: LEAF_, al: 0.7, back: 1 });
flecks_(p.x, y, 7, 1300);
scene_.ring.push({
i,
t0: 26 + n * 9,
at: SEVEN_[i],
z: SIZES_[i] * p.c.size,
x: p.x,
y: 0,
f: p.f,
al: 1,
s: 0,
lit: 1,
anim: p.c.po.dance_,
x0: p.x
});
}
]),
[84, p => (act(p, "dance_", 8), look_(scene_.eye, 860, 2500, 5))],
// the eldest first
cut_(SEVEN_[0], "H", { dmg: 12, lead: 9, hs: 4, shk: 11, fx: () => SND.wood(1.4, 0.55) }),
// (from here she is drawn as her sisters are: the row is longer than the place where they fight, and she is its head)
[
SEVEN_[0] + 14,
p => {
p.on = false;
scene_.ring.push({ i: 0, t0: 0, at: SEVEN_[0], z: p.c.size, x: p.x, y: 0, f: p.f, al: 1, s: 0, lit: 0, x0: p.x });
}
],
// then the six others, faster and faster, each smaller
...[1, 2, 3, 4, 5, 6].map(i => [
SEVEN_[i],
(p, v, k) => {
const s = scene_.ring[i - 1],
y = F0 - Math.max(260, 860 * s.z),
big = i === 6;
k(11);
act(v, y > F0 - 560 ? "hitL" : i % 2 ? "hitH" : "hitL", 1);
v.f = -s.f;
hs = 3;
shk = Math.max(shk, 10);
star_(v.x - s.f * 60, y, big ? 300 : 380, p.c.glow, s.f > 0 ? 0 : Math.PI);
line_(v.x, y, 0.3 * (i % 2 ? 1 : -1), 0.9, LEAF_, 0.26);
flecks_(v.x, y, 9, 1600);
SND.wood(1.3, 0.6 + 0.13 * i);
SND.fist(0.8);
SND.toybox(i, 1.6);
}
]),
// the row is whole, from the tallest to the smallest. All stop, and the lights go down but for one
[205, () => look_(scene_.eye, 820, 3060, 6)],
[
224,
(p, v) => {
act(v, "stun", 8);
v.f = -p.f;
v.tk = 0.5;
SND.wind();
}
],
// low, near her: the last one looks up at him
[246, () => look_(scene_.eye, 330, 1180, 4.5)],
[254, () => SND.toybox(0, 1.6)],
[263, () => SND.toybox(2, 1.6)],
[272, () => (SND.toybox(7, 2), SND.lathe(1.2, 0.5))],
// she leaps
[
LASTLY_ - LEAP_,
p => {
const s = scene_.ring[5];
SND.wood(1.2, 1.5);
SND.swish(1.4);
if (s) flecks_(s.x, F0 - 20, 12, 1200, { s: 0.7, up: 500 });
look_(scene_.eye, 940, 2080, 9);
}
],
[LASTLY_ - 13, () => slow_(0.3, 0.32)],
[
LASTLY_,
(p, v, k) => {
v.ts = 0;
v.tk = 1;
scene_.dark = 0;
k(120);
kanji("七", "#ffd48a", 900);
stage_("burst", VERM_);
crash_(p, v.x, F0 - 880, 1.6, { n: 10, hs: 24, clean: 1 });
jolt_(v.x, F0 - 200, 0.9);
SND.drum(1);
curls_(v.x, F0 - 700, 14, 2400, 2200);
flecks_(v.x, F0 - 800, 90, 4600, { up: 700 });
for (let i = 0; i < 9; i++) flung_("shard", v.x, F0 - 800, rnd(-1, 1) * 2600, -rnd(500, 2300), rnd(0.5, 0.9), rnd(0.6, 1));
embers_(v.x, F0 - 700, 40, "255,190,90", { w: 900, h: 900 });
SND.wood(2.2, 0.4);
SND.gong();
SND.boom(1.1);
act(v, "fly", 1);
v.f = -p.f;
v.y = -4;
v.vy = -2200;
v.vx = p.f * 900;
look_(scene_.eye, 1000, 2900, 14);
}
],
[LASTLY_ + 18, () => stage_("hall")],
[LASTLY_ + 26, () => look_(scene_.eye, 860, 2700, 6)],
...[6, 5, 4, 3, 2, 1].map((i, n) => [HOME_ + n * 5, () => SND.wood(0.7, 1.4 - 0.13 * i)]),
[
HOME_ + 32,
p => {
p.on = true;
act(p, "stand", 0);
scene_.ring = [];
stage_("hall", "", 0);
}
]
),
each(p, v, t, f) {
const C = scene_.x,
F = p.f,
z = p.c.size,
P0 = C - F * 1150,
slide = (a, b, k, top) => a + cl(glide_(a, b, k, f) - a, -top * f, top * f);
if (t < LASTLY_) v.x = C;
// she stays at the edge of the rug, but for her own blow
if (t < SEVEN_[0] - 10) p.x = glide_(p.x, P0, t < 84 ? 0.03 : 0.07, f);
else if (t > SEVEN_[0] + 14) p.x = P0;
scene_.dark += ((t > 230 && t < LASTLY_ ? 1 : 0) - scene_.dark) * Math.min(1, f * 0.09);
// the camera stays on him as long as he is struck, then draws back to the whole row, comes down near the last one, and goes up with her
const last = scene_.ring[5],
narrow = scene_.upright ? 0.22 : 1,
eye =
t < 150
? C
: t < 205
? C - F * 600 * z * narrow
: t < 246
? C - F * 2150 * z * narrow
: t < LASTLY_ - LEAP_
? C - F * 400 * z
: t < LASTLY_
? C - F * 260 * z
: C - F * 200 * narrow;
scene_.eye.x = glide_(scene_.eye.x, eye, t < 205 ? 0.03 : t < 246 ? 0.08 : 0.055, f);
for (const s of scene_.ring) {
const m = m_(p, STEPS_[s.i]),
w = 0.028 + 0.012 * sm01(60, 110, t),
a = (t - s.t0) * w + s.i * 0.95 + 2.2,
e = sm01(s.t0, s.t0 + 26, t),
rx = C + 900 * Math.cos(a),
strike = s.at - 11,
T = LASTLY_ - t;
s.lit = 0;
s.row = 0;
if (t < strike) {
// her place in the round
s.x = lerp(s.x0, rx, e);
s.back = Math.sin(a) < 0 || e < 0.6;
s.y = s.back ? -46 * Math.max(0, -Math.sin(a)) : 26 * Math.sin(a);
s.f = Math.sin(a) < 0 ? 1 : -1;
s.s += f * 1.2;
s.from = null;
} else if (t < s.at + (s.i === 6 ? 9 : 14)) {
// out of the round, through him
if (!s.from) {
s.from = [s.x, s.y];
s.f = s.x < C ? 1 : -1;
s.anim = m.anim;
}
const u = sm01(strike, s.at - 1, t),
air = s.i === 6 ? 1 : 0;
s.s = t < s.at ? Math.max(0, m.st - (s.at - t)) : Math.min(m.at + (t - s.at) * 0.5, m.len);
s.x = lerp(s.from[0], C - s.f * Math.max(230, (m.reach / z) * s.z * 0.72 - 150), u) + s.f * Math.max(0, t - s.at) * 9;
s.y = lerp(s.from[1], 0, u) - air * 620 * Math.sin(cl((t - strike) / (s.at - strike + 7)) * Math.PI);
s.back = false;
s.lit = 1;
} else if (s.i < 6 && t < HOME_) {
// then to her own place in the row: from the tallest to the smallest, each beside the next, nobody behind anybody
if (s.anim !== p.c.po.row_) {
s.anim = p.c.po.row_;
s.s = 0;
}
s.back = true;
s.row = 1;
s.x = slide(s.x, C - F * rowAt_(s.i) * z, 0.07, 70);
s.y = glide_(s.y, 0, 0.12, f);
s.f = F;
s.s += f * 0.3;
} else if (s.i === 6 && t < HOME_) {
// the last one, alone before him
const X0 = C - F * 640 * z;
s.back = false;
s.lit = 1;
s.f = F;
if (T > LEAP_) {
s.x = slide(s.x, X0, 0.12, 80);
s.y = glide_(s.y, 0, 0.14, f);
if (s.anim !== p.c.po.stand && s.anim !== p.c.po.leap_) {
s.anim = p.c.po.stand;
s.s = 0;
}
if (T < LEAP_ + 9 && s.anim === p.c.po.stand) {
s.anim = p.c.po.leap_;
s.s = 0;
}
s.s += f * (s.anim === p.c.po.leap_ ? 1 : 0.3);
} else if (T > 0) {
// up above his head, turning, then down on him
const u = 1 - T / LEAP_;
s.s = 9 + LEAP_ - T;
s.x = lerp(X0, C - F * 330 * z, Math.pow(u, 1.15));
s.y = u < 0.6 ? -1330 * Math.sin((u / 0.6) * (Math.PI / 2)) : lerp(-1330, -800, Math.pow((u - 0.6) / 0.4, 2));
} else {
// thrown back by her own blow, she lands on her feet
const u = cl(-T / 17);
s.s = 9 + LEAP_ - T;
s.x = lerp(C - F * 330 * z, X0, u);
s.y = -800 * (1 - u * u) - 420 * Math.sin(u * Math.PI) * (1 - u);
if (u === 1 && s.anim !== p.c.po.stand) {
s.anim = p.c.po.stand;
s.s = 0;
}
}
}
// and back into one another, the smallest first
const out = HOME_ + (6 - s.i) * 5;
if (t > HOME_ - 6) {
s.back = true;
s.row = 1;
s.x = slide(s.x, p.x, 0.16, 120);
s.f = p.x > s.x ? 1 : -1;
if (s.i) s.al = 1 - sm01(out, out + 9, t);
}
}
// a thread of gold behind her as she goes up and comes down
if (last && t > LASTLY_ - LEAP_ && t < LASTLY_)
for (let i = 0; i < 2; i++)
P_("glow", last.x + rnd(-50, 50), F0 + last.y - 130 * Math.random(), 0.5, rnd(30, 80), 6, {
rgb: i ? LEAF_ : "255,240,200",
al: 0.6,
back: 1
});
},
front(view, t, wh) {
if (!wh && scene_.dark > 0.02 && scene_.ring[5]) lampOn_(view, scene_.ring[5], scene_.dark);
for (const s of scene_.ring || []) if (!s.back) sisterDraw_(view, s, t, wh);
}
}
};
// she turns on herself: her two sides from image a to b, n images each, the paint of her rings one blur; then it is read again
const spins_ = (a, b, n = 1.7) => {
const K = [[a, { wind: "s", flip: 1 }]];
let f = -1;
for (let t = a + n; t < b - n * 0.5; t += n) {
K.push([t, { flip: f }, "l"]);
f = -f;
}
K.push([b, { flip: 1, wind: "" }]);
return K;
};
const FOLD_ = { Lk: 1, Lh: -82, Ln: 150, Rk: 1, Rh: -98, Rn: 150 },
HURT_ = { f: "hurt", Nk: 0, Na: 0, cs: 0 },
// on her back: a bell on its side, its rim and her head on the ground
LIE_ = {
rot: -100,
y: -335,
p: -4,
l: -3,
n: -8,
Lk: 1,
Lh: -88,
Ln: 6,
Rk: 1,
Rh: -94,
Rn: 4,
Su: -150,
Sf: 18,
Nu: -40,
Nf: 20,
w: -98,
f: "closed",
N: "open"
};
CH.varvara = {
name: "VARVARA",
kanji: "娃",
style: "Doll",
line: "Lacquered wood, and nobody inside. Strike her, and somebody comes out: smaller, quicker, older.",
superName: "Seven Sisters",
own: {
name: "The doll within",
keys: ["~hold", "P"],
text: "Under two thirds of her life, then one third, she opens: the halves fly, a smaller doll steps out, quicker, shorter, lighter of hand. Hold Parry a second and she opens now."
},
place: "ice", // the ice, white and blue, behind black lacquer and vermilion
size: 1,
hp: 1100,
power: 1.12,
walk: 620,
back: 540,
jump: 2380,
w: 520,
tall: 1330,
hurt: 160,
eye: 120,
leg: 0.7,
lie: -335,
lieW: -98,
glow: LEAF_,
core: "255,246,220",
stars: [3, 4, 4],
weapon: { tip: [574, -14], near: [240, -14], butt: -226 },
// the dolls inside of her
forms: [
{ k: 0.86, walk: 1.14, power: 0.9, haste: 1.1 },
{ k: 0.74, walk: 1.3, power: 0.81, haste: 1.22 }
],
// upright, hardly there; the chisel low before her
S: { y: -14, p: -1, l: -3, n: 5, tw: 0.1, Su: -52, Sf: 40, w: 10, Nu: -132, Nf: 34, Lx: 74, Rx: -66 },
// crouched she sits in her skirt, her legs folded inside
C: { y: -380, p: 2, l: 12, n: 8, tw: 0.1, Su: -26, Sf: 56, w: 16, Nu: -130, Nf: 46, Lx: 92, Rx: -90, ...FOLD_ },
AIR: { l: 4, p: 2, n: 0, Lh: -76, Ln: 34, Rh: -104, Rn: 30, Lr: -40, Rr: -50, Su: -20, Sf: 34, w: 26, Nu: 176, Nf: 14, N: "open" },
TUCK: { Lh: -60, Ln: 60, Rh: -90, Rn: 64, l: 8 },
BALL: { Lh: -40, Ln: 90, Rh: -60, Rn: 92, l: 20, n: 26, Su: -40, Sf: 90, w: 110, Nu: -60, Nf: 100 },
DROP: { Lh: -84, Ln: 10, Rh: -98, Rn: 12, Lr: -30, Rr: -36, l: 3 },
// the blade upright before her face, the other hand flat behind it
GUARD: { y: -40, l: -7, p: -2, n: 12, tw: 0.3, Su: -30, Sf: 88, w: 96, Nu: -34, Nf: 96, N: "open", Lx: 90, Rx: -96, o: "front" },
CGUARD: { y: -430, l: 6, p: 4, n: 18, Su: -24, Sf: 84, w: 94, Nu: -34, Nf: 92, N: "open", Lx: 92, Rx: -90, o: "front" },
JOLT: { Su: -40, Sf: 100, w: 112 },
PARRY: { y: -30, l: -10, n: 2, tw: -0.4, Su: -30, Sf: 92, w: 124, Nu: -150, Nf: 40, Lx: 86, Rx: -90, f: "closed" },
BEAT: [
[{ w: 136 }, { y: -50, l: 8, tw: 0.6, Su: 0, Sf: 12, w: 14, x: 40 }, { w: 4 }],
[{ Su: -70, w: -30 }, { y: -10, l: -8, tw: 0.4, Su: 66, Sf: 12, w: 78, x: 26 }, { w: 88 }],
[{ Su: 30, Sf: 60, w: 140 }, { y: -170, l: 18, tw: 0.4, Su: -46, Sf: 10, w: -40, x: 30 }, { w: -48 }]
],
G: { s: 96, up: 16, run: 170, runUp: 30, f: "twirl", b: "twirlB" },
gait: { bob: 3, sway: 0.8, a: { ca: -96, cs: 0.6 }, b: { ca: -96, cs: 0.6 } },
RUN: { y: -40, l: 20, p: 10, n: 6, Su: -146, Sf: 40, w: -150, Nu: -160, Nf: 24, N: "open", ca: -116, cs: 1 },
stride: { bob: 8, tw: 0.1 },
last: { move: "H", from: 940, line: -0.04 },
ai: { far: ["sp1", "sp3", "sp1", "sp4"] },
rush: { keys: ["L", "M", "K", "L", "cM", "H"], gap: 18, end: "cH" },
kit: varvaraKit,
stages: { hall: hallStage_ },
// the bird, on its way out or home
shot(g, s, t) {
if (s.kind !== "bird") return false;
birdDraw_(g, s.x, F0 - s.h, s.f, t, 1.1 * (s.z || 1), 1, 0);
return true;
},
pop(p, x, y, k) {
flecks_(x, y, (9 * k) | 0, 1900 * k);
if (k > 1) curls_(x, y, 2, 900 * k);
SND.wood(0.8 * k, k > 1.3 ? 0.7 : rnd(0.95, 1.2));
},
po(S, C, c, back) {
const turned = (a, o = {}) => ({
...this.AIR,
rot: 0,
Su: 12,
Sf: 6,
w: 10,
Nu: 168,
Nf: 6,
N: "open",
Lh: -84,
Ln: 20,
Rh: -96,
Rn: 22,
l: a,
...o
});
return {
// she does not breathe: her head turns, very little, and stops
stand: cycle(
S,
[
[0, { y: S.y, l: S.l, n: S.n, w: S.w }],
[0.22, { n: S.n + 1 }],
[0.3, { n: S.n + 9 }],
[0.55, { y: S.y + 3, l: S.l + 0.8, n: S.n + 9, w: S.w + 2 }],
[0.63, { n: S.n - 1 }],
[0.85, { n: S.n - 1, w: S.w - 1 }]
],
230
),
// jumps: upright, turning like a top, never head over heels
twirl: c(
[
[0, { ...turned(8), Lh: -80, Ln: 10, Rh: -100, Rn: 10, Lr: -52, Rr: -62, y: 26 }],
[8, turned(10, { sa: 20 })],
...spins_(8, 38, 3),
[36, turned(4, { sa: 20 })],
[48, { ...this.AIR, ...this.DROP, sa: 0 }]
],
60,
{ ...S, y: 0 }
),
twirlB: c(
[
[0, { ...turned(-10), Lh: -76, Ln: 10, Rh: -96, Rn: 10, Lr: -40, Rr: -62, y: 26 }],
[8, turned(-10, { sa: 20 })],
...spins_(8, 38, 3),
[36, turned(-4, { sa: 20 })],
[48, { ...this.AIR, ...this.DROP, sa: 0 }]
],
60,
{ ...S, y: 0 }
),
// the dash: she slides, straight, her skirt behind her
dash: c(
[
[2, { y: S.y - 30, l: 10, p: 6 }],
[6, { y: S.y - 40, l: 22, p: 12, n: 2, Su: -140, Sf: 30, w: -150, Nu: -160, Nf: 20, N: "open", ca: -122, cs: 1, Rr: -40 }, "x"],
[13, { l: 16, ca: -112 }],
[19, { ...back, ca: -90, cs: 0 }, "s"]
],
19
),
bdash: c(
[
[2, { y: S.y - 30, l: 4 }],
[7, { y: S.y + 16, l: -12, p: -6, n: 8, Su: -30, Sf: 30, w: 20, Nu: -20, Nf: 40, N: "open", ca: -62, cs: 1 }, "x"],
[14, { y: S.y - 20, l: -4, ca: -74 }],
[23, { ...back, ca: -90, cs: 0 }, "s"]
],
23
),
skid: c(
[
[3, { y: S.y - 40, l: -16, p: -10, n: 6, Su: -20, Sf: 40, w: 30, Nu: -10, Nf: 40, N: "open", ca: -60, cs: 1, Lr: 14 }],
[10, { l: -10, ca: -72 }],
[18, { ...back, ca: -90, cs: 0 }, "s"]
],
18
),
// a round top pushed over: it leans as far as it can, and comes back by itself
hitH: c(
[
[
2.4,
{
...HURT_,
y: S.y - 12,
l: -24,
p: -12,
n: -40,
tw: -0.45,
Su: -30,
Sf: 40,
Nu: -44,
Nf: 44,
w: -24,
Rx: S.Rx - 60,
ca: -66,
cs: 1,
Lr: 14
},
"x"
],
[7, { l: -18, n: -26, ca: -70 }],
[14, { l: 8, n: 12, ca: -100, Lr: 0 }],
[20, { l: -7, n: 2, ca: -84, f: "calm" }],
[27, { ...back, ca: -90, cs: 0 }, "s"]
],
27
),
hitL: c(
[
[
2.4,
{
...HURT_,
y: S.y - 70,
l: 38,
p: 6,
n: 30,
tw: 0.2,
Su: -120,
Sf: 70,
Nu: -104,
Nf: 80,
w: -64,
Rx: S.Rx - 40,
ca: -112,
cs: 1
},
"x"
],
[9, { l: 28, n: 18, ca: -106 }],
[16, { l: -8, n: -8, ca: -80, f: "calm" }],
[27, { ...back, ca: -90, cs: 0 }, "s"]
],
27
),
fly: c(
[
[0, { y: 0 }],
[
4,
{
...HURT_,
rot: -30,
l: -16,
n: -34,
Lk: 1,
Rk: 1,
Lh: -56,
Ln: 14,
Rh: -84,
Rn: 24,
Su: 18,
Sf: 22,
Nu: 60,
Nf: 24,
N: "open",
w: 40
},
"x"
],
[18, { rot: -60, Lh: -64, Rh: -92, Su: 44, Nu: 88, sa: 18 }],
[40, { rot: -88, l: -6, n: -12, Lh: -80, Ln: 12, Rh: -92, Rn: 14, Su: 70, Nu: 104, sa: 0 }]
],
60,
{ ...S, y: 0, Lk: 1, Rk: 1 }
),
fall: c(
[
[0, { ...LIE_, rot: -80, y: -200, n: -20, Su: 40, Nu: 70, f: "hurt" }],
[3, { ...LIE_, l: 5, Su: -30, Nu: 10 }, "x"],
[8, { ...LIE_, rot: -92, y: -225, Su: -110 }],
[14, LIE_, "x"]
],
17,
{ ...S, ...LIE_ }
),
lie: cycle(
{ ...S, ...LIE_ },
[
[0, { l: LIE_.l }],
[0.5, { l: LIE_.l + 1 }]
],
110
),
rise: c(
[
[0, LIE_],
[7, { rot: -58, y: -190, l: 16, n: 22, Lh: -70, Ln: 20, Rh: -92, Rn: 26, Su: -130, Nu: -150, w: -140, f: "closed" }],
[13, { rot: -10, y: -250, l: 22, n: 10, Lk: 0, Rk: 0, Lx: 90, Rx: -100, Su: -100 }],
[18, { rot: 5, y: -60, l: -4, n: -4, f: "calm" }],
[25, { ...S, rot: 0 }, "s"]
],
25,
{ ...S, ...LIE_ }
),
// she rolls up on the edge of her skirt, like a coin
tech: c(
[
[0, LIE_],
[5, { rot: -40, y: -230, l: 10, n: 10, Su: 10, Sf: 10, w: 8, Nu: 170, Nf: 10, wind: "s" }],
[9, { rot: 10, y: -120, flip: -1 }],
[12, { rot: -4, y: -40, flip: 1, Lk: 0, Rk: 0 }],
[15, { flip: -1 }],
[17, { flip: 1, wind: "" }],
[21, { ...S, rot: 0 }, "s"]
],
21,
{ ...S, ...LIE_ }
),
// closed, eyes shut; one knock from inside, and she looks
intro: c(
[
[24, {}],
[27, { l: 3, n: 26, Su: -84 }],
[31, { l: -2, n: 20 }],
[42, { n: 22 }],
[45, { l: -4, n: 6, f: "shout" }],
[52, { f: "calm", Su: -20, Sf: 20, w: 20, Nu: -160, Nf: 20, y: -10 }, "x"],
...spins_(54, 68, 2.4),
[70, { ...S, Su: -40 }],
[84, { ...S }, "s"]
],
88,
{ ...S, y: -160, l: 2, n: 20, Su: -86, Sf: 8, w: -84, Nu: -94, Nf: 8, f: "closed" }
),
// the dance is over: one turn, her arms open, and she goes down into her skirt until only a doll is left
win: c(
[
[10, { y: 0, l: -4, n: -6, Su: 10, Sf: 6, w: 14, Nu: 170, Nf: 6, N: "open", sa: 26 }],
...spins_(12, 34, 2.4),
[38, { l: 0, n: 4, sa: 0 }],
[60, { ...FOLD_, y: -300, l: 4, n: 26, Su: -60, Sf: 30, w: -60, Nu: -120, Nf: 30 }, "s"],
[76, { y: -400, n: 32, Su: -84, Sf: 10, w: -86, Nu: -96, Nf: 10 }, "s"],
[80, { f: "closed" }]
],
1e6
),
lose: c(
[
[12, { ...HURT_, y: S.y - 60, l: 20, n: 26, Su: -104, Sf: 40, Nu: -104, Nf: 50, w: -80 }],
[38, { ...FOLD_, y: -420, l: 14, n: 40, Su: -96, Sf: 14, Nu: -98, Nf: 20 }, "x"],
[60, { y: -450, l: 22, n: 58, f: "closed" }]
],
1e6
),
grab: c(
[
[
4,
{
Lx: S.Lx + 90,
x: 70,
y: -40,
l: 14,
p: 8,
tw: 0.9,
Nu: 6,
Nf: 4,
N: "open",
Su: -140,
Sf: 40,
w: 60,
ca: -112,
cs: 1,
f: "shout"
},
"x"
],
[12, { Nu: 8 }],
[18, { Lx: S.Lx + 90 }],
[29, { ...back, x: 70, Lx: S.Lx + 70, Rx: S.Rx + 70, ca: -90, cs: 0 }, "s"]
],
29
),
// he is held at arm's length and turned; the chisel leans on him
lathe_: c(
[
[6, { y: -10, l: -8, p: -4, n: 6, tw: 0.8, Nu: 22, Nf: 6, N: "fist", Su: -120, Sf: 110, w: 10, Lx: 100, Rx: -110, Lr: 0 }],
[15, { l: 6, Su: -70, Sf: 66, w: 4, tw: 0.4 }],
[40, { l: 14, Su: -56, Sf: 50, w: 2, n: 14 }],
[46, { l: -12, p: -6, tw: -0.4, Nu: -160, Nf: 110, N: "open", Su: -150, Sf: 40, w: -140 }],
[51, { x: 120, y: -70, l: 24, p: 10, n: 8, tw: 1, Nu: 2, Nf: 0, Lx: 220, Rx: -100, ca: -120, cs: 1, f: "shout" }, "x"],
[60, { l: 26 }],
[76, { ...back, N: "", ca: -90, cs: 0 }, "s"]
],
76
),
// both arms up: she calls; then they come down, and it falls
call_: c(
[[7, { y: 6, l: -10, n: -16, Su: 96, Sf: 10, w: 100, Nu: 78, Nf: 10, N: "open", o: "up", Lx: 60, Rx: -60, f: "shout" }, "x"]],
1e6
),
send_: c(
[
[
4,
{
y: -180,
l: 26,
p: 8,
n: 24,
Su: -10,
Sf: 10,
w: -30,
Nu: -30,
Nf: 6,
N: "open",
o: "",
tw: 0.6,
Lx: 150,
Rx: -120,
ca: -116,
cs: 1,
f: "shout"
},
"x"
],
[26, { l: 24 }],
[48, { ...S, ca: -90, cs: 0 }, "s"]
],
48,
{ ...S, l: -10, Su: 96, w: 100, Nu: 78, o: "up" }
),
whirl_: cycle(
{
...S,
y: 14,
l: 0,
n: -2,
p: 0,
Su: 8,
Sf: 0,
w: 6,
Nu: 172,
Nf: 0,
N: "open",
sa: 74,
wind: "s",
Lx: 10,
Rx: -10,
Lr: -40,
Rr: -40,
f: "shout"
},
[
[0, { flip: 1 }],
[0.5, { flip: -1 }]
],
7
),
// the round dance: arms open to the ones beside her, a step, a sway
dance_: cycle(
{ ...S, y: -10, l: 0, n: 4, Su: -14, Sf: 20, w: -40, Nu: -166, Nf: 20, N: "open", cs: 1, ca: -90, f: "calm" },
[
[0, { l: -7, n: -4, ca: -78, y: -26 }],
[0.25, { y: 6 }],
[0.5, { l: 7, n: 12, ca: -102, y: -26 }],
[0.75, { y: 6 }]
],
44
),
curtsy_: c(
[[14, { ...FOLD_, y: -300, l: 16, n: 40, Su: -100, Sf: 14, w: -110, Nu: -150, Nf: 14, N: "open", f: "closed" }, "s"]],
1e6
),
// in the row: straight, the chisel upright before her, as one presents arms
row_: cycle(
{ ...S, l: -2, n: 2, Su: -62, Sf: 118, w: 91, Nu: -76, Nf: 92, N: "open", f: "closed" },
[
[0, { n: 2 }],
[0.5, { n: 4 }]
],
240
),
// the last of the seven: folded, up like a spear, turning, then the chisel first
leap_: c(
[
[0, { y: S.y }],
[7, { ...FOLD_, y: -330, l: 18, n: 26, Su: -130, Sf: 40, w: -150, Nu: -160, Nf: 30, N: "open", f: "closed" }, "s"],
[9, { y: -350 }],
[
12,
{
y: 10,
Lk: 1,
Lh: -88,
Ln: 4,
Rk: 1,
Rh: -94,
Rn: 4,
Lr: -60,
Rr: -60,
l: -4,
n: -14,
Su: 94,
Sf: 2,
w: 96,
Nu: 112,
Nf: 4,
sa: 90,
f: "shout"
},
"x"
],
...spins_(13, 24, 1.8),
[23, { Su: 138, Sf: 44, w: 176, Nu: 40, Nf: 20, l: -14, n: 2, sa: 20 }],
[30, { Su: 146, w: 184, l: -18 }],
[35, { Su: -38, Sf: 0, w: -46, Nu: 158, Nf: 4, l: 34, p: 12, n: 10, tw: 0.8, ca: -130, cs: 1, sa: 60 }, "x"],
[42, { Su: -44, w: -52 }],
[52, { ...S, y: 0, sa: 0, ca: -90, cs: 0, Lk: 0, Rk: 0, l: 0, p: 0, f: "calm" }]
],
60
),
// her ear against the wood
listen_: c(
[
[
8,
{
x: 90,
y: -120,
l: 30,
p: 8,
n: 34,
tw: 0.7,
Nu: 10,
Nf: 30,
N: "open",
Su: -150,
Sf: 40,
w: 160,
Lx: 170,
Rx: -60,
ca: -108,
cs: 1,
f: "closed"
},
"s"
]
],
1e6
)
};
},
scenes: varvaraScenes,
blows(S, C) {
const F = this,
B = (o, base = S) => blow(F, o, base),
D = o => B(o, C),
J = o => blow(F, { air: 1, ...o });
return {
// the flat of a wooden hand, the arm straight as a stick
L: B({
hit: "N",
st: 5,
ac: 3,
rc: 10,
dmg: 32,
hs: 15,
bs: 11,
keys: [
[2.6, { l: -8, tw: -0.5, Nu: -206, Nf: 26, N: "open" }],
[
5.8,
{
x: 190,
l: 12,
p: 6,
n: 2,
tw: 1,
Nu: 6,
Nf: 0,
y: -40,
Lx: S.Lx + 230,
Rx: S.Rx + 110,
Su: -132,
Sf: 40,
w: -20,
ca: -112,
cs: 1
},
"x"
],
[9, { Nu: 9 }],
[12, { ca: -96 }]
]
}),
// the chisel pushed straight, as into the wood
M: B({
st: 9,
ac: 3,
rc: 16,
dmg: 58,
hs: 20,
bs: 14,
push: 620,
keys: [
[5.4, { x: -24, l: -10, p: -4, n: 4, tw: -0.6, Su: -136, Sf: 126, w: 3, Nu: -60, Nf: 40, N: "open", y: -30, ca: -80, cs: 1 }],
[7.4, { x: -30 }],
[
9.8,
{
x: 330,
Lx: S.Lx + 420,
Rx: S.Rx + 230,
y: -150,
l: 24,
p: 10,
n: 8,
tw: 0.9,
Su: 0,
Sf: 1,
w: 1,
Nu: -174,
Nf: -10,
ca: -118,
cs: 1,
f: "shout"
},
"x"
],
[14, { w: -1, f: "calm" }],
[18, { ca: -98 }]
]
}),
// she winds herself up, turns once whole, and the blade comes round with her arms wide
H: B({
st: 18,
ac: 4,
rc: 26,
dmg: 86,
hs: 26,
bs: 18,
push: 860,
big: 1,
keys: [
[
8,
{ x: -20, y: -90, l: 6, p: 2, n: 0, tw: -1, Su: -176, Sf: 30, w: -196, Nu: -56, Nf: 40, N: "open", f: "closed", Lx: S.Lx - 20 }
],
[12.6, { x: -26, y: -110, l: 8, w: -204 }],
[13.4, { wind: "s", flip: 1, y: -60 }],
[14.8, { flip: -1, x: 60 }, "l"],
[16.6, { flip: 1, x: 190, Lx: S.Lx + 180, Rx: S.Rx + 90, Su: -60, w: -60, Nu: -150, Nf: 10, f: "shout" }, "l"],
[
18.8,
{
x: 330,
Lx: S.Lx + 380,
Rx: S.Rx + 230,
y: -30,
l: -6,
p: 2,
n: -4,
tw: 1,
Su: 4,
Sf: 0,
w: 3,
Nu: -184,
Nf: 0,
ca: -104,
cs: 1
},
"x"
],
[22, { wind: "", w: 10, Su: 8 }],
[28, { f: "calm", ca: -92 }]
],
ev: [[13, () => SND.lathe(0.8, 0.25)]]
}),
// the whole bell swung up from the waist, a foot at the end of it
K: B({
kick: 1,
hit: "L",
st: 8,
ac: 4,
rc: 15,
dmg: 52,
hs: 19,
bs: 13,
push: 760,
keys: [
[
4.8,
{ y: -30, l: 6, Lk: 1, Lh: -106, Ln: 40, Lr: -20, Rx: S.Rx + 30, ca: -112, cs: 1, Su: -130, Sf: 40, w: 40, Nu: -140, Nf: 40 }
],
[
8.8,
{
x: 230,
Rx: S.Rx + 260,
y: 4,
p: -14,
l: -20,
n: 14,
Lh: -34,
Ln: 1,
Lr: 50,
ca: -40,
cs: 1,
Su: -150,
Sf: 40,
w: 66,
Nu: -172,
Nf: 24,
N: "open",
f: "shout"
},
"x"
],
[13, { Lh: -36, ca: -44 }],
[18, { Lh: -76, Ln: 30, ca: -84, f: "calm" }]
]
}),
// sunk in her skirt: the hand along the ground
cL: D({
low: 1,
hit: "N",
st: 5,
ac: 3,
rc: 11,
dmg: 28,
hs: 14,
bs: 10,
keys: [
[2.6, { tw: -0.4, Nu: -190, Nf: 50, N: "open", l: 8 }],
[
5.8,
{ x: 150, y: -430, l: 40, p: 10, n: -12, tw: 1, Nu: -26, Nf: 0, Lx: C.Lx + 160, Rx: C.Rx + 90, Su: -150, Sf: 40, w: -30 },
"x"
],
[9, { Nu: -29 }]
]
}),
// the blade drawn flat round the hem
cM: D({
low: 1,
st: 10,
ac: 4,
rc: 18,
dmg: 54,
hs: 20,
bs: 13,
keys: [
[6, { l: 2, tw: -1, y: -400, Su: -166, Sf: 24, w: -98, Nu: -50, Nf: 50, N: "open" }],
[8.4, { w: -182, l: 0 }],
[
11,
{
x: 190,
y: -420,
l: 38,
p: 12,
n: -14,
tw: 1,
Su: -36,
Sf: 0,
w: -15,
Nu: -204,
Nf: 10,
Lx: C.Lx + 210,
Rx: C.Rx + 110,
ca: -112,
cs: 1,
f: "shout"
},
"x"
],
[17, { Su: -34, w: -12, f: "calm" }]
]
}),
// out of the crouch: she draws herself out like a spyglass, the blade at the very top
cH: D({
up: 1,
st: 11,
ac: 5,
rc: 27,
dmg: 86,
hs: 26,
bs: 16,
reach: 760,
launch: -2100,
big: 1,
keys: [
[6, { y: -470, l: 16, n: 22, Su: -100, Sf: 90, w: 20, Nu: -110, Nf: 90, f: "closed" }],
[9.6, { y: -484, n: 26 }],
[10, { o: "up", f: "shout", wind: "s" }],
[
12.6,
{
x: 170,
Lk: 0,
Rk: 0,
y: 20,
l: 4,
p: 4,
n: -12,
Su: 74,
Sf: 0,
w: 76,
Nu: 104,
Nf: 0,
N: "open",
sa: 92,
Lx: C.Lx + 150,
Rx: C.Rx + 170,
Lr: -46,
Rr: -50
},
"x"
],
[17, { y: 34, sa: 100, w: 80 }],
[22, { sa: 60, wind: "" }],
[28, { sa: 0, y: -20, f: "calm", Lr: 0, Rr: 0 }]
],
ev: [[10, () => SND.opens(0.7)]]
}),
// seated in her own rings: one foot out from under the hem
cK: D({
kick: 1,
hit: "L",
low: 1,
kd: 1,
st: 9,
ac: 5,
rc: 22,
dmg: 52,
hs: 20,
bs: 12,
reach: 820,
keys: [
[5, { y: -440, l: 18, n: 20, Lk: 1, Lh: -66, Ln: 140, Lr: 0, Su: -140, Sf: 60, w: 40, Nu: -150, Nf: 60 }],
[
10,
{
x: 260,
Rx: C.Rx + 240,
y: -470,
p: -10,
l: -26,
n: 26,
Lh: -12,
Ln: 0,
Lr: 40,
ca: -74,
cs: 1,
Su: 160,
Sf: 10,
w: 168,
Nu: -170,
Nf: 10,
N: "open",
f: "shout"
},
"x"
],
[16, { x: 270, Lh: -13 }],
[22, { Ln: 130, Lh: -60, f: "calm" }]
]
}),
// both arms up, still, too long; then the chisel falls
fH: B({
over: 1,
st: 22,
ac: 4,
rc: 25,
dmg: 98,
hs: 25,
bs: 16,
big: 1,
keys: [
[
9,
{
x: 0,
y: 4,
l: -12,
p: -6,
n: -10,
tw: 0.2,
Su: 96,
Sf: 14,
w: 138,
Nu: 82,
Nf: 14,
N: "open",
o: "up",
f: "closed",
ca: -80,
cs: 1
}
],
[19, { x: 16, y: 10, l: -18, n: -16, w: 152, Lr: -20, Rr: -20 }],
[20.4, { x: 90, Lx: S.Lx + 130, f: "shout" }],
[21.4, { o: "", Su: 60, w: 80 }],
[
23,
{
x: 320,
Lx: S.Lx + 400,
Rx: S.Rx + 180,
y: -170,
l: 36,
p: 14,
n: 26,
tw: 0.8,
Su: -4,
Sf: 0,
w: -12,
Nu: -196,
Nf: 10,
ca: -122,
cs: 1,
Lr: 0,
Rr: -30
}
],
[25, { x: 330, y: -240, l: 48, n: 34, Su: -36, w: -42 }],
[34, { w: -44, f: "calm" }]
],
ev: [[25, p => (quake(p, 780 * p.c.size, 13), SND.wood(1.6, 0.5), curls_(p.x + p.f * 820 * p.c.size, F0 - 30, 4, 900, 900))]]
}),
// ── in the air ──
jL: J({
hit: "N",
st: 5,
ac: 7,
rc: 9,
dmg: 30,
hs: 17,
bs: 11,
keys: [
[2.6, { Nu: 150, Nf: 40, tw: -0.5, N: "open" }],
[6, { Nu: -34, Nf: 0, l: 24, n: 6, tw: 1, Su: 170, w: 170 }, "x"],
[13, {}]
]
}),
jM: J({
st: 8,
ac: 6,
rc: 13,
dmg: 56,
hs: 20,
bs: 13,
keys: [
[5, { Su: 120, Sf: 60, w: 170, l: -10, tw: -0.5, Nu: 20, Nf: 30 }],
[8.8, { Su: -34, Sf: 0, w: -40, l: 24, n: 14, tw: 0.9, Nu: 160, ca: -116, cs: 1, f: "shout" }, "x"],
[16, { Su: -50, w: -58 }]
]
}),
// a top in the air: arms wide, one turn and a half
jH: J({
st: 12,
ac: 8,
rc: 15,
dmg: 84,
hs: 24,
bs: 16,
spike: 1,
big: 1,
keys: [
[7, { l: 4, tw: -1, Su: -176, Sf: 30, w: -190, Nu: -14, Nf: 60, N: "open", f: "closed" }],
...spins_(8, 21, 2.2),
[10.5, { Su: -60, w: -60, Nu: 200, sa: 40, f: "shout" }],
[13, { Su: -12, Sf: 0, w: -14, Nu: 166, Nf: 0, l: 10, n: 6, tw: 1, sa: 60 }],
[21, { Su: -16, w: -20 }],
[28, { sa: 0 }]
],
ov: 0.6
}),
// the bell first
jK: J({
kick: 1,
hit: "L",
st: 6,
ac: 11,
rc: 9,
dmg: 52,
hs: 19,
bs: 12,
keys: [
[3, { l: 12, Lh: -100, Ln: 40, Rh: -110, Rn: 40, ca: -112, cs: 1 }],
[
7,
{
rot: -16,
l: -20,
p: -12,
n: 8,
Lh: -34,
Ln: 0,
Lr: 46,
Rh: -42,
Rn: 12,
Rr: 10,
ca: -40,
cs: 1,
Su: 150,
Sf: 10,
w: 160,
Nu: 176,
Nf: 6,
f: "shout"
},
"x"
],
[17, {}]
]
}),
// ── she opens: closed an instant, then the halves are gone and the one who was inside stands up ──
open_: {
...B({
name: "",
st: 34,
ac: 0,
rc: 0,
dmg: 0,
noHit: 1,
rank: 5,
inv: [0, 34],
gone: [0, 7],
ov: 0.4,
keys: [
[0, { ...FOLD_, y: -440, l: 14, n: 30, Su: -86, Sf: 30, w: -80, Nu: -96, Nf: 30, f: "closed" }],
[7, { y: -450 }],
[7.4, { f: "shout", wind: "s", o: "up" }],
[12, { Lk: 0, Rk: 0, y: 14, l: -6, n: -14, Su: 58, Sf: 4, w: 62, Nu: 122, Nf: 4, N: "open", sa: 56 }, "x"],
[18, { l: -4, sa: 40 }],
[22, { wind: "", o: "", f: "calm" }],
[27, { sa: 0, Su: -20, w: 20, Nu: -160, y: -30 }]
],
ev: [
[
7,
p => {
const W = p.k.was,
f = p.f,
y = F0 + W.y - 760 * W.z;
half_(p, "shellTop", W.x, F0 + W.y, W.z, { vx: f * 1500, vy: -1250, w: f * 8, hit: { dmg: 34, kd: 1 } });
half_(p, "shellBottom", W.x, F0 + W.y, W.z, { vx: f * 1150, vy: -150, w: f * 1.2, lies: 428 * W.z - 6, hit: { dmg: 30 } });
SND.opens(1.5);
SND.toybox(3 * p.k.form, 2);
SND.boom(0.5);
P_("burst", W.x, y, 0.4, 300, 1150 * W.z, { rgb: LEAF_, al: 0.5, back: 1, e: 0.3 });
P_("flare", W.x, y, 0.3, 400, 700);
ring(W.x, y, 900 * W.z, LEAF_, 0.45);
wave_(W.x, y, 0.8, 0.5);
flecks_(W.x, y, 40, 2600);
curls_(W.x, y, 9, 1300, 1300);
shk = Math.max(shk, 14);
hs = Math.max(hs, 4);
p.gT = 0.35;
}
]
]
}),
name: ""
},
// ── her skills ──
// the painted bird: out, round, and home; it strikes on both ways
...three("sp1", s =>
B({
name: "Firebird",
bird: 1,
st: 15 - s,
ac: 3,
rc: 22,
dmg: 0,
noHit: 1,
trace: "N",
keys: [
[6, { l: -12, p: -4, n: -14, tw: -0.4, Nu: 128, Nf: 30, N: "open", Su: -40, Sf: 30, w: 30, y: -30, o: "up" }],
[11 - s, { l: -16, Nu: 138, y: -36 }],
[
15 - s,
{
x: 90,
l: 24,
p: 8,
n: 8,
tw: 1,
Nu: 2,
Nf: 0,
y: -60,
Lx: S.Lx + 170,
Su: -140,
Sf: 30,
w: -30,
o: "",
ca: -118,
cs: 1,
f: "shout"
},
"x"
],
[24, { Nu: 6, f: "calm" }]
],
ev: [
[
15 - s,
p => {
const v = [2350, 2900, 2900][s],
far = [1250, 1900, 1900][s],
z = p.c.size;
shoot(p, {
kind: "bird",
x: p.x + p.f * 420 * z,
h: 830 * z,
z,
v,
brake: (v * v) / (2 * far),
life: 4,
dmg: 66 + 8 * s,
hs: 22,
bs: 14,
hit: "S",
cine: s === 2 ? "firebird" : 0
});
SND.toybox(0, 1.6);
SND.swish(1);
}
]
]
})
),
// the spindle: a top that goes up, its rings apart
...three("sp2", s =>
B({
name: "Spindle",
up: 1,
hit: "S",
st: 7,
ac: 15,
rc: 28 + 3 * s,
dmg: 26 + 3 * s,
hs: 28,
bs: 16,
multi: 3,
gap: 5,
last: { dmg: 46 + 8 * s, launch: -2150, big: 1, stage: 1 },
reach: 620,
launch: -2150,
inv: [0, 8 + 2 * s],
leap: [6, 36, -430 - 80 * s],
cine: s === 2 ? "rings" : 0,
keys: [
[4, { ...FOLD_, y: -440, l: 8, n: 20, Su: -60, Sf: 110, w: 60, Nu: -120, Nf: 110, f: "closed" }],
[6, { Lh: -90, Rh: -90, Ln: 10, Rn: 10, Lr: -50, Rr: -50, f: "shout" }],
[8, { x: 120, y: 10, l: 0, n: -4, p: 0, Su: 10, Sf: 0, w: 8, Nu: -190, Nf: 0, N: "open", sa: 96 }, "x"],
...spins_(7, 32, 1.8),
[22, { x: 240, sa: 90 }],
[32, { sa: 20, Su: -20, w: 0, f: "calm" }],
[37, { y: -190, Lk: 0, Rk: 0, sa: 0, x: 250, Lx: S.Lx + 250, Rx: S.Rx + 250, l: 8 }]
],
ov: 0.3,
ev: [[6, () => SND.lathe(1.2, 0.5)]]
})
),
// the tumbler: the shell closes, rolls, and she is where it stops
...three("sp3", s =>
B({
name: "Tumbler",
hit: "S",
st: 11 - s,
ac: 21 + 2 * s,
rc: 23,
dmg: 76 + 9 * s,
hs: 26,
bs: 17,
big: 1,
kd: 1,
reach: 420,
roll: [10 - s, 32 + s, 1900 + 260 * s],
gone: [10 - s, 32 + s],
cine: s === 2 ? "skittles" : 0,
keys: [
[7, { ...FOLD_, y: -470, l: 24, n: 40, Su: -70, Sf: 110, w: 84, Nu: -80, Nf: 110, f: "closed" }],
[32 + s, { y: -470 }],
[36 + s, { Lk: 0, Rk: 0, y: 10, l: -8, n: -12, Su: 50, Sf: 6, w: 54, Nu: 130, Nf: 6, N: "open", o: "up", f: "shout" }, "x"],
[42 + s, { l: -6, f: "calm" }]
],
ev: [
[10 - s, () => SND.opens(0.8)],
[
32 + s,
p => {
const z = p.c.size;
SND.opens(1);
half_(p, "shellTop", p.x, F0 - 200 * z, 0.72 * z, { vx: p.f * 500, vy: -1300, w: p.f * 8, life: 0.9, behind: 1 });
half_(p, "shellBottom", p.x, F0, 0.72 * z, { vx: -p.f * 500, vy: -500, w: -p.f * 3, life: 0.9, behind: 1 });
}
]
]
})
),
// the empty shell: she slips out of it, backwards, or past him. Stronger, it is thrown over him
...three("sp4", s =>
s < 2
? B({
name: "Empty Shell",
st: 14,
ac: 0,
rc: 12,
dmg: 0,
noHit: 1,
inv: [2, 15],
through: s,
keys: [
[2.6, { y: -200, l: 6, n: 20, Su: -84, Sf: 20, w: -84, Nu: -96, Nf: 20, f: "closed" }],
[
12,
s
? {
x: 900,
y: -60,
Lx: S.Lx + 900,
Rx: S.Rx + 900,
l: 18,
p: 8,
n: 4,
Su: -150,
Sf: 20,
w: -160,
Nu: -170,
Nf: 10,
N: "open",
ca: -124,
cs: 1
}
: {
x: -560,
y: -40,
Lx: S.Lx - 560,
Rx: S.Rx - 560,
l: -12,
p: -6,
n: 10,
Su: -10,
Sf: 20,
w: 16,
Nu: 10,
Nf: 30,
N: "open",
ca: -56,
cs: 1
}
],
[17, { ca: -90, l: 0, f: "calm" }]
],
ev: [
[
3,
p => {
varvaraKit.leave(p);
p.gT = 0.3;
}
]
]
})
: B({
name: "Empty Shell",
hit: "N",
st: 15,
ac: 5,
rc: 26,
dmg: 84,
hs: 26,
bs: 18,
big: 1,
cine: "nested",
keys: [
[8, { y: -220, l: -4, n: 10, tw: -0.8, Su: 150, Sf: 40, w: 150, Nu: 160, Nf: 40, N: "open", f: "closed", ca: -76, cs: 1 }],
[13, { y: -240, x: -20 }],
[
16,
{
x: 420,
Lx: S.Lx + 520,
Rx: S.Rx + 300,
y: -110,
l: 26,
p: 10,
n: 6,
tw: 0.5,
Su: 14,
Sf: 0,
w: 60,
Nu: 2,
Nf: 0,
ca: -124,
cs: 1,
f: "shout"
},
"x"
],
[24, { l: 24, f: "calm" }]
]
})
),
super: B({
name: "",
rank: 5,
super: 1,
st: 9,
ac: 9,
rc: 40,
dmg: 50,
hs: 40,
bs: 24,
big: 1,
inv: [0, 14],
keys: [
[5, { x: -20, y: -180, l: 6, n: 10, tw: -1, Su: -176, Sf: 20, w: -186, Nu: -20, Nf: 50, N: "open", f: "closed" }],
[6, { wind: "s", flip: 1, f: "shout" }],
[7.6, { flip: -1 }, "l"],
[
9.6,
{
flip: 1,
x: 470,
Lx: S.Lx + 540,
Rx: S.Rx + 380,
y: 0,
l: 4,
p: 4,
n: -4,
tw: 1,
Su: 2,
Sf: 0,
w: 2,
Nu: -182,
Nf: 0,
sa: 60,
ca: -112,
cs: 1
},
"x"
],
[18, { x: 490, wind: "", sa: 20 }]
]
}),
// the bell: she falls as it does, wide end first
jS: J({
name: "The Bell",
rank: 4,
dive: 1,
hit: "L",
st: 10,
ac: 34,
rc: 10,
dmg: 84,
hs: 27,
bs: 16,
big: 1,
kd: 1,
reach: 420,
ev: DIVE,
keys: [
[
7,
{
l: 0,
n: -8,
Su: 40,
Sf: 90,
w: 110,
Nu: 140,
Nf: 90,
N: "open",
o: "up",
Lh: -70,
Ln: 70,
Rh: -80,
Rn: 70,
f: "closed",
sa: 0
}
],
[8, { wind: "s", f: "shout" }],
[
11,
{ rot: -24, l: -4, n: 12, Su: 118, Sf: 0, w: 120, Nu: 128, Nf: 0, Lh: -58, Ln: 0, Rh: -66, Rn: 0, Lr: 20, Rr: 20, sa: 74 },
"x"
],
[44, { rot: -26 }]
]
})
};
}
};

// ── Ink: strokes of a loaded brush, left in the air where he and his blade went ──
// For who is painted in ink (`brush` in his art, arts.js). A stroke is a ribbon: points left one after the other, each with the time it was
// laid. Its picture (inkTex) says how wet it is from left to right: all black on the right, a few bristles in the middle, nothing on the
// left. As a point grows old it slides to the left: the stroke dries bristle by bristle and is gone. No shader, one small picture.
const SUMI_ = "150,178,255",
PAPER_ = [0.957, 0.933, 0.871],
BLACK_ = [0.075, 0.075, 0.165],
INDIGO_ = [0.24, 0.31, 0.68],
BLOOD_ = [0.79, 0.07, 0.17];
let STK = [],
inkT_ = null;
const inkV = new Float32Array(4 * 2 * 400);
let inkB = null;
const inkTex = () => {
if (inkT_) return inkT_;
const w = 512,
h = 128,
c = mk(w, h),
g = c.getContext("2d"),
I = g.createImageData(w, h),
r = R(23),
N = [...Array(h + 8)].map(() => r()),
big = [...Array(18)].map(() => r()),
hair = [...Array(h)].map((_, y) => Math.pow(0.5 * N[y] + 0.5 * N[(y >> 1) + 4], 1.6)),
streak = [...Array(h)].map(() => [...Array(34)].map(() => r()));
for (let y = 0; y < h; y++) {
const e = Math.min(y, h - 1 - y) / h,
b = lerp(big[y >> 3], big[(y >> 3) + 1], (y & 7) / 8),
dry = 0.06 + 0.42 * b + 0.34 * N[y] * N[y + 3] + (e < 0.09 ? 0.75 * (1 - e / 0.09) * (0.35 + 0.65 * N[y + 2]) : 0);
for (let x = 0; x < w; x++) {
const u = x / w,
q = (x / w) * 32,
i = q | 0,
s = lerp(streak[y][i], streak[y][i + 1], q - i),
a = sm01(-0.02, 0.05, u - dry - (s - 0.5) * 0.3 * (1 - u)),
k = 4 * (y * w + x);
const h_ = hair[y],
f = 0.5 + 0.5 * lerp(streak[(y * 7 + 11) % h][i], streak[(y * 7 + 11) % h][i + 1], q - i);
I.data[k] = I.data[k + 1] = I.data[k + 2] = 255 * h_ * f;
I.data[k + 3] = 255 * a * (N[y + 5] > 0.93 ? 0.35 : 1);
}
}
g.putImageData(I, 0, 0);
return (inkT_ = tex(c));
};
// what a stroke is laid down in, one over the other: colour, from where to where across it, how much wetter, how strong
const COATS = {
blade: [
[PAPER_, 0.2, 1.1, 0.05, 0.95],
[INDIGO_, -0.06, 0.66, -0.16, 0.7],
[BLACK_, 0.26, 1.04, 0, 0.98],
[PAPER_, 0.86, 1.03, -0.3, 0.9]
],
cloth: [
[PAPER_, -0.13, 1.13, -0.04, 0.6],
[BLACK_, 0, 1, 0.04, 0.97],
[INDIGO_, 0.5, 1, -0.2, 0.8]
],
cut: [
[PAPER_, -0.3, 1.3, 0.1, 0.95],
[BLACK_, 0, 1, 0.02, 0.98],
[INDIGO_, 0.62, 1.02, -0.1, 0.8]
]
};
const stroke_ = (kind, o = {}) => {
const s = { kind, P: [], life: 0.5, back: false, ...o };
STK.push(s);
if (STK.length > 64) STK.shift();
return s;
};
const drawStrokes = (view, back) => {
if (!STK.length) return;
const red = inkT > 0.5;
let on = false;
for (let i = STK.length; i--;) {
const s = STK[i],
P = s.P,
n = P.length;
if (!n || clk - P[n - 1].t > s.life) {
if (n || clk - (s.t0 || 0) > 0.2) STK.splice(i, 1);
continue;
}
}
for (const s of STK) {
if (s.back !== back) continue;
const P = s.P;
let i0 = 0;
while (i0 < P.length && clk - P[i0].t > s.life) i0++;
i0 = Math.max(0, i0 - 1);
const n = Math.min(P.length - i0, 400);
if (n < 2) continue;
if (!on) {
on = true;
if (!inkB) inkB = gl.createBuffer();
gl.useProgram(P2);
gl.enableVertexAttribArray(1);
const m = mul(CLIP, view);
gl.uniform3f(U2.m0, m[0], m[1], m[2]);
gl.uniform3f(U2.m1, m[3], m[4], m[5]);
gl.uniform1f(U2.N, 0);
gl.uniform1i(U2.T, 0);
gl.activeTexture(gl.TEXTURE0);
gl.bindTexture(gl.TEXTURE_2D, inkTex());
gl.bindBuffer(gl.ARRAY_BUFFER, inkB);
}
for (const [rgb, k0, k1, wet, al] of COATS[s.kind]) {
if ((red && rgb === PAPER_) || (rgb === INDIGO_ && mgA > 0.5)) continue;
const c = red ? (s.kind === "cloth" ? BLACK_ : BLOOD_) : rgb === BLACK_ && mgA > 0.5 ? MG_INK : rgb;
for (let j = 0; j < n; j++) {
const q = P[i0 + j],
age = (clk - q.t) / s.life,
u = cl(1 - age + wet, 0.004, 0.996);
let ax, ay, bx, by;
if (q.b) {
// thin where the brush came down and where it leaves
const e = Math.pow(Math.min(1, (j + 0.6) / 6, (n - 1 - j + 0.9) / 4), 0.7);
[bx, by] = q.b;
ax = bx + (q.a[0] - bx) * e;
ay = by + (q.a[1] - by) * e;
} else {
const p0 = P[Math.max(0, i0 + j - 1)],
p1 = P[Math.min(P.length - 1, i0 + j + 1)],
dx = p1.a[0] - p0.a[0],
dy = p1.a[1] - p0.a[1],
L = Math.hypot(dx, dy) || 1,
e = q.w * Math.min(1, 0.25 + j * 0.4, 0.3 + (n - 1 - j) * 0.5);
ax = q.a[0] + (dy / L) * e;
ay = q.a[1] - (dx / L) * e;
bx = q.a[0] - (dy / L) * e;
by = q.a[1] + (dx / L) * e;
}
// it sags a little as it dries
const sag = age * age * 34;
for (let z = 0; z < 2; z++) {
const k = z ? k1 : k0,
v = (j * 2 + z) * 4;
inkV[v] = ax + (bx - ax) * k;
inkV[v + 1] = ay + (by - ay) * k + sag;
inkV[v + 2] = u;
inkV[v + 3] = 0.02 + 0.96 * z;
}
}
gl.uniform4f(U2.tint, c[0], c[1], c[2], rgb === BLACK_ && !red ? 0.8 : 0.93);
gl.uniform1f(U2.al, al);
gl.bufferData(gl.ARRAY_BUFFER, inkV.subarray(0, n * 8), gl.DYNAMIC_DRAW);
gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 16, 0);
gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 16, 8);
gl.drawArrays(gl.TRIANGLE_STRIP, 0, n * 2);
}
}
if (on) {
gl.disableVertexAttribArray(1);
quads_();
}
};
// a drop thrown: ink, now and then paper or vermilion
const drop_ = (x, y, vx, vy, z, o = {}) =>
P_("splash", x, y, rnd(0.35, 0.8), z, 3, {
add: 0,
vx,
vy,
g: 3400,
run: 0.03,
asp: 0.7,
rgb: Math.random() < 0.12 ? "214,52,38" : Math.random() < 0.3 ? "70,88,176" : "22,22,44",
floor: 6,
...o
});
// a blot on the ground, its paper round it
const blot_ = (x, z, l = 1.5) => {
const ro = rnd(0, 6),
L = { add: 0, flat: 0.2, back: 1, ro, e: 0.12, fade: 3 };
P_("ink", x, F0 + 8, l, z * 0.7, z * 1.12, { ...L, rgb: "214,206,196", al: 0.5 });
P_("ink", x, F0 + 8, l, z * 0.6, z, { ...L, rgb: "20,20,42" });
};
// one stroke across a point, there at once: a cut
const inkCut = (x, y, an, L, k = 1, life = 0.55) => {
const s = stroke_("cut", { life: scene_ ? life * 0.5 : life }),
n = 16,
c = Math.cos(an),
d = Math.sin(an),
bow = rnd(-0.09, 0.09) * L;
for (let i = 0; i <= n; i++) {
const u = i / n,
v = (u - 0.5) * L,
h = bow * (1 - 4 * (u - 0.5) * (u - 0.5));
s.P.push({
a: [x + c * v - d * h, y + d * v + c * h],
w: k * rnd(24, 31) * (0.3 + 1.15 * Math.sin(Math.pow(u, 0.62) * Math.PI)),
t: clk - (1 - u) * 0.12
});
}
for (let i = 0; i < 7 * k; i++) {
const v = rnd(-0.45, 0.5) * L,
q = rnd(300, 1500);
drop_(x + c * v, y + d * v, c * q - d * rnd(-500, 500), d * q + c * rnd(-500, 500) - 250, rnd(8, 24) * k);
}
};
// what follows him: his blade first, then his hem, his sleeves and his hair, thicker as they go faster
const HEM = [
["backR", 96],
["backL", 84],
["gore5", 62],
["bagS", 66],
["bagN", 60],
["pony", 34]
];
const inkFollow = (p, o, d) => {
let S = p.stk;
if (!p.c.brush) {
p.stk = null;
return;
}
if (!S) S = p.stk = { T: 0, B: null, H: {}, drip: 0 };
let cut = false;
for (const q of p.trail) {
if (!q) {
cut = true;
continue;
}
if (q.t <= S.T) {
cut = false;
continue;
}
if (cut || !q.j || q.sp < 2200) S.B = null;
cut = false;
if (q.sp >= 2200) {
if (!S.B) S.B = stroke_("blade", { life: p.st === "scene" ? 0.26 : p.mv && p.mv.rank > 2 ? 0.52 : 0.4 });
S.B.P.push({ a: q.a, b: q.p, t: q.t });
if (Math.random() < 0.3) drop_(q.p[0], q.p[1], (q.p[0] - q.a[0]) * rnd(1, 5), (q.p[1] - q.a[1]) * rnd(1, 5) - 200, rnd(7, 20));
}
S.T = q.t;
}
if (d <= 0 || !p.on) return;
for (const [n, w] of HEM) {
const c = o.look.chains.find(c => c.n === n),
s = c && o.ch[n];
if (!s || !s.on) continue;
const j = c.m - 1,
at = at2(p, p.b, [s.x[j] + c.len[j] * Math.cos(s.a[j]), s.y[j] + c.len[j] * Math.sin(s.a[j])]),
h = S.H[n] || (S.H[n] = {}),
v = h.at ? Math.hypot(at[0] - h.at[0], at[1] - h.at[1]) / d : 0;
if (v > 9000 || v < 260) {
h.s = null;
h.at = at;
continue;
}
if (!h.s) h.s = stroke_("cloth", { back: true, life: 0.62, t0: clk });
const P = h.s.P,
l = P[P.length - 1];
if (!l || Math.hypot(at[0] - l.a[0], at[1] - l.a[1]) > 12)
P.push({ a: at, w: w * (0.42 + 0.58 * cl((v - 260) / 1700)) * rnd(0.88, 1.1), t: clk });
if (v > 600 && Math.random() < d * 8) drop_(at[0], at[1], rnd(-300, 300) - p.vx * 0.2, -rnd(100, 700), rnd(7, 17), { back: 1 });
h.at = at;
}
// a drop falls from the point of his sword while he waits
if ((S.drip -= d) < 0 && p.b.q.vis > 0.5) {
S.drip = rnd(0.7, 1.5);
const t = at2(p, p.b, tipOf_(p));
drop_(t[0], t[1], 0, 60, 13, { rgb: "22,22,44", l: 0.9 });
}
};
const tipOf_ = p => ap(p.b.blade, ...tipOf(p.b, p.c.weapon));
// ── a crescent painted once, three times over: the wave he lets go trembles as a drawing does ──
let moons_ = null;
const inkMoon = () =>
moons_ ||
(moons_ = [1, 2, 3].map(n => {
const c = mk(560, 1040),
g = c.getContext("2d"),
r = R(n * 17);
g.translate(-20, 520);
g.lineCap = "butt";
const arc = (q, a, b, w, cc) => {
g.strokeStyle = cc;
g.lineWidth = w;
g.beginPath();
g.ellipse(-40, 0, q, q * 1.02, 0, a, b);
g.stroke();
};
for (let i = 0; i < 30; i++) {
const k = i / 29,
q = 300 + k * 196,
e = 0.28 + 0.78 * Math.pow(k, 0.8);
arc(q, -e * (1 + r() * 0.08) - 0.02, e * (1 + r() * 0.08), 9, "rgba(244,238,222,.95)");
}
for (let i = 0; i < 64; i++) {
const k = i / 63,
q = 316 + k * 160,
e = 0.2 + 0.8 * Math.pow(k, 0.75),
h = r(),
cc = h < 0.2 ? "rgba(70,88,176,.95)" : h > 0.93 ? "rgba(244,238,222,.9)" : "rgba(20,20,42,.97)";
let a = -e * (0.8 + r() * 0.28);
const z = e * (0.8 + r() * 0.28);
while (a < z) {
const l = k > 0.42 ? 9 : 0.5 + r() * 1.3;
arc(q, a, Math.min(z, a + l), 2.6 + r() * 3.6, cc);
a += l + 0.02 + r() * 0.08;
}
}
g.fillStyle = "rgba(20,20,42,.95)";
for (let i = 0; i < 34; i++) {
const a = (r() - 0.5) * 2.1,
q = 490 + r() * r() * 70,
z = 2 + r() * r() * 9;
g.beginPath();
g.ellipse(-40 + Math.cos(a) * q, Math.sin(a) * q, z * 1.6, z, a, 0, TAU);
g.fill();
}
return c;
}));
const inkShot = (g, s, t, k) => {
if (s.kind !== "wave") return false;
const m = inkMoon()[Math.floor(t * 14) % 3],
z = s.hi ? 0.56 : 1,
y0 = F0 - (s.hi ? 1240 : 740);
g.save();
g.translate(s.x, y0);
g.scale(s.f * 1.25 * (s.hi ? 0.7 : 1), z * (0.4 + 0.72 * k) * (1 + 0.03 * Math.sin(t * 31)));
g.drawImage(m, -330, -520);
g.restore();
s.ink =
s.ink ||
[
[-300, 46],
[-40, 58],
[250, 50]
].map(([y, w]) => ({ y: y * z, w: w * (s.hi ? 0.7 : 1), s: stroke_("cloth", { back: true, life: 0.36, t0: clk }) }));
for (const h of s.ink) {
const l = h.s.P[h.s.P.length - 1];
if (!l || Math.abs(s.x - l.a[0] - s.f * -150) > 30)
h.s.P.push({ a: [s.x - s.f * 150, y0 + h.y + rnd(-9, 9)], w: h.w * rnd(0.7, 1.1), t: clk });
}
if (Math.random() < 0.5) drop_(s.x - s.f * 120, y0 + rnd(-330, 330) * z, -s.f * rnd(100, 700), -rnd(0, 500), rnd(8, 22));
return true;
};
// ── his staged moves happen on paper: washes, a ring in one stroke, brushed streaks ──
const inkBacks = {};
const inkBack = k =>
inkBacks[k] ||
(inkBacks[k] = (() => {
const c = mk(k === "speed" ? 1024 : 1024, k === "speed" ? 512 : 1024),
g = c.getContext("2d"),
r = R(k.length * 13 + 5),
ink = a => `rgba(24,24,52,${a})`,
ind = a => `rgba(74,92,170,${a})`;
if (k === "speed") {
for (let i = 0; i < 230; i++) {
const y = r() * 512,
w = 0.8 + Math.pow(r(), 4) * 20,
l = 150 + r() * 640,
x = r() * 1024,
q = r();
for (const dx of [-1024, 0]) {
g.fillStyle = q < 0.35 ? ind(0.3 + q) : ink(0.3 + q * 0.6);
g.beginPath();
g.moveTo(x + dx, y);
g.quadraticCurveTo(x + dx + l * 0.3, y - w, x + dx + l, y);
g.quadraticCurveTo(x + dx + l * 0.3, y + w, x + dx, y);
g.fill();
}
}
return tex(c);
}
g.translate(512, 512);
if (k === "burst") {
for (let i = 0; i < 260; i++) {
const a = r() * TAU,
q = r(),
s = 230 + q * 190,
w = 0.004 + Math.pow(r(), 3) * 0.045;
g.fillStyle = q < 0.3 ? ind(0.45) : ink(0.35 + q * 0.6);
g.beginPath();
g.moveTo(Math.cos(a) * s, Math.sin(a) * s);
g.lineTo(Math.cos(a - w) * 760, Math.sin(a - w) * 760);
g.lineTo(Math.cos(a + w) * 760, Math.sin(a + w) * 760);
g.fill();
}
for (let i = 0; i < 70; i++) {
const a = r() * TAU,
q = 230 + r() * 230,
z = 2 + r() * r() * 13;
g.fillStyle = ink(0.9);
g.beginPath();
g.ellipse(Math.cos(a) * q, Math.sin(a) * q, z * 2, z, a, 0, TAU);
g.fill();
}
return tex(c);
}
// the ring: begun heavy, ended dry; a pale wash inside it
const h = g.createRadialGradient(0, 0, 120, 0, 0, 400);
h.addColorStop(0, ind(0));
h.addColorStop(0.75, ind(0.1));
h.addColorStop(1, ind(0));
g.fillStyle = h;
g.fillRect(-512, -512, 1024, 1024);
for (let i = 0; i < 78; i++) {
const e = i / 77,
q = 330 + e * 92 + r() * 3,
dry = 0.55 + 0.42 * Math.pow(r(), 0.6),
z = TAU * 0.93 * dry;
g.strokeStyle = r() < 0.2 ? ind(0.7) : ink(0.85);
g.lineWidth = 1.2 + r() * 2.6;
let a = -2.2 + r() * 0.05;
const end = a + z;
while (a < end) {
const u = (a + 2.2) / (TAU * 0.93),
l = u < 0.45 ? 9 : 0.1 + r() * 0.7 * (1.3 - u);
g.beginPath();
g.ellipse(0, 0, q + u * 14, q - u * 8, 0, a, Math.min(end, a + l));
g.stroke();
a += l + r() * 0.16 * u;
}
}
g.fillStyle = ink(0.9);
for (let i = 0; i < 40; i++) {
const a = r() * TAU,
q = 430 + r() * r() * 70,
z = 1.5 + r() * r() * 9;
g.beginPath();
g.arc(Math.cos(a) * q, Math.sin(a) * q, z, 0, TAU);
g.fill();
}
return tex(c);
})());
const inkStage = (W, H, gy, t, s, k, F, al, par) => {
draw(X.paper, [W / 1024, 0, 0, 0, H / 640, 0], 1024, 640, 0, { al, far: 0.001 });
if (k === "speed") {
const w = Math.max(W, H * 1.6),
x = (-F * s * w * 3.1) % w;
for (const i of [-1, 0, 1]) draw(inkBack("speed"), [w / 1024, 0, x + i * w, 0, H / 512, 0], 1024, 512, 0, { al: al * 0.8, far: 0.001 });
} else if (k === "burst") {
const z = (Math.hypot(W, H) * 1.12) / 1024,
a = Math.floor(t * 14) * 1.7;
draw(inkBack("burst"), mul(mul(tr(W / 2, H / 2), ro(a)), mul(sc(z * (1 + 0.05 * Math.sin(a * 3))), tr(-512, -512))), 1024, 1024, 0, {
al: al * 0.85,
far: 0.001
});
} else {
const r = Math.min(H * (k === "moon" ? 0.56 : 0.46), W * 0.6);
draw(inkBack("ring"), mul(mul(tr(W / 2 + par * 0.05, H * 0.45), ro(s * 0.05)), mul(sc(r / 440), tr(-512, -512))), 1024, 1024, 0, {
al: al * (k === "moon" ? 0.95 : 0.6),
far: 0.001
});
}
// the ground: one wide wash
draw(X.dark, [W / 4, 0, 0, 0, H / 4, gy + (5 * H) / 810], 4, 4, 0, { al: al * 0.93, far: 0.001 });
};

// ── A beam out of someone's mouth ──
// A ribbon from the mouth to the edge of the arena, drawn on the graphics card in layers added to one another: a wide halo, two
// layers of streaks running at two speeds, a white heart, two strands turning around it. `p.beam` is what is seen: a its angle
// (up is positive), k how open it is (0 to 1), w how wide; who opened it says so (`hold`), it closes by itself.
const mouthOf = p => {
const n = p.body.look.R.joints.neck,
m = p.c.mouth || [-80, 40];
return at2(p, p.b, ap(p.b.HEAD, n[0] + m[0], n[1] + m[1]));
};
let beamT_ = null,
beamB = null;
const beamV = new Float32Array(4 * 2 * 48);
// two pictures in one: the upper half streaks that repeat along the beam, the lower half a plain soft band
const beamTex = () => {
if (beamT_) return beamT_;
const w = 512,
h = 128,
c = mk(w, h),
g = c.getContext("2d"),
I = g.createImageData(w, h),
r = R(41),
row = n => {
const L = [...Array(n)].map(() => r());
return x => {
const q = x * n,
i = q | 0,
f = q - i,
s = f * f * (3 - 2 * f);
return lerp(L[i % n], L[(i + 1) % n], s);
};
},
A = [...Array(66)].map(() => [row(5), row(17)]);
for (let y = 0; y < h; y++)
for (let x = 0; x < w; x++) {
const u = x / w,
top = y < 64,
v = ((top ? y : y - 64) + 0.5) / 64,
e = 1 - Math.abs(v * 2 - 1);
let a;
if (top) {
const n = 0.6 * A[y][0](u) + 0.4 * A[y + 1][1](u);
a = cl(Math.pow(e, 0.7) * 1.5) * cl((n - 0.36) * 3.1);
} else a = Math.pow(e, 2.1);
const k = 4 * (y * w + x);
I.data[k] = I.data[k + 1] = I.data[k + 2] = I.data[k + 3] = 255 * a;
}
g.putImageData(I, 0, 0);
beamT_ = tex(c);
gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
return beamT_;
};
// one layer: how wide, how fast it runs, from where to where in the picture, its colour; off: how far from the axis, along it
const beamLayer = (B, L, W, run, v0, v1, rgb, al, off) => {
const n = 40,
c = Math.cos(B.a) * B.f,
s = -Math.sin(B.a);
for (let i = 0; i < n; i++) {
const u = i / (n - 1),
d = L * u * u,
w = W * Math.min(1, 0.2 + d / 520) * (1 + 0.07 * Math.sin(d * 0.012 - clk * 46) + 0.05 * Math.sin(d * 0.031 - clk * 71)),
o = off ? off(d) : 0,
x = B.x + c * d,
y = B.y + s * d,
k = i * 8,
U = d / 1500 - clk * run;
beamV[k] = x - s * (o - w);
beamV[k + 1] = y + c * (o - w);
beamV[k + 2] = U;
beamV[k + 3] = v0;
beamV[k + 4] = x - s * (o + w);
beamV[k + 5] = y + c * (o + w);
beamV[k + 6] = U;
beamV[k + 7] = v1;
}
gl.uniform4f(U2.tint, rgb[0], rgb[1], rgb[2], 1);
gl.uniform1f(U2.al, al);
gl.bufferData(gl.ARRAY_BUFFER, beamV.subarray(0, n * 8), gl.DYNAMIC_DRAW);
gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 16, 0);
gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 16, 8);
gl.drawArrays(gl.TRIANGLE_STRIP, 0, n * 2);
};
const drawBeam = (view, p, dt) => {
const B = p.beam;
if (!B) return;
// (while a blow stops the picture nobody holds it open: it must not close for that)
if (!B.hold && hs <= 0) B.k -= dt * 7;
B.hold = false;
if (B.k <= 0) {
p.beam = null;
return;
}
[B.x, B.y] = mouthOf(p);
B.f = p.f;
const k = B.k,
w = 112 * B.w * p.c.size * (k < 0.5 ? k * 1.3 : 0.65 + (k - 0.5) * 0.7),
L = ARENA * 2.4,
G = rgbOf(p.c.glow),
K = rgbOf(p.c.core),
ink = inkT > 0.5,
m = mul(CLIP, view);
if (!beamB) beamB = gl.createBuffer();
gl.useProgram(P2);
gl.enableVertexAttribArray(1);
gl.uniform3f(U2.m0, m[0], m[1], m[2]);
gl.uniform3f(U2.m1, m[3], m[4], m[5]);
gl.uniform1f(U2.N, 0);
gl.uniform1i(U2.T, 0);
gl.activeTexture(gl.TEXTURE0);
gl.bindTexture(gl.TEXTURE_2D, beamTex());
gl.bindBuffer(gl.ARRAY_BUFFER, beamB);
if (ink) beamLayer(B, L, w * 1.4, 3, 0.01, 0.49, [0.79, 0.07, 0.17], 1);
else {
gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
beamLayer(B, L, w * 1.75, 0, 0.51, 0.99, [G[0] * 0.62, G[1] * 0.3, G[2] * 0.34], 0.85);
gl.blendFunc(gl.ONE, gl.ONE);
beamLayer(B, L, w * 4.6, 0, 0.51, 0.99, G, 0.34 * k);
beamLayer(B, L, w * 1.7, 3.1, 0.01, 0.49, G, 0.95);
beamLayer(B, L, w * 1.25, 5.3, 0.49, 0.01, K, 0.8);
for (const q of [0, Math.PI])
beamLayer(B, L, w * 0.3, 2, 0.51, 0.99, K, 0.75, d => Math.sin(d * 0.0052 - clk * 34 + q) * w * 1.22 * Math.min(1, d / 500));
beamLayer(B, L, w * 0.78, 0, 0.51, 0.99, [1, 1, 1], 1);
beamLayer(B, L, w * 0.5, 0, 0.51, 0.99, [1, 1, 1], 0.9);
gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
}
gl.disableVertexAttribArray(1);
quads_();
// at the mouth, and what it tears off on its way
const c = Math.cos(B.a) * B.f,
s = -Math.sin(B.a);
if (!ink) {
P_("flare", B.x + c * 60, B.y + s * 60, 0.05, 250 * B.w * k, 290 * B.w * k, { rgb: p.c.core, al: 0.6 });
P_("glow", B.x + c * 90, B.y + s * 90, 0.06, 300 * B.w * k, 340 * B.w * k, { rgb: p.c.glow, al: 0.5 });
if (Math.random() < dt * 40)
P_("burst", B.x + c * 120, B.y + s * 120, 0.09, 110 * B.w, 230 * B.w, { ro: rnd(0, 6), rgb: p.c.core, al: 0.8 });
}
for (let i = 0; i < 3; i++)
if (Math.random() < dt * 60 * k) {
const d = rnd(200, 3200),
o = rnd(-1, 1) * w * 1.4;
P_("streak", B.x + c * d - s * o, B.y + s * d + c * o, rnd(0.14, 0.34), rnd(16, 42), 4, {
vx: c * rnd(1800, 5200) - s * o * 3,
vy: s * 3000 + c * o * 3,
run: 0.05,
rgb: i ? p.c.glow : p.c.core
});
}
// where it meets the ground it digs
if (s > 0.02) {
const d = (F0 - B.y) / s;
if (d < 3600 && Math.random() < dt * 50)
P_("flame", B.x + c * d + rnd(-120, 120), F0, rnd(0.3, 0.7), rnd(120, 260), 30, { vy: -rnd(900, 2800), rgb: p.c.glow, al: 0.9 });
}
};
// the air and the light drawn into the mouth before it
const inhale_ = (p, n, k = 1) => {
const M = mouthOf(p);
for (let i = 0; i < n; i++) {
const a = (p.f > 0 ? 0 : Math.PI) + rnd(-1.5, 1.5),
d = rnd(320, 950) * k,
x = M[0] + Math.cos(a) * d,
y = M[1] + Math.sin(a) * d * 0.8;
P_("streak", x, y, rnd(0.16, 0.34), rnd(22, 60), 4, { x0: x, y0: y, to: M, ro: a, asp: 3, rgb: i % 3 ? p.c.glow : p.c.core, in: 0.08 });
}
return M;
};
const openBeam = (p, k, w) => {
const B = p.beam || (p.beam = { k: 0, w, a: 0, f: p.f });
B.k = Math.max(B.k, k);
B.w = w;
B.a = p.aim || 0;
B.hold = true;
return B;
};
// how high the beam is where the other one stands; does it meet him
const beamHits = (p, o, m) => {
const h = heights(o),
M = mouthOf(p),
d = (o.x - M[0]) * p.f;
if (!h || d < -200) return false;
const y = F0 - M[1] + Math.tan(p.aim || 0) * Math.max(0, d),
r = m.hi ? 110 : 165;
return h[0] < y + r && h[1] > y - r;
};
// the blow itself: he takes aim until the last images, then the beam only follows whom it holds
const stepBeam = (p, o, s, d, m) => {
const M = mouthOf(p),
ty = m.hi && o.y === 0 ? 1190 : -o.y + (o.st === "crouch" ? 430 : 680);
// he aims at a point, not along a line: his mouth comes down as he leans forward
if (s < m.st - 4 || !p.aimAt) p.aimAt = [o.x, ty];
else if (p.touched && s < m.st + m.ac) {
p.aimAt[0] = o.x;
p.aimAt[1] += cl(ty - p.aimAt[1], -d * 2600, d * 2600);
}
p.aim = cl(Math.atan2(p.aimAt[1] - (F0 - M[1]), Math.max(260, (p.aimAt[0] - M[0]) * p.f)), -0.5, 0.95);
if (s < m.st - 1) {
if (Math.random() < d * 52) inhale_(p, 3);
if (s > 5) P_("glow", M[0], M[1], 0.05, 70 + s * 7, 90 + s * 8, { rgb: p.c.glow, al: 0.7 });
return;
}
if (s < m.st + m.ac) {
openBeam(p, Math.min(1, (s - m.st + 1.5) / 4), m.beam);
shk = Math.max(shk, 5 + 3 * m.beam);
for (const q of shots)
if (q.own !== p && q.t < 9 && (q.x - M[0]) * p.f > 0) {
q.t = 99;
clash(q.x, F0 - 760, 1);
}
}
};

// ── Printed manga: speed, weight and impact, the way an inked page shows them ──
// For who is a printed drawing (`manga` in his art, arts.js). On a page nothing shines. There is ink, bare paper, screentone (dots: the
// bigger they are, the darker the grey) and one red. So nothing here is a light added to the picture: every mark is laid on it, with a
// sharp edge, and goes away as print does: a line runs out, dots shrink.
// - marks (MG): pen strokes, drawings (kana, dust, cracks...), patches of tone, left in the room by a blow, behind the fighters or before them;
// - the page (mgPage): what is behind a staged move, black or white, with its focus or speed lines, and the splash page of a great blow;
// - the fighters on it (mgBody): printed too, with a line of bare paper round them, so that no line of the page ever touches them;
// - panels (mgPanels): still drawings of the moment, each with its own framing, cut by slanted gutters.
// All the marks go in one draw call: one shader draws a stroke from its two ends, a drawing from the sheet, or dots, at any size.

// the light of his art: whatever the game draws in this colour is drawn here instead (mgLight)
const MG_GLOW = "255,255,254";
const MG_INK = [0.047, 0.043, 0.063],
MG_BARE = [0.973, 0.957, 0.918],
MG_RED = [0.85, 0.15, 0.1];
// ── the shader ──
// s: [0, half its width in points, how it tapers at each end, the edge that sets it off] a stroke; [1, how sharp, how much is left of it]
// a drawing of the sheet: red says ink, green says edge, blue says how grey; [2, shape, gain, more] tone; [3, radius, shade] a disc
const MG_ = (() => {
let G = null;
const F = `precision highp float;varying vec2 v;varying vec4 q,s;uniform sampler2D T;uniform float Z;
const vec3 INK=vec3(${MG_INK}),BARE=vec3(${MG_BARE});
float dots(float g){vec2 p=mat2(.7071,-.7071,.7071,.7071)*gl_FragCoord.xy/Z*6.2832;float e=.75/Z;return clamp((.25*(cos(p.x)+cos(p.y))-.5+g*(1.+2.*e)-e)*Z*.7+.5,0.,1.);}
void main(){vec3 o=q.rgb,E=o.r+o.g>1.2?INK:BARE;float a=q.a;
if(s.x<.5){float n=min(1.,v.x/max(fract(s.z),.0001)),m=min(1.,(1.-v.x)/max(floor(s.z)*.01,.0001)),h=(s.y-1.)*n*(2.-n)*pow(m,.8),d=h-abs(v.y)*s.y;a*=clamp(d+.5,0.,1.)*min(1.,2.*h);if(s.w>0.)o=mix(E,o,clamp(d-s.w*min(1.,n*3.)+.5,0.,1.));}
else if(s.x<1.5){vec3 t=texture2D(T,v).rgb;float i=clamp((t.r-.5)*s.y+.5,0.,1.);if(t.b>.02)o=mix(o,E,dots(t.b));o=mix(E,o,i);a*=clamp((t.g-.5)*s.y+.5,0.,1.)*dots(s.z);}
else if(s.x<2.5){float f=s.y<.5?1.-length(v):s.y<1.5?.5-.5*v.x:s.y<2.5?length(v)-.5:(.5-.5*v.x)*smoothstep(1.,.35,abs(v.y)/(.62+.38*v.x));a=dots(clamp(f*s.z+s.w,0.,1.)*a);}
else{float d=(1.-length(v))*s.y;a*=clamp(d,0.,1.);o=mix(o,E,dots(clamp(s.z*(length(v-vec2(.34,-.3))-.72),0.,1.)));}
gl_FragColor=vec4(o,1.)*a;}`;
const V = "attribute vec2 a,c;attribute vec4 e,s_;varying vec2 v;varying vec4 q,s;void main(){v=c;q=e;s=s_;gl_Position=vec4(a,0.,1.);}";
// a fighter printed: his darks in ink, his lights in bare paper, tone between them, his reds kept. L: 1, only his lines are left (what he was
// a moment ago); 2, ink and paper change places
const B = `precision highp float;varying vec2 v;uniform sampler2D T;uniform vec4 tint;uniform float al,Z,L;const vec3 INK=vec3(${MG_INK}),BARE=vec3(${MG_BARE}),RED=vec3(${MG_RED});
void main(){vec4 c=texture2D(T,v);vec3 q=c.rgb/max(c.a,.02);float l=dot(q,vec3(.3,.59,.11)),r=smoothstep(.22,.34,q.r-max(q.g,q.b));
vec2 p=mat2(.7071,-.7071,.7071,.7071)*gl_FragCoord.xy/Z*6.2832;float g=l>.72?0.:l>.56?.13:l>.42?.3:.5,e=.75/Z,k=clamp((.25*(cos(p.x)+cos(p.y))-.5+g*(1.+2.*e)-e)*Z*.7+.5,0.,1.);
k=max(k*step(.01,g),1.-smoothstep(.2,.36,l));vec3 i=L>1.5?BARE:INK,b=L>1.5?INK:BARE,o=mix(mix(b,RED,r),i,k*(1.-r*.75));float a=c.a;if(L>.5&&L<1.5)a*=max(1.-smoothstep(.2,.4,l),r*.8);o=mix(o,tint.rgb,tint.a);gl_FragColor=vec4(o,1.)*a*al;}`;
return () => {
if (G) return G;
const p = FX_.mkp(V, F),
b = FX_.mkp(
"attribute vec2 a,c;uniform vec3 m0,m1;varying vec2 v;void main(){v=c;vec3 p=vec3(a,1.);gl_Position=vec4(dot(m0,p),dot(m1,p),0.,1.);}",
B
);
return (G = {
p,
u: FX_.un(p, ["T", "Z"]),
body: { p: b, u: FX_.un(b, ["m0", "m1", "T", "tint", "N", "al", "Z", "L"]) },
vb: gl.createBuffer(),
T: mgSheet()
});
};
})();
// a dot of tone: about the same on every screen, never so small that it shimmers
const mgCell = () => Math.max(5, Math.min(cv.width, cv.height) / 104);

// ── the sheet: what is drawn by hand, once ──
const MGC = {
do_: 0,
n: 1,
ga: 2,
tsu: 3,
da: 6,
zu: 8,
puff: 9,
puff2: 10,
blot: 11,
crack: 12,
hoop: 13,
comb: 14,
lick: 15
};
// Kana cut with a broad nib: each stroke is a path in a square of 100, with its width at each point: heavy where it lands, a point where it leaves
const MG_VOICED = [
[
[70, 2, 9],
[82, 19, 4]
],
[
[86, -4, 9],
[98, 13, 4]
]
];
const MG_KANA = {
do_: [
[
[34, 0, 17],
[31, 60, 15],
[28, 102, 6]
],
[
[38, 36, 16],
[60, 48, 13],
[84, 70, 3]
],
...MG_VOICED
],
n: [
[
[6, 14, 17],
[22, 22, 13],
[38, 38, 4]
],
[
[8, 94, 18],
[44, 82, 15],
[72, 54, 11],
[98, 8, 3]
]
],
ga: [
[
[2, 34, 13],
[40, 31, 14],
[74, 28, 15],
[70, 62, 13],
[60, 98, 10],
[44, 84, 2]
],
[
[38, 2, 15],
[34, 46, 13],
[4, 100, 3]
],
...MG_VOICED
],
tsu: [
[
[16, 40, 14],
[28, 62, 4]
],
[
[44, 32, 14],
[54, 54, 4]
],
[
[90, 30, 16],
[78, 66, 11],
[36, 100, 3]
]
],
da: [
[
[40, 0, 14],
[26, 30, 11],
[2, 60, 3]
],
[
[36, 22, 12],
[80, 20, 14],
[64, 62, 13],
[18, 104, 3]
],
[
[28, 46, 10],
[58, 66, 8],
[66, 72, 3]
],
...MG_VOICED
],
zu: [
[
[8, 22, 13],
[44, 21, 13],
[76, 17, 15],
[54, 58, 12],
[2, 102, 3]
],
[
[48, 58, 11],
[72, 76, 14],
[98, 102, 15]
],
...MG_VOICED
]
};
// the outline of a stroke of the nib: it lands on a slant
const mgNib = (g, P) => {
const L = [],
Q = [];
P.forEach(([x, y, w], i) => {
const a = P[Math.max(0, i - 1)],
b = P[Math.min(P.length - 1, i + 1)],
e = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1,
tx = (b[0] - a[0]) / e,
ty = (b[1] - a[1]) / e,
s = i ? 0 : w * 0.45,
// a corner keeps its thickness
k =
i && i < P.length - 1
? 1 / Math.max(0.6, Math.abs((tx * (x - a[0]) + ty * (y - a[1])) / (Math.hypot(x - a[0], y - a[1]) || 1)))
: 1;
L.push([x - ty * w * 0.5 * k - tx * s, y + tx * w * 0.5 * k - ty * s]);
Q.unshift([x + ty * w * 0.5 * k + tx * s, y - tx * w * 0.5 * k + ty * s]);
});
g.beginPath();
L.concat(Q).forEach(([x, y]) => g.lineTo(x, y));
g.closePath();
};
const mgSheet = () => {
const C = 256,
c = mk(C * 4, C * 4),
g = c.getContext("2d"),
r = R(41),
INK = "#f00",
EDGE = "#0f0",
disc = (x, y, z) => {
g.moveTo(x + z, y);
g.arc(x, y, z, 0, TAU);
},
// f draws a shape: laid once as its edge (o points wider), once as ink; the colours add up
both = (o, f, fill = true) => {
g.lineWidth = o * 2;
g.strokeStyle = g.fillStyle = EDGE;
f();
g.stroke();
if (fill) g.fill();
g.fillStyle = INK;
f();
g.fill();
},
at = (k, f) => {
const i = MGC[k];
g.save();
g.beginPath();
g.rect((i % 4) * C, (i >> 2) * C, C, C);
g.clip();
g.translate((i % 4) * C + C / 2, (i >> 2) * C + C / 2);
f();
g.restore();
};
g.fillStyle = "#000";
g.fillRect(0, 0, C * 4, C * 4);
g.globalCompositeOperation = "lighter";
g.lineJoin = "miter";
g.miterLimit = 3;
for (const k in MG_KANA)
at(k, () => {
g.scale(1.84, 1.84);
g.translate(-50, -50);
// every edge first: a stroke never bites into the one beside it
g.strokeStyle = g.fillStyle = EDGE;
g.lineWidth = 11;
for (const P of MG_KANA[k]) {
mgNib(g, P);
g.stroke();
g.fill();
}
g.fillStyle = INK;
for (const P of MG_KANA[k]) {
mgNib(g, P);
g.fill();
}
// the nib was dry at the end of its long strokes: two slits of paper
g.globalCompositeOperation = "multiply";
g.fillStyle = "#0ff";
for (const P of MG_KANA[k]) {
const a = P[P.length - 2],
b = P[P.length - 1],
l = Math.hypot(b[0] - a[0], b[1] - a[1]);
if (l < 34) continue;
for (const e of [-0.22, 0.2]) {
const nx = (-(b[1] - a[1]) / l) * a[2] * e,
ny = ((b[0] - a[0]) / l) * a[2] * e,
u = 0.1 + r() * 0.2;
mgNib(g, [
[lerp(a[0], b[0], u) + nx, lerp(a[1], b[1], u) + ny, 0.4],
[lerp(a[0], b[0], u + 0.3) + nx * 0.7, lerp(a[1], b[1], u + 0.3) + ny * 0.7, 1.5],
[lerp(a[0], b[0], 0.95), lerp(a[1], b[1], 0.95), 0.4]
]);
g.fill();
}
}
});
// dust: a cloud drawn with a pen, its underside in tone, a few curls inside
for (const [k, B] of [
[
"puff",
[
[-52, 18, 44],
[44, 24, 50],
[-8, -32, 54],
[-66, -14, 30],
[64, -18, 34],
[0, 36, 52]
]
],
[
"puff2",
[
[-44, 30, 38],
[30, 34, 40],
[-20, -14, 48],
[34, -20, 40],
[-64, 4, 26],
[6, -58, 30]
]
]
])
at(k, () => {
both(7, () => {
g.beginPath();
for (const [x, y, z] of B) disc(x, y, z);
});
g.save();
g.beginPath();
for (const [x, y, z] of B) disc(x, y, z);
g.clip();
// the tone: all of it, less what the light touches
g.fillStyle = "#00006e";
g.fillRect(-128, -128, 256, 256);
g.globalCompositeOperation = "multiply";
g.fillStyle = "#ff0";
g.beginPath();
for (const [x, y, z] of B) disc(x - 7, y - 16, z * 0.98);
g.fill();
g.strokeStyle = "#0ff";
g.lineWidth = 4.5;
g.lineCap = "round";
for (const [x, y, z] of B.slice(0, 4)) {
const a = r() * 1.2 - 0.2;
g.beginPath();
g.arc(x, y, z * 0.72, a, a + 0.9 + r() * 0.7);
g.stroke();
}
g.restore();
});
// a blot: its heart, the points it threw, the drops around
at("blot", () => {
const P = [...Array(19)].map((_, i) => [(i / 19) * TAU, 40 + 58 * Math.pow(r(), 2.6)]),
D = [...Array(22)].map(() => [r() * TAU, 66 + r() * 50, 1.6 + r() * r() * 9]);
both(5, () => {
g.beginPath();
P.forEach(([a, q], i) => {
const b = P[(i + 1) % 19][0] + (i === 18 ? TAU : 0),
m = (a + b) / 2;
g.lineTo(Math.cos(a) * q, Math.sin(a) * q);
g.quadraticCurveTo(Math.cos(a + 0.06) * 38, Math.sin(a + 0.06) * 38, Math.cos(m) * 37, Math.sin(m) * 37);
});
g.closePath();
for (const [a, d, z] of D) {
g.moveTo(Math.cos(a) * d + z, Math.sin(a) * d);
g.ellipse(Math.cos(a) * d, Math.sin(a) * d, z * 1.7, z, a, 0, TAU);
}
});
});
// the ground or a wall that gives: branches that fork, a hole where they meet
at("crack", () => {
const S = [],
grow = (x, y, a, l, w, n) => {
const P = [[x, y, w]];
for (let i = 1; i <= n; i++) {
a += (r() - 0.5) * 1.25;
x += (Math.cos(a) * l) / n;
y += (Math.sin(a) * l) / n;
P.push([x, y, w * (1 - i / n) + 0.8]);
if (i === 2 && w > 5) grow(x, y, a + (r() < 0.5 ? 0.8 : -0.8), l * 0.5, w * 0.55, 3);
}
S.push(P);
};
for (let i = 0; i < 9; i++) grow(0, 0, (i / 9) * TAU + r() * 0.4, 84 + r() * 36, 11 + r() * 5, 5);
S.push([...Array(9)].map((_, i) => [Math.cos((i / 8) * TAU) * 12, Math.sin((i / 8) * TAU) * 12, 14]));
g.strokeStyle = g.fillStyle = EDGE;
g.lineWidth = 6;
for (const P of S) {
mgNib(g, P);
g.stroke();
g.fill();
}
g.fillStyle = INK;
for (const P of S) {
mgNib(g, P);
g.fill();
}
});
// air pushed away: a hoop in three strokes of a pen, never closed
at("hoop", () => {
for (const [o, cc] of [
[6, EDGE],
[0, INK]
]) {
g.strokeStyle = cc;
for (const [q, a, l, w] of [
[106, 0.35, 2.2, 9],
[104, 3.35, 2.3, 7],
[88, 1.5, 1.2, 4],
[89, 4.6, 1.4, 4]
])
for (let i = 0; i < 20; i++) {
const u = i / 20,
e = Math.sin((u + 0.025) * Math.PI);
g.lineWidth = w * e + o;
g.beginPath();
g.arc(0, 0, q, a + u * l, a + (u + 0.07) * l);
g.stroke();
}
}
});
// the lines a fist draws behind it, from old (left) to new (right)
at("comb", () => {
const S = [...Array(8)].map((_, i) => {
const y = (i / 7 - 0.5) * 216 + (r() - 0.5) * 12,
x = -118 + r() * r() * 190,
w = i % 3 === 0 ? 17 : 6 + r() * 5;
return [
[x, y, 0.6],
[lerp(x, 124, 0.55), y, w],
[110, y, w * 0.8],
[126, y, 1]
];
});
g.strokeStyle = g.fillStyle = EDGE;
g.lineWidth = 5;
for (const P of S) {
mgNib(g, P);
g.stroke();
}
g.fillStyle = INK;
for (const P of S) {
mgNib(g, P);
g.fill();
}
});
// a lick of flame, drawn with a brush: hollow, its root open
at("lick", () => {
const f = () => {
g.beginPath();
g.moveTo(20, -116);
g.bezierCurveTo(10, -60, 70, -20, 54, 50);
g.bezierCurveTo(44, 96, 10, 112, 2, 116);
g.bezierCurveTo(22, 70, 26, 34, 4, 2);
g.bezierCurveTo(6, 40, -14, 56, -22, 92);
g.bezierCurveTo(-66, 50, -46, 6, -20, -22);
g.bezierCurveTo(-2, -46, -2, -80, 20, -116);
};
both(6, f);
});
const t = tex(c);
gl.generateMipmap(gl.TEXTURE_2D);
gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
return t;
};

// ── the quads of an image, all in one call ──
const MGMAX = 900,
mgV = new Float32Array(MGMAX * 6 * 12);
let mgN = 0,
mgM = null,
mgS = 1;
// where the next marks are laid: M, from there to the points of the picture
const mgOn = M => {
mgM = mul(CLIP, M);
mgS = Math.sqrt(Math.abs(M[0] * M[4] - M[1] * M[3]));
};
const mgQuad = (P, uv, rgb, al, s0, s1, s2, s3) => {
if (mgN >= MGMAX) return;
let o = mgN++ * 72;
for (const i of [0, 1, 2, 1, 3, 2]) {
const x = P[2 * i],
y = P[2 * i + 1];
mgV[o] = mgM[0] * x + mgM[1] * y + mgM[2];
mgV[o + 1] = mgM[3] * x + mgM[4] * y + mgM[5];
mgV[o + 2] = uv[2 * i];
mgV[o + 3] = uv[2 * i + 1];
mgV[o + 4] = rgb[0];
mgV[o + 5] = rgb[1];
mgV[o + 6] = rgb[2];
mgV[o + 7] = al;
mgV[o + 8] = s0;
mgV[o + 9] = s1;
mgV[o + 10] = s2;
mgV[o + 11] = s3;
o += 12;
}
};
const MG_ALONG = [0, -1, 1, -1, 0, 1, 1, 1],
MG_ROUND = [-1, -1, 1, -1, -1, 1, 1, 1];
// a stroke of the pen. ti, to: the parts of it over which it swells and thins away; edge: a line of the other colour round it, in points
const mgPen = (x0, y0, x1, y1, w, rgb = MG_INK, ti = 0.3, to = 0.7, edge = 0) => {
const L = Math.hypot(x1 - x0, y1 - y0);
if (L * mgS < 2) return;
const h = (w / 2) * mgS + edge + 1,
nx = (-(y1 - y0) / L) * (h / mgS),
ny = ((x1 - x0) / L) * (h / mgS);
mgQuad(
[x0 - nx, y0 - ny, x1 - nx, y1 - ny, x0 + nx, y0 + ny, x1 + nx, y1 + ny],
MG_ALONG,
rgb,
1,
0,
h,
Math.min(0.99, ti) + Math.floor(to * 100),
edge
);
};
// a rectangle turned: its centre, its half sizes, how it leans
const mgBox = (x, y, a, b, ro = 0, sk = 0) => {
const c = Math.cos(ro),
s = Math.sin(ro),
P = [];
for (const [i, j] of [
[-1, -1],
[1, -1],
[-1, 1],
[1, 1]
]) {
const u = i * a - j * b * sk,
v = j * b;
P.push(x + c * u - s * v, y + s * u + c * v);
}
return P;
};
// a drawing of the sheet. left: how much of it is still there, it goes away by dots
const mgPic = (k, P, rgb, left = 1, sharp = 0) => {
const i = MGC[k],
e = 0.004,
u = (i % 4) / 4 + e,
v = (i >> 2) / 4 + e,
w = 0.25 - 2 * e,
z = Math.hypot(P[2] - P[0], P[3] - P[1]) * mgS;
mgQuad(P, [u, v, u + w, v, u, v + w, u + w, v + w], rgb, 1, 1, sharp || Math.max(1, z / 200), left, 0);
};
// tone. shape: 0 from the middle, 1 from the left to the right, 2 from the edges inwards, 3 a cone opening to the right
const mgTone = (P, shape, gain, more, rgb = MG_INK, al = 1) => mgQuad(P, MG_ROUND, rgb, al, 2, shape, gain, more);
const mgFlush = () => {
if (!mgN) return;
const G = MG_();
gl.useProgram(G.p);
gl.uniform1i(G.u.T, 0);
gl.uniform1f(G.u.Z, mgCell());
gl.activeTexture(gl.TEXTURE0);
gl.bindTexture(gl.TEXTURE_2D, G.T);
gl.bindBuffer(gl.ARRAY_BUFFER, G.vb);
gl.bufferData(gl.ARRAY_BUFFER, mgV.subarray(0, mgN * 72), gl.DYNAMIC_DRAW);
for (const i of [1, 2, 3]) gl.enableVertexAttribArray(i);
[2, 2, 4, 4].forEach((n, i) => gl.vertexAttribPointer(i, n, gl.FLOAT, false, 48, [0, 8, 16, 32][i]));
gl.drawArrays(gl.TRIANGLES, 0, mgN * 6);
for (const i of [1, 2, 3]) gl.disableVertexAttribArray(i);
quads_();
mgN = 0;
};

// ── the marks left in the room ──
let MG = [];
const MG_BORN = 0.06;
const mgAdd = o => {
if (MG.length > 420) MG.shift();
const m = { a: -(o.w8 || 0), l: 0.3, rgb: MG_INK, back: true, ...o };
MG.push(m);
return m;
};
// a line from one place to another: it runs there in `go` seconds and leaves by the same way
const mgLine = (x0, y0, x1, y1, w, o) => mgAdd({ is: "line", x0, y0, x1, y1, w, go: 0.05, ti: 0.12, to: 0.8, edge: 1.6, ...o });
// on: [across, down], from -1 to 1: it is written on the page itself and does not move with the camera; z is then a part of its smaller side
const mgMark = (k, x, y, z, o) => mgAdd({ is: k, x, y, z, asp: 1, ro: 0, sk: 0, vx: 0, vy: 0, g: 0, drag: 0, vr: 0, grow: 0, ...o });
const mgDots = (x, y, a, b, o) =>
mgAdd({ is: "tone", x, y, z: a, b, ro: 0, shape: 0, gain: 1, more: 0, vx: 0, vy: 0, g: 0, drag: 0, vr: 0, ...o });
// how a sound is written: its kana, and where each one goes (from the first one's place, in sizes of a letter)
const MG_WORDS = {
don: [
["do_", 0, 0, 1],
["n", 0.86, 0.3, 1.16]
],
zun: [
["zu", 0, 0, 1],
["n", 0.9, 0.24, 1.12]
],
ga: [
["ga", 0, 0, 1],
["tsu", 0.7, 0.42, 0.66]
]
};
// big, behind them, leaning with the blow; letter after letter
const mgWord = (w, x, y, z, o = {}) =>
MG_WORDS[w].forEach(([k, i, j, q], n) =>
mgMark(k, x + i * z * 2, y + j * z * 2, z * q, {
l: 0.5,
pop: 0.05,
w8: n * 0.03 + (o.wait || 0),
ro: -0.1 + rnd(-0.05, 0.05),
sk: 0.16,
out: 0.3,
...o
})
);
// real: seconds of the clock. A mark always arrives at that speed, even when the blow has stopped time: it is there at once, then waits with them
const mgStep = (dt, real) => {
for (let i = MG.length; i--;) {
const m = MG[i];
if ((m.a += m.a < MG_BORN ? real : dt) >= m.l) {
MG.splice(i, 1);
continue;
}
if (m.a < 0 || m.is === "line") continue;
const q = Math.exp(-dt * m.drag);
m.vx *= q;
m.vy = m.vy * q + m.g * dt;
m.x += m.vx * dt;
m.y += m.vy * dt;
m.ro += m.vr * dt;
if (m.g && m.y > F0 - 8) {
m.y = F0 - 8;
m.vy = 0;
m.vx = 0;
}
}
};
const mgLay = m => {
const u = m.a / m.l;
if (m.is === "line") {
const h = 1 - Math.pow(1 - cl(m.a / m.go), 3),
e = cl((m.a - m.l * 0.45) / (m.l * 0.55)),
t = e * e,
dx = m.x1 - m.x0,
dy = m.y1 - m.y0;
if (h > t) mgPen(m.x0 + dx * t, m.y0 + dy * t, m.x0 + dx * h, m.y0 + dy * h, m.w * (1 - 0.5 * e), m.rgb, m.ti, m.to, m.edge);
return;
}
if (m.is === "tone") {
const k = Math.min(1, m.a / 0.03 + 0.35) * (1 - Math.pow(u, 1.5));
mgTone(mgBox(m.x, m.y, m.z * (0.8 + 0.2 * k), m.b, m.ro), m.shape, m.gain, m.more, m.rgb, k);
return;
}
const p = m.pop && m.a < m.pop ? 1 + 0.5 * (1 - m.a / m.pop) : 1,
z = (m.z + m.grow * (1 - Math.pow(1 - u, 2.4))) * p,
out = m.out === undefined ? 0.4 : m.out;
mgPic(m.is, mgBox(m.x, m.y, z * m.asp, z * (m.flat || 1), m.ro, m.sk), m.rgb, u > 1 - out ? (1 - u) / out : 1);
};
// tone first, then lines, then what is drawn or written
const mgDraw = (view, back) => {
if (!MG.length) return;
const W = cv.width,
H = cv.height,
z = Math.min(W, H);
for (const layer of [0, 1, 2])
for (const m of MG)
if (m.back === back && m.a >= 0 && (m.is === "tone" ? 0 : m.is === "line" ? 1 : 2) === layer) {
mgOn(m.on ? [z, 0, (W / 2) * (1 + m.on[0]), 0, z, (H / 2) * (1 + m.on[1])] : view);
mgLay(m);
}
mgFlush();
};

// ── what a blow leaves ──
// where it goes, told by the blow: up, down, or straight through him
const mgAim = (p, m) => {
const a = m.up ? -1.15 : m.over || m.spike ? 0.7 : m.low ? 0.05 : -0.09;
return p.f > 0 ? a : Math.PI - a;
};
// short strokes round a point, the longest ones along the blow
const mgTicks = (x, y, an, n, open, r, L, w, l, o) => {
for (let i = 0; i < n; i++) {
const e = (n > 1 ? i / (n - 1) - 0.5 : 0) * open + rnd(-0.12, 0.12),
q = 1 - 0.55 * Math.abs(e / (open || 1)),
c = Math.cos(an + e),
s = Math.sin(an + e),
a = r * rnd(0.8, 1.15),
b = a + L * q * rnd(0.7, 1.2);
mgLine(x + c * a, y + s * a, x + c * b, y + s * b, w * q * rnd(0.8, 1.2), {
back: false,
l,
go: 0.03,
rgb: i % 3 === 1 ? MG_BARE : MG_INK,
...o
});
}
};
// what goes through him and out of his back: lines and tone, thick on one side, nothing on the other
const mgThrough = (x, y, an, n, L, wide, l) => {
const c = Math.cos(an),
s = Math.sin(an);
mgDots(x + c * L * 0.62, y + s * L * 0.62, L * 0.62, wide * 1.25, { ro: an, shape: 3, gain: 1.15, more: -0.1, l: l * 1.25, vx: c * 500 });
for (let i = 0; i < n; i++) {
// bunched on the upper side
const u = Math.pow(Math.random(), 1.5) * 1.9 - 0.95,
h = u * wide * 0.75,
a = rnd(90, 260) + Math.abs(u) * 120,
b = a + L * rnd(0.45, 1.05) * (1 - 0.35 * Math.abs(u)),
sp = u * 0.2,
C = Math.cos(an + sp),
S = Math.sin(an + sp);
mgLine(
x - s * h + C * a,
y + c * h + S * a,
x - s * h + C * b,
y + c * h + S * b,
7 + Math.min(38, L * 0.032) * Math.pow(Math.random(), 2.2),
{
l: l * rnd(0.7, 1),
ti: 0.35,
to: 0.62,
rgb: i % 7 === 5 ? MG_RED : i % 3 ? MG_BARE : MG_INK,
edge: i % 3 ? 1.2 : 1.6
}
);
}
};
const mgSpatter = (x, y, n, an, z = 1) => {
for (let i = 0; i < n; i++) {
const a = an + rnd(-0.85, 0.85),
v = rnd(900, 2900);
P_("splash", x, y, rnd(0.35, 0.75), rnd(9, 28) * z, 4, {
add: 0,
vx: Math.cos(a) * v,
vy: Math.sin(a) * v - 300,
g: 3400,
run: 0.03,
asp: 0.7,
rgb: i % 4 ? "12,11,16" : "217,38,26",
floor: 6
});
}
};
// clouds of dust drawn with a pen, rolling away
const mgPuffs = (x, y, n, v, o = {}) => {
for (let i = 0; i < n; i++) {
const a = o.flat ? (i % 2 ? 0 : Math.PI) + rnd(-0.3, 0.12) * (i % 2 ? 1 : -1) : (i / n) * TAU + rnd(-0.3, 0.3),
s = v * rnd(0.45, 1),
z = (o.s || 120) * rnd(0.6, 1.1);
mgMark(i % 3 ? "puff" : "puff2", x + Math.cos(a) * (o.r || 40), y + Math.sin(a) * (o.r || 40) - (o.flat ? z * 0.5 : 0), z * 0.45, {
grow: z * 0.6,
rgb: MG_BARE,
l: rnd(0.35, 0.7),
vx: Math.cos(a) * s,
vy: Math.sin(a) * s - (o.up || 40),
drag: 3.6,
ro: rnd(-0.5, 0.5),
vr: rnd(-0.8, 0.8),
out: 0.5,
back: o.back !== false
});
}
};
// a blow that lands. A light one: a few strokes, gone in eight images. A heavy one: the night goes black behind him, lines run out of his back, and it is heard
const mgBang = (p, x, y, k, m) => {
const v = other(p),
s = k > 1.3 ? 2 : k > 1 ? 1 : 0,
an = mgAim(p, m),
c = Math.cos(an),
d = Math.sin(an);
SND.fist(k);
if (s > 1) SND.drum(0.7);
v.print = [0.05, 0.1, 0.24][s];
mgTicks(x, y, an, [7, 8, 9][s], [3, 2.8, 3][s], [105, 115, 140][s], [190, 220, 300][s], [22, 24, 28][s], [0.13, 0.17, 0.22][s]);
mgThrough(x, y, an, [4, 9, 20][s], [420, 680, 1350][s], [110, 210, 430][s], [0.14, 0.2, 0.34][s]);
if (!s) return;
if (s > 1) {
mgDots(x + c * 160, y + d * 160, 1080, 860, { gain: 2.3, more: -0.4, l: 0.3 });
mgSpatter(x, y, 14, an);
mgPuffs(p.x - p.f * 160, F0, 3, 500, { flat: 1, s: 80 });
}
if (!(p.wordT > clk) && (s > 1 || Math.random() < 0.3)) {
p.wordT = clk + 0.45;
const z = s > 1 ? 290 : 150;
// never under the bars at the top of the screen
mgWord(s > 1 ? "don" : "ga", x + (p.f > 0 ? 330 : -330 - z * 1.7), Math.max(F0 - 1480, y - (s > 1 ? 300 : 330) + d * 160), z, {
l: s > 1 ? 0.62 : 0.34,
rgb: MG_INK
});
}
};
// something breaks, away from any fist: a wall, a body thrown on it
const mgBoom = (x, y, k) => {
mgDots(x, y, 760 * k, 700 * k, { gain: 1.9, more: -0.3, l: 0.34 });
for (let i = 0, n = Math.round(26 * k); i < n; i++) {
const a = (i / n) * TAU + rnd(-0.09, 0.09),
r = 260 * k * rnd(0.8, 1.2),
b = r + 760 * k * rnd(0.4, 1.1);
mgLine(x + Math.cos(a) * r, y + Math.sin(a) * r, x + Math.cos(a) * b, y + Math.sin(a) * b, rnd(10, 34) * k, {
l: rnd(0.2, 0.36),
rgb: i % 2 ? MG_BARE : MG_INK
});
}
mgPuffs(x, y, Math.round(9 * k), 1500 * k, { r: 260 * k, s: 190 * k });
mgSpatter(x, y, Math.round(16 * k), -Math.PI / 2, 1.2);
};
const mgGround = (x, k) => {
mgMark("crack", x, F0 + 4, 420 * k, { flat: 0.2, l: 2.4, out: 0.2, ro: 0, pop: 0.04 });
mgPuffs(x, F0 - 10, Math.round(9 * k), 2300 * k, { flat: 1, s: 170 * k, up: 90 });
for (let i = 0; i < 9 * k; i++) {
const a = -Math.PI / 2 + rnd(-0.7, 0.7),
L = rnd(300, 900) * k,
r = rnd(80, 420) * k * (i % 2 ? 1 : -1);
mgLine(x + r, F0 - 20, x + r + Math.cos(a) * L * 0.6 + r * 0.3, F0 - 20 + Math.sin(a) * L, rnd(14, 34) * k, {
l: rnd(0.2, 0.4),
ti: 0.02,
to: 0.95
});
}
};
// ── a light of the game, in ink ──
// true while everything on the screen is his page: his scenes and the opening of his super (the final blow is ink on paper for all of them)
const mgWorld = () => !!(scene_ ? scene_.p.c.manga && scene_.name !== "finish" : cine && cine.p.c.manga);
const mgOurs = (o, rgb = o.rgb) => o.add !== 0 && (rgb === MG_GLOW || mgWorld());
// P_ asks for one of its lights (effects.js): what runs becomes a line, what rings a hoop, what burns a lick of brush; what only shines is left out
const mgLight = (k, x, y, l, s0, s1, o) => {
const L = { back: o.back !== undefined ? !!o.back : true, w8: o.w8 || 0 };
if (k === "ring" || k === "shock") {
if (Math.max(s0, s1) > 240 && l > 0.25 && MG.filter(m => m.is === "hoop").length < 3)
mgMark("hoop", x, y, s0, { ...L, grow: s1 - s0, asp: o.asp || 1, flat: o.flat, l, ro: o.asp || o.flat ? 0 : rnd(0, 6), out: 0.5 });
} else if (k === "flame" && Math.abs(o.vy || 0) > 700)
// fire that rises fast is a wind: long strokes
mgLine(x, y, x + (o.vx || 0) * 0.2, y + o.vy * 0.3, s0 * 0.24, {
...L,
l,
go: 0.1,
ti: 0.3,
to: 0.65,
rgb: Math.random() < 0.4 ? MG_BARE : MG_INK,
back: true
});
else if (k === "flame")
Math.random() < 0.4 &&
mgMark("lick", x, y, s0 * 1.6, {
...L,
grow: s0 * 0.4,
vy: (o.vy || 0) * 0.7,
vx: (o.vx || 0) * 0.5,
l,
asp: 0.8,
ro: o.ro || 0,
out: 0.6,
back: true
});
else if (k === "dot") P_("dot", x, y, l, s0 * 1.2, s1, { ...o, add: 0, rgb: Math.random() < 0.15 ? "217,38,26" : "12,11,16" });
// his guard: a comb of strokes before him
else if (k === "arc") mgTicks(x, y, o.ro || 0, 6, 1.7, s0 * 0.6, 170, 24, 0.16);
else if (k === "flare") {
for (const [a, q] of [
[-0.12, 1.5],
[1.45, 0.7]
])
mgLine(x - Math.cos(a) * s1 * q, y - Math.sin(a) * s1 * q, x + Math.cos(a) * s1 * q, y + Math.sin(a) * s1 * q, s1 * 0.09, {
...L,
back: false,
l,
ti: 0.5,
to: 0.5,
rgb: MG_BARE
});
} else if (k === "streak" || k === "leaf" || k === "splash") {
const v = Math.hypot(o.vx || 0, o.vy || 0),
ink = { ...L, l: Math.max(0.12, l), rgb: Math.random() < 0.5 ? MG_BARE : MG_INK };
if (o.to) mgLine(x, y, lerp(x, o.to[0], 0.72), lerp(y, o.to[1], 0.72), 16, { ...ink, go: l * 0.7, ti: 0.04, to: 0.95 });
else if (v > 1) {
const q = Math.min(l, 0.3) * 0.8;
mgLine(x, y, x + o.vx * q, y + (o.vy || 0) * q, Math.max(8, s0 * 0.3), { ...ink, go: Math.min(0.12, l * 0.6), ti: 0.5, to: 0.45 });
} else {
const c = Math.cos(o.ro || 0) * s1,
s = Math.sin(o.ro || 0) * s1;
mgLine(x - c, y - s, x + c, y + s, 14, { ...ink, ti: 0.45, to: 0.5 });
}
}
};

// ── the page: what is behind a staged move ──
// 'void': black, a little tone behind them, nothing moves. 'burst': white, focus lines that close on the blow. 'speed': white, lines that run
// past. 'moon': black, a printed moon. A great blow (mgCrash) has a page of its own for as long as time stands still: first black, then white.
let mgHit = null,
mgA = 0,
mgWhite = false;
// does the page hide all that is behind it, now and until the end of this image? (view.js asks before backing turns the page)
const mgCovers = () => {
const b = scene_ && scene_.bg,
c = b && scene_.p.c;
return (
!!(c && c.manga && bgNow && bgNow.manga && !bgNow.own) &&
bgA > 0.99 &&
b.a === 1 &&
!(c.stages || {})[b.k] &&
!PLACES[b.k] &&
b.k !== "lcd"
);
};
// the ring of a beat (view.js, scenes.js) on his page: ink or bare paper, whichever is seen, and red when it is time
const mgBeat = near => (near ? "217,38,26" : mgWhite ? "12,11,16" : "248,244,234");
// focus lines are drawn in bunches, close together then further and further apart, some of them going deeper: three drawings that take turns
const mgRays = (() => {
let S = null;
return () =>
S ||
(S = [7, 19, 31].map(seed => {
const r = R(seed),
L = [];
for (let a = r() * 0.1; a < TAU; a += 0.02 + r() * 0.085) {
const n = 4 + ((r() * 9) | 0),
deep = Math.pow(r(), 1.6);
for (let i = 0, gap = 0.008 + r() * 0.014; i < n && a < TAU; i++) {
const e = Math.abs(i / (n - 1) - 0.4);
L.push([a, 0.55 * (1 - deep) + 0.7 * e * e + r() * 0.1, (i === 1 ? 1 : 0.3) + r() * 0.35, r()]);
a += gap * (1 + i * 0.35);
}
}
return L;
}));
})();
// lines from the edges of the picture towards a point, stopping at an oval round it. In points of the picture
const mgFocus = (W, H, x, y, a, b, rgb, k = 1, red = 0, seed = 0, w = 1) => {
const S = mgRays()[seed % 3],
z = Math.min(W, H) * 0.024 * w;
for (const [t, q, h, u] of S) {
const c = Math.cos(t),
s = Math.sin(t),
// where this line leaves the picture
R1 = Math.min((c > 0 ? W - x : -x) / (c || 1e-6) || 1e9, (s > 0 ? H - y : -y) / (s || 1e-6) || 1e9) + 8,
R0 = lerp(R1, (1 + q) / Math.hypot(c / a, s / b), k);
if (R0 < R1 - 6)
mgPen(x + c * R1, y + s * R1, x + c * R0, y + s * R0, z * h * Math.min(1.4, R1 / H + 0.35), u < red ? MG_RED : rgb, 0, 1, 0);
}
};
const mgFill = (W, H, k, rgb, F) => mgTone(mgBox(W / 2, H / 2, W / 2 + 2, H / 2 + 2, F > 0 ? 0 : Math.PI), 1, 1, k * 2 - 1, rgb);
// the shadow of someone who stands on a page: a few level strokes under him
const mgStand = (p, rgb) => {
if (!p.on || p.y < -700) return;
const w = 330 * p.c.size * (1 + p.y / 900);
for (let i = 0; i < 6; i++) {
const h = (i - 1.6) * 13,
q = w * (1 - Math.abs(i - 1.8) * 0.17);
mgPen(p.x - q * (0.9 + 0.1 * (i % 2)), F0 + h, p.x + q, F0 + h, 9 - i, rgb, 0.3, 0.45);
}
};
const mgPage = (W, H, gy, t, dt, s, k, F, al, view) => {
const id = [1, 0, 0, 0, 1, 0],
at = (x, y) => ap(view, x, y),
mid = at((me.x + him.x) / 2, F0 - 800 + Math.min(me.y, him.y) * 0.5),
// the drawings take turns twelve times a second; they stay still when everything does
n = hs > 0 ? 0 : Math.floor(t * 12);
mgA = mgHit ? 1 : (al = Math.min(1, al * 1.4));
mgWhite = mgHit ? mgHit.a >= 0.085 : k === "speed" || k === "burst";
mgOn(id);
if (mgHit) {
const [x, y] = at(mgHit.x, mgHit.y),
dark = !mgWhite;
mgFill(W, H, 1, dark ? MG_INK : MG_BARE, F);
if (!dark) mgTone(mgBox(W / 2, H / 2, W * 0.72, H * 0.8), 2, 1.5, -0.05);
mgFocus(
W,
H,
x,
y,
H * (dark ? 0.2 : 0.3),
H * (dark ? 0.16 : 0.24),
dark ? MG_BARE : MG_INK,
1,
dark ? 0 : 0.05,
dark ? 1 : 2,
dark ? 1 : 1.5
);
} else if (k === "speed") {
mgFill(W, H, al, MG_BARE, F);
mgTone(mgBox(W / 2, H * 0.8, H * 0.2 + 2, W / 2 + 2, -Math.PI / 2), 1, 0.62 * al, -0.06);
mgTone(mgBox(W / 2, H * 0.2, H * 0.2 + 2, W / 2 + 2, Math.PI / 2), 1, 0.4 * al, -0.06);
const r = R(11);
for (let i = 0; i < 120; i++) {
// packed at the top and the bottom, a few hairs in the middle
const e = r() * 2 - 1,
y = H * (0.5 + 0.56 * Math.sign(e) * Math.pow(Math.abs(e), 0.42)),
far = Math.abs(y / H - 0.5) * 2,
L = W * (0.35 + r() * 0.9),
v = W * (3.4 + r() * 2.6),
x = ((((r() * 3 * W - F * s * v) % (W * 2.4)) + W * 2.4) % (W * 2.4)) - W * 0.9,
w = H * (0.002 + 0.075 * Math.pow(r(), 3) * far * far) * al;
if (r() < al) mgPen(x - F * -L * 0.5, y, x - F * L * 0.5, y, w, i % 17 === 5 ? MG_RED : MG_INK, 0.12, 0.8);
}
} else if (k === "burst") {
mgFill(W, H, al, MG_BARE, F);
mgTone(mgBox(W / 2, H / 2, W * 0.72, H * 0.8), 2, 1.1, -0.06);
// upright, the two of them fill the width: the lines come from above and below
if (H > W * 1.1) mgFocus(W, H, mid[0], mid[1], W * 0.8, H * 0.27, MG_INK, al, 0.03, n, 1.15);
else mgFocus(W, H, mid[0], mid[1], H * 0.52, H * 0.4, MG_INK, al, 0.03, n, 1.15);
} else {
mgFill(W, H, al, MG_INK, F);
if (k === "moon") {
const r = Math.min(H * 0.42, W * 0.6);
mgQuad(mgBox(W / 2, H * 0.46, r, r), MG_ROUND, MG_BARE, al, 3, r, 1.2, 0);
for (let i = 0; i < 5; i++)
mgPen(
W * (0.08 + 0.13 * i),
H * (0.62 + 0.05 * (i % 3)),
W * (0.5 + 0.12 * i),
H * (0.62 + 0.05 * (i % 3)),
H * 0.012,
i % 2 ? MG_BARE : MG_INK,
0.4,
0.5
);
} else mgTone(mgBox(mid[0], mid[1], H * 1.05, H * 0.72), 0, 0.42, -0.03, MG_BARE, al);
}
// the floor
if (gy < H * 1.05 && k !== "moon") {
if (mgA > 0.6) {
mgOn(view);
for (const p of [me, him]) mgStand(p, mgWhite ? MG_INK : MG_BARE);
}
}
mgFlush();
};
// the blow everything was for: its page, the sound across it, what flies. Everything stands still while it is read
const mgCrash = (p, x, y, k, o = {}) => {
mgHit = { x, y, a: 0 };
// a clean page: what was gathering is gone
MG = [];
p.aura = 0;
shk = Math.max(shk, 22 * k);
hs = Math.max(hs, o.hs === undefined ? 16 : o.hs);
SND.boom(k);
const an = p.f > 0 ? -0.1 : Math.PI + 0.1;
mgTicks(x, y, an, 5, 2.6, 110, 190 * k, 24, 0.24, { rgb: MG_INK });
mgTicks(x, y, an, 13, 5.2, 300 * k, 520 * k, 46, 0.3, { rgb: MG_INK, back: true, edge: 0 });
mgSpatter(x, y, Math.round(16 * k), an, 1.3);
// across the page: one letter over his shoulder, the other one where the blow goes
MG_WORDS[o.word || "don"].forEach(([c], i) =>
mgMark(c, 0, 0, [0.17, 0.23][i], {
on: [
[-0.52, -0.5],
[0.74, -0.22]
][i],
l: 0.7,
pop: 0.05,
w8: i * 0.05,
ro: -0.08,
sk: 0.16,
out: 0.3
})
);
};

// ── the fighters on the page ──
// p's place in the room, from his drawing
const mgPlace = p => {
const z = p.c.size;
return [-p.f * z, 0, p.x + p.f * 555 * z, 0, z, F0 * (1 - z) + p.y];
};
const mgRing = n => [...Array(n)].map((_, i) => [Math.cos(((i + 0.5) / n) * TAU), Math.sin(((i + 0.5) / n) * TAU)]);
const MG_R8 = mgRing(8),
MG_R6 = mgRing(6);
// L: see the shader. runs: which pieces, and how they are turned
const mgBody = (o, M, al, tint, L = 0, runs) => {
const G = MG_().body;
gl.useProgram(G.p);
gl.uniform1f(G.u.Z, mgCell());
gl.uniform1f(G.u.L, L);
drawPieces(o, M, al, tint, G, runs);
};
// what he was a moment ago: his lines alone (a storm of fists has its own way to say it, mgArms)
const mgGhost = (p, g, view) => {
if (!(p.arms > 0)) mgBody(g, mul(view, g.M), 0.9 * (1 - (clk - g.t) / 0.2), [0, 0, 0, 0], 1);
};
// a figure set off from the page: bare paper round him, then the line of a pen, then himself. z: the paper, in points
// pen: false for who is drawn with that line already (Tetsu's own art). run: [matrix, from, n], one of his pieces rather than all of him
const mgFigure = (o, M, z, pen, run) => {
const l = o.look.lists[o.order],
[A, from, n] = run || [mul(M, o.flip), l.from, l.n],
round = (ring, w, rgb) =>
drawPieces(
o,
M,
1,
[...rgb, 1],
BODY_,
ring.map(([x, y]) => [mul(tr(x * w, y * w), A), from, n])
);
round(run ? MG_R6 : MG_R8, z, MG_BARE);
if (pen) round(MG_R6, z * 0.42, MG_INK);
mgBody(o, M, 1, [0, 0, 0, 0], 0, [[A, from, n]]);
};
// the same for a whole one in the room, at each image: his shape is drawn once, in a picture kept aside, and one pass lays it all round him,
// where mgFigure draws him 8 times over, or 14 (a figure can fill the screen: that was a third of the time of an image)
let mgST = null;
const mgRim = (() => {
let G = null;
const all = (L, w) => L.map(([x, y]) => `k(vec2(${(x * w).toFixed(4)},${(-y * w).toFixed(4)}))`).join("*");
return () => {
if (G) return G;
const p = FX_.mkp(
"attribute vec2 a;varying vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,0.,1.);}",
// what each pass left of what was under it: first the paper, then the ink over it
`precision highp float;varying vec2 v;uniform sampler2D T;uniform vec2 z;uniform float pen;const vec3 INK=vec3(${MG_INK}),BARE=vec3(${MG_BARE});
float k(vec2 d){return 1.-texture2D(T,v-d*z).a;}
void main(){float p=${all(MG_R8, 1)},i=1.;if(pen>.5)i=${all(MG_R6, 0.42)};gl_FragColor=vec4(BARE,1.)*(1.-p)*i+vec4(INK,1.)*(1.-i);}`
);
return (G = { p, u: FX_.un(p, ["T", "z", "pen"]), q: new Float32Array(8) });
};
})();
const mgStanding = (o, M, z, pen) => {
const W = cv.width,
H = cv.height,
G = mgRim(),
A = mul(M, o.flip),
P = o.out;
// where he is in the picture
let x0 = 1e9,
y0 = 1e9,
x1 = -1e9,
y1 = -1e9;
for (let i = 0; i < P.length; i += 2) {
const a = P[i],
b = P[i + 1];
if (!a && !b) continue;
const x = A[0] * a + A[1] * b + A[2],
y = A[3] * a + A[4] * b + A[5];
if (x < x0) x0 = x;
if (x > x1) x1 = x;
if (y < y0) y0 = y;
if (y > y1) y1 = y;
}
if (x1 <= x0 || y1 <= y0) return;
const e = Math.ceil(z) + 2,
box = e =>
gl.scissor(Math.floor(x0 - e), Math.floor(H - y1 - e), Math.ceil(x1 - x0 + 2 * e) + 1, Math.ceil(y1 - y0 + 2 * e) + 1);
mgST = mgAside(mgST, W, H);
gl.bindFramebuffer(gl.FRAMEBUFFER, mgST.f);
gl.viewport(0, 0, W, H);
gl.enable(gl.SCISSOR_TEST);
box(2 * e); // (the pass looks a little further than where it draws: the one before must not be there any more)
gl.clearColor(0, 0, 0, 0);
gl.clear(gl.COLOR_BUFFER_BIT);
drawPieces(o, M, 1, [0, 0, 0, 0]);
gl.bindFramebuffer(gl.FRAMEBUFFER, PXV.fb);
gl.useProgram(G.p);
gl.uniform1i(G.u.T, 0);
gl.uniform2f(G.u.z, z / W, z / H);
gl.uniform1f(G.u.pen, pen ? 1 : 0);
gl.activeTexture(gl.TEXTURE0);
gl.bindTexture(gl.TEXTURE_2D, mgST.t);
box(e);
G.q.set([-1, -1, 1, -1, -1, 1, 1, 1]);
gl.bindBuffer(gl.ARRAY_BUFFER, MG_().vb);
gl.bufferData(gl.ARRAY_BUFFER, G.q, gl.DYNAMIC_DRAW);
gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
gl.disable(gl.SCISSOR_TEST);
quads_();
mgBody(o, M, 1, [0, 0, 0, 0]);
};
// is he printed now, and how: false, or the L of the shader
const mgPrinted = p => (mgWorld() && mgA > 0.5) || p.print > 0;
const mgBone = (B, n) => B.subarray(BI[n] * 6, BI[n] * 6 + 6);
// his front hand, in his drawing: ["S" or "N" (which arm it is), where the fist is]
const mgHand = o => {
const J = o.look.R.joints,
S = ap(mgBone(o.B, "SH"), ...J.sword[2]),
N = ap(mgBone(o.B, "NH"), ...J.near[2]);
return S[0] < N[0] ? ["S", S] : ["N", N];
};
// a storm of fists: the arm he strikes with, drawn again and again round his shoulder, each at its own height
const mgArms = (p, view, n) => {
const o = p.body,
L = o.look,
l = L && L.lists[o.order],
B = o.B,
J = L && L.R.joints;
if (!l || !o.out) return;
let at = l.from;
const run = {};
for (const q of l.parts) {
const c = q.m[0] * q.m[1] * 6;
for (const k of ["S", "N"])
if (/^(arm|fore|fist|open|grip)[SN]$/.test(q.n) && q.n.slice(-1) === k)
run[k] = [run[k] ? run[k][0] : at, (run[k] ? run[k][1] : 0) + c];
at += c;
}
const [k, fist] = mgHand(o),
s = ap(mgBone(B, k === "S" ? "S1" : "N1"), ...J[k === "S" ? "sword" : "near"][0]),
M = mul(view, mgPlace(p)),
r = R(Math.floor(clk * 24)),
lv = Math.atan2(fist[1] - s[1], s[0] - fist[0]);
// from the outermost to the middle one, each with its own line of paper: they are counted at a glance
for (let i = 0; i < n; i++) {
// more of them low than high: his face, and the other one's, stay clear
const a = (i % 2 ? -0.3 : 0.85) * (1 - i / n) + (r() - 0.5) * 0.16,
D = mul(tr(150 + r() * 130, (r() - 0.5) * 90), about(lv + a, s[0], s[1])),
A = mul(mul(M, o.flip), D);
mgFigure(o, M, 3, false, [A, ...run[k]]);
}
};
// the lines his fist draws in the air: a comb of them, as wide as it. They begin one after the other and are worn away from their oldest end
const mgTrail = (p, view) => {
if (p.arms > 0) return;
mgOn(view);
const T = p.trail,
i = MGC.comb,
u0 = (i % 4) / 4 + 0.006,
v0 = (i >> 2) / 4 + 0.006,
w = 0.238,
life = 0.15;
let run = 0;
for (let j = 1; j < T.length; j++) {
const a = T[j - 1],
b = T[j];
if (!a || !b || !b.j || b.sp < 3000) {
run = 0;
continue;
}
run++;
if (clk - b.t > life) continue;
const at = (q, n) => u0 + w * Math.min(cl(1 - (clk - q.t) / life), n / 6),
ua = at(a, run - 1),
ub = at(b, run),
o = (q, z) => [q.c[0] + (q[z][0] - q.c[0]) * 1.25, q.c[1] + (q[z][1] - q.c[1]) * 1.25];
mgQuad([...o(a, "a"), ...o(b, "a"), ...o(a, "p"), ...o(b, "p")], [ua, v0, ub, v0, ua, v0 + w, ub, v0 + w], MG_INK, 1, 1, 1.2, 1, 0);
}
mgFlush();
};

// ── panels: the page cut in pieces for a moment ──
// Each one is a still drawing: made once, in a corner of one picture kept aside, then laid on the screen between slanted gutters.
// L: { P: its four corners (parts of the picture: top left, top right, bottom left, bottom right), who, x, y or where() that says them, vh (what is framed, as look_),
// roll, bg: 'ink' or 'bare', from: where it slides in from, wait }
let mgK = null;
const mgPanels = (L, l) => {
mgK = { L, l, a: 0, T: null };
};
let mgKT = null;
const mgKeep = (W, H) => (mgKT = mgAside(mgKT, W, H));
// a picture kept aside, as large as the screen: K, or another one if the screen changed
const mgAside = (K, W, H) => {
if (K && K.W === W && K.H === H) return K;
if (K) {
gl.deleteTexture(K.t);
gl.deleteFramebuffer(K.f);
}
const t = gl.createTexture();
gl.bindTexture(gl.TEXTURE_2D, t);
gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, W, H, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
for (const [k, v] of [
[gl.TEXTURE_MIN_FILTER, gl.LINEAR],
[gl.TEXTURE_MAG_FILTER, gl.LINEAR],
[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],
[gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]
])
gl.texParameteri(gl.TEXTURE_2D, k, v);
const f = gl.createFramebuffer();
gl.bindFramebuffer(gl.FRAMEBUFFER, f);
gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
return { t, f, W, H };
};
// the box a panel stands in, and its corner of the picture kept aside: the first on the left, the others one over the other on the right
const mgBoxOf = P => {
const x = Math.min(P[0], P[4]),
y = Math.min(P[1], P[3]);
return [x, y, Math.max(P[2], P[6]) - x, Math.max(P[5], P[7]) - y];
};
const mgCellOf = (i, n) => (i ? [0.5, (i - 1) / Math.max(1, n - 1), 0.5, 1 / Math.max(1, n - 1)] : [0, 0, n > 1 ? 0.5 : 1, 1]);
const mgDrawPanels = (W, H, fb) => {
const K = mgK,
n = K.L.length,
T = mgKeep(W, H),
C = CLIP;
// drawn once, and again if the picture changed size
if (K.T !== T) {
K.T = T;
gl.bindFramebuffer(gl.FRAMEBUFFER, T.f);
gl.enable(gl.SCISSOR_TEST);
K.L.forEach((L, i) => {
const [bx, by, bw, bh] = mgBoxOf(L.P),
// who moves fast is framed where he is now, not where he was when it was asked for
[x, y] = L.where ? L.where() : [L.x, L.y],
c = mgCellOf(i, n),
w = Math.round(c[2] * W),
h = Math.round(c[3] * H),
y0 = H - Math.round((c[1] + c[3]) * H),
// its cell is not quite its shape: the drawing is squeezed there, and comes back right on the screen
z = ((bh * H) / L.vh) * (h / (bh * H)),
zx = ((bh * H) / L.vh) * (w / (bw * W)),
ink = L.bg !== "bare",
V = mul(mul(tr(w / 2, h / 2), [zx, 0, 0, 0, z, 0]), mul(ro(L.roll || 0), tr(-x, -y)));
gl.viewport(Math.round(c[0] * W), y0, w, h);
gl.scissor(Math.round(c[0] * W), y0, w, h);
CLIP = [2 / w, 0, -1, 0, -2 / h, 1];
mgOn([1, 0, 0, 0, 1, 0]);
mgFill(w, h, 1, ink ? MG_INK : MG_BARE, 1);
mgTone(mgBox(w / 2, h, h, w * 0.5, -Math.PI / 2), 1, 0.9, -0.3, ink ? MG_BARE : MG_INK);
const f = L.focus || [0.5, 0.5];
if (L.lines === "fall") {
const r = R(9);
mgQuad(mgBox(w * 0.5, h * 0.42, w * 0.36, (w * 0.36 * zx) / z), MG_ROUND, MG_BARE, 1, 3, w * 0.36, 1.2, 0);
for (let j = 0; j < 40; j++) {
const x = w * r(),
y = h * (r() * 1.3 - 0.5);
mgPen(
x,
y + h * (0.3 + r() * 0.7),
x,
y,
w * (0.004 + 0.022 * Math.pow(r(), 3)),
Math.abs(x / w - 0.5) < 0.34 ? MG_INK : MG_BARE,
0.2,
0.7
);
}
} else if (L.lines === "run") {
const r = R(5 + i);
for (let j = 0; j < 46; j++) {
const y = h * r(),
x = w * (r() * 1.4 - 0.4);
mgPen(x, y, x + w * (0.4 + r()), y, h * (0.004 + 0.03 * Math.pow(r(), 3)), ink ? MG_BARE : MG_INK, 0.2, 0.7);
}
} else mgFocus(w, h, w * f[0], h * f[1], w * 0.36, h * 0.4, ink ? MG_BARE : MG_INK, 1, 0, i, 1.1);
mgFlush();
for (const p of L.who) {
const M = mul(V, mgPlace(p));
mgFigure(p.body, M, Math.max(3, h / 90), !p.c.manga);
}
});
gl.disable(gl.SCISSOR_TEST);
gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
gl.viewport(0, 0, W, H);
CLIP = C;
}
K.L.forEach((L, i) => {
const u = cl((K.a - (L.wait || 0)) / 0.07),
q = cl((K.a - K.l + 0.1) / 0.1),
k = Math.pow(1 - u, 2) + q * q;
if (!u) return;
const [bx, by, bw, bh] = mgBoxOf(L.P),
c = mgCellOf(i, n),
F = L.from || [0, 0],
P = L.P.map((v, j) => (j % 2 ? v * H + F[1] * k * H : v * W + F[0] * k * W)),
m = CLIP;
for (let j = 0; j < 4; j++) {
const o = j * 4;
mgPV[o] = P[2 * j];
mgPV[o + 1] = P[2 * j + 1];
mgPV[o + 2] = c[0] + ((L.P[2 * j] - bx) / bw) * c[2];
mgPV[o + 3] = 1 - (c[1] + ((L.P[2 * j + 1] - by) / bh) * c[3]);
}
gl.useProgram(P2);
gl.enableVertexAttribArray(1);
gl.uniform3f(U2.m0, m[0], m[1], m[2]);
gl.uniform3f(U2.m1, m[3], m[4], m[5]);
gl.uniform4f(U2.tint, 0, 0, 0, 0);
gl.uniform1f(U2.N, 0);
gl.uniform1f(U2.al, 1);
gl.uniform1i(U2.T, 0);
gl.activeTexture(gl.TEXTURE0);
gl.bindTexture(gl.TEXTURE_2D, T.t);
gl.bindBuffer(gl.ARRAY_BUFFER, MG_().vb);
gl.bufferData(gl.ARRAY_BUFFER, mgPV, gl.DYNAMIC_DRAW);
gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 16, 0);
gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 16, 8);
gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
gl.disableVertexAttribArray(1);
quads_();
// its frame: the paper of the gutter, then the line of the frame
mgOn([1, 0, 0, 0, 1, 0]);
const S = [
[0, 1],
[1, 3],
[3, 2],
[2, 0]
],
z = Math.min(W, H);
for (const [w, rgb] of [
[0.026, MG_BARE],
[0.008, MG_INK]
])
for (const [a, b] of S) mgPen(P[2 * a], P[2 * a + 1], P[2 * b], P[2 * b + 1], z * w, rgb, 0, 0);
mgFlush();
});
};
const mgPV = new Float32Array(16);
// his eye, in the room
const mgEye = p => at2(p, p.b, ap(p.b.HEAD, p.body.look.R.joints.neck[0] - 34, p.body.look.R.joints.neck[1] - (p.c.eye || 118)));
// the corners of a panel, seen from the other side when he comes from the right
const mgSide = (f, P) => (f > 0 ? P : [1 - P[2], P[3], 1 - P[0], P[1], 1 - P[6], P[7], 1 - P[4], P[5]]);
// the opening of his super: who, his eyes, and the one who will take it
const mgOpening = p => {
const v = other(p),
e = mgEye(p),
w = mgEye(v),
f = p.f,
side = P => mgSide(f, P),
tall = innerHeight > innerWidth * 1.1;
mgPanels(
tall
? [
{
P: side([-0.05, -0.02, 1.05, -0.02, -0.05, 0.47, 1.05, 0.41]),
who: [p],
x: e[0] + f * 60,
y: e[1] + 260,
vh: 1000,
roll: -0.05 * f,
from: [-f, 0]
},
{
P: side([-0.05, 0.485, 1.05, 0.425, -0.05, 0.66, 1.05, 0.7]),
who: [p],
x: e[0] + f * 20,
y: e[1] + 22,
vh: 175,
roll: 0.04 * f,
bg: "bare",
lines: "run",
from: [f, 0],
wait: 0.12
},
{
P: side([-0.05, 0.675, 1.05, 0.715, -0.05, 1.02, 1.05, 1.02]),
who: [v],
x: w[0],
y: w[1] + 190,
vh: 760,
from: [0, 0.5],
wait: 0.24
}
]
: [
{
P: side([-0.02, -0.03, 0.57, -0.03, -0.02, 1.03, 0.45, 1.03]),
who: [p],
x: e[0] + f * 40,
y: e[1] + 300,
vh: 1050,
roll: -0.05 * f,
from: [-0.7 * f, 0]
},
{
P: side([0.585, -0.03, 1.02, -0.03, 0.527, 0.5, 1.02, 0.42]),
who: [p],
x: e[0] + f * 10,
y: e[1] + 4,
vh: 190,
roll: 0.05 * f,
bg: "bare",
lines: "run",
from: [0.6 * f, 0],
wait: 0.12
},
{
P: side([0.523, 0.535, 1.02, 0.455, 0.465, 1.03, 1.02, 1.03]),
who: [v],
x: w[0] - f * 40,
y: w[1] + 170,
vh: 640,
from: [0.3 * f, 0.7],
wait: 0.24
}
],
0.86
);
};
// a small panel laid on the scene, high on the side the blow goes to: what is out of the picture, or too small in it
const mgInset = (p, L, l) => {
const f = p.f,
tall = innerHeight > innerWidth * 1.1,
P = tall ? [0.42, 0.06, 0.96, 0.03, 0.38, 0.33, 0.93, 0.35] : [0.665, 0.06, 0.965, 0.025, 0.62, 0.6, 0.925, 0.635];
mgPanels([{ P: mgSide(f, P), from: [0.5 * f, 0], ...L }], l);
};

// ── what a scene of his gets besides, at its images ──
// a storm: one letter more every few images, all round them, on the page (clear of the bars and of the count of blows, hud.js)
const mgStorm = (from, to, every) => {
const L = [],
S = [
[-0.6, -0.56, 0.12],
[0.6, -0.54, 0.13],
[-0.8, 0.46, 0.15],
[0.83, 0.4, 0.13],
[-0.84, -0.04, 0.11],
[0.85, -0.08, 0.12]
];
for (let t = from, i = 0; t < to; t += every, i++) {
const [x, y, z] = S[i % 6];
L.push([
t,
() =>
mgMark("da", 0, 0, z, {
on: [x, y],
l: 0.62,
pop: 0.06,
ro: rnd(-0.22, 0.1),
sk: 0.16,
out: 0.25,
rgb: i % 6 === 3 ? MG_RED : MG_INK
})
]);
}
return L;
};
const MG_SCENES = {
super: mgStorm(58, 168, 9),
// he falls from the sky, and he who waits does not look up
heaven: [[58, (p, v) => mgInset(p, { who: [v], where: () => [v.x, F0 + v.y - 760], vh: 2050, roll: 0.3 * p.f, lines: "fall" }, 0.66)]],
// one inch: the fist that touches him, the eyes of him who feels it
inch: [
[
16,
(p, v) => {
const h = ap(mgPlace(p), ...ap(p.body.flip, ...mgHand(p.body)[1])),
e = mgEye(v),
f = p.f,
tall = innerHeight > innerWidth * 1.1;
mgPanels(
[
{
P: mgSide(
f,
tall ? [-0.05, -0.02, 1.05, -0.02, -0.05, 0.56, 1.05, 0.48] : [-0.02, -0.03, 0.62, -0.03, -0.02, 1.03, 0.48, 1.03]
),
who: [v, p],
x: h[0],
y: h[1],
vh: 520,
roll: -0.1 * f,
from: tall ? [0, -0.7] : [-0.7 * f, 0]
},
{
P: mgSide(
f,
tall ? [-0.05, 0.575, 1.05, 0.495, -0.05, 1.02, 1.05, 1.02] : [0.637, -0.03, 1.02, -0.03, 0.497, 1.03, 1.02, 1.03]
),
who: [v],
x: e[0] - f * 10,
y: e[1] + 30,
vh: 420,
roll: 0.06 * f,
bg: "bare",
from: tall ? [0, 0.7] : [0.7 * f, 0],
wait: 0.07
}
],
0.46
);
}
],
[62, (p, v) => mgCrash(p, v.x, F0 - 850, 1.25, { hs: 22, word: "zun" })]
],
rain: mgStorm(8, 62, 8)
};
const mgExtras = c => {
const L = MG_SCENES[c.name];
if (!c.p.c.manga || !L) return;
c.mg = c.mg || 0;
while (c.mg < L.length && L[c.mg][0] <= c.t) L[c.mg++][1](c.p, c.v);
};

// ── the hooks of the picture (view.js) ──
const mgReset = () => {
MG = [];
mgHit = mgK = null;
mgA = 0;
};
// before anything is drawn: is there a page at all? raw: seconds of the clock, not of the fight
const mgFrame = dt => {
// the shaders and the sheet are made as the fight opens, not at the first blow (it would stop the picture for half a second)
if (me.c.manga || him.c.manga) {
MG_();
mgRim();
}
mgA = 0;
for (const p of [me, him]) {
p.print = Math.max(0, (p.print || 0) - dt);
p.arms = Math.max(0, (p.arms || 0) - dt);
}
if (mgHit && (mgHit.a += dt) > 0.12 && hs <= 0) mgHit = null;
if (mgK && (mgK.a += dt) > mgK.l) mgK = null;
// the great characters of common.js would lie over both of them: here the sounds are drawn
kan.style.visibility = mgWorld() ? "hidden" : "";
};
const mgBehind = view => mgDraw(view, true);
const mgBefore = (view, W, H, fb) => {
mgDraw(view, false);
if (mgK) mgDrawPanels(W, H, fb);
};
// one touch among many (a storm of fists): three strokes and the arm that brought it, never enough to hide anyone
const mgTouch = (x, y, r) => {
mgTicks(x, y, rnd(-0.6, 0.6) + (scene_ && scene_.p.f < 0 ? Math.PI : 0), 4, 2.6, r * 0.22, r * 0.75, 17, 0.11);
if (scene_) scene_.p.arms = 0.14;
};
// a line across everything, through a point
const mgStreak = (x, y, an, k, l) => {
const c = Math.cos(an) * 620 * k,
s = Math.sin(an) * 620 * k;
mgLine(x - c, y - s, x + c, y + s, 22 * k, { l, ti: 0.5, to: 0.48, rgb: MG_BARE, edge: 2.5 });
};

// ── Each in his own art: what his blows are made of when he wears it ──
// The second sheet of a fighter (<id>-front34-art.webp) is another way of drawing him; his light and what flies when he hits go
// with it. wear(id, on) lays these over his own figures (CH[id]), or gives them back.
Object.assign(SPR, { ink: 16, brush: 17, flake: 18, scrap: 19, px: 24, fern: 25, plate: 26, burin: 31 });
const artSprites = (g, at, r) => {
at("px", () => {
g.fillStyle = "#fff";
g.fillRect(-90, -90, 180, 180);
});
const blot = (n, a, b, w) => {
g.beginPath();
for (let i = 0; i <= n; i++) {
const t = (i / n) * TAU,
q = a + b * Math.pow(r(), w);
i
? g.quadraticCurveTo(Math.cos(t - Math.PI / n) * a * 0.86, Math.sin(t - Math.PI / n) * a * 0.86, Math.cos(t) * q, Math.sin(t) * q)
: g.moveTo(Math.cos(t) * q, Math.sin(t) * q);
}
g.fill();
};
// a blot of ink: its heart, the points it threw, drops around
at("ink", () => {
g.fillStyle = "#fff";
blot(17, 50, 46, 2.4);
for (let i = 0; i < 26; i++) {
const a = r() * TAU,
d = 70 + r() * 50,
z = 2 + r() * r() * 11;
g.beginPath();
g.ellipse(Math.cos(a) * d, Math.sin(a) * d, z * 1.7, z, a, 0, TAU);
g.fill();
}
});
// a flower of frost: six branches, each with its needles
at("fern", () => {
g.strokeStyle = "#fff";
g.lineCap = "round";
for (let i = 0; i < 6; i++) {
g.save();
g.rotate((i / 6) * TAU);
g.lineWidth = 5;
g.beginPath();
g.moveTo(0, 0);
g.lineTo(116, 0);
g.stroke();
for (let j = 1; j < 8; j++) {
const x = j * 14,
l = 40 * Math.sin((j / 8.4) * Math.PI) + 5;
g.lineWidth = 3.4 - j * 0.24;
g.beginPath();
g.moveTo(x + l * 0.62, -l * 0.8);
g.lineTo(x, 0);
g.lineTo(x + l * 0.62, l * 0.8);
g.stroke();
}
g.restore();
}
});
// a leaf engraved for a botanical plate: its outline, its veins, no colour of its own
at("plate", () => {
g.strokeStyle = "#fff";
g.fillStyle = "rgba(255,255,255,.2)";
g.lineWidth = 4;
g.beginPath();
g.moveTo(-112, 0);
g.bezierCurveTo(-50, -66, 46, -56, 114, 0);
g.bezierCurveTo(46, 56, -50, 66, -112, 0);
g.fill();
g.stroke();
g.beginPath();
g.moveTo(-122, 0);
g.lineTo(104, 0);
g.stroke();
g.lineWidth = 1.8;
for (let i = 0; i < 26; i++) {
const x = -96 + i * 7.6,
h = 46 * Math.sin(((x + 112) / 226) * Math.PI);
g.beginPath();
g.moveTo(x, 0);
g.lineTo(x + h * 0.6, -h * 0.86);
g.moveTo(x, 0);
g.lineTo(x + h * 0.6, h * 0.86);
g.stroke();
}
});
// a burst cut with the burin: rays that swell then taper, long and short by turns, nothing at the heart
at("burin", () => {
g.fillStyle = "#fff";
for (let i = 0; i < 44; i++) {
const a = (i / 44) * TAU,
a0 = 30 + (i % 2) * 12 + r() * 6,
a1 = [122, 74, 98, 66][i % 4] + r() * 6,
w = i % 2 ? 1.5 : 2.6,
c = Math.cos(a),
s = Math.sin(a),
m = lerp(a0, a1, 0.3);
g.beginPath();
g.moveTo(c * a0, s * a0);
g.lineTo(c * m - s * w, s * m + c * w);
g.lineTo(c * a1, s * a1);
g.lineTo(c * m + s * w, s * m - c * w);
g.fill();
}
});
// one stroke of a loaded brush, dry at its end
at("brush", () => {
for (let i = 0; i < 46; i++) {
const y = (i / 45 - 0.5) * 2,
h = 40 * Math.sqrt(1 - y * y * 0.8),
l = 122 - Math.pow(r(), 0.6) * (60 + 50 * Math.abs(y)),
x0 = -116 + 18 * y * y + r() * 8;
g.strokeStyle = `rgba(255,255,255,${0.55 + 0.45 * r()})`;
g.lineWidth = 2.2;
g.beginPath();
g.moveTo(x0, y * 34);
g.quadraticCurveTo(0, y * h - 8, l, y * 22 + 10);
g.stroke();
}
});
// gold leaf, creased
at("flake", () => {
g.fillStyle = "#fff";
g.beginPath();
[
[-70, -30],
[-20, -84],
[34, -60],
[88, -22],
[52, 18],
[66, 64],
[6, 50],
[-34, 82],
[-60, 30],
[-96, 8]
].forEach(([x, y]) => g.lineTo(x, y));
g.fill();
g.fillStyle = "rgba(120,90,40,.55)";
g.beginPath();
[
[-20, -84],
[10, -10],
[-34, 82],
[-4, 0]
].forEach(([x, y]) => g.lineTo(x, y));
g.fill();
g.beginPath();
[
[10, -10],
[88, -22],
[52, 18]
].forEach(([x, y]) => g.lineTo(x, y));
g.fill();
});
// a scrap of lit paper: a dyed edge, a bright middle, its wire
at("scrap", () => {
const P = [
[-92, -34],
[-30, -70],
[56, -52],
[98, 6],
[44, 60],
[-52, 66]
];
g.fillStyle = "#b9b0a8";
g.beginPath();
P.forEach(([x, y]) => g.lineTo(x, y));
g.fill();
const q = g.createRadialGradient(0, 0, 0, 0, 0, 80);
q.addColorStop(0, "#fff");
q.addColorStop(1, "rgba(255,255,255,0)");
g.fillStyle = q;
g.beginPath();
P.forEach(([x, y]) => g.lineTo(x * 0.92, y * 0.92));
g.fill();
g.strokeStyle = "#2a1410";
g.lineWidth = 7;
g.beginPath();
g.moveTo(-92, -34);
g.quadraticCurveTo(0, -14, 98, 6);
g.stroke();
});
};
// ── Tick's world when he is made of pixels: a clockwork evening of 320 by 180 points, its ground, and nothing smooth ──
let pixT = null;
const pixBack = (W, H, gy, al) => {
if (!pixT) {
const near = c => {
const t = tex(c);
for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.NEAREST);
return t;
},
C = ["#120c2c", "#1f1b58", "#2f2f86", "#5a3a94", "#93408c", "#cc4a74", "#ee7a5c", "#f8b45c"],
B = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5],
w = 320,
h = 180,
c = mk(w, h),
g = c.getContext("2d"),
r = R(64),
P = (x, y, cc, a = 1, b = 1) => {
g.fillStyle = cc;
g.fillRect(Math.round(x), Math.round(y), a, b);
};
for (let y = 0; y < h; y++)
for (let x = 0; x < w; x++) {
const v = Math.pow(y / h, 1.35) * 7.4 + (B[(y & 3) * 4 + (x & 3)] / 16 - 0.5) * 0.95;
P(x, y, C[Math.max(0, Math.min(7, Math.round(v)))]);
}
for (let i = 0; i < 70; i++) {
const y = r() * r() * 110,
x = r() * w;
P(x, y, i % 5 ? "#8fa0ee" : "#fffbea");
if (i % 11 === 0) {
P(x - 1, y, "#8fa0ee", 3);
P(x, y - 1, "#8fa0ee", 1, 3);
P(x, y, "#fffbea");
}
}
// the moon, its seas in flat tones: his great clock comes to stand before it
const disc = (X, Y, q, cc) => {
g.fillStyle = cc;
for (let y = -q; y <= q; y++) {
const a = Math.floor(Math.sqrt(q * q + q * 0.8 - y * y));
if (a >= 0) g.fillRect(X - a, Y + y, 2 * a + 1, 1);
}
},
X = 160,
Y = 74;
disc(X, Y, 52, "#b0508a");
disc(X, Y, 50, "#f6c98c");
disc(X - 3, Y + 3, 46, "#fff2cc");
disc(X - 7, Y + 6, 38, "#fffbea");
for (const [a, b, q] of [
[-18, -14, 9],
[-6, -21, 6],
[12, 8, 11],
[24, -6, 5],
[-14, 20, 6],
[2, -2, 4],
[20, 26, 4]
]) {
disc(X + a, Y + b, q, "#f3d9b4");
disc(X + a - 1, Y + b + 1, q - 2, "#f9e6c4");
}
// wheels behind the roofs
const gear = (X, Y, q, n, a, b) => {
for (let i = 0; i < n; i++) {
const t = ((i + 0.5) / n) * TAU;
disc(X + Math.round(Math.cos(t) * (q + 2)), Y + Math.round(Math.sin(t) * (q + 2)), Math.max(2, q >> 3), a);
}
disc(X, Y, q, a);
disc(X, Y, q - 3, b);
disc(X, Y, q >> 1, a);
disc(X, Y, q >> 2, b);
};
gear(30, 146, 34, 16, "#5a2a6c", "#7a3580");
gear(84, 164, 22, 12, "#74306c", "#93408c");
gear(286, 142, 38, 18, "#5a2a6c", "#7a3580");
gear(236, 166, 20, 12, "#74306c", "#93408c");
for (let x = 0; x < w;) {
const a = 10 + ((r() * 20) | 0),
b = 8 + ((r() * 26) | 0);
P(x, h - b, "#1a1140", a, b);
for (let i = 0; i < a + 4; i++) P(x - 2 + i, h - b - 1 - Math.min(i, a + 3 - i) / 3, "#120c2c", 1, 3);
if (r() < 0.7) P(x + 3, h - b + 5, "#f8b45c", 3, 3);
if (r() < 0.4) P(x + a - 6, h - b + 5, "#f0ae3c", 3, 3);
x += a;
}
const f = mk(320, 40),
q = f.getContext("2d");
for (let y = 0; y < 40; y++)
for (let x = 0; x < 320; x++) {
const z = 40 / (y + 7),
u = Math.floor(((x - 160) * z) / 13 + 400),
v = Math.floor(z * 2.6);
q.fillStyle = y < 1 ? "#fff2cc" : y < 2 ? "#93408c" : (u + v) & 1 ? "#2a2470" : "#1a1548";
q.fillRect(x, y, 1, 1);
}
pixT = { s: near(c), f: near(f) };
}
const z = Math.max(1, Math.ceil(Math.max(W / 320, gy / 180))),
w = 320 * z,
x = Math.round((W - w) / 2);
draw(pixT.s, [z, 0, x, 0, z, Math.round(gy - 180 * z)], 320, 180, 0, { al, far: 0.001 });
const b = Math.max(1, Math.ceil((H - gy) / 40));
draw(pixT.f, [Math.max(b, z), 0, Math.round((W - 320 * Math.max(b, z)) / 2), 0, b, Math.round(gy)], 320, 40, 0, { al, far: 0.001 });
};
const ARTS = {
// pixels: square sparks of brass that fall in steps, a star, a wheel
tick: {
px: 10,
glow: "240,174,60",
core: "255,251,234",
pop(p, x, y, k) {
popLcd("impact", x + rnd(-40, 40), y - 40, 0.95 + 0.75 * k, 0.2, 0);
for (let i = 0; i < 24 * k; i++) {
const a = rnd(0, TAU),
v = rnd(500, 2900);
P_("px", x, y, rnd(0.3, 0.75), pick([11, 16, 21, 26]) * (k > 1 ? 1.2 : 1), 8, {
add: 0,
fade: 9,
vx: Math.cos(a) * v,
vy: Math.sin(a) * v - 500,
g: 3000,
rgb: pick(["255,234,138", "240,174,60", "216,60,72", "255,251,234"]),
floor: 1
});
}
if (k > 1) for (let i = 0; i < 5; i++) popLcd(i % 2 ? "star" : "note", x + rnd(-420, 420), y - rnd(60, 620), 0.8, 0.3 + i * 0.05);
}
},
// ink: the paper shows for an instant, the brush crosses it, drops run along the blow
ronin: {
glow: "150,178,255",
core: "246,240,226",
brush: 1,
smear: [0.1, 0.12, 0.32],
shot: inkShot,
pop(p, x, y, k) {
if (k > 0.9) inkCut(x + p.f * 40, y, -0.75 * p.f + rnd(-0.3, 0.3), 760 * k, 0.8 * k, 0.42);
if (k > 1.1) blot_(x + p.f * rnd(60, 300), rnd(60, 110) * k);
const d = p.f,
L = { add: 0, fade: 4 };
P_("ink", x, y, 0.45, 400 * k, 560 * k, { ...L, rgb: "244,238,222", ro: rnd(0, 6), e: 0.3, back: 1 });
P_("ink", x + d * 90, y - 60, 0.5, 240 * k, 370 * k, { ...L, rgb: "26,31,78", ro: rnd(0, 6), e: 0.3, back: 1 });
P_("brush", x + d * 40, y + 60, 0.32, 330 * k, 430 * k, {
...L,
rgb: "244,238,222",
ro: (d > 0 ? 0 : Math.PI) + rnd(-0.8, -0.3),
asp: 1.6,
e: 0.2,
back: 1
});
P_("brush", x + d * 60, y + 80, 0.32, 300 * k, 400 * k, {
...L,
rgb: "30,38,92",
ro: (d > 0 ? 0 : Math.PI) + rnd(-0.7, -0.4),
asp: 1.5,
e: 0.2,
back: 1
});
for (let i = 0; i < 12 * k; i++) {
const a = rnd(-0.9, 0.7) + (d > 0 ? 0 : Math.PI),
v = rnd(900, 3000),
w = i % 4 === 0;
P_("splash", x, y, rnd(0.35, 0.8), rnd(9, 30) * k, 4, {
add: 0,
vx: Math.cos(a) * v,
vy: Math.sin(a) * v - 300,
g: 3400,
run: 0.03,
asp: 0.7,
rgb: w ? "214,52,38" : i % 2 ? "244,238,222" : "34,42,104",
floor: 6
});
}
}
},
// a printed page: ink, bare paper, tone, one red (manga.js)
tetsu: { glow: MG_GLOW, core: "248,244,234", manga: true },
// gold leaf and dust: it hangs in the air, turns, catches the light
kage: {
glow: "255,196,92",
core: "255,242,204",
steel: ["#b57d2e", "#fff0b8"],
lines: "226,172,72",
pop(p, x, y, k) {
const d = p.f;
P_("arc", x, y, 0.26, 200 * k, 360 * k, { rgb: "255,206,110", ro: (d > 0 ? 0 : Math.PI) + rnd(-0.6, 0.6), e: 0.25 });
for (let i = 0; i < 13 * k; i++) {
const a = rnd(-1.2, 1) + (d > 0 ? 0 : Math.PI),
v = rnd(400, 2100);
P_("flake", x, y, rnd(0.6, 1.5), rnd(12, 38) * k, rnd(8, 20), {
add: 0,
vx: Math.cos(a) * v,
vy: Math.sin(a) * v - 200,
g: 420,
drag: 2.6,
ro: rnd(0, 6),
vr: rnd(-9, 9),
asp: rnd(0.4, 1),
fade: 3,
rgb: i % 6 === 0 ? "214,58,44" : i % 5 === 0 ? "150,240,236" : i % 5 === 1 ? "255,176,220" : i % 3 ? "242,190,84" : "255,232,160"
});
}
for (let i = 0; i < 22 * k; i++) {
const a = rnd(0, TAU),
v = rnd(100, 1300);
P_("dot", x, y, rnd(0.4, 1.3), rnd(3, 7), 1, {
vx: Math.cos(a) * v,
vy: Math.sin(a) * v,
drag: 3,
g: 120,
rgb: i % 7 === 0 ? "150,240,230" : "255,214,120"
});
}
}
},
// the lantern shakes: its light swells, scraps of dyed paper, embers of its candles
goriki: {
glow: "255,150,60",
core: "255,236,170",
pop(p, x, y, k) {
const C = ["255,92,56", "255,206,84", "84,150,255", "120,214,130", "255,112,190"];
P_("glow", x, y, 0.45, 320 * k, 760 * k, { rgb: "255,176,84", al: 0.8, e: 0.3 });
for (let i = 0; i < 11 * k; i++) {
const a = rnd(-1.3, 0.9) + (p.f > 0 ? 0 : Math.PI),
v = rnd(500, 2300);
P_("scrap", x, y, rnd(0.7, 1.5), rnd(20, 52) * k, rnd(14, 30), {
add: 0,
vx: Math.cos(a) * v,
vy: Math.sin(a) * v - 420,
g: 900,
drag: 2,
ro: rnd(0, 6),
vr: rnd(-8, 8),
asp: rnd(0.5, 1),
fade: 3,
rgb: pick(C)
});
}
embers_(x, y, 16 * k, "255,170,80", { w: 200 * k, h: 200 * k });
}
},
// carved ice, lit from inside: the blow opens a flower of frost, splinters catch a warm light
hyoga: {
glow: "120,220,255",
core: "255,238,214",
pop(p, x, y, k) {
P_("fern", x, y, 0.5, 300 * k, 460 * k, { ro: rnd(0, 1), e: 0.18, rgb: "214,244,255", al: 0.9 });
P_("fern", x + rnd(-160, 160), y + rnd(-160, 160), 0.7, 120 * k, 210 * k, { ro: rnd(0, 1), e: 0.2, rgb: "150,214,255", al: 0.8 });
P_("glow", x, y, 0.4, 260 * k, 520 * k, { rgb: "255,170,96", al: 0.5, e: 0.3 });
chips_(x, y, (16 * k) | 0, 1700 * k);
}
},
// a botanical plate: engraved leaves, a wash of watercolour, gold dust of the paper's edge
utsubo: {
glow: "214,170,92",
core: "250,240,214",
lines: "160,120,64",
pop(p, x, y, k) {
const L = { add: 0, fade: 4 };
P_("ink", x, y, 0.5, 330 * k, 520 * k, { ...L, rgb: "246,236,208", al: 0.85, ro: rnd(0, 6), e: 0.25, back: 1 });
P_("ink", x + p.f * 90, y + 40, 0.55, 200 * k, 330 * k, { ...L, rgb: "150,84,116", al: 0.6, ro: rnd(0, 6), e: 0.25, back: 1 });
for (let i = 0; i < 10 * k; i++) {
const a = rnd(-1.2, 1) + (p.f > 0 ? 0 : Math.PI),
v = rnd(500, 2200);
P_("plate", x, y, rnd(0.6, 1.3), rnd(46, 110) * k, 26, {
...L,
vx: Math.cos(a) * v,
vy: Math.sin(a) * v - 260,
g: 700,
drag: 2.2,
ro: rnd(0, 6),
vr: rnd(-7, 7),
asp: rnd(0.6, 1),
rgb: ["70,60,48", "48,112,90", "120,58,92"][i % 3]
});
}
}
},
// an etching: the paper left bare around the blow, rays cut with the burin, curls of copper, one wash of rose
arnaud: {
engraved: 1, // (his needles, threads and star: arnaud.js)
glow: "226,120,134",
core: "250,242,224",
lines: "120,84,62",
pop(p, x, y, k) {
const L = { add: 0, fade: 4 };
P_("ink", x, y, 0.5, 300 * k, 470 * k, { ...L, rgb: "248,240,222", al: 0.9, ro: rnd(0, 6), e: 0.25, back: 1 });
P_("ink", x + p.f * 60, y + 30, 0.55, 170 * k, 300 * k, { ...L, rgb: "214,96,112", al: 0.5, ro: rnd(0, 6), e: 0.25 });
P_("burin", x, y, 0.4, 260 * k, 480 * k, { ...L, rgb: "44,32,26", ro: rnd(0, 6), e: 0.2 });
for (let i = 0; i < 9 * k; i++) {
const a = rnd(-1.1, 1) + (p.f > 0 ? 0 : Math.PI),
v = rnd(700, 2600);
P_("flake", x, y, rnd(0.4, 0.9), rnd(12, 34) * k, 10, {
...L,
vx: Math.cos(a) * v,
vy: Math.sin(a) * v - 300,
g: 2400,
drag: 1.6,
ro: rnd(0, 6),
vr: rnd(-12, 12),
asp: rnd(0.16, 0.4),
rgb: ["196,112,62", "236,170,112", "92,52,36"][i % 3]
});
}
}
},
// a still life in oil: thick dabs laid by the knife, the light of one candle on all of it
silverine: {
glow: "255,190,104",
core: "255,240,206",
lines: "214,150,72",
oil: 1, // (her table cloth is drawn in the game: in these colours, without ink)
pop(p, x, y, k) {
const L = { add: 0, fade: 4 };
P_("glow", x, y, 0.5, 300 * k, 700 * k, { rgb: "255,170,84", al: 0.7, e: 0.3 });
P_("brush", x + p.f * 130 * k, y, 0.22, 90 * k, 190 * k, {
...L,
rgb: "255,226,168",
ro: (p.f > 0 ? 0 : Math.PI) + rnd(-0.6, 0.3),
asp: 1.5,
e: 0.2
});
for (let i = 0; i < 13 * k; i++) {
const a = rnd(-1.2, 1) + (p.f > 0 ? 0 : Math.PI),
v = rnd(500, 2400);
P_(i % 3 ? "flake" : "brush", x, y, rnd(0.4, 1), rnd(16, 40) * k, 14, {
...L,
vx: Math.cos(a) * v,
vy: Math.sin(a) * v - 300,
g: 2300,
drag: 1.8,
ro: rnd(0, 6),
vr: rnd(-6, 6),
asp: rnd(0.5, 1.2),
rgb: ["250,232,196", "214,142,62", "124,40,46", "96,112,150"][i % 4]
});
}
SND.silver(0.7 * k, k > 1.3 ? 0.75 : rnd(0.94, 1.1));
}
},
// an indigo woodblock: the bare paper is his light, his water is cut in three blues (`wet`, fuchi.js), foam flies as claws
fuchi: {
glow: "150,190,222",
core: "255,250,236",
lines: "92,148,192",
wet: ["250,244,228", "142,184,214", "44,94,154", "16,29,72"],
pop(p, x, y, k) {
const L = { add: 0, fade: 4 };
P_("ink", x, y, 0.5, 330 * k, 500 * k, { ...L, rgb: "243,234,212", al: 0.9, ro: rnd(0, 6), e: 0.22, back: 1 });
P_("ink", x + p.f * 40, y + 20, 0.45, 210 * k, 330 * k, { ...L, rgb: "36,80,143", al: 0.85, ro: rnd(0, 6), e: 0.22, back: 1 });
drops_(x, y, ((9 + 3 * fuchiKit.left(p)) * k) | 0, 2100 * k, { an: p.f > 0 ? 0 : Math.PI, sp: 1.1, up: 280, s: 1.2 });
}
},
// an old icon: the engraved halo lights up where it lands, the leaf comes off in cracked flakes, with some cinnabar under it
varvara: {
glow: "240,190,92",
core: "255,248,226",
steel: ["#8a5a1c", "#fff3cc"],
lines: "206,148,62",
pop(p, x, y, k) {
P_("burin", x, y, 0.42, 200 * k, 470 * k, { rgb: "255,220,140", ro: rnd(0, 6), vr: 0.5 * p.f, e: 0.25 });
for (let i = 0; i < 15 * k; i++) {
const a = rnd(-1.2, 1) + (p.f > 0 ? 0 : Math.PI),
v = rnd(400, 2000);
P_("flake", x, y, rnd(0.6, 1.4), rnd(12, 40) * k, rnd(8, 18), {
add: 0,
vx: Math.cos(a) * v,
vy: Math.sin(a) * v - 240,
g: 700,
drag: 2.4,
ro: rnd(0, 6),
vr: rnd(-8, 8),
asp: rnd(0.35, 1),
fade: 3,
rgb: ["236,186,84", "255,232,166", "176,46,30", "206,148,62", "58,34,24"][i % 5]
});
}
for (let i = 0; i < 18 * k; i++) {
const a = rnd(0, TAU),
v = rnd(150, 1300);
P_("dot", x, y, rnd(0.4, 1.1), rnd(3, 7), 1, { vx: Math.cos(a) * v, vy: Math.sin(a) * v, drag: 3, g: 160, rgb: "255,246,214" });
}
}
},
// black lacquer: mother of pearl set in it, gold dust over it (`brine`: his sea in these colours, heike.js)
heike: {
glow: "150,226,214",
core: "255,246,220",
lines: "214,170,92",
brine: ["#100c18", "#33304a", "#7fb4ae", "#f3e2b4"],
pop(p, x, y, k) {
const L = { add: 0, fade: 4 };
P_("glow", x, y, 0.45, 260 * k, 620 * k, { rgb: "255,206,120", al: 0.6, e: 0.3 });
for (let i = 0; i < 12 * k; i++) {
const a = rnd(-1.2, 1) + (p.f > 0 ? 0 : Math.PI),
v = rnd(600, 2500);
P_("flake", x, y, rnd(0.45, 1), rnd(16, 44) * k, 12, {
...L,
vx: Math.cos(a) * v,
vy: Math.sin(a) * v - 320,
g: 2300,
drag: 1.7,
ro: rnd(0, 6),
vr: rnd(-10, 10),
asp: rnd(0.4, 1),
rgb: ["176,240,226", "240,196,226", "250,240,214", "28,20,34"][i % 4]
});
}
for (let i = 0; i < 26 * k; i++) {
const a = rnd(0, TAU),
v = rnd(200, 1500);
P_("glow", x + rnd(-60, 60), y + rnd(-60, 60), rnd(0.5, 1.3), rnd(8, 18), 5, {
vx: Math.cos(a) * v,
vy: Math.sin(a) * v - 200,
g: 500,
drag: 2.6,
rgb: i % 4 ? "255,206,112" : "255,244,210",
al: 0.95
});
}
}
}
};
const wear = (id, on) => {
const F = CH[id],
A = ARTS[id];
if (!A || !F) return;
if (!F.plain) {
F.plain = {};
for (const k in A) F.plain[k] = F[k];
}
Object.assign(F, on ? A : F.plain);
};

// ── The rules: states, inputs, hits, parries, scenes ──
const F0 = 1480,
ARENA = 2100,
GRAV = 6400;
// a jump: how high, for a fighter whose `jump` is 2400; fast up, a breath at the top, faster down
const JUMP_H = 1230,
G_UP = 15600,
G_TOP = 9500,
G_DOWN = 17400;
const airG = p => (p.hop ? GRAV * 1.28 : p.vy < -800 ? G_UP : p.vy < 700 ? G_TOP : G_DOWN);
const KI_MAX = 300;
let me,
him,
shots = [],
traps = [],
fx = [],
hs = 0,
shk = 0,
slowF = 0,
slowK = 1,
clk = 0,
phase = "off",
pt = 0,
round = 1,
timer = 90,
scene_ = null,
cine = null,
ink = 0,
inkT = 0,
dim = 0,
dimT = 0,
redMoon = 0,
mode = "vs",
level = 1,
wash_ = 0,
washRGB = "255,255,255";
const cam = { x: 0, y: 0, v: 0.36, fx: 0, fy: 760, z: 0, punch: 0 };
const other = p => (p === me ? him : me),
looks = {},
scaleOf = p => p.c.scale || 1; // his size of the moment, for one whose body changes (`forms`, postures.js); 1 for all the others
// ── what only he can do: `kit` in his file, all of it optional ──
//   ask(p, o, c)          a command he gives, before the common rules: true when it was his own, "wait" to keep the key for the images to come
//   step(p, o, d, r)      once per step: d in his own time, r the real one (never during a staged move)
//   touch(p, o, m, g)     a blow of his met the other one (g: on his guard); hurt(p, o, m): one met him
//   ward(p, o, m, front, shot)   a blow no guard stopped is about to hurt him: true when what he wears took it (front: it comes from before him)
//   draw(p, o, g, t)      over the picture
//   headless(p, o, H)     the final blow took his head (H: how it flies)
//   play(p, o, a, c, d)   the computer playing him; against(p, o, a, c, d): the computer (o) facing him. Both change what it asks (c)
// What it remembers is in p.k, empty at each round. p.kitN counts what it did, for sim.mjs.
const kit_ = (p, n, ...a) => {
const k = p.c.kit;
return k && k[n] ? k[n](p, other(p), ...a) : undefined;
};
const did = (p, n) => (p.kitN[n] = (p.kitN[n] || 0) + 1);
const stepKits = d => {
for (const p of [me, him]) if (!scene_) kit_(p, "step", d * rate(p), d);
};
// what the computer asks, then what his mechanic and the other one's change in it
const thinks = (p, a, d) => {
const c = think(p, a, d);
if (!scene_) {
kit_(p, "play", a, c, d);
kit_(other(p), "against", a, c, d);
}
// a high blow would pass over one so small (varvara.js, her last body): he strikes lower. A beginner does not see it
if (level && c.cmd && p.y === 0) {
const o = other(p),
n = c.cmd.id,
skill = /^sp\d/.test(n),
m = p.c.mv[skill ? n + (c.cmd.s || 0) : (c.down ? "c" : "") + n];
if (m && m.hi && o.y === 0 && (o.c.tall || 1420) < band(p, m)[0]) {
if (skill) c.cmd.id = "sp1";
else c.down = true;
}
}
return c;
};
const makeFighter = (id, x, f) => {
const c = buildFighter(id);
return {
id,
c,
x,
y: 0,
vx: 0,
vy: 0,
f,
hp: c.hp,
max: c.hp,
ki: 0,
gd: 100,
wins: 0,
st: "idle",
po: "stand",
anim: c.po.stand,
s: 0,
bt: 9,
bl: 1,
walk: 0,
inv: 0,
stunT: 0,
combo: 0,
comboDmg: 0,
jug: 0,
cd: 0,
air: {},
buf: null, // the key waiting for its turn, and those behind it
next: [],
c0: {},
body: makeBody(looks[id]),
rope: c.chain ? makeRope() : null,
q: { ...FULL },
qf: { ...FULL },
lastX: 0,
whirl: 0,
trail: [],
ghosts: [],
gT: 0,
push: 0,
on: true,
parT: 99,
hitT: 0,
x0: x,
k: {},
kitN: {},
seen: 0
};
};
// another of his bodies, until the round ends: what he is doing goes on in it
const become = (p, i) => {
const c = p.c.forms[i],
m = p.mv;
if (m && p.c.mv[m.key] === m) p.mv = c.mv[m.key];
p.c = c;
p.trail.length = 0;
};
// a new pose, reached from the one he is in over `bl` frames
const play_ = (p, anim, bl = 4) => {
Object.assign(p.qf, p.q);
p.bl = bl;
p.bt = 0;
p.anim = anim;
p.s = 0;
p.lastX = 0;
p.trail.push(null);
};
const setSt = (p, st, po, bl) => {
p.on = true;
p.st = st;
p.mv = null;
p.stT = 0;
if (st !== "hit") p.wallT = 0; // a bounce off the wall is owed for this blow only
if ((po && p.po !== po) || st === "block" || st === "hit") {
p.po = po;
play_(p, p.c.po[po], bl);
}
};
const down_ = p => p.st === "down" || p.st === "rise" || p.st === "lose";
// a blow again without its wind-up: a guard counter, a riposte
const quick = (p, m, st, o) => {
const h = { ...m, ...o, cut: m.st - st };
startMove(p, h);
jumpTo(p, h.cut);
};
// straight to an image of what he is doing, without the ground it covered before
const jumpTo = (p, s) => {
p.s = s;
p.lastX = evalAnim(p.anim, s, {}).x;
};
const free = p => p.st === "idle" || p.st === "run" || p.st === "skid" || p.st === "crouch" || p.st === "guard";
const say4 = (p, s, cls) => UI.word(p, s, cls);
const washIt = (rgb, a) => {
washRGB = rgb;
wash_ = Math.max(wash_, a);
};
// what flies off: 'hot' sparks, 'petal', 'dust' (painted smoke), 'ink' (effects.js draws them)
const spk = (x, y, n, v, c, up = 0, g) => {
if (c === "hot") sparks_(x, y, n, v * 1.5, "255,206,130", { up });
else if (c === "petal") petals_(x, y, n, v, { up, g: g === undefined ? 700 : g * 0.5 });
else if (c === "dust" && scene_ && scene_.D.dust)
scene_.D.dust(x, y, n, v); // (a scene indoors: no dust there, varvara.js)
else if (c === "dust") smoke_(x, y, Math.ceil(n * 0.42), v * 1.2, { s: n > 20 ? 130 : 90, up: up * 0.7, flat: y > F0 - 60 ? 1 : 0 });
else
for (let i = 0; i < n; i++) {
const a = Math.random() * TAU,
s = v * rnd(0.3, 1.4);
P_("splash", x, y, rnd(0.4, 0.9), rnd(8, 24), 4, {
vx: Math.cos(a) * s,
vy: Math.sin(a) * s - up,
g: 3000,
run: 0.03,
asp: 0.8,
add: 0,
rgb: "200,16,40",
floor: 6
});
}
};
// a blow that lands: a star of light, its colour around it, for five images; then what flies off
const star_ = (x, y, r, rgb, an = 0, l = 0.13) => {
if (rgb === MG_GLOW) return mgTouch(x, y, r);
const P = [],
n = 11,
k = rnd(0, 9);
for (let i = 0; i < n * 2; i++) {
const a = (i / n) * Math.PI,
o = i % 2 ? 0.26 : 0.55 + 0.45 * Math.abs(Math.sin(k + i * 2.4));
P.push(Math.cos(a) * o * (1 + 0.5 * Math.abs(Math.cos(a))), Math.sin(a) * o * 0.8);
}
fxHit(x, y, r / 300, rgb, Math.cos(an) < 0 ? -1 : 1);
if (r > 450) {
wave_(x, y, r / 900, 0.45);
jolt_(x, y, r / 900);
}
fx.push({ c: "star", x, y, r, rgb, an, a: 0, l, P });
};
const line_ = (x, y, an, k, rgb = "255,150,196", l = 0.4) =>
rgb === MG_GLOW
? mgStreak(x, y, an, k, l)
: rgb === SUMI_
? inkCut(x, y, an, 1150 * k, k, l + 0.15)
: fx.push({ x, y, an, k, a: 0, l, c: "line", rgb });
const ring = (x, y, r, rgb = "255,240,210", l = 0.42, flat = 1) =>
rgb === MG_GLOW
? mgMark("hoop", x, y, r * 0.3, { grow: r * 0.7, flat, l, ro: rnd(0, 6) })
: fx.push({ x, y, r, a: 0, l, c: "ring", rgb, flat });
const quake = (p, at, k) => {
const x = p.x + p.f * at;
shk = Math.max(shk, k);
SND.drum(1);
SND.boom(k / 40);
fxGround(x, cl(k / 26, 0.6, 1.5));
jolt_(x, F0 - 200, k / 40);
};
const shoot = (p, o) => {
shots = shots.filter(q => q.own !== p);
shots.push({ own: p, x: p.x + p.f * 420, f: p.f, t: 0, life: 1.6, ...o });
SND.swish(1);
};
const gain = (p, k) => {
p.ki = Math.min(KI_MAX, p.ki + k);
};
// what a blow makes where it meets a body: a fist or a foot thuds, a blade cuts
const bang = (p, x, y, k, m) => {
if (p.c.manga) return mgBang(p, x, y, k, m);
const dir = p.f,
h = [].concat(m.hit || "W")[0],
blunt = (h !== "W" && h !== "C" && h !== "T") || p.c.blunt;
// (mark: a flurry at the face makes smaller stars, so that the face stays seen)
star_(x, y, (blunt ? 330 : 270) * k * (m.mark || 1), p.c.glow, blunt ? 0 : -0.6 * dir);
if (blunt) {
SND.fist(k);
ring(x, y, 330 * k * (m.mark || 1), "255,236,214", 0.28);
spk(x, y, (10 * k) | 0, 1500, "hot", 160);
if (!m.mark) spk(x, y, 6, 700, "dust", 160);
} else {
SND.flesh();
SND.steel(0.25 * k);
line_(x, y, m.up ? 1.25 * dir : m.low ? 0.1 : -0.65 * dir + rnd(-0.2, 0.2), k > 1.3 ? 1.7 : 1.05, p.c.glow);
spk(x, y, (14 * k) | 0, 1500, "petal", 320, 500);
}
for (let i = 0; i < 5 * k; i++) {
const a = rnd(-0.9, 0.9) + (dir > 0 ? 0 : Math.PI),
v = rnd(1200, 3000);
fx.push({
x,
y,
vx: Math.cos(a) * v,
vy: Math.sin(a) * v - 300,
g: 3800,
a: 0,
l: rnd(0.25, 0.5),
c: "drop",
w: rnd(8, 20) * k,
rgb: p.c.glow
});
}
if (k > 1.3) {
SND.drum(0.7);
wave_(x, y, 0.4 * k, 0.4);
jolt_(x, y, 0.5 * k);
}
if (p.c.pop) p.c.pop(p, x, y, k);
};
// ── blows ──
// crouched, a fighter is two thirds of his height: a high blow (`hi` in his file) goes over his head
const heights = o => {
const y = -o.y;
if (down_(o)) return null;
const T = o.c.tall || 1420;
return [
y,
y + (o.st === "crouch" || o.po === "cguard" || o.po === "cblock" || (o.mv && o.mv.key[0] === "c") ? T * (o.c.duck || 0.7) : T)
];
};
const band = (p, m) => {
const y = -p.y,
z = scaleOf(p);
return m.hi
? [y + 1100 * z, y + 1900 * z]
: m.air
? [y - 420 * z, y + 1150 * z]
: m.low
? [0, 170 * z]
: m.up
? [250 * z, 2300 * z]
: m.over
? [0, 1500 * z]
: m.kick
? [y + 300 * z, y + 1250 * z]
: [y + 260 * z, y + 1330 * z];
};
// a blow that goes through him hits all it crossed since it started (fromX), even in one image
const touches = (p, o, m) => {
if (m.beam) return beamHits(p, o, m);
let d = (o.x - p.x) * p.f;
if (m.through && d < 0 && (o.x - p.fromX) * p.f > 0) d = 0;
const h = heights(o),
b = band(p, m);
return h && d > -140 && d < (m.reach || 900) + (o.c.hurt || 150) && h[0] < b[1] && h[1] > b[0];
};
const facing = (o, x) => (x - o.x) * o.f >= -60;
// whoever holds back is behind his guard. Only what comes from above gets over one who crouches; a low blow under one who stands wears his guard out
// it went over his head: he ducks a little lower, and what he answers with in the next moment hits harder
const ducks = (o, x) =>
o.y === 0 &&
(o.st === "crouch" || (o.st === "block" && o.po === "cblock") || (o.st === "move" && o.mv && o.mv.key[0] === "c")) &&
Math.abs(x - o.x) < (o.c.hurt || 150) + 160;
const ducked = (o, p) => {
o.duckT = 0.75;
o.dipV = 1500;
gain(o, 8);
SND.swish(1.3);
const y = F0 - 1120;
for (let i = 0; i < 5; i++)
P_("streak", o.x + rnd(-260, 260), y + rnd(-70, 90), rnd(0.16, 0.3), rnd(26, 46), 4, {
vx: p.f * rnd(1800, 3200),
run: 0.05,
rgb: p.c.glow
});
say4(o, "Ducked", "good");
};
const canGuard = (o, m) =>
(m.behind ? !!o.c0 && o.c0.dir === o.f : o.back) && o.y === 0 && (free(o) || o.st === "block") && (m.low || !o.low || !(m.air || m.over));
const endCombo = p => {
const o = other(p);
if (p.combo > 1) UI.comboEnd(p);
p.combo = 0;
p.comboDmg = 0;
o.jug = 0;
};
const hurt = (p, o, dmg, raw) => {
const k = raw ? 1 : Math.max(0.28, 1 - 0.1 * Math.max(0, p.combo - 2));
const d = Math.max(1, Math.round(dmg * k * (p.c.power || 1) * (p.weak || 1) * (raw ? 0.8 : 0.72)));
if (mode !== "train" || o === me) o.hp -= d;
p.comboDmg += d;
if (mode === "train" && o === me) o.hp = Math.max(o.hp, 1);
return d;
};
const clash = (x, y, k = 1) => {
sparks_(x, y, (34 * k) | 0, 3900, "255,206,130", { up: 200 });
P_("flare", x, y, 0.24, 260 * k, 420 * k, { ro: 0.4 });
P_("glow", x, y, 0.35, 260 * k, 520 * k, { rgb: "255,214,150" });
wave_(x, y, 0.45 * k, 0.35);
jolt_(x, y, 0.55 * k);
ring(x, y, 300 + 230 * k, "255,232,180");
line_(x, y, 1.2 + rnd(-0.4, 0.4), 0.9 * k, "255,214,140");
};
// a blow lands. shot: the wave, quake or trap that carries it
const land = (p, o, m, shot) => {
const sx = shot ? shot.x : p.x,
cx = o.x + o.f * 60,
z = scaleOf(o),
cy = F0 + o.y - z * (m.low ? 260 : m.up ? 1050 : m.kick ? 760 : 820),
front = facing(o, !shot && m.through ? p.fromX : sx),
dir = shot ? shot.f || p.f : p.f;
// nothing lands on one who already lost, nor in the middle of a scene
if (phase !== "fight" || scene_) return false;
if (o.flurry > 0) return false;
if (o.inv > 0) {
if (o.st === "bdash" && !o.dodged) {
o.dodged = true;
slowF = 0.12;
slowK = 0.4;
say4(o, "Dodge");
gain(o, 14);
}
return false;
}
// his counter stance turns the blow back
const cw = o.mv && o.mv.counter;
if (cw && !shot && front && o.s >= cw[0] && o.s <= cw[1]) {
riposte(o, p, o.mv);
return true;
}
// the parry
if (o.st === "parry" && front && o.stT <= (o.held ? 22 : 11)) {
beat(o, p, m, cx, cy, shot);
return true;
}
// through the armour of a heavy move
const ar = o.mv && o.mv.armor;
if (ar && o.s >= ar[0] && o.s <= ar[1] && !m.super && !o.arm) {
o.arm = true;
hurt(p, o, m.dmg * 0.7);
if (o.hp <= 0) {
ko(p, o, m);
return true;
}
hs = 6;
shk = 8;
spk(cx, cy, 24, 1500, "hot", 100);
SND.steel(0.7);
o.flash = 1;
say4(o, "Armoured");
return true;
}
if (canGuard(o, m)) {
const big = m.big || m.super,
poor = m.low && !o.low;
// (gd: what one blow of a throw in several parts takes, so that together they take what a `multi` does)
o.gd -= (m.gd || (m.multi ? 36 / m.multi : big ? 24 : m.rank > 1 ? 14 : 8)) * (poor ? 2 : 1) * (o.c.frail || 1);
hs = big ? 7 : 4;
shk = big ? 10 : 5;
const y = F0 - z * (m.low ? 300 : 880);
spk(o.x + o.f * 170, y, big ? 30 : 16, 1500, "hot", 120);
SND.steel(big ? 1 : 0.65);
P_("arc", o.x + o.f * 120, y, 0.24, big ? 330 : 240, big ? 470 : 350, { rgb: o.c.glow, ro: o.f > 0 ? 0 : Math.PI, e: 0.3 });
if (m.rank > 3 || poor) hurt(p, o, m.dmg * 0.12, 1);
if (o.hp <= 0) {
ko(p, o, m);
return true;
}
gain(p, 6);
gain(o, 4);
if (!shot) kit_(p, "touch", m, true);
o.push = dir * (big ? 1150 : 720);
if (o.gd <= 0) {
o.gd = 55;
setSt(o, "hit", "stun", 3);
o.stunT = 66;
hs = 14;
shk = 20;
ring(cx, cy, 700, "255,190,90");
say4(o, "Guard broken", "bad");
SND.drum();
return true;
}
o.stunT = m.bs || 13;
setSt(o, "block", o.low ? "cblock" : "block", 2);
return true;
}
// what he wears takes it (heike.js: his shell)
if (kit_(o, "ward", m, front, shot)) return true;
// it hurts
const late = p.combo === 0 && o.st === "move" && o.mv && !o.mv.counter && o.y === 0 && o.s > o.mv.st + (o.mv.ac || 0) + 2;
const wrong = p.combo === 0 && o.back && o.y === 0 && (free(o) || o.st === "block") && o.low && (m.air || m.over);
const counter = p.combo === 0 && (p.duckT > 0 || (o.mv && !o.mv.counter && o.s < o.mv.st + (o.mv.ac || 0) && o.y === 0));
p.duckT = 0;
o.free = 0;
p.combo++;
p.cdT = 0;
const d = hurt(p, o, m.dmg * (counter ? 1.2 : 1));
gain(p, m.rank > 3 ? 9 : 7 + m.rank * 3);
gain(o, 5 + m.rank * 2);
if (p.c.struck) p.c.struck(p, o, m, d);
kit_(o, "hurt", m);
if (!shot) kit_(p, "touch", m, false);
UI.combo(p);
const big = m.big || m.super || m.rank > 3;
hs = big ? 11 : m.rank > 1 ? 8 : 6;
shk = Math.max(shk, big ? 20 : 9);
cam.punch = big ? 1 : 0.45;
o.flash = 1;
if (counter) {
hs += 6;
say4(p, "Counter!", "good");
} else if (late) {
hs += 3;
say4(p, "Punish", "good");
} else if (wrong) say4(o, "Guard high", "bad");
bang(
p,
cx - dir * 40,
p.b && !shot && m.hit ? cl(at2(p, p.b, strikeAt(p.b, [].concat(m.hit)[0], p.c.weapon))[1], cy - 420 * z, cy + 420 * z) : cy,
big ? 1.6 : m.rank > 1 ? 1.15 : 0.85,
m
);
if (o === me) washIt("190,0,30", 0.16);
if (
m.cine &&
(shot ? o.y === 0 && !me.ts && !him.ts : p.mv === (m.of || m)) &&
(!m.multi || (m.last && m.last.stage)) &&
p.c.scenes &&
p.c.scenes[m.cine]
) {
const left = o.hp;
p.touched = true;
if (shot) p.y = 0; // (he may have jumped since it left his hands)
startScene(p, m.cine, { dmg: m.dmg, name: m.name, left });
return true;
}
const st = Math.max(9, (m.hs || 18) + (counter ? 8 : 0) - Math.max(0, p.combo - 5));
o.push = o.y < 0 ? dir * 420 : dir * (m.push || (big ? 820 : 520));
o.f = sx > o.x ? 1 : -1;
if (m.pull) {
const to = p.x + p.f * m.pull,
k = (to - o.x) * 8.6;
o.push = k;
o.pulled = 1;
}
if (o.iced > 0) shatter(p, o, m);
const lift = m.launch || ((o.y < 0 || m.kd) && -(m.kd && o.y === 0 ? 1050 : 1150));
if (o.hp <= 0) {
ko(p, o, m);
return true;
}
if (lift) {
o.jug++;
o.vy = m.spike && o.y < 0 ? 2300 : lift * (o.jug > 5 ? 0.55 : m.launch && !m.air ? 1.2 : 1);
o.y = Math.min(o.y, -2);
o.vx = dir * (m.kd ? 620 : m.spike ? 500 : 300);
o.push = 0;
setSt(o, "juggle", "fly", 3);
if (o.jug > 7) o.inv = 1.2;
} else {
setSt(o, "hit", o.low && o.st === "crouch" ? "hitC" : m.low || m.kick ? "hitL" : "hitH", 2);
o.stunT = st;
o.wallT = m.wall ? 1 : 0;
if (m.wall) {
o.stunT = Math.max(st, 34);
}
}
if (m.frost) chill(p, o);
return true;
};
// ── the parry: his blade beaten aside, everything stops ──
const beat = (o, p, m, cx, cy, shot) => {
const perfect = o.stT <= 5 && !o.held,
k = m.low ? 2 : m.up || m.air || m.over ? 1 : (o.beat = ((o.beat || 0) + 1) % 3),
y = F0 - scaleOf(o) * (m.low ? 420 : m.over || m.air ? 1220 : 860),
x = o.x + o.f * 330 * scaleOf(o);
setSt(o, "beat", "beat" + k, 1);
o.inv = 0.1;
gain(o, perfect ? 46 : 20);
o.gd = Math.min(100, o.gd + (perfect ? 30 : 10));
clash(x, y, perfect ? 2 : 1);
spk(x, y, perfect ? 26 : 10, 1300, "petal", 240, 420);
SND.steel(perfect ? 1.3 : 0.9);
if (perfect) {
hs = 17;
shk = 15;
dim = 0.72;
cam.punch = 1.5;
cam.fx = x;
ring(x, y, 1100, o.c.glow, 0.6);
ring(x, y, 640, "255,255,255", 0.4);
line_(x, y, 0.5, 1.8, o.c.glow, 0.5);
line_(x, y, -0.9, 1.6, "255,255,255", 0.5);
kanji("弾", "#ffe9a8", 420);
say4(o, "Perfect parry", "good");
UI.count(o, "parry");
SND.bell();
o.free = 10;
if (!shot) {
setSt(p, "hit", "recoil", 2);
p.stunT = 44;
p.push = -p.f * 560;
p.vx = 0;
if (p.y < 0) {
p.vy = -900;
setSt(p, "juggle", "fly", 3);
}
}
} else {
hs = 9;
shk = 9;
dim = Math.max(dim, 0.3);
say4(o, "Parry");
o.free = 13;
if (!shot && p.y === 0) {
p.push = -p.f * 620;
}
}
};
const riposte = (o, p, m) => {
o.f = p.x > o.x ? 1 : -1;
hs = 20;
shk = 12;
dim = 0.85;
cam.punch = 1.4;
SND.steel(1.2);
SND.bell();
clash(o.x + o.f * 300, F0 - 820, 1.6);
kanji("返", "rgb(" + o.c.glow + ")", 420);
say4(o, m.name, "good");
o.inv = 0.35;
p.vx = 0;
if (m.staged && o.c.scenes && o.c.scenes[m.staged]) {
hs = 8;
startScene(o, m.staged, { dmg: m.cdmg });
return;
}
quick(o, o.c.mv[m.back || "H"], 5, { key: "H", dmg: m.cdmg, rank: 4, kd: 1, reach: 1700, big: 1, through: 1, hs: 30, ghost: 1 });
p.vx = 0;
setSt(p, "hit", "recoil", 2);
p.stunT = 30;
};
const ko = (p, o, m) => {
o.hp = 0;
p.ki = Math.min(KI_MAX, p.ki + 20);
const last = p.wins >= 1 || mode === "sudden";
// the last round is won standing: he staggers, waiting for the final blow
if (last && phase === "fight" && !scene_ && mode !== "train") {
phase = "finish";
pt = 0;
o.y = o.vy = o.vx = 0;
setSt(o, "dizzy", "stun", 4);
hs = 16;
slowF = 0.6;
slowK = 0.35;
shk = 24;
dim = 0.5;
washIt("255,255,255", 0.7);
p.push = 0;
forget(p, o);
UI.finish(p);
SND.drum(1.3);
SND.bell();
return;
}
endRound(p, o, m);
};
let wonBy = null;
// fly: false for one who is already on the ground, or whom nobody touched
const endRound = (p, o, m, fly = true) => {
if (phase === "ko") return;
phase = "ko";
pt = 0;
wonBy = p;
p.wins++;
UI.marks();
hs = 20;
slowF = 1.3;
slowK = 0.28;
shk = 34;
washIt("255,255,255", 0.85);
kanji("斬", "#d3122b", 900);
SND.drum(1.3);
SND.steel();
UI.koName(p);
if (!scene_ && fly) {
o.vy = -1500;
o.y = Math.min(o.y, -2);
o.vx = p.f * 780;
setSt(o, "juggle", "fly", 3);
}
};
// ── the perfect dodge: at the last moment before the blow, time slows for the other one, and every blow is his ──
// would he be struck within w images?
const danger = (p, w) => {
const o = other(p),
m = o.mv;
if (o.st === "move" && m && !m.noHit && !m.counter && !m.grab && !o.still) {
const left = m.st - o.s,
d = (p.x - o.x) * o.f;
if (left <= w && o.s <= m.st + (m.ac || 0) * 0.6 && d > -260 && d < (m.reach || 900) + (p.c.hurt || 150) + 240) return true;
}
return (
shots.some(q => q.own === o && (p.x - q.x) * q.f > -60 && ((Math.abs(p.x - q.x) - 230) / q.v) * 60 < w) ||
traps.some(q => q.own === o && q.t > 0.72 - w / 60 && q.t < 0.8 && Math.abs(q.x - p.x) < 400)
);
};
const DODGE = [14, 11, 9];
const evade = p => {
const o = other(p);
setSt(p, "evade", "evade", 1);
p.inv = 0.6;
p.flurry = 1.9;
traps = traps.filter(q => q.own !== o); // the trap he has just dodged will not wait for him
o.ts = 2.3;
o.tk = 0.085;
slowF = 0.34;
slowK = 0.2;
hs = 3;
cam.punch = 1;
washIt("150,205,255", 0.55);
gain(p, 34);
p.gT = 0.7;
SND.slowIn();
SND.bell();
p.aura = 2;
wave_(p.x, F0 - 760, 1.2, 0.8);
jolt_(p.x, F0 - 760, 1);
P_("flare", p.x, F0 - 1100, 0.4, 500, 700, { rgb: "190,225,255" });
ring(p.x, F0 - 760, 980, "170,215,255", 0.5);
kanji("見", "#bfe2ff", 420);
say4(p, "Perfect dodge", "good");
UI.count(p, "dodge");
};
// ── moves ──
const startMove = (p, m) => {
p.fromX = p.x;
p.st = "move";
p.po = "";
p.mv = m;
p.stT = 0;
p.hits = 0;
p.over = 0;
p.touched = false;
p.arm = false;
p.evI = 0;
play_(p, m.anim, m.rank > 1 ? 4 : 2);
if (p.y === 0) p.vx = 0;
if (m.inv) p.inv = 0;
if (m.name && m.rank === 4) {
UI.move(p, m.name);
SND.swish(0.5);
}
if (m.ghost || m.rank >= 4) p.gT = 0.3;
// the stronger form costs a bar
if (m.ex && !m.cut) {
const y = F0 + p.y - 760 * scaleOf(p);
p.ki = Math.max(0, p.ki - 100);
p.flash = 1;
p.gT = 0.6;
hs = Math.max(hs, 5);
dim = Math.max(dim, 0.55);
ring(p.x, y, 760, p.c.glow, 0.36);
spk(p.x, y + 60, 22, 1500, "hot", 300);
SND.star(3);
SND.drum(0.6);
p.aura = 0.8;
fxCharge(p.x, y, 26, p.c.glow, 0.22);
P_("flare", p.x, y - 140, 0.3, 420, 520, { rgb: p.c.glow });
wave_(p.x, y, 0.5, 0.4);
jolt_(p.x, y, 0.6);
}
};
const pickMove = (p, c) => {
const d = p.c0,
b = c.id,
V = p.c.mv;
if (/^sp\d$/.test(b)) return p.y < 0 ? V.jS : V[b + (c.s || 0)];
if (p.y < 0) return b === "S" ? V.jS : V["j" + b] || (b === "jL" ? V.jL : null);
if (b === "H" && d.dir === p.f && !d.down) return V.fH;
return V[(d.down ? "c" : "") + b] || V[b];
};
const cancels = (p, m) => {
const a = p.mv;
if (!a || a.noHit || a.rank >= 4) return false;
// a technique also comes out of a blow that met nothing, once it is over
if (!p.touched) return m.rank === 4 && p.s > a.st + a.ac;
if (p.s > a.st + a.ac + (m.rank > 3 ? 12 : 9)) return false;
return (
m.rank > a.rank ||
(m.rank === a.rank &&
(a.rank === 1 ? (p.chain < 3 && m.key !== a.key) || (a.key === "L" && p.chain < 3) : !!a.kick !== !!m.kick && p.chain < 2))
);
};
const doCmd = (p, c) => {
const o = other(p),
air = p.y < 0,
sp = /^sp\d/.test(c.id);
const own = phase === "fight" && !scene_ && kit_(p, "ask", c);
if (own) return own !== "wait";
// the same key again after a blow that landed: what this blow leads to (`next`)
if (c.id === "H" && p.st === "move" && p.mv.next && p.touched && p.s <= p.mv.st + p.mv.ac + 14) {
const m = p.c.mv[p.mv.next];
startMove(p, m);
jumpTo(p, m.st - 10);
return true;
}
// his moment: any blow after a perfect dodge
if (p.flurry > 0 && !air && phase === "fight" && (sp || /^[LMHK]$/.test(c.id)) && (free(p) || (p.st === "evade" && p.stT > 5))) {
p.f = o.x > p.x ? 1 : -1;
startScene(p, "flurry");
return true;
}
// the skill key twice: the stronger form (1 bar), decided while it winds up
if (sp && c.k && p.st === "move" && /^sp\d[01]/.test(p.mv.key) && p.s < (p.mv.counter ? 16 : p.mv.st - 1)) {
if (p.ki < 100) return false;
const s = p.s,
m = p.c.mv[p.mv.key.slice(0, 3) + "2"];
startMove(p, m);
if (!m.counter) jumpTo(p, Math.min(s, m.st - 4));
return true;
}
if (sp && c.s === 2 && p.ki < 100) c.s = 1;
if (c.id === "super") {
if (p.ki < 200 && phase === "fight" && p === me && !(p.sayT > clk)) {
p.sayT = clk + 0.8;
say4(p, "The super needs 2 bars", "bad");
}
if (air || p.ki < 200 || phase !== "fight") return false;
const ok = free(p) || (p.st === "move" && p.touched && p.mv.rank < 5) || p.free > 0;
if (!ok) return false;
p.ki -= 200;
p.f = o.x > p.x ? 1 : -1;
cineStart(p);
startMove(p, p.c.mv.super);
return true;
}
if (c.id === "dash" || c.id === "bdash") {
if (air) return false;
if (p.st === "move" && p.touched && p.mv.rank < 4 && p.ki >= 100 && c.id === "dash") {
p.ki -= 100;
p.f = o.x > p.x ? 1 : -1;
setSt(p, "dash", "dash", 2);
p.gT = 0.3;
hs = 8;
dim = 0.4;
ring(p.x, F0 - 800, 620, p.c.glow, 0.4);
say4(p, "Break", "good");
SND.bell();
return true;
}
if (!free(p) || p.cd > 0) return false;
if (
c.id === "bdash" &&
phase === "fight" &&
danger(p, p === me ? DODGE[level] : 5) &&
(p === me || Math.random() < [0, 0.12, 0.3][level])
) {
evade(p);
return true;
}
setSt(p, c.id, c.id, 2);
if (c.id === "bdash") {
p.inv = 0.18;
p.dodged = false;
}
p.gT = 0.24;
p.cd = 0.1;
SND.swish(0.6);
spk(p.x, F0, 12, 500, "dust", 90);
return true;
}
if (c.id === "parry") {
if (air) return false;
if (p.st === "block") {
if (p.ki < 100) return false;
p.ki -= 100;
say4(p, "Guard counter", "good");
setSt(p, "idle", "stand");
p.f = o.x > p.x ? 1 : -1;
quick(p, p.c.mv.H, 5, { inv: [p.c.mv.H.st - 5, p.c.mv.H.st + 4], kd: 1, dmg: 45 });
return true;
}
if (!free(p) && !(p.free > 0) && !(p.st === "beat")) return false;
p.f = o.x > p.x ? 1 : -1;
setSt(p, "parry", "parry", 1);
p.held = false;
return true;
}
if (c.id === "jump") {
if (!free(p) && !(p.st === "move" && p.touched && p.mv.launch && p.mv.key === "cH")) return false;
p.jd = c.dir || 0;
p.air = {};
p.hop = p.st === "move";
p.jr = p.st === "run";
if (p.hop || !p.jr) p.vx = 0;
setSt(p, "pre", "pre", 2);
return true;
}
if (c.id === "throw") {
if (air || (!free(p) && !(p.free > 0))) return false;
p.f = o.x > p.x ? 1 : -1;
p.vx = p.inv = 0;
setSt(p, "grab", "grab", 2);
return true;
}
const m = pickMove(p, c);
if (!m) return false;
if (air) {
if (m.rank > 3 && !m.dive) return false;
const ok = p.st === "air" || (p.st === "move" && p.mv.air && !p.mv.dive && p.touched && m.rank >= p.mv.rank);
if (!ok || p.air[m.key]) return false;
p.air[m.key] = 1;
startMove(p, m);
return true;
}
if (free(p) || (p.free > 0 && p.st === "beat")) {
p.inv = 0;
p.chain = 1;
p.f = o.x > p.x ? 1 : -1;
startMove(p, m);
return true;
}
if (p.st === "move" && cancels(p, m)) {
p.chain = m.rank === p.mv.rank ? p.chain + 1 : 1;
startMove(p, m);
return true;
}
return false;
};
// pushed away from each other: the throw is escaped, at once or once the hand is on him (freed)
const apart = (p, o) => {
hs = 10;
clash((p.x + o.x) / 2, F0 - 820, 1);
say4(o, "Escaped");
for (const q of [p, o]) {
setSt(q, "idle", "stand", 6);
q.push = -q.f * 1100;
}
};
// (the hand is on him, the scene has begun: he still gets away)
const freed = () => {
const { p, v } = scene_;
scene_ = null;
dimT = 0;
p.y = v.y = 0;
p.vy = v.vy = 0;
v.f = -p.f;
v.fell = false;
p.combo = 0;
apart(p, v);
};
// ── throws ──
const tryGrab = (p, range, dmg, name, scene) => {
const o = other(p),
d = (o.x - p.x) * p.f;
if (phase !== "fight" || d < 0 || d > range || o.y < 0 || o.inv > 0 || down_(o) || (o.st === "hit" && !name) || o.st === "pre")
return false;
if (!name && (o.st === "grab" || o.techT > 0)) {
apart(p, o);
return true;
}
startScene(p, scene || "throw", { dmg, name });
return true;
};
// ── scenes: throws, supers, finishers. A list of [frame, what happens] ──
const act = (p, k, bl = 2) => {
const m = p.c.po[k] ? null : p.c.mv[k],
a = p.c.po[k] || m.anim;
if (m) a.hitAt = m.st;
p.po = "";
p.shown = m;
play_(p, a, bl);
};
// ── the keys typed ahead ──
// A key of a higher rank waits behind the one before it (two at most): light, medium, heavy typed fast are three blows. The same key again
// takes its own place, so hammering adds nothing. Nothing gets old while the blow before is still on its way.
const forget = (...L) => {
for (const p of L) {
p.buf = null;
p.next.length = 0;
}
};
const BLOW_ = { L: 1, M: 2, K: 2, H: 3 },
rankOf = c => BLOW_[c.id] || (/^sp/.test(c.id) ? 4 : c.id === "super" ? 5 : 0);
const keep = (p, c, t) => {
const q = p.next,
last = p.buf && (q[q.length - 1] || p.buf);
// a super typed while a skill still waits takes its place: the dearest key is never the one that is lost
if (last && c.id === "super" && rankOf(last) === 4) {
last.id = "super";
last.s = 0;
last.t = t;
return;
}
if (p.buf && p.st === "move" && rankOf(last) && rankOf(c) > rankOf(last) && q.length < 2) {
q.push({ ...c, t: Math.max(t, 0.2) });
p.chained = 1;
} else {
p.buf = { ...c, t };
q.length = 0;
p.chained = p.st === "move" && p.mv && rankOf(c) > p.mv.rank;
}
};
// ── one step of one fighter. c: what he asks for ──
const control = (p, c, d) => {
const o = other(p);
p.c0 = c;
p.back = c.dir === -p.f;
p.low = !!c.down;
p.techT = c.cmd && c.cmd.id === "throw" ? 0.15 : Math.max(0, (p.techT || 0) - d);
if (c.cmd) keep(p, c.cmd, c.cmd.id[0] === "s" ? 0.36 : 0.16);
if (p.buf) {
const winding = p.st === "move" && !p.touched && p.s <= p.mv.st + (p.mv.ac || 0);
if (doCmd(p, p.buf)) p.buf = p.next.shift() || null;
else if (!(winding && p.chained) && (p.buf.t -= d) <= 0) forget(p);
}
if (p.st === "parry") {
p.held = p.stT > 11 && c.parry;
if (p.held) {
p.ki = Math.max(0, p.ki - d * 70);
}
if (p.stT > (p.held && p.ki > 0 ? 26 : 20)) {
setSt(p, "idle", "stand", 5);
p.cd = 0.05;
}
return;
}
if (!free(p)) return;
// (never towards one whose dash is going through him: his guard would be taken from behind)
if (Math.abs(o.x - p.x) > 40 && o.st !== "scene" && !(o.mv && o.mv.through && o.s <= o.mv.st + o.mv.ac)) {
const f = o.x > p.x ? 1 : -1;
if (f !== p.f) {
p.f = f;
p.back = c.dir === -f;
p.turn = 1;
if (p.st === "run") setSt(p, "idle", "stand", 6);
}
}
// he holds back while a blow comes: the guard goes up by itself
const threat =
p.back &&
((o.mv && !o.mv.counter && o.s < o.mv.st + (o.mv.ac || 0) + 2 && Math.abs(o.x - p.x) < (o.mv.reach || 900) + 520) ||
shots.some(q => q.own === o && (p.x - q.x) * q.f > -100 && Math.abs(p.x - q.x) < 900) ||
traps.some(q => q.own === o && q.t > 0.35 && Math.abs(q.x - p.x) < 420));
if (threat) {
p.vx = 0;
const k = c.down ? "cguard" : "guard";
if (p.po !== k) setSt(p, "guard", k, 3);
return;
}
// he runs as long as the way is held and there is room, then brakes
if (p.st === "run") {
if (c.dir === p.f && !c.down && (o.x - p.x) * p.f > 760) {
p.vx += (p.f * p.c.walk * 2.5 - p.vx) * Math.min(1, d * 9);
return;
}
if (!c.down && c.dir !== -p.f) {
setSt(p, "skid", "skid", 3);
return;
}
}
if (p.st === "skid" && !c.down && p.stT < 11) {
p.vx *= Math.exp(-d * 13);
return;
}
if (c.down) {
if (p.st !== "crouch" || p.po !== "crouch") setSt(p, "crouch", "crouch", 5);
p.vx = 0;
return;
}
if (p.st !== "idle" || p.po !== "stand") setSt(p, "idle", "stand", 6);
const w = c.dir ? c.dir * (c.dir === p.f ? p.c.walk : p.c.back) : 0;
p.vx += (w - p.vx) * Math.min(1, d * 16);
};
// ── the pose of an image: his move, or his steps, his weight, and the way from the pose before ──
const qI = { ...FULL };
// the guard over other legs: all of its pose but where the feet and the whole body are
const GUARDED = PK.filter(n => !/^([LR]|x$|rot|flip|sq)/.test(n)),
guardPose = (F, k) => {
const G = F.held_ || (F.held_ = {});
return G[k] || (G[k] = evalAnim(F.po[k], 1e3, { ...FULL }));
};
const posed = (p, t, out) => {
const q = out,
F = p.c,
st_ = F.step,
b_ = p.anim.hitAt || 0,
s_ = st_ ? Math.max(0, b_ + Math.floor((p.s - b_) / st_ + 0.01) * st_) : p.s;
evalAnim(p.anim, s_, q);
const run = p.st === "run",
on = run || (p.st === "idle" && p.po === "stand");
if (on) {
const G = F.G,
k = st_ ? +(Math.abs(p.vx) > 120) : cl(Math.abs(p.vx) / (run ? 900 : 330));
if (k > 0) {
const fw = p.vx * p.f > 0,
wk = st_ ? Math.floor(p.walk * (run ? 6 : 8)) / (run ? 6 : 8) : p.walk,
s = run ? G.run : G.s,
up = run ? G.runUp : G.up,
st = run ? 0.36 : 0.6;
evalAnim(run ? F.goR : fw ? F.goF : F.goB, wk, qI);
// each foot: set down in front on its heel, carried back by the ground, then lifted off its toes and thrown forward
const foot = (u, n) => {
u -= Math.floor(u);
let x,
y = 0,
r;
if (u < st) {
const v = u / st;
x = s - 2 * s * v;
r = v < 0.18 ? 16 * (1 - v / 0.18) : v > 0.68 ? (-46 * (v - 0.68)) / 0.32 : 0;
} else {
const v = (u - st) / (1 - st),
e = v * v * (3 - 2 * v);
x = 2 * s * e - s;
y = Math.sin(v * Math.PI) * up * (run ? 1.15 - 0.5 * v : 1);
r = -46 * (1 - v) * (1 - v) + 16 * v * v;
}
qI[n + "x"] = x + (run ? 0 : F.S[n + "x"] * 0.38);
qI[n + "y"] = y;
qI[n + "r"] = r * (run ? 1.25 : 0.8);
qI[n + "k"] = 0;
};
foot(wk, "L");
foot(wk + 0.5, "R");
mixPose(q, qI, k);
}
}
// stepping back, or crouched and holding back: behind his guard, whatever his feet do
const gk = st_ ? Math.round(p.gk || 0) : p.gk || 0;
if (gk > 0.01 && ((on && !run) || p.st === "crouch")) {
const G = guardPose(F, p.st === "crouch" ? "cguard" : "guard");
for (const n of GUARDED) {
let v = G[n] - q[n];
if (TURNS.indexOf(n) >= 0) v -= 360 * Math.round(v / 360);
q[n] += v * gk;
}
if (gk > 0.5) for (const n of PD) q[n] = G[n];
}
// his weight: knees that give when he lands or stops, a body that leans into its starts and brakes
if (on || p.st === "land" || p.st === "crouch" || p.st === "skid") {
q.y -= p.dip || 0;
q.l += (p.dip || 0) * 0.034 + (p.lean || 0) * 57;
q.p += (p.lean || 0) * 26;
}
// turning round: the body goes through its profile
if (p.turn > 0 && p.st !== "scene") {
const u = 1 - p.turn;
q.flip *= u < 0.5 ? -(1 - 2 * u) : 2 * u - 1;
q.y -= 26 * Math.sin(u * Math.PI);
}
// the weight whirls by itself in her guard only: between two poses it goes to one or to the other, or a blow would tremble
if (F.chain && q.cs > 0.8) {
let d = p.whirl - q.ca;
d -= 360 * Math.round(d / 360);
q.ca += d * (q.cs - 0.8) * 5;
}
if (p.beam) q.n += cl(p.beam.a * 50, -16, 34);
const x = q.x;
q.x = 0;
q.Lx -= x;
q.Rx -= x;
if (p.bt < p.bl && !st_) {
const u = 1 - p.bt / p.bl,
k = u * u * (1.6 - 0.6 * u),
f = p.qf;
for (const n of PK) {
if (n === "flip") continue;
let d = f[n] - q[n];
if (TURNS.indexOf(n) >= 0) d -= 360 * Math.round(d / 360);
if ((n === "Lx" || n === "Rx") && Math.abs(d) > 40 && q[n[0] + "k"] < 0.5 && q[n[0] + "y"] < 8)
q[n[0] + "y"] += Math.sin(u * Math.PI) * Math.min(46, Math.abs(d) * 0.2);
q[n] += d * k;
}
}
return x;
};
// a point of his drawing, in the room
const wp = (p, v) => [p.x + p.f * p.c.size * (555 - v[0]), p.y + F0 + (v[1] - F0) * p.c.size],
at2 = (p, b, v) => wp(p, ap(b.FLIP, v[0], v[1]));
const qt = { ...FULL },
spdOf = 0.0019;
// what leaves a trail behind it: the blade from its middle to its tip, or a fist, a foot, a weight, as wide as it is
const traceOf = p => {
const m = p.mv || (p.st === "scene" ? p.shown : null);
if (m) {
if (m.point) return ""; // a thrust: a line of light, not an arc (arnaud.js)
if (p.s < m.st - 3.5 || p.s > m.st + (m.ac || 0) + 3.5 || (m.noHit && !m.trace)) return "";
return m.trace || [].concat(m.hit)[0];
}
return p.st === "beat" && p.c.weapon ? "W" : "";
};
const leave = (p, b, k, t, dt) => {
const l = p.trail[p.trail.length - 1],
W = p.c.weapon;
let A, B;
if (k === "W") {
if (b.q.vis < 0.5) return;
A = at2(p, b, ap(b.blade, ...nearOf(b, W)));
B = at2(p, b, ap(b.blade, ...tipOf(b, W)));
} else {
const c = at2(p, b, strikeAt(b, k, W)),
o = l ? l.c : c,
dx = c[0] - o[0],
dy = c[1] - o[1],
d = Math.hypot(dx, dy) || 1,
w = (k === "C" ? 46 : k === "L" || k === "R" ? 74 : 60) * p.c.size,
m0 = [(-dy / d) * w, (dx / d) * w],
dot = l && l.n ? (m0[0] * l.n[0] + m0[1] * l.n[1]) / w / w : 1,
// it turns back (a weight at the end of its chain): the trail stops there, its sides would cross; so does the blade's, before a fist's
back = !!l && (!l.n || (d >= 1 && dot < 0.2)),
q = l && !back && (l.n[0] || l.n[1]) ? 0.45 : 0,
n = !l || back ? m0 : d < 1 ? l.n : [lerp(m0[0], l.n[0], q), lerp(m0[1], l.n[1], q)];
A = [c[0] - n[0], c[1] - n[1]];
B = [c[0] + n[0], c[1] + n[1]];
p.trail.push({ a: A, p: B, c, n, t, sp: l ? (d / dt) * (k === "C" ? 0.8 : 1.5) : 0, j: !!l && !back && t - l.t < 0.05, limb: 1 });
return;
}
p.trail.push({
a: A,
p: B,
c: B,
t,
sp: l ? Math.hypot(B[0] - l.p[0], B[1] - l.p[1]) / dt : 0,
j: !!l && t - l.t < 0.05 && Math.hypot(B[0] - l.p[0], B[1] - l.p[1]) < 900
});
};
const gapOf = () => (me.c.w + him.c.w) / 2;
const stepF = (p, d, t) => {
const o = other(p),
m = p.mv,
f = d * 60 * ((m && p.c.haste) || 1), // (a smaller body strikes faster: varvara.js)
was = p.s;
p.stT += f;
p.turn = Math.max(0, (p.turn || 0) - f / 7);
p.dipV = (p.dipV || 0) - ((p.dip || 0) * 330 + (p.dipV || 0) * 17) * Math.min(d, 0.02);
p.dip = (p.dip || 0) + p.dipV * d;
p.vs = (p.vs || 0) + (p.vx - (p.vs || 0)) * Math.min(1, d * 8);
p.lean = cl(((p.vx - p.vs) * p.f) / 1100, -1, 1) * 0.17;
p.inv -= d;
p.cd -= d;
p.duckT = Math.max(0, (p.duckT || 0) - d);
p.gT -= d;
p.gk =
(p.gk || 0) +
((p.st === "block" || (p.back && phase === "fight" && (p.st === "idle" || p.st === "crouch" || p.st === "guard")) ? 1 : 0) -
(p.gk || 0)) *
Math.min(1, d * 18);
if (p.free > 0) p.free -= f;
if (p.flurry > 0) {
p.flurry -= d;
if (p.flurry <= 0) {
o.ts = 0;
SND.slowOut();
}
}
if (p.st !== "block") p.gd = Math.min(100, p.gd + d * 11);
if (m && m.inv && was >= m.inv[0] && was <= m.inv[1]) p.inv = Math.max(p.inv, 0.02);
if (p.c.past) {
const H = (p.past = p.past || []);
H.push([clk, p.x, p.y, p.hp]);
while (H.length && clk - H[0][0] > 1.15) H.shift();
if (Math.abs(p.vx) > 200 || m) p.gT = Math.max(p.gT, 0.03);
}
if (p.c.chain) p.whirl -= (p.c.spin || 22) * f;
// the pose moves on; small steps while something cuts the air, for its trail
const tr_ = traceOf(p),
n = tr_ ? Math.max(1, Math.min(9, Math.ceil(d / spdOf))) : 1,
look = face(p.body, p.q.v, p.q.flip);
let rx = 0;
for (let i = 1; i <= n; i++) {
p.s = was + (f * i) / n;
p.bt += f / n;
rx = posed(p, t, i === n ? p.q : qt);
const go = rx - p.lastX;
p.lastX = rx;
if (go) {
const room = (o.x - p.x) * p.f - gapOf();
p.x +=
(go > 0 && room > -420 && o.y > -700 && !down_(o) && !(m && m.through) && p.st !== "scene" ? Math.min(go, Math.max(0, room)) : go) *
p.f *
p.c.size;
}
const b = look.fk(i === n ? p.q : qt, t, p.c);
if (i === n) p.b = b;
if (tr_) leave(p, b, tr_, clk + (d * i) / n, d / n || 1);
}
while (p.trail.length && (!p.trail[0] || clk - p.trail[0].t > 0.15)) p.trail.shift();
if (p.st === "scene") {
if (scene_ && p === scene_.v && p.vy) {
p.vy += GRAV * d;
p.y += p.vy * d;
p.x += p.vx * d;
if (p.y >= 0) {
p.y = 0;
p.vy = 0;
p.vx = 0;
// (only one who was falling lies down: a scene may hold him in the air for its own reasons)
if (p.anim === p.c.po.fly) {
p.fell = true;
act(p, "fall", 2);
p.po = "lie";
SND.drum(0.5);
spk(p.x, F0, 24, 700, "dust", 160);
}
}
}
p.x = cl(p.x, -ARENA - 300, ARENA + 300);
return;
}
if (m) stepMove(p, m, was, d);
// on his feet: the steps follow the ground covered, so that a foot set down does not slide
if (p.st === "idle" || p.st === "run" || p.st === "skid") {
p.x += p.vx * d;
const run = p.st === "run",
w = p.walk,
G = p.c.G;
p.walk += (p.vx * p.f * d * (run ? 0.48 : 0.6)) / (2 * (run ? G.run : G.s) * p.c.size);
if (Math.floor(w * 2) !== Math.floor(p.walk * 2) && Math.abs(p.vx) > 200 && p.st !== "skid") {
SND.step();
if (p.c.brush) blot_(p.x + p.f * 60, run ? 64 : 44);
if (run || G.heavy) spk(p.x - p.f * 60, F0, run ? 9 : 5, run ? 520 : 300, "dust", run ? 150 : 70);
if (G.heavy) p.dipV = (p.dipV || 0) + 500;
}
if (p.st === "skid" && Math.random() < d * 70) spk(p.x + p.f * 170, F0, 2, 420, "dust", 90);
} else if (p.st === "dash") {
const k = 1 - p.stT / 22;
p.x += p.f * 2850 * d * k * Math.min(1, Math.max(0, ((o.x - p.x) * p.f - gapOf()) / 200) || (o.y < -700 ? 1 : 0));
if ((p.stT > 10 && p.buf) || p.stT >= 16) {
if (!p.buf && p.c0 && p.c0.dir === p.f && (o.x - p.x) * p.f > 1000) {
setSt(p, "run", "run", 5);
p.vx = p.f * 1500;
} else setSt(p, "idle", "stand", 7);
}
} else if (p.st === "bdash") {
p.x -= p.f * 2700 * d * (1 - p.stT / 24);
if (was < 12 && p.s >= 12) {
spk(p.x, F0, 12, 480, "dust", 90);
SND.step();
p.dipV = 900;
}
if (p.stT >= 20) setSt(p, "idle", "stand", 7);
} else if (p.st === "evade") {
if (p.stT >= 24) setSt(p, "idle", "stand", 7);
} else if (p.st === "pre") {
if (p.stT >= 4) {
const G = p.c.G,
k = p.c.jump / 2400;
p.vy = p.hop ? -p.c.jump * 1.47 : -Math.sqrt(2 * G_UP * (JUMP_H - ((G_UP / G_TOP - 1) * 800 * 800) / 2 / G_UP)) * k;
p.y = -1;
p.vx = p.jd * (p.hop ? 880 : p.jr ? 1900 : 1240);
setSt(p, "air", p.hop || !p.jd ? "up" : p.jd === p.f ? G.f || "flipF" : G.b || "flipB", 3);
SND.swish(0.55);
spk(p.x - p.jd * 90, F0, G.heavy ? 26 : 18, 620, "dust", 120);
ring(p.x, F0 - 6, G.heavy ? 430 : 300, "255,226,236", 0.3, 0.18);
spk(p.x, F0, 7, 700, "petal", 620, 500);
if (G.ghost) p.gT = 0.3;
}
} else if (p.st === "land") {
if (p.stT >= (p.lag || 5)) {
p.lag = 0;
setSt(p, "idle", "stand", 5);
}
} else if (p.st === "beat") {
if (p.stT >= (p.po === "beat2" ? 20 : 19)) setSt(p, "idle", "stand", 7);
} else if (p.st === "block") {
p.stunT -= f;
if (p.stunT <= 0) setSt(p, "idle", "stand", 5);
} else if (p.st === "hit") {
p.stunT -= f;
if (p.stunT <= 0) {
setSt(p, "idle", "stand", 6);
endCombo(o);
}
} else if (p.st === "grab") {
if (p.stT >= 5 && p.stT <= 8 && was < 20 && tryGrab(p, 780 * scaleOf(p), 118)) return;
if (p.stT >= 30) setSt(p, "idle", "stand", 6);
} else if (p.st === "down") {
if (p.stT > (p.hp <= 0 ? 1e9 : (p.c0 && p.c0.cmd) || p.quick ? 8 : 26)) {
p.quick = false;
setSt(p, "rise", p.c0 && p.c0.dir === -p.f ? "tech" : "rise", 4);
p.inv = 0.55;
}
} else if (p.st === "rise") {
if (p.po === "tech" && p.stT < 14) p.x -= p.f * 950 * d;
p.inv = Math.max(p.inv, 0.05);
if (p.stT >= (p.po === "tech" ? 20 : 24)) setSt(p, "idle", "stand", 6);
}
// in the air
if (p.y < 0) {
const m_ = p.mv;
p.vy +=
(p.st === "juggle" ? GRAV * 0.82 : m_ && m_.dive ? (p.s < 9 ? 600 : 3000) : p.st === "air" || (m_ && m_.air) ? airG(p) : GRAV) * d;
if (p.float) {
if (p.mv && p.mv.jump) p.vy = Math.min(p.vy, 760);
else p.float = 0;
}
p.y += p.vy * d;
p.x += p.vx * d;
if (p.st === "air" && p.c0 && p.c0.dir) p.vx += p.c0.dir * 700 * d;
if (p.y >= 0) {
const fell = p.vy;
p.y = 0;
p.vy = 0;
if (p.st === "juggle") {
SND.drum(0.5);
spk(p.x, F0, 26, 700, "dust", 170);
shk = Math.max(shk, 8);
p.vx = 0;
p.st = "down";
p.mv = null;
p.stT = 0;
p.po = "lie";
play_(p, p.c.po.fall, 2);
p.s = 5;
endCombo(o);
} else {
const hv = p.c.G.heavy,
dive = p.mv && p.mv.dive;
spk(p.x, F0, dive || hv ? 30 : 18, dive || hv ? 900 : 640, "dust", 150);
ring(p.x, F0 - 6, dive || hv ? 560 : 360, "255,226,236", 0.34, 0.18);
SND.step();
if (dive || hv) {
SND.drum(dive ? 0.8 : 0.45);
shk = Math.max(shk, dive ? 12 : 6);
}
p.dipV = Math.min(4200, fell * 0.8);
const air = p.mv && p.mv.air,
hit = p.mv && p.mv.jump;
p.vx = 0;
if (p.mv && hit) {
p.lag = 9;
} else p.lag = dive ? 15 : hv ? 6 : air ? 4 : 3;
p.hop = false;
if (!(p.mv && p.mv.leap)) {
setSt(p, "land", dive || hv ? "heavy" : "land", 2);
}
}
}
}
if (p.push) {
const k = Math.min(1, d * 60);
p.x += p.push * d;
p.push *= Math.exp(-d * 9);
if (Math.abs(p.push) < 8) p.push = 0;
// thrown against the edge: he bounces, open to one more blow
if (p.wallT > 0 && Math.abs(p.x) >= ARENA - 20 && p.st === "hit") {
p.wallT = 0;
p.push = 0;
p.y = -2;
p.vy = -1350;
p.vx = -Math.sign(p.x) * 560;
setSt(p, "juggle", "fly", 2);
hs = 8;
fxBoom(p.x, F0 - 760, 0.45, o.c.glow);
SND.boom(0.6);
shk = 22;
P_("crack", p.x + Math.sign(p.x) * 90, F0 - 780, 3, 140, 430, { add: 0, fade: 4, back: 1 });
say4(o, "Wall", "good");
}
// against the edge, the push goes back to the one who strikes
if (Math.abs(p.x) > ARENA && (p.st === "hit" || p.st === "block") && o.y === 0 && k) {
o.x -= Math.sign(p.x) * Math.abs(p.push) * d * 0.8;
}
}
// left outside by a scene, he is brought back over a few images, never in one jump
const rim = Math.abs(p.x) - ARENA;
if (rim > 0) p.x -= Math.sign(p.x) * (rim > 40 ? Math.min(rim, 2600 * d) : rim);
};
const stepMove = (p, m, was, d) => {
const o = other(p),
s = p.s;
if (m.beam) stepBeam(p, o, s, d, m);
if (m.ev)
while (p.evI < m.ev.length && s >= m.ev[p.evI][0]) {
m.ev[p.evI][1](p);
p.evI++;
if (p.mv !== m) return;
}
p.on = !(m.gone && s >= m.gone[0] && s < m.gone[1]);
if (m.jump && was < m.jump[0] && s >= m.jump[0]) {
p.vy = m.jump[1];
p.y = Math.min(p.y, -1);
p.vx = p.f * m.jump[2];
}
if (m.leap) {
const [a, b, h] = m.leap;
p.y = s > a && s < b ? h * Math.sin(((s - a) / (b - a)) * Math.PI) : 0;
}
if (was < m.st && s >= m.st) {
if (!m.kick && !m.counter) SND.swish(m.big ? 1 : 0.7);
else if (m.kick) SND.swish(0.5);
if (m.flash) {
line_(p.x + p.f * (500 + m.reach * 0.42), F0 - 800, 0, m.reach / 780, p.c.glow, 0.32);
line_(p.x + p.f * (500 + m.reach * 0.42), F0 - 800, 0, m.reach / 1000, "255,255,255", 0.2);
}
if (m.moon) fx.push({ c: "moon", x: p.x + p.f * 330, y: F0 - 1150, f: p.f, a: 0, l: 0.42, rgb: p.c.glow });
}
// wheel: his waves are swept away
if (m.wheel && s >= m.st && s <= m.st + m.ac) {
for (const q of shots)
if (q.own !== p && Math.abs(q.x - p.x - p.f * 420) < 430 && q.t < 9) {
q.t = 99;
clash(q.x, F0 - 760, 1);
}
}
if (m.grab && s >= m.st && s <= m.st + m.ac && tryGrab(p, m.grab.range, m.grab.dmg, m.name, m.grab.scene)) return;
if (!m.noHit && s >= m.st && was <= m.st + m.ac) {
const n = m.multi || 1,
i = p.hits;
if (i < n && s >= m.st + i * (m.gap || 0) && touches(p, o, m)) {
let h = m;
if (m.multi && i === n - 1 && m.last) h = { ...m, ...m.last, of: m };
else if (m.multi && i < n - 1) h = { ...m, launch: m.launch && -900, kd: 0, big: 0 };
if (m.super) {
if (o.ts) o.ts = 0;
if (land(p, o, h)) {
p.hits++;
p.touched = true;
if (o.st === "hit" || o.st === "juggle" || phase === "finish") {
// (killed by the first blow: he falls as anybody)
if (phase === "fight") {
o.y = o.vy = 0;
startScene(p, "super");
}
}
}
return;
}
if (land(p, o, h)) {
p.hits++;
p.touched = true;
if (!m.multi && p.mv === m && p.s < m.at) lead_ = p;
} else p.hits += m.multi ? 1 : 0;
}
}
if (
m.hi &&
!p.over &&
!p.hits &&
s >= m.st + 1 &&
was <= m.st + m.ac &&
(o.x - p.x) * p.f > 0 &&
ducks(o, cl(o.x, p.x - (m.reach || 900), p.x + (m.reach || 900)))
) {
p.over = 1;
ducked(o, p);
}
if (p.mv === m && s >= m.len) {
p.on = true;
if (p.y < 0) {
setSt(p, "air", "drop", 8);
} else {
p.lag = 0;
setSt(p, "idle", "stand", 5);
}
}
};
// a fighter's own time: one who was dodged at the last moment is slowed
// (still: he stops his own image, all that is his waits with him)
// the one whose blow has just landed: while everything stops he goes on to the image where it touches (main.js)
let lead_ = null;
const rate = p => (p.still ? 0 : p.ts > 0 ? p.tk : 1);
const stepShots = d0 => {
for (let i = shots.length; i--;) {
const q = shots[i],
o = other(q.own),
d = d0 * rate(q.own);
q.t += d;
q.x += q.f * q.v * d;
// thrown in an arc: h its height, vh how fast it goes up, g what draws it down
if (q.vh !== undefined) {
q.vh -= (q.g || 0) * d;
q.h += q.vh * d;
if (q.h < 40 && q.vh < 0) {
if (q.bounce) {
q.bounce--;
q.h = 40;
q.vh *= -0.62;
SND.step();
} else {
if (q.end) q.end(q);
q.t = 99;
}
}
}
for (const r of shots)
if (r !== q && r.own !== q.own && Math.abs(r.x - q.x) < 220 && q.t < 9 && r.t < 9) {
q.t = r.t = 99;
clash(q.x, F0 - 700, 1.2);
}
if (q.hi && !q.over && q.t < 9 && ducks(o, q.x)) {
q.over = 1;
ducked(o, q.own);
}
if (q.t < 9) {
const h = heights(o);
if (
h &&
Math.abs(o.x - q.x) < 230 &&
(q.kind === "quake"
? h[0] < 260
: q.h !== undefined
? h[0] < q.h + 170 && h[1] > q.h - 170
: h[0] < 900 && h[1] > (q.hi ? 1100 : 420))
) {
if (
land(
q.own,
o,
{
dmg: q.dmg,
gd: q.gd,
hs: q.hs,
bs: q.bs,
rank: 4,
low: q.low,
kd: q.kd,
big: 1,
push: 900,
launch: q.launch,
hit: q.hit,
frost: q.frost,
cine: q.cine
},
q
)
)
q.t = 99;
}
}
if (q.kind === "quake" && q.t < 9 && Math.random() < d * 50) spk(q.x, F0, 3, 700, Math.random() < 0.4 ? "hot" : "dust", 420);
if (q.t > q.life || Math.abs(q.x) > ARENA + 900) shots.splice(i, 1);
}
for (let i = traps.length; i--;) {
const q = traps[i],
o = other(q.own),
w = q.t,
d = d0 * rate(q.own);
q.t += d;
if (w < 0.72 && q.t >= 0.72) {
SND.swish(1);
SND.drum(0.6);
spk(q.x, F0 - 300, 44, 1500, "petal", 1300, 500);
const h = heights(o);
if (q.kind === "web") {
fxGround(q.x, 0.5, q.own.c.glow);
SND.chain(1.4);
}
if (q.boom) q.boom(q);
if (
h &&
Math.abs(o.x - q.x) < (q.r || 330) &&
h[0] < 1300 &&
land(
q.own,
o,
{
dmg: q.dmg || 84,
hs: q.kind === "web" ? 52 : 28,
bs: 18,
rank: 4,
launch: q.kind === "web" ? 0 : -2000,
big: 1,
push: 1,
frost: q.frost,
hit: q.hit,
cine: q.cine
},
{ x: q.x + q.own.f * -1, f: q.own.f }
) &&
q.kind === "web" &&
o.st === "hit"
) {
setSt(o, "hit", "held", 2);
o.stunT = 52;
}
}
if (q.t > (q.stay || 1.1)) traps.splice(i, 1);
}
};
// ── the one who plays against you ──
const LV = [
{ think: 1, re: [0.3, 0.5], guard: 0.14, parry: 0, combo: 0.06, agg: 0.26, sup: 0.05, rest: 1.6, pun: 0.12 },
{ think: 0.28, re: [0.13, 0.26], guard: 0.66, parry: 0.1, combo: 0.8, agg: 0.62, sup: 0.8, rest: 0.45, pun: 0.4 },
{ think: 0.15, re: [0.07, 0.16], guard: 0.7, parry: 0.24, combo: 1, agg: 0.8, sup: 1, rest: 0.12, pun: 0.65 }
];
const brain = () => ({ t: 0.5, dir: 0, down: false, hold: 0, plan: null, re: 0, seen: null, q: [] });
const think = (p, a, d) => {
const L_ = LV[level],
o = other(p),
c = { dir: 0 },
D = Math.abs(o.x - p.x),
near = p.c.mv.M.reach + 100,
cmd = (id, s) => {
c.cmd = { id, s: s || 0 };
};
a.t -= d;
a.hold -= d;
// a blow or a wave comes: he sees it after a moment
const sign = o.mv ? o.mv.key + o.combo + (o.chain || 0) : shots.some(q => q.own === o) ? "shot" : "";
if (sign && sign !== a.seen) {
a.seen = sign;
const q = shots.find(q => q.own === o),
dist = q ? Math.abs(q.x - p.x) : D;
if (dist < ((o.mv && o.mv.reach) || 1200) + 700) {
const r = Math.random();
a.plan = r < L_.parry ? "parry" : r < L_.parry + L_.guard ? "guard" : r < L_.parry + L_.guard + 0.08 ? "bdash" : "";
if ((q ? q.hi : o.mv && o.mv.hi) && !p.y && Math.random() < 0.2 + level * 0.18) a.plan = "duck";
a.re = rnd(...L_.re);
a.lowG =
o.mv && o.mv.low
? Math.random() < 0.45 + level * 0.27
: o.mv && (o.mv.over || o.mv.air)
? Math.random() > 0.4 + level * 0.28
: Math.random() < 0.5;
}
}
if (!sign) a.seen = null;
if (a.plan) {
a.re -= d;
if (a.re <= 0) {
if (a.plan === "guard") a.hold = 0.42;
else if (a.plan === "duck") {
a.hold = 0.4;
a.duck = 1;
} else if (a.plan === "parry") cmd("parry");
else cmd("bdash");
a.plan = null;
}
}
// dodged at the last moment: his turn, at once
if (p.flurry > 0) {
if ((p.st !== "evade" || p.stT > 12) && o.y >= 0) cmd("H");
return c;
}
if (a.duck) {
if (a.hold <= 0 || (p.st !== "crouch" && !free(p))) a.duck = 0;
else {
c.down = true;
if (p.duckT > 0 && D < near + 120) {
a.duck = 0;
a.hold = 0;
cmd(Math.random() < 0.5 ? "M" : "H");
}
return c;
}
}
if (p.st === "block") {
c.dir = -p.f;
c.down = a.lowG;
if (level === 2 && p.ki >= 100 && Math.random() < d * 1.2) cmd("parry");
return c;
}
// the other one is open after his blow: he takes it or not, drawn once for each opening
if (o.st === "move" && o.mv && o.s > o.mv.st + (o.mv.ac || 0) + 1 && o.y === 0) {
if (a.open !== o.mv) {
a.open = o.mv;
a.pun = Math.random() < L_.pun;
}
if (a.pun && free(p)) {
const left = o.mv.len - o.s,
best = ["H", "M", "L"].find(k => p.c.mv[k].st + 1 < left && D < p.c.mv[k].reach + 60);
if (best) {
a.hold = 0;
a.pun = false;
cmd(best);
return c;
}
}
} else a.open = null;
if (a.hold > 0) {
c.dir = -p.f;
c.down = a.lowG;
return c;
}
// a combo or a throw of his is over: he lets the other one breathe
if (a.was && !p.combo) a.rest = L_.rest * rnd(0.7, 1.3);
a.was = p.combo;
if (a.rest > 0 && free(p)) {
a.rest -= d;
c.dir = D < 1500 ? -p.f : 0;
return c;
}
// what he started, he carries on
if (p.st === "move" && p.touched && o.st !== "block" && Math.random() < L_.combo * d * 45) {
const r = p.mv.rank;
if (p.mv.key === "cH" && Math.random() < 0.7) {
cmd("jump");
c.cmd.dir = p.f;
} else if (p.y < 0) cmd(r === 1 ? "M" : "H");
else if (p.ki >= 200 && r >= 2 && Math.random() < L_.sup * 0.5) cmd("super");
else if (r === 1) cmd("M");
else if (r === 2) Math.random() < 0.45 ? ((c.down = true), cmd("H")) : Math.random() < 0.5 ? cmd("H") : cmd("sp" + pick([1, 2, 3]), 1);
else if (p.mv.next && p.s <= p.mv.st + p.mv.ac + 14 && Math.random() < 0.5) cmd("H");
else if (r === 3 && p.mv.key !== "cH") cmd("sp" + pick([1, 3]), 2);
return c;
}
if (p.st === "air") {
if (p.vy > -300 && D < 1250 && Math.random() < d * 14) cmd(o.y < 0 ? pick(["L", "M"]) : pick(["M", "H", "K"]));
c.dir = p.f;
return c;
}
if (!free(p) && p.st !== "beat") return c;
if (p.st === "beat" || o.po === "recoil" || (o.po === "stun" && o.st === "hit")) {
if (D < near + 200) cmd(p.ki >= 200 && Math.random() < L_.sup ? "super" : pick(["H", "M"]));
else c.dir = p.f;
return c;
}
if (o.y < -300 && D < 950 && o.st === "air" && Math.random() < d * (2 + level * 5)) {
if (Math.random() < 0.5) cmd("sp2", 1);
else {
c.down = true;
cmd("H");
}
return c;
}
if (a.t <= 0) {
a.t = rnd(0.6, 1.4) * L_.think + 0.08;
a.down = false;
const r = Math.random(),
g = L_.agg;
if (D > 1700) {
if (r < 0.36) cmd(pick((p.c.ai && p.c.ai.far) || ["sp1"]), pick([0, 1, 2]));
else if (r < 0.6) cmd("dash");
else a.dir = r < 0.9 ? p.f : 0;
} else if (D > near + 80) {
if (r < 0.16) {
cmd("jump");
c.cmd.dir = p.f;
} else if (r < 0.3) cmd("sp" + pick([1, 3]), pick([0, 1, 2]));
else if (r < 0.44) cmd("dash");
else if (r < 0.44 + g * 0.5) a.dir = p.f;
else a.dir = r < 0.92 ? -p.f : 0;
} else if (D < 800 && r < (o.st === "crouch" ? 0.3 : 0.14)) cmd("throw");
else if (o.st === "crouch" && r < g + 0.1) {
if (Math.random() < 0.62) {
c.down = true;
cmd(pick(["L", "M", "K"]));
} else {
c.dir = p.f;
cmd("H");
}
} else if (r < g) {
const k = Math.random();
if (k < 0.34) cmd("L");
else if (k < 0.5) {
c.down = true;
cmd(pick(["L", "M", "K"]));
} else if (k < 0.66) cmd("M");
else if (k < 0.74) cmd("K");
else if (k < 0.84) cmd("H");
else if (k < 0.92) {
c.dir = p.f;
cmd("H");
} else cmd("sp" + pick([1, 2, 3, 4]), pick([0, 1]));
} else if (r < g + 0.12) {
a.hold = rnd(0.2, 0.5);
a.lowG = Math.random() < 0.5;
} else a.dir = -p.f;
}
// a blow too short for where he stands: he steps in instead (a beginner swings at the air)
if (level && c.cmd && free(p) && /^[LMK]$/.test(c.cmd.id)) {
const m = p.c.mv[(c.down ? "c" : "") + c.cmd.id];
if (D > m.reach + (o.c.hurt || 150) - 40) {
c.cmd = null;
c.down = false;
a.dir = p.f;
}
}
if (!c.dir && !c.down) c.dir = D < 680 && a.dir === p.f ? 0 : a.dir;
// something of the other one's stands in his way: he cuts it, jumps over it, or did not see it
if (c.dir === p.f && !c.cmd) {
const q = STAND.find(q => q.bites && q.own === o && (q.x - p.x) * p.f > 0 && Math.abs(q.x - p.x) < 620);
if (q && !q.known) q.known = Math.random() < 0.35 + level * 0.3 ? 1 : 2;
if (q && q.known === 1) {
if (Math.random() < 0.6) {
c.down = true;
c.dir = 0;
cmd("M");
} else {
cmd("jump");
c.cmd.dir = p.f;
}
}
}
return c;
};

// ── The staged moves: a camera, a slower time, a list of [image, what happens] ──
// A scene takes both fighters away from their players for a moment: a throw, the stronger form of a special move once it has
// landed (`cine` of the move), a super, the rush that follows a perfect dodge, the final blow. A fighter's own are in his file
// (`scenes`), the shared ones here: { len, steps(o,p,v) -> [[image, (p,v,hurt) => ...]], each(p,v,t), beats }.
Object.assign(SND, {
boom(k = 1) {
tone(64, 1.1, 0.9 * k, 0, 30);
noise(0.5, 240, "lowpass", 0.8 * k, 0, 0.8, 2);
noise(0.12, 1800, "bandpass", 0.3 * k);
},
slowIn() {
tone(520, 1.1, 0.16, 0, 70);
noise(1, 900, "bandpass", 0.22, 0, 0.6, 1);
},
slowOut() {
tone(90, 0.35, 0.2, 0, 620);
noise(0.3, 1700, "bandpass", 0.25, 0, 0.7, 0.6);
},
fist(k = 1) {
noise(0.07, 1500, "lowpass", 0.8 * k, 0, 0.8, 2);
tone(120, 0.16, 0.5 * k, 0, 48);
},
chain(k = 1) {
for (let i = 0; i < 5; i++) noise(0.03, 4200 + i * 500, "bandpass", 0.22 * k, i * 0.028, 3, 2);
},
fire(k = 1) {
noise(0.7, 620, "lowpass", 0.5 * k, 0, 0.7, 1.4);
},
gong() {
tone(110, 3.2, 0.5, 0, 104);
tone(277, 2.6, 0.16);
tone(415, 2, 0.09);
tone(660, 1.4, 0.05);
noise(0.05, 900, "bandpass", 0.4);
},
beep(f = 880, l = 0.07, k = 1) {
tone(f, l, 0.14 * k, 0, f, "square");
},
star(i = 0) {
tone(1047 * Math.pow(1.122, i), 0.35, 0.13);
tone(1568 * Math.pow(1.122, i), 0.3, 0.07);
}
});
// ── what a scene can ask for ──
// the camera: on whom (a fighter, both of them, a place), at what height, how many pixels of the room from top to bottom, how fast, how tilted
const look_ = (who, y = 760, vh = 1900, k = 10, roll = 0) => {
if (scene_) scene_.look = { who, y, vh, k, roll };
};
// behind them: 'void', 'speed' (streaks along the way), 'burst' (streaks from the middle), 'moon', 'lcd', 'sea', 'garden' (stages.js)
// lines: the colour of his speed lines and rays, when his own art asks for another
const stage_ = (k, rgb, a = 1) => {
if (scene_) scene_.bg = { k, rgb: scene_.p.c.lines && (k === "speed" || k === "burst") ? scene_.p.c.lines : rgb, a, t0: scene_.t };
};
// the one blow everything was for: an impact image, the shock, the explosion
const crash_ = (p, x, y, k = 1, o = {}) => {
if (p.c.manga) return mgCrash(p, x, y, k, o);
impact(o.n || 6, o.rgb || p.c.glow);
fxBoom(x, y, k, o.glow || p.c.glow, o);
shk = Math.max(shk, 26 * k);
hs = Math.max(hs, o.hs === undefined ? 16 : o.hs);
SND.boom(k);
};
const slow_ = (sec, k) => {
slowF = Math.max(slowF, sec);
slowK = k;
};
// where the blow meets him: at the height of what strikes, on his near side
const meet = (p, v) => {
const m = p.shown,
c = m && p.b ? at2(p, p.b, strikeAt(p.b, [].concat(m.hit)[0], p.c.weapon)) : [v.x, F0 - 820 * scaleOf(v)];
return [v.x - p.f * rnd(-10, 70), cl(c[1], F0 + v.y - 1250 * scaleOf(v), F0 + v.y - 150)];
};
// one blow of a scene, landing at image T: he is put where it reaches. o: dmg, d (how far from him), lead (images of wind-up shown), v (his reaction), side -1: from behind him
const cut_ = (T, key, o = {}) => {
const lead = o.lead === undefined ? 6 : o.lead;
return [
[
T - lead,
(p, v) => {
const m = p.c.mv[key];
if (o.side) p.f = (o.side < 0 ? -1 : 1) * scene_.f0;
act(p, key, o.bl === undefined ? 2 : o.bl);
jumpTo(p, Math.max(0, m.st - lead));
p.x = v.x - p.f * ((o.d || Math.max(320, m.reach - 190)) - p.lastX * p.c.size);
p.y = o.y === undefined ? p.y : o.y;
if (o.ghost !== 0) p.gT = 0.2;
SND.swish(0.7);
}
],
[
T,
(p, v, k) => {
const [x, y] = meet(p, v);
if (o.dmg) k(o.dmg);
else v.flash = 1;
hs = Math.max(hs, o.hs === undefined ? 4 : o.hs);
shk = Math.max(shk, o.shk || 8);
v.f = -p.f;
if (o.v !== 0) act(v, o.v || (y > F0 - 700 ? "hitL" : "hitH"), 1);
bang(p, x, y, o.big ? 1.7 : 1, m_(p, key));
if (o.fx) o.fx(p, v, x, y);
}
]
];
};
// a towards b, by k of the way at each of the 120 steps of a second, whatever the screen's own pace (f: the step, in images)
const glide_ = (a, b, k, f) => a + (b - a) * (1 - Math.pow(1 - k, 2 * f));
const m_ = (p, k) => p.c.mv[k] || {};
const steps_ = (...L) => [].concat(...L.map(s => (typeof s[0] === "number" ? [s] : s))).sort((a, b) => a[0] - b[0]);
// ── blows in rhythm: a ring closes, the key pressed on it makes the blow stronger ──
// D.beats: the images where a ring closes. grade: 2 on it, 1 near it
const press_ = c => {
const B = scene_ && scene_.beats;
if (!B) return;
let k = -1,
best = 9.5;
for (let i = 0; i < B.length; i++)
if (!B[i].got) {
const e = Math.abs(scene_.t - B[i].t);
if (e < best) {
best = e;
k = i;
}
}
if (k < 0) return;
const b = B[k],
{ p, v } = scene_;
b.got = best <= 4 ? 2 : 1;
if (b.got === 2) scene_.stars++;
const x = v.x,
y = F0 + v.y - 820 * scaleOf(v);
SND.star(b.got === 2 ? scene_.stars : 0);
ring(x, y, b.got === 2 ? 620 : 360, mgWorld() ? mgBeat(b.got === 2) : b.got === 2 ? "255,224,130" : "190,225,255", 0.35);
if (b.got === 2) {
spk(x, y, 14, 1500, "hot", 200);
say4(p, "Perfect " + scene_.stars, "good");
}
const n = (b.got === 2 ? 26 : 9) * (scene_.D.k || 1);
scene_.extra += n;
p.combo++;
hurt(p, v, n, 1);
v.hp = Math.max(0, v.hp); // the scene's end says that he has lost
UI.combo(p);
};
const SCENES = {
// the throw all of them know: over the hip, onto the back
throw: {
len: 62,
steps: o => [
[
0,
(p, v) => {
act(p, "hurl", 2);
act(v, "held", 2);
v.f = -p.f;
look_("mid", 760, 1900, 9);
}
],
[
1,
(p, v) => {
p.x = v.x - p.f * 430;
}
],
[
14,
(p, v) => {
act(v, "fly", 3);
SND.swish();
}
],
[
27,
(p, v, k) => {
v.y = 0;
act(v, "fall", 2);
v.s = 6;
quake(p, -560, 18);
k(o.dmg);
}
],
[44, () => {}]
],
each: (p, v, t) => {
if (t > 6 && t <= 27) {
const a = (t - 6) / 21;
v.x = p.x + p.f * (430 * Math.cos(a * Math.PI) - 130 * a);
v.y = -Math.sin(a * Math.PI) * 620 - 60 * (1 - a);
}
}
},
// after a perfect dodge: the other one hangs in slow time, and every blow has its moment
flurry: {
k: 1,
len: 200,
steps(o, p, v) {
const R = p.c.rush || {},
K = R.keys || ["L", "M", "cM", "L", "K", "H"],
g = R.gap || 17,
T = K.map((_, i) => 18 + i * g),
end = T[T.length - 1] + (R.wait || 26),
fin = R.end || "cH";
this.beats = [...T, end];
this.len = end + 70;
return steps_(
[
0,
(p, v) => {
p.flurry = 0;
v.ts = 9;
v.tk = 0.3;
act(p, "dash", 2);
p.gT = 0.3;
SND.slowOut();
look_("mid", 780, 1650, 8);
say4(p, "Flurry", "good");
}
],
...K.map((k, i) => cut_(T[i], k, { dmg: 13, hs: 2, shk: 5, lead: Math.min(7, g - 5), v: i % 2 ? "hitL" : "hitH" })),
[
end - 22,
(p, v) => {
act(p, "stand", 5);
p.x = v.x - p.f * Math.max(420, m_(p, fin).reach - 190);
look_("mid", 820, 1450, 6);
}
],
cut_(end, fin, {
dmg: 46,
hs: 14,
shk: 24,
lead: 12,
v: "fly",
big: 1,
fx: (p, v, x, y) => {
v.tk = 1;
const all = scene_.beats.every((b, i) => b.got === 2 || i === scene_.beats.length - 1);
v.y = -4;
v.vy = -1900;
v.vx = p.f * 760;
look_("mid", 1000, 2600, 8);
SND.boom(0.8);
line_(x, y, -0.7 * p.f, 2, p.c.glow, 0.5);
ring(x, y, 900, p.c.glow, 0.5);
washIt("255,255,255", 0.4);
if (all) {
scene_.flawless = true;
}
}
}),
[
end + 9,
(p, v, k) => {
if (scene_.stars >= scene_.beats.length) {
k(60);
say4(p, "Flawless", "good");
kanji("極", "#ffe49a", 700);
SND.gong();
spk(v.x, F0 + v.y - 600, 60, 2200, "petal", 500, 300);
}
}
]
);
},
each: (p, v, t, f) => {
if (t < 11) {
const d = Math.max(320, m_(p, ((p.c.rush && p.c.rush.keys) || ["L"])[0]).reach - 190),
to = v.x - p.f * d;
p.x = glide_(p.x, to, 0.3, f);
}
}
},
// the final blow: ink on paper, two silhouettes, one stroke at the neck. Nothing moves; then the head leaves, and the eye goes with it
finish: {
len: 310,
steps: () => [
[
0,
(p, v) => {
const Z = p.c.last;
ink = 1;
dim = dimT = 0;
v.f = -p.f;
p.x = v.x - p.f * (Z.from || 1250);
if (Math.abs(p.x) > ARENA) {
v.x -= p.x - Math.sign(p.x) * ARENA;
p.x = Math.sign(p.x) * ARENA;
}
act(v, "stun", 6);
act(p, "stand", 6);
look_("mid", 820, 2300, 11);
SND.wind();
SND.drum(0.8);
}
],
[26, () => look_("mid", 860, 1950, 2.6)],
[
58,
p => {
const Z = p.c.last;
act(p, Z.move, 4);
jumpTo(p, Math.max(0, p.anim.hitAt - 12));
SND.swish(1.3);
}
],
[
70,
(p, v) => {
const Z = p.c.last;
if (Z.to !== undefined) p.x = v.x + p.f * Z.to;
p.gT = 0.3;
const an = cl(Z.line * 0.42, -0.42, 0.3) * p.f,
N = (scene_.N = at2(v, v.b, ap(v.b.HEAD, ...v.body.look.R.joints.neck)));
line_(N[0], N[1], an, 5.5, "211,18,43", 0.62);
line_(N[0], N[1], an, 5, "255,255,255", 0.25);
washIt("211,18,43", 0.35);
hs = 16;
SND.steel(1.5);
SND.drum(1);
shk = 18;
look_("mid", F0 - N[1] - 110, 1750, 26, 0.03 * p.f);
if (Z.quake) {
p.y = 0;
quake(p, Z.quake, 40);
}
}
],
[
84,
(p, v) => {
look_({ x: v.x - p.f * 120 }, F0 - scene_.N[1] - 60, 1250, 7, 0.03 * p.f);
}
],
[
100,
(p, v) => {
const o = v.body,
[cx, cy, an] = headAt(o),
c = at2(v, v.b, [cx, cy]),
z = v.c.size,
x = v.x + v.f * z * (555 - cx),
y = v.y + F0 + (cy - F0) * z;
o.cutAt = { x, y, a: 0, a0: an };
scene_.H = { o: o.cutAt, x, vx: p.f * 330, vy: -2500, va: p.f * 5.4, t: 100, r: 125 * z, n: 0 };
kit_(v, "headless", scene_.H);
SND.flesh();
SND.steel(0.7);
SND.boom(0.5);
shk = 14;
spk(scene_.N[0], scene_.N[1], 70, 2300, "petal", 900, 320);
spk(scene_.N[0], scene_.N[1], 34, 1500, "ink", 900, 500);
look_(scene_.H, () => F0 - scene_.H.o.y, 1500, 10, -0.04 * p.f);
}
],
// the giant waits until it has landed to raise his club: it would cross the head's way
[108, p => (p.c.G.heavy ? act(p, "stand", 18) : act(p, p.c.saya ? "noto" : "win", 10))],
[
172,
p => {
if (p.c.G.heavy) act(p, "win", 12);
}
],
[128, (p, v) => act(v, "lose", 12)],
[
168,
p => {
kanji(p.c.kanji, "#d3122b", 1500);
SND.drum(1.4);
SND.bell();
}
],
[206, (p, v) => (p.c.G.heavy || v.c.G.heavy ? look_("mid", 930, 2900, 5) : look_("mid", 700, 2350, 5))],
[300, () => {}]
],
each: (p, v, t, f) => {
const Z = p.c.last,
H = scene_.H;
if (Z.leap && t > 58 && t < 70) {
const a = (t - 58) / 12;
p.y = -Z.leap * Math.sin(a * Math.PI);
p.x = glide_(p.x, v.x - p.f * (Z.at || 560), 0.25, f);
}
// back: he draws away from the one he struck, whose head must be alone before the sun
if (Z.back && t > 82 && t < 112) p.x = glide_(p.x, v.x - p.f * Z.back, 0.06, f);
if (!H) return;
// slow while it hangs before the sun, then it falls, bounces, rolls and stays there
const d = (Math.min(2, t - H.t) / 60) * (t < 158 ? 0.6 : 1.15),
o = H.o;
H.t = t;
if (!H.still) {
H.vy += 4300 * d;
o.x += H.vx * d;
o.y += H.vy * d;
o.a += H.va * d;
const lo = F0 + 30 - H.r;
if (o.y > lo) {
o.y = lo;
if (H.vy > 260) {
H.vy *= -0.36;
H.vx *= 0.72;
SND.step();
SND.drum(0.5 / (1 + H.n));
shk = Math.max(shk, 13 / (1 + H.n));
smoke_(o.x, F0 - 10, 5, 900, { flat: 1 });
spk(o.x, F0 - 40, (12 / (1 + H.n)) | 0, 900, "petal", 420, 160);
H.n++;
} else {
H.vy = 0;
H.vx *= Math.exp(-d * 2.1);
}
H.va = (H.vx / H.r) * 1.1;
if (Math.abs(H.vx) < 14 && !H.vy) H.still = true;
}
o.x = cl(o.x, -ARENA - 300, ARENA + 300);
H.x = o.x;
}
// petals and ink rise from the neck, less and less
if (t < 176 && Math.random() < 1.1 - (t - 100) / 76) {
const N = at2(v, v.b, ap(v.b.CHEST, ...v.body.look.R.joints.neck));
spk(N[0], N[1], 2, 1100 * (1.3 - (t - 100) / 90), "petal", 700, 60);
if (Math.random() < 0.6) spk(N[0], N[1], 1, 520, "ink", 1100 - (t - 100) * 9, 60);
}
}
}
};
const startScene = (p, name, o = {}) => {
const v = other(p),
D = (p.c.scenes && p.c.scenes[name]) || SCENES[name];
if (!D) return;
// still ice as it begins: it breaks first
if (v.iced > 0 && name !== "finish") {
shatter(p, v, { rank: 3 });
v.hp = Math.max(1, v.hp);
}
scene_ = { p, v, name, D, t: 0, i: 0, f0: p.f, steps: [], each: D.each, o, stars: 0, extra: 0 };
p.flurry = v.flurry = 0;
// what he was at (his image stopped, his chain out) ends here
p.still = v.still = false;
kit_(v, "hurt");
p.ts = v.ts = 0;
p.st = v.st = "scene";
p.mv = v.mv = null;
p.vx = v.vx = p.push = v.push = 0;
p.lock = null;
forget(p, v);
p.on = v.on = true;
if (name === "throw" || name === "finish" || name === "flurry") p.y = 0;
p.combo = Math.max(p.combo, 1);
scene_.steps = D.steps(o, p, v).sort((a, b) => a[0] - b[0]);
scene_.len = D.len;
scene_.beats = D.beats ? D.beats.map(t => ({ t, got: 0 })) : null;
if (o.name) UI.move(p, o.name);
};
const stepScene = f => {
const c = scene_,
{ p, v } = c;
c.t += f;
const dm = n => {
p.combo++;
hurt(p, v, n, 1);
UI.combo(p);
if (v.hp <= 0 && c.name !== "finish") v.hp = 0;
/* many small blows: he flickers, he is never white all along */ v.flash = n < 15 ? ((c.fl = (c.fl || 0) + 1) & 1 ? 0.55 : 0) : 1;
};
// the computer keeps the beat too, more or less
if (c.beats && (p !== me || window.BOT))
for (const b of c.beats)
if (!b.ai && c.t >= b.t - 3) {
b.ai = 1;
if (Math.random() < [0.15, 0.4, 0.7][level]) press_();
}
mgExtras(c);
while (c.i < c.steps.length && c.steps[c.i][0] <= c.t) {
c.steps[c.i][1](p, v, dm);
c.i++;
}
if (c.each) c.each(p, v, c.t, f);
// (the computer gets away too; not the dummy of the training, nor one a check plays)
if (c.name === "throw" && !c.ai && c.t >= 7 && (v === me ? window.BOT : mode !== "train" && !window.BOT2)) {
c.ai = 1;
if (Math.random() < [0.05, 0.25, 0.45][level]) return freed();
}
if (c.t >= c.len || (c.name !== "finish" && c.i >= c.steps.length && v.fell && c.t > c.steps[c.steps.length - 1][0] + 30)) {
scene_ = null;
dimT = 0;
if (c.name !== "finish") ink = 0;
p.y = 0;
p.ts = v.ts = 0;
v.fell = false;
setSt(p, "idle", "stand", 10);
p.f = v.x > p.x ? 1 : -1;
if (c.name === "finish") {
phase = "ko";
pt = 1.2;
p.wins++;
UI.marks();
v.st = "lose";
p.st = "win";
act(p, "win", 14);
return;
}
v.y = 0;
v.vy = v.vx = 0;
if (v.hp <= 0) {
v.st = "down";
v.po = "lie";
play_(v, v.c.po.lie, 4);
v.stT = 0;
endRound(p, v, {}, false);
return;
}
v.st = "down";
v.stT = 0;
if (v.po !== "lie") {
v.po = "lie";
play_(v, v.c.po.lie, 5);
}
endCombo(p);
}
};
const cineStart = p => {
cine = { p, t: 0 };
dim = 0.9;
SND.bell();
SND.drum(1);
SND.boom(0.6);
kanji(p.c.kanji, "rgb(" + p.c.glow + ")", 800);
UI.super(p);
p.aura = 1.3;
if (p.c.manga && p.b) return mgOpening(p);
const x = p.x,
y = F0 - 780 * scaleOf(p);
fxCharge(x, y, 60, p.c.glow, 0.42, 1);
P_("burst", x, y - 200, 0.5, 500, 1500, { rgb: p.c.glow, al: 0.5, back: 1, e: 0.4 });
// the eye catches the light: his face stays clear
if (p.b) {
const J = p.body.look.R.joints,
e = at2(p, p.b, ap(p.b.HEAD, J.neck[0] - 34, J.neck[1] - (p.c.eye || 118)));
P_("flare", e[0], e[1], 0.24, 40, 210, { w8: 0.14, e: 0.4 });
P_("leaf", e[0], e[1], 0.26, 60, 620, { w8: 0.14, e: 0.35, rgb: p.c.glow });
}
wave_(x, y, 0.9, 0.7);
jolt_(x, y, 0.7);
smoke_(x, F0 - 10, 14, 1700, { flat: 1, s: 140 });
};

// ── What the menus say: the HTML of each screen, from what menus.js knows of the game ──
// Paper is what one reads, lacquer what one touches, gold what is full or chosen, a red seal what is won (fight.css).
// Only strings here: menus.js puts them in the page and listens to their `data-do` (an action), `data-f` (a fighter),
// `data-at` (a place), `data-k` (a key).
const MENUS = (() => {
// the keys of a move, side by side; a word between them starts with ~
const caps = (...L) => L.map(s => (s[0] === "~" ? `<small>${s.slice(1)}</small>` : `<kbd>${s}</kbd>`)).join("");
const seal = s => `<i class="seal" aria-hidden="true">${s}</i>`;
const act = (id, text, cls = "") => `<button type="button" data-do="${id}"${cls && ` class="${cls}"`}>${text}</button>`;
const loading = `<p class="load">${seal("桜")}Loading…</p>`;
// a sheet of paper between its two rods; what closes it is always at the same place (Escape clicks it: data-shut, main.js)
const close = `<button type="button" data-do="shut" data-shut class="shut">Close</button>`;
const sheet = (cls, head, body) => `<div class="sheet ${cls}"><header>${head}</header>${body}</div>`;
const stars = C =>
["Strength", "Speed", "Reach"]
.map((n, i) => `<div><span>${n}</span><em role="img" aria-label="${C.stars[i]} out of 5" class="n${C.stars[i]}"></em></div>`)
.join("");

// ── choosing: `who` the leaves of the folding screen, [id, name]; `art`: somebody has a drawing of his own; what is chosen is marked by
// menus.js, which also puts each fighter's picture in his leaf ──
const about = C =>
`${seal(C.kanji)}<div class="who"><h3>${C.name}</h3><em>${C.style}</em></div><p>${C.line}</p><div class="st">${stars(C)}</div>`;
// the places (PLACES, arenas.js), as a scroll painted from one to the next: the chosen one is unrolled wider. The lot shows
// three of them: there is no room for more in its card
const strip = places =>
`<div class="places" role="group" aria-label="Where">${Object.keys(places)
.map(
id =>
`<button type="button" data-at="${id}" aria-label="${places[id].name}" title="${places[id].text}" style="background-image:url(arenas/${id}/card.webp)"><b>${places[id].name}</b></button>`
)
.join(
""
)}<button type="button" data-at="random" class="chance" aria-label="Random" title="Often where the opponent comes from">${Object.keys(
places
)
.slice(0, 3)
.map(id => `<i style="background-image:url(arenas/${id}/card.webp)"></i>`)
.join("")}<b>Random</b></button></div>`;
// how many leaves in a row: above eight, the folding screen stands on two rows
const perRow = n => (n > 8 ? Math.ceil(n / 2) : n);
const pick = ({ turn, who, art, keys, places }) =>
`<div class="tray"><h2>${turn ? "Against whom?" : "Choose your fighter"}</h2>
<div class="leaves${perRow(who.length) < who.length ? " many" : ""}" style="grid-template-columns:repeat(${perRow(who.length)},minmax(0,1fr))">${who.map(([id, name]) => `<button type="button" class="leaf" data-f="${id}" aria-label="${name}"><b>${name}</b></button>`).join("")}</div>
<div class="about"></div>
${
turn
? `${strip(places)}<div class="acts"><div class="lvs" role="group" aria-label="Level">${["Easy", "Normal", "Hard"].map((n, i) => act("lv" + i, n)).join("")}</div>
${act("fight", "Fight", "main")}${act("back", "Back")}${act("moves", "Moves", "quiet")}</div>`
: `<div class="more">${act("moves", "Moves", "quiet")}${keys ? act("keys", "Keys", "quiet") : ""}${art ? act("look", "", "quiet") : ""}</div>
<div class="acts">${act("foe", "Choose the opponent", "main")}${act("tour", "Face them all")}${act("train", "Train")}</div>`
}</div>`;

// ── the moves, in three pages: his skills, what everyone does, what follows what. k(a): what is written on the key of an action ──
const PAGES = ["Skills", "Basics", "Combos"];
// what only he can do (`own` in his file), its keys as the player has them
const ownKeys = (C, k) => caps(...C.own.keys.map(s => (/^[A-Z]$/.test(s) ? k(s) : s)));
const own = (C, k) => (C.own ? `<div class="own"><b>${C.own.name}</b><span>${ownKeys(C, k)}</span><p>${C.own.text}</p></div>` : "");
const skills = (C, k, demo) => {
const S = k("S"),
row = (id, name, keys, old) =>
`<li><${demo && id ? `button type="button" data-demo="${id}"` : "div"} class="row"><b>${name}</b><span>${keys}</span><small>${old}</small></${demo && id ? "button" : "div"}></li>`,
L = [
["sp1", [S], "↓ ↘ → + blow"],
["sp2", ["↓", S], "→ ↓ ↘ + blow"],
["sp3", ["→", S], "↓ ↙ ← + blow"],
["sp4", ["←", S], "↓ ↓ + blow"],
["sp5", ["↓", "→", S], "Heavy, then Heavy again"]
].filter(([s]) => C.mv[s + "1"]);
return `${own(C, k)}<ul class="rows skills">${L.map(([s, keys, old]) => row(s, C.mv[s + "1"].name, caps(...keys), old)).join("")}${row("", C.mv.jS.name, caps("↑", "~then", S), "In the air")}${row("", C.superName, caps(k("U")), "Super, 2 bars. ↓ → ↓ → + blow")}</ul>
<p class="note">${demo ? "Choose one to see it. " : ""}${caps(S, S)} twice in a row: the skill at its strongest, for 1 bar.</p>`;
};
const basics = (k, touch) => {
const dash = touch ? ["→", "→"] : [k("D")],
row = (name, keys, text) => `<li><div class="row"><b>${name}</b><span>${keys}</span><p>${text}</p></div></li>`;
return `<ul class="rows wide">${[
["Strike", caps(k("L"), k("M"), k("H"), k("K")), "Light, medium, heavy, kick. Other blows when crouching and in the air."],
["Guard", caps("~hold", "←"), "Step back and you are covered. Crouch against low blows, stand against jumps."],
["Crouch", caps("↓"), "High blows pass over you. Strike back at once: it hits harder."],
["Over the guard", caps("→", k("H")), "For the one who guards crouching."],
["Dash", caps(...dash), touch ? "The stick twice. Hold it and he runs." : "Or the arrow twice. Hold it and he runs."],
[
"Perfect dodge",
caps(...(touch ? ["←", "←"] : [k("D")])),
"At the very last moment: time slows for the other. Strike, a whole flurry is yours."
],
["Parry", caps(k("P")), "Right before the impact it is perfect, and leaves the other open."],
["Throw", caps(k("T")), "For the one who guards everything. The same key escapes it."]
]
.map(r => row(...r))
.join("")}</ul>`;
};
const combos = k =>
`<ul class="rows wide chains">${[
["The chain", caps(k("L"), k("M"), k("H"), k("S"), k("U")), "Each blow opens the next one."],
["In the air", caps("↓", k("H"), "~then", "↑", k("L"), k("M"), k("H")), "The low heavy blow sends the other up: follow."],
["The ring", caps(k("L")), "A ring closes on the other: strike as it meets the circle, that blow hurts more."],
["Break", caps("→", "→"), "Dash while a blow lands and the combo goes on. 1 bar."],
["Guard counter", caps("←", k("P")), "Parry while guarding: you push the other away. 1 bar."]
]
.map(([n, keys, t]) => `<li><div class="row"><b>${n}</b><span>${keys}</span><p>${t}</p></div></li>`)
.join("")}</ul>`;
const moves = ({ C, k, touch, page, demo }) =>
sheet(
"moves",
`${seal(C.kanji)}<h2>${C.name}</h2><nav>${PAGES.map((n, i) => `<button type="button" data-do="page${i}" aria-pressed="${i === page}">${n}</button>`).join("")}</nav>${close}`,
`<div class="body">${page === 0 ? skills(C, k, demo) : page === 1 ? basics(k, touch) : combos(k)}</div>`
);

// ── his own keys: `rows` in two columns, each [action, name, key, pad button] ──
const keys = ({ cols, note, pad }) =>
sheet(
"keyset",
`${seal("鍵")}<h2>Your keys</h2><p role="status">${note}</p>${close}`,
`<div class="body"><div class="two">${cols
.map(
L =>
`<table><tr><th></th><th>Keyboard</th>${pad ? "<th>Gamepad</th>" : ""}</tr>${L.map(
([a, name, key, btn]) =>
`<tr><td>${name}</td><td><button type="button" data-k="k${a}">${key}</button></td>${pad ? `<td>${btn ? `<button type="button" data-k="p${a}">${btn}</button>` : ""}</td>` : ""}</tr>`
).join("")}</table>`
)
.join("")}</div>${act("first", "Back to the first ones")}</div>`
);

// ── a few choices, one under the other ──
const list = ({ cls = "", mark, title, text, more = "", acts }) =>
sheet(
"small " + cls,
`${seal(mark)}<h2>${title}</h2><p>${text}</p>`,
`${more}<div class="acts">${acts.map(([id, t], i) => act(id, t, i ? "" : "main")).join("")}</div>`
);

// ── the end of a fight: who won each round, and what he did ──
const time = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
const result = ({ won, title, text, rounds, tally, acts }) =>
list({
cls: won ? "end won" : "end",
mark: won ? "勝" : "敗",
title,
text,
more: `<div class="rounds" role="img" aria-label="Rounds: ${rounds.filter(r => r).length} to ${rounds.filter(r => !r).length}">${rounds.map(r => `<s${r ? ' class="on"' : ""}></s>`).join("")}</div>
<table>${[
["Time", time(tally.t)],
["Best combo", tally.best > 1 ? `${tally.best} hits` : "none"],
["Most damage at once", tally.dmg],
["Perfect dodges", tally.dodge],
["Perfect parries", tally.parry]
]
.map(([n, v]) => `<tr><th>${n}</th><td>${v}</td></tr>`)
.join("")}</table>`,
acts
});
return { caps, ownKeys, perRow, loading, pick, about, moves, keys, list, result };
})();

// ── What is on the screen around the fight: the bars, the words, the count of blows (elements over the picture; fight.css) ──
const H_ = (tag, cls, html, at) => {
const e = document.createElement(tag);
if (cls) e.className = cls;
if (html !== undefined) e.innerHTML = html;
if (at) at.append(e);
return e;
};
const root = H_("div");
root.id = "fight";
root.hidden = true;
document.body.append(root);
// ── the bars ──
const hud = H_("div", "hud", "", root),
side = cls => {
const b = H_(
"div",
"fs " + cls,
'<i class="seal"></i><b></b><div class="hp"><i class="lag"></i><i class="now"></i></div><div class="gd"><i></i></div><div class="wins"><s></s><s></s></div><div class="combo"></div><div class="word"></div><div class="mvn"></div>',
hud
),
kiB = H_("div", "ki " + cls, "<u><i></i></u><u><i></i></u><u><i></i></u><span></span>", hud),
q = s => b.querySelector(s);
return {
b,
name: q("b"),
seal: q(".seal"),
lag: q(".lag"),
now: q(".now"),
gd: q(".gd i"),
wins: b.querySelectorAll(".wins s"),
ki: kiB.querySelectorAll("i"),
kiB,
sup: kiB.querySelector("span"),
combo: q(".combo"),
word: q(".word"),
mvn: q(".mvn"),
v: {},
show: 1
};
};
const LS = side("l"),
RS = side("r"),
clock = H_("button", "clock", "<b>90</b><i></i>", hud),
clockN = clock.firstChild,
big = H_("div", "bigw", "", root),
fin = H_("div", "fin", "", root),
of = p => (p === me ? LS : RS);
const pop = (e, html, ms) => {
e.innerHTML = html;
e.classList.remove("go");
void e.offsetWidth;
e.classList.add("go");
clearTimeout(e.t_);
if (ms) e.t_ = setTimeout(() => e.classList.remove("go"), ms);
};
const bar_ = (s, k, e, v) => {
v = Math.round(v * 500) / 500;
if (s.v[k] !== v) {
s.v[k] = v;
e.style.transform = `scaleX(${v})`;
}
};
window.UI = {
word(p, s, cls = "") {
of(p).word.className = "word " + cls;
pop(of(p).word, s, 900);
},
move(p, s) {
pop(of(p).mvn, s, 1000);
},
super(p) {
pop(of(p).mvn, p.c.superName, 1700);
},
combo(p) {
if (p === me) {
tally.best = Math.max(tally.best, p.combo);
tally.dmg = Math.max(tally.dmg, p.comboDmg);
}
if (p.combo > 1) pop(of(p).combo, `<b>${p.combo}</b> hits<small>${p.comboDmg} damage</small>`, 1500);
},
// what the end of the fight tells of him: "dodge", "parry"
count(p, what) {
if (p === me) tally[what]++;
},
comboEnd(p) {
if (p.combo >= 4) {
const n = p.combo;
UI.word(p, n > 12 ? "Legendary" : n > 8 ? "Masterful" : n > 5 ? "Superb" : "Nice", "good");
}
},
marks() {
for (const p of [me, him]) of(p).wins.forEach((e, i) => (e.className = i < p.wins ? "on" : ""));
},
finish(p) {
fin.hidden = false;
pop(fin, p === me ? `One last blow ${MENUS.caps(kb("S"))}` : "On your knees…", 3400);
},
koName() {
fin.hidden = true;
fin.classList.remove("go");
}
};
// ── a fight begins: who they are, and nothing counted yet (its end tells it: result, menus.js) ──
let tally = {},
rounds = [];
const openFight = () => {
for (const [p, s] of [
[me, LS],
[him, RS]
]) {
s.name.textContent = p.c.name;
s.seal.textContent = p.c.kanji;
}
LS.sup.innerHTML = (touch ? "" : MENUS.caps(kb("U"))) + "Super";
RS.sup.textContent = "Super";
tally = { t: 0, best: 0, dmg: 0, dodge: 0, parry: 0 };
rounds = [];
tried = {};
ladder = ladder.filter(i => i !== foe);
root.classList.toggle("training", mode === "train");
backB.hidden = true;
if (document.activeElement) document.activeElement.blur();
};
const BOUTS = ["一本目", "二本目", "三本目"],
roundName = () =>
mode === "train"
? "<small>稽古</small>Training"
: `<small>${BOUTS[round - 1] || ""}</small>${me.wins && him.wins ? "Final round" : `Round <b>${round}</b>`}`;
// ── the bars, only when they change ──
let lastClock = "",
wasFinal = false;
const bars = dt => {
for (const [p, s] of [
[me, LS],
[him, RS]
]) {
const k = Math.max(0, p.hp / p.max);
if (other(p).combo < 1 || p.hp <= 0) s.show += (k - s.show) * Math.min(1, dt * 5);
s.show = Math.max(k, s.show);
bar_(s, "n", s.now, k);
bar_(s, "l", s.lag, s.show);
bar_(s, "g", s.gd, p.gd / 100);
for (let i = 0; i < 3; i++) bar_(s, "k" + i, s.ki[i], cl(p.ki / 100 - i));
const f = p.ki >= 200;
if (s.v.f !== f) {
s.v.f = f;
s.kiB.classList.toggle("full", f);
if (p === me) pad.querySelector('[data-a="U"]').classList.toggle("ready", f);
}
const low = k < 0.25;
if (s.v.low !== low) {
s.v.low = low;
s.b.classList.toggle("low", low);
}
}
// the picture in two tones of the final blow: the bars step back
const final = inkT > 0.3 && phase !== "fight";
if (final !== wasFinal) root.classList.toggle("final", (wasFinal = final));
const c = mode === "train" ? "∞" : String(Math.ceil(timer));
if (c !== lastClock) clockN.textContent = lastClock = c;
};

// ── What the player does: keyboard, gamepad, touch, turned into commands (read) ──
const touch = matchMedia("(pointer:coarse)").matches,
held = {},
hist = [];
let inT = 0,
press = [],
lastTap = { d: 0, t: -9 },
stick = null,
gpOld = {},
paused = false,
opened = false;
// his keys and his gamepad's buttons, by what they do: chosen in the menu (keysPanel), kept as `duel-keys`
const ACTS = {
left: "Left",
right: "Right",
up: "Jump",
down: "Crouch",
D: "Dash and dodge",
L: "Light",
M: "Medium",
H: "Heavy",
K: "Kick",
S: "Skill",
P: "Parry",
T: "Throw",
U: "Super",
pause: "Pause"
};
const KEYS0 = {
left: "ArrowLeft",
right: "ArrowRight",
up: "ArrowUp",
down: "ArrowDown",
D: "Space",
L: "KeyX",
M: "KeyC",
H: "KeyV",
K: "KeyZ",
S: "KeyS",
P: "KeyD",
T: "KeyF",
U: "KeyE",
pause: "KeyP"
},
PADS0 = { D: 6, L: 2, M: 3, H: 1, K: 0, S: 7, P: 5, T: 4, U: 8, pause: 9 };
let mineK = { ...KEYS0 },
mineP = { ...PADS0 },
KEYS = {},
lay = null;
const setKeys = () => {
KEYS = {};
for (const a in mineK) KEYS[mineK[a]] = a;
};
try {
const s = JSON.parse(localStorage.getItem("duel-keys") || "{}"),
take = (to, from, ok) => {
const v = Object.keys(to).map(a => (from && ok(from[a]) ? from[a] : to[a]));
if (new Set(v).size === v.length) Object.keys(to).forEach((a, i) => (to[a] = v[i]));
};
// the name of a key and nothing else: it is written in the menus as HTML
take(mineK, s.k, v => typeof v === "string" && /^\w{1,24}$/.test(v));
take(mineP, s.p, v => v >= 0 && v < 17);
} catch (e) {}
setKeys();
const saveKeys = () => {
setKeys();
tipsF = 0;
for (const k in held) held[k] = false;
try {
localStorage.setItem("duel-keys", JSON.stringify({ k: mineK, p: mineP }));
} catch (e) {}
};
// what is written on a key: the keyboard says it itself, or (Firefox, Safari) the letters of a French one
if (navigator.keyboard && navigator.keyboard.getLayoutMap)
navigator.keyboard
.getLayoutMap()
.then(m => {
lay = m;
tipsF = 0;
})
.catch(() => {});
const AZ = { KeyZ: "W", KeyW: "Z", KeyQ: "A", KeyA: "Q", Semicolon: "M", KeyM: "," },
NAMES = {
Space: "Space",
ArrowLeft: "←",
ArrowRight: "→",
ArrowUp: "↑",
ArrowDown: "↓",
ShiftLeft: "Shift",
ShiftRight: "Right Shift",
CapsLock: "Caps Lock",
NumpadEnter: "Num Enter",
NumpadAdd: "Num +",
NumpadSubtract: "Num -",
NumpadMultiply: "Num *",
NumpadDivide: "Num /",
NumpadDecimal: "Num ."
},
PADN = ["A", "B", "X", "Y", "LB", "RB", "LT", "RT", "Back", "Start", "Left stick", "Right stick", "↑", "↓", "←", "→", "Home"];
const keyName = c => {
const m = !NAMES[c] && lay && lay.get(c);
return m ? m.toUpperCase() : NAMES[c] || (!lay && AZ[c]) || c.replace(/^(Key|Digit)/, "").replace(/^Numpad/, "Num ");
};
const kb = a =>
touch
? { L: "Light", M: "Medium", H: "Heavy", K: "Kick", S: "Skill", P: "Parry", T: "Throw", U: "Super", D: "Dash" }[a]
: keyName(mineK[a]);
const onKey = (a, on) => {
if (on && !held[a] && !paused) press.push(a);
held[a] = on;
};
const dirs = () => {
const x = (held.right ? 1 : 0) - (held.left ? 1 : 0);
return { x, down: !!held.down, up: !!held.up };
};
const had = (seq, w) => {
let i = seq.length - 1,
t = inT;
for (let j = hist.length - 1; j >= 0 && i >= 0; j--) {
if (t - hist[j].t > w && hist[j].e && t - hist[j].e > w) return false;
if (hist[j].n === seq[i]) i--;
}
return i < 0;
};
const read = () => {
const p = me,
{ x, down, up } = dirs(),
n = 5 + x * p.f + (up ? 3 : down ? -3 : 0),
l = hist[hist.length - 1];
if (!l || l.n !== n) {
if (l) l.e = inT;
hist.push({ n, t: inT });
if (hist.length > 24) hist.shift();
if (n === 6 || n === 4) {
if (lastTap.d === n && inT - lastTap.t < 0.24) {
press.push(n === 6 ? "fd" : "bd");
lastTap.d = 0;
} else lastTap = { d: n, t: inT };
}
if (up && !(l && l.n > 6)) press.push("J");
}
const c = { dir: x, down, up, parry: held.P, hold: held },
late = []; // one blow an image: those that went down with it come at the next ones
for (const a of press) {
if (c.cmd && rankOf(c.cmd) && "LMHKSU".includes(a)) {
late.push(a);
continue;
}
let m = null;
if (a === "J") m = { id: "jump", dir: x };
else if (a === "fd") m = { id: "dash" };
else if (a === "bd") m = { id: "bdash" };
else if (a === "D") m = { id: x === p.f || p.st === "move" ? "dash" : "bdash" };
else if (a === "P") m = { id: "parry" };
else if (a === "T") m = { id: "throw" };
else if (a === "U") m = { id: "super" };
else if (a === "S")
m = { id: down ? (x === p.f && p.c.mv.sp50 ? "sp5" : "sp2") : x === p.f ? "sp3" : x === -p.f ? "sp4" : "sp1", s: 1, k: 1 };
else if ("LMHK".includes(a)) {
const s = { L: 0, M: 1, H: 2 }[a];
if (s !== undefined && p.y === 0) {
const cur = n;
if (had([2, 6, 2, 6], 0.75)) m = { id: "super" };
else if (cur !== 6 && had([6, 2, 3], 0.42)) m = { id: "sp2", s };
else if (had([2, 3, 6], 0.36)) m = { id: "sp1", s };
else if (had([2, 1, 4], 0.36)) m = { id: "sp3", s };
else if (down && had([2, 5, 2], 0.36)) m = { id: "sp4", s };
if (m) hist.length = 0;
}
if (!m) m = { id: a };
}
if (m) c.cmd = m;
}
press = late;
return c;
};
const gamepad = () => navigator.getGamepads && [...navigator.getGamepads()].find(q => q && q.connected);
const pollPad = () => {
const g = gamepad();
if (!g) {
// pulled out, or its battery dead: what it held is let go
for (const k in gpOld)
if (gpOld[k]) {
gpOld[k] = false;
if (k !== "pause") onKey(k, false);
}
return;
}
if (waitK) return;
const b = i => g.buttons[i] && g.buttons[i].pressed,
x = g.axes[0] || 0,
y = g.axes[1] || 0,
s = { left: b(14) || x < -0.5, right: b(15) || x > 0.5, up: b(12) || y < -0.6, down: b(13) || y > 0.5 };
for (const a in mineP) s[a] = b(mineP[a]);
// in a menu A chooses and B goes back, whatever they do in the fight
s.yes = b(0);
s.no = b(1);
for (const k in s)
if (s[k] !== !!gpOld[k]) {
gpOld[k] = s[k];
if (menuPad(k, s[k])) continue;
if (k === "pause") {
if (s[k]) GAMES.profil.esc();
} else onKey(k, s[k]);
}
};
// the touch controls: a stick on the left, eight buttons on the right
const pad = H_(
"div",
"pad",
'<div class="stick"><i></i></div><div class="keys"><button data-a="P">Parry</button><button data-a="S">Skill</button><button data-a="U">Super</button><button data-a="T">Throw</button><button data-a="L">Light</button><button data-a="M">Medium</button><button data-a="H">Heavy</button><button data-a="K">Kick</button></div>',
root
),
sk = pad.querySelector(".stick"),
knob = sk.firstChild;
const steer = e => {
const r = sk.getBoundingClientRect(),
x = (e.clientX - r.left - r.width / 2) / (r.width / 2),
y = (e.clientY - r.top - r.height / 2) / (r.height / 2),
l = Math.max(1, Math.hypot(x, y));
knob.style.transform = `translate(${(x / l) * 34}px,${(y / l) * 34}px)`;
const m = Math.hypot(x, y) > 0.28,
a = Math.atan2(y, x);
onKey("left", m && Math.abs(a) > 1.97);
onKey("right", m && Math.abs(a) < 1.17);
onKey("down", m && a > 0.42 && a < 2.72);
onKey("up", m && a < -0.85 && a > -2.29);
};
sk.addEventListener("pointerdown", e => {
e.preventDefault();
e.stopPropagation();
if (stick !== null) return;
stick = e.pointerId;
try {
sk.setPointerCapture(stick);
} catch (x) {}
audio();
steer(e);
});
sk.addEventListener("pointermove", e => {
if (e.pointerId === stick) steer(e);
});
for (const n of ["pointerup", "pointercancel"])
sk.addEventListener(n, e => {
if (e.pointerId !== stick) return;
stick = null;
knob.style.transform = "";
for (const k of ["left", "right", "up", "down"]) onKey(k, false);
});
pad.querySelectorAll("button").forEach(b => {
const a = b.dataset.a;
b.addEventListener("pointerdown", e => {
e.preventDefault();
audio();
b.classList.add("on");
onKey(a, true);
});
for (const n of ["pointerup", "pointercancel", "pointerleave"])
b.addEventListener(n, () => {
b.classList.remove("on");
onKey(a, false);
});
});
addEventListener("blur", () => {
for (const k in held) held[k] = false;
if (opened) pause(true);
});

// ── The menus: choosing a fighter, his moves, one's keys, the pause; what the opponent does in training ──
const IDS = Object.keys(SHEETS),
pickE = H_("div", "pick", "", root),
panel = H_("div", "panel", "", root);
// leaving, at the corner while choosing: in the same layer as the sheets, under them (in a fight the clock stops it, and the pause leaves)
const backB = document.getElementById("back");
root.append(backB);
// ── what is open: what its buttons do (by their data-do), and a moment of deafness when it comes in the middle of the blows ──
let hurry = false,
acts4 = {},
deaf = 0;
addEventListener("pointerdown", () => (hurry = true));
for (const box of [pickE, panel])
box.addEventListener("click", e => {
const b = e.target.closest("[data-do],[data-f],[data-at]");
if (!b || performance.now() < deaf) return;
if (b.dataset.f) choose(b.dataset.f);
else if (b.dataset.at) {
choosePlace(b.dataset.at);
showPick();
} else if (acts4[b.dataset.do]) {
audio();
const n = begun;
acts4[b.dataset.do]();
// the fight waits for the pictures of its place (begin4): the button says so, and is not pressed twice
if (begun !== n) {
b.textContent = "Loading…";
b.disabled = true;
}
}
});
panel.setAttribute("role", "dialog");
panel.setAttribute("aria-modal", "true");
// The focus goes on the sheet, not on its first button: a player still striking would click it. When the sheet is only made again, it
// stays on the button it was on
const sheet_ = (html, cls, acts) => {
const at = panel.contains(document.activeElement) && document.activeElement.dataset.do;
panel.hidden = false;
panel.className = "panel " + cls;
panel.innerHTML = html;
acts4 = acts;
const box = panel.firstChild,
again = at && box.querySelector(`[data-do="${at}"]`);
panel.setAttribute("aria-label", box.querySelector("h2").textContent);
box.tabIndex = -1;
(again || box).focus();
};
// ── the arrows and the gamepad in the menus ──
const layer = () => (panel.hidden ? pickE : panel),
inMenu = () => phase === "pick" || !panel.hidden;
// to the nearest button that way
const go_ = (x, y) => {
const L = [...layer().querySelectorAll("button:not(:disabled)")].concat(panel.hidden ? backB : []).filter(e => e.getClientRects().length),
a = document.activeElement,
on = L.indexOf(a) >= 0;
// on the leaves of the screen: the next fighter, or the one above or under him
if (panel.hidden && (!on || a.dataset.f)) {
if (x) return nextOne(x);
if (nextRow(y)) return;
if (y > 0) return pickE.querySelector(".main").focus();
}
if (!on) {
if (L[0]) L[0].focus();
return;
}
const mid = e => {
const r = e.getBoundingClientRect();
return [r.left + r.width / 2, r.top + r.height / 2];
},
[ax, ay] = mid(a);
let best = null,
bs = 1e9;
for (const e of L) {
const [ex, ey] = mid(e),
along = x ? (ex - ax) * x : (ey - ay) * y,
off = Math.abs(x ? ey - ay : ex - ax),
s = along + off * (x ? 4 : 0.6);
if (e !== a && along > 6 && !(x && off > 40) && s < bs) {
bs = s;
best = e;
}
}
if (best) (best.dataset.f ? pickE.querySelector(".sel") : best).focus();
else if (y) {
// nothing to choose further: a long page goes on
const body = panel.querySelector(".body");
if (body) body.scrollTop += y * 70;
}
};
const enter_ = () => {
const a = document.activeElement,
b = a && a.tagName === "BUTTON" ? a : layer().querySelector(".main");
if (b) b.click();
};
// a key while a menu is open (main.js); a is what it does in a fight. A button that has the focus is pressed by the browser itself
let menuHeld = "";
const menuKey = (c, a) => {
menuHeld = c;
const w = (/^Arrow(.+)$/.exec(c) || [])[1],
to = WAY[w ? w.toLowerCase() : a];
if (to) go_(...to);
else if (c === "Enter") {
if (document.activeElement.tagName !== "BUTTON") enter_();
} else if (a === "pause") GAMES.profil.esc();
};
// in a sheet: an arrow held down goes on (not one held since the fight), and Tab stays among its buttons, not those behind it
addEventListener("keydown", e => {
if (panel.hidden || waitK) return;
const w = (/^Arrow(.+)$/.exec(e.code) || [])[1];
if (w && e.repeat && e.code === menuHeld) go_(...WAY[w.toLowerCase()]);
if (e.code !== "Tab") return;
const L = [...panel.querySelectorAll("button:not(:disabled)")].filter(b => b.getClientRects().length),
i = L.indexOf(document.activeElement),
to = e.shiftKey ? i <= 0 && L[L.length - 1] : i === L.length - 1 && L[0];
if (!to) return;
e.preventDefault();
to.focus();
});
// a button of the gamepad that changed (input.js): true when a menu took it. "yes" and "no" are its A and B, whatever they do in a fight
const WAY = { left: [-1, 0], right: [1, 0], up: [0, -1], down: [0, 1] };
const menuPad = (k, on) => {
const own = k === "yes" || k === "no";
if (!own && (!on || k === "pause" || !inMenu())) return false;
if (on && inMenu()) {
if (WAY[k]) go_(...WAY[k]);
else if (k === "yes") enter_();
else if (k === "no") GAMES.profil.esc();
}
return true;
};
let mine = "ronin",
foe = IDS[1] || IDS[0],
turn = 0,
ladder = [],
ports = {};
const portrait = id => {
// wide enough for a low leaf (two rows): a narrow one shows its middle only
const c = mk(440, 560),
g = c.getContext("2d"),
I = IMGS[id],
D = SHEETS[id][SIDE0],
R = RIGS[id][SIDE0],
k = I.width / D.size[0],
alt = {};
for (const w of Object.values(R.swaps || {}))
Object.values(w).forEach((n, i) => {
if (i) alt[n] = 1;
});
const L = (R.order.sheathed || R.order.main || Object.values(R.order)[0]).filter(n => D.places[n] && !alt[n] && R.pieces[n]),
on = n => R.pieces[n].b || (R.chains[R.pieces[n].chain] || {}).on,
// his head, without what floats from it: it fills the top of the leaf, whoever he is
H = L.filter(n => R.pieces[n].b && /^(HEAD|HAT)$/.test(on(n))).map(n => D.places[n]),
top = Math.min(...H.map(r => r[5])),
Z = Math.min(0.62, 240 / (Math.max(...H.map(r => r[5] + r[7])) - top));
g.scale(Z, Z);
g.translate(220 / Z - R.joints.neck[0], 24 / Z - top);
for (const n of L) {
const r = D.places[n];
// his weapon would be cut by the edge
if (on(n) && on(n) !== "BLADE") g.drawImage(I, r[0] * k, r[1] * k, r[2] * k, r[3] * k, ...r.slice(4));
}
return c;
};
// while training: what each key does, lit as it comes out, ticked once done; a phone shows the next one only
const tips = H_("div", "tips", "", root);
let tipsF = 0,
tipsK = "",
tried = {};
const TIPS = () => {
const f = me.f > 0 ? ["→", "←"] : ["←", "→"],
V = me.c.mv,
s = kb("S");
return [
["sp1", [s], V.sp10.name],
["sp2", ["↓", s], V.sp20.name],
["sp3", [f[0], s], V.sp30.name],
["sp4", [f[1], s], V.sp40.name],
...(V.sp50 ? [["sp5", ["↓", f[0], s], V.sp50.name]] : []),
["jS", ["↑", "~then", s], V.jS.name],
["super", [kb("U")], me.c.superName]
];
};
const showTips = () => {
tips.hidden = mode !== "train" || phase === "pick" || phase === "off" || paused;
if (tips.hidden) return;
const k = me.st === "move" && me.mv ? me.mv.key.replace(/^(sp\d)\d$/, "$1") : "",
moved = tipsF !== me.f;
if (moved) {
tipsF = me.f;
tips.innerHTML =
(me.c.own ? `<div><span data-k="own">${MENUS.ownKeys(me.c, kb)}<b>${me.c.own.name}</b><em>${me.c.own.text}</em></span></div>` : "") +
TIPS()
.map(([k, c, n]) => `<span data-k="${k}">${MENUS.caps(...c)}<b>${n}</b></span>`)
.join("");
}
// his own: once it has counted (did(), engine.js; own.did when only one of its names is it), or a skill when it is in all of them
const own = me.c.own,
owned = own && !tried.own && (own.did ? me.kitN[own.did] : Object.keys(me.kitN).length || (own.keys[0] === "S" && /^sp/.test(k)));
if (owned) tried.own = 1;
if (k !== tipsK || moved || owned) {
const L = [...tips.querySelectorAll("span")],
was = tipsK;
tipsK = k;
if (was) tried[was] = 1;
const next = L.find(e => e.dataset.k === k) || L.find(e => !tried[e.dataset.k]);
for (const e of L) e.className = (e.dataset.k === k ? "on " : "") + (tried[e.dataset.k] ? "did " : "") + (e === next ? "next" : "");
}
};
// the next fighter whose drawing is there: the others may still be on their way
const after = (id, d) => {
let i = IDS.indexOf(id);
do i = (i + d + IDS.length) % IDS.length;
while (!looks[IDS[i]]);
return IDS[i];
};
const choose = id => {
audio();
SND.swish(0.6);
if (turn) foe = id;
else {
mine = id;
if (foe === id) foe = after(id, 1);
}
pose2(turn);
showPick();
};
const nextOne = d => {
choose(after(turn ? foe : mine, d));
pickE.querySelector(".sel").focus();
};
// the one above or under him, when they stand on two rows: false when there is none
const nextRow = y => {
const n = MENUS.perRow(IDS.length),
id = IDS[IDS.indexOf(turn ? foe : mine) + y * n];
if (n === IDS.length || !id || !looks[id]) return false;
choose(id);
pickE.querySelector(".sel").focus();
return true;
};
// ── the choice. Made when it opens, then only what changes is changed: a click or the focus on a button is never lost ──
const showPick = () => {
const now = turn ? foe : mine,
keys = !touch || !!gamepad(),
kind = turn + " " + keys;
pickE.hidden = false;
hud.hidden = pad.hidden = fin.hidden = panel.hidden = true;
backB.hidden = !!turn;
let tray = pickE.firstChild;
if (!tray || tray.dataset.kind !== kind) {
pickE.className = "pick " + (turn ? "two" : "one");
pickE.innerHTML = MENUS.pick({ turn, who: IDS.map(id => [id, CH[id].name]), art: ART.length > 0, keys, places: PLACES });
tray = pickE.firstChild;
tray.dataset.kind = kind;
}
acts4 = PICK;
tray.querySelectorAll(".leaf").forEach(b => {
const id = b.dataset.f,
c = IMGS[id] && (ports[id] || (ports[id] = portrait(id))),
was = b.querySelector("canvas");
b.classList.toggle("sel", id === now);
b.setAttribute("aria-pressed", id === now);
b.disabled = !looks[id];
if (c && c !== was) {
if (was) b.removeChild(was);
b.insertBefore(c, b.firstChild);
}
});
const about = tray.querySelector(".about");
if (about.dataset.of !== now) {
about.dataset.of = now;
about.innerHTML = MENUS.about(CH[now]);
}
tray.querySelectorAll(".lvs button").forEach((b, i) => b.setAttribute("aria-pressed", i === level));
tray.querySelectorAll(".places button").forEach(b => b.setAttribute("aria-pressed", b.dataset.at === placeSel));
const look = tray.querySelector("[data-do=look]");
if (look) look.textContent = art ? "Look: each his own" : "Look: one film";
};
const step = n => {
begun++; // a fight that was loading does not begin over the choice
turn = n;
pose2(n);
showPick();
pickE.querySelector(".sel").focus();
},
// all the others, one after the other. The one we fight leaves the list when the fight opens (openFight), not before: while its
// place loads, the sheet can be made again
climb = () => {
ladder = IDS.filter(i => i !== mine && looks[i]);
foe = ladder[0];
},
fight = m => {
mode = m;
begin4();
};
const PICK = {
foe: () => step(1),
back: () => step(0),
// everybody is waited for, except one whose drawing never came
async tour() {
const n = ++begun;
try {
await rest;
} catch (e) {}
if (n !== begun) return;
climb();
fight("tour");
},
train: () => fight("train"),
fight: () => fight("vs"),
moves: () => moves(turn ? foe : mine, showPick),
keys: () => keysPanel(showPick),
look() {
setArt(art ? 0 : 1);
showPick();
}
};
[0, 1, 2].forEach(
i =>
(PICK["lv" + i] = () => {
level = i;
showPick();
})
);
const pose2 = t => {
round = 1;
me = makeFighter(mine, -1700, 1);
him = makeFighter(foe, 1700, -1);
const p = t ? him : me;
setSt(p, "win", "intro", 1);
phase = "pick";
kanji(p.c.kanji, "rgb(" + p.c.glow + ")", 420);
};
// his moves: read anywhere, shown by him while choosing (there is room for him beside the sheet)
let page = 0;
const moves = (id, back) => {
const demo = phase === "pick" && innerWidth > innerHeight,
turnTo = i => () => {
page = i;
moves(id, back);
};
sheet_(MENUS.moves({ C: buildFighter(id), k: kb, touch, page, demo }), demo ? (turn ? "beside left" : "beside") : "", {
page0: turnTo(0),
page1: turnTo(1),
page2: turnTo(2),
shut() {
panel.hidden = true;
back();
}
});
panel.querySelectorAll("[data-demo]").forEach(
b =>
(b.onclick = () => {
const p = turn ? him : me;
audio();
if (p.st === "move") return;
setSt(p, "idle", "stand", 4);
p.buf = { id: b.dataset.demo, s: 1, k: 1, t: 0.4 };
})
);
};
// ── his own keys: a click on one, then the new one. A key already taken changes places with it ──
let waitK = null;
const keysPanel = back => {
const g = gamepad();
let poll = 0,
note = touch ? "" : "Click a key, then press the new one.";
const stop = () => {
clearInterval(poll);
waitK = null;
},
end = () => {
stop();
panel.hidden = true;
back();
},
put = (M, a, v, name) => {
const o = Object.keys(M).find(k => M[k] === v),
was = M[a];
if (o && o !== a) M[o] = was;
M[a] = v;
stop();
saveKeys();
note = o && o !== a ? `${name(v)} is now ${short(a)}, and ${short(o)} is on ${name(was)}.` : `${name(v)} is now ${short(a)}.`;
show(a, M === mineP);
};
const short = a => (a === "D" ? "Dash" : ACTS[a]);
const wait = (a, isPad, b) => {
stop();
show();
b = panel.querySelector(`[data-k="${isPad ? "p" : "k"}${a}"]`);
b.textContent = isPad ? "Press a button…" : "Press a key…";
b.className = "on";
b.focus();
waitK = {
cancel() {
stop();
show(a, isPad);
},
key(c) {
if (isPad || /^(Meta|Control|Alt|F\d|Tab|OS|ContextMenu)/.test(c) || !c) {
waitK.cancel();
return;
}
put(mineK, a, c, keyName);
}
};
if (isPad) {
const q = gamepad(),
old = q ? q.buttons.map(x => x.pressed) : [];
poll = setInterval(() => {
const n = gamepad();
if (!n) return;
for (let i = 0; i < Math.min(12, n.buttons.length); i++) {
if (n.buttons[i].pressed && !old[i]) {
gpOld[Object.keys(mineP).find(k => mineP[k] === i)] = true;
put(mineP, a, i, v => PADN[v]);
// the button is still down: it must not choose anything now
gpOld[a] = gpOld.yes = gpOld.no = true;
return;
}
old[i] = n.buttons[i].pressed;
}
}, 30);
}
};
const show = (at, atPad) => {
const A = Object.keys(ACTS),
row = a => [a, ACTS[a] + (a === "pause" ? " <small>(Esc too)</small>" : ""), keyName(mineK[a]), PADN[mineP[a]]];
sheet_(MENUS.keys({ cols: [A.slice(0, 5).concat("pause").map(row), A.slice(5, -1).map(row)], note, pad: !!g }), "", {
shut: end,
first() {
stop(); // the key that was waited for is not any more
mineK = { ...KEYS0 };
mineP = { ...PADS0 };
saveKeys();
note = "The first keys are back.";
show();
}
});
const box = panel.firstChild;
box.querySelectorAll("[data-k]").forEach(b => (b.onclick = () => wait(b.dataset.k.slice(1), b.dataset.k[0] === "p")));
if (at) {
const b = box.querySelector(`[data-k="${atPad ? "p" : "k"}${at}"]`);
if (b) b.focus();
}
};
show();
};
const pause = on => {
if (phase === "pick" || phase === "over" || phase === "off") return;
const resume = () => {
paused = false;
panel.hidden = true;
if (document.activeElement) document.activeElement.blur();
},
again = () => {
paused = false;
pause();
};
if (paused) {
if (!on) resume();
return;
}
paused = true;
sheet_(
MENUS.list({
mark: "待",
title: "Pause",
text: `${me.c.name} against ${him.c.name}`,
acts: [
["resume", "Resume"],
...(mode === "train" ? [["drill", "The opponent " + DRILLS[drill]]] : []),
["moves", "Moves"],
...(!touch || gamepad() ? [["keys", "Keys"]] : []),
["again", "Start again"],
["other", "Change fighter"],
["leave", "Leave"]
]
}),
"",
{
resume,
drill() {
drill = (drill + 1) % 3;
again();
},
moves: () => moves(me.id, again),
keys: () => keysPanel(again),
again() {
paused = false;
begin4(place);
},
other() {
paused = false;
toPick();
},
leave: () => tell("leave")
}
);
};
// ── the end of a fight: the sheet hangs beside the winner (the camera leaves the place: view.js) ──
const result = () => {
phase = "over";
if (me.wins > him.wins) tell("won");
hud.hidden = pad.hidden = true;
showResult();
// it comes while he may still be striking
deaf = performance.now() + 450;
};
const showResult = () => {
const w = me.wins > him.wins,
k = me.hp / me.max,
more = mode === "tour" && w && ladder.length > 0,
won = k > 0.99 ? "Untouched." : k > 0.6 ? "Never in doubt." : k > 0.15 ? "Well fought." : "By a thread.";
sheet_(
MENUS.result({
won: w,
title: w ? (mode === "tour" && !more ? "All of them have fallen" : "Victory") : "Defeat",
text: more ? `Next: ${CH[ladder[0]].name}.` : w ? won : me.wins ? "So close." : "Get up. Again.",
rounds,
tally,
acts: [more ? ["next", "Next fight"] : ["again", "Rematch"], ["other", "Choose another"], ["moves", "Moves"], ["leave", "Leave"]]
}),
"over " + ((w ? me : him).x > (w ? him : me).x ? "left" : "right"),
{
next() {
foe = ladder[0];
begin4();
},
again() {
if (mode === "tour" && w) climb();
begin4();
},
moves: () => moves(mine, showResult),
other: toPick,
leave: () => tell("leave")
}
);
};
const toPick = () => {
turn = 0;
reset4();
pose2(0);
tidy();
showPick();
};
// what the one we train against does: nothing, a blow now and then (to parry, to dodge), or he guards everything
const DRILLS = ["stands still", "strikes", "guards"];
let drill = 0,
drT = 0;
const drill_ = p => {
if (!drill || (!free(p) && p.st !== "block")) return { dir: 0 };
const D = Math.abs(me.x - p.x);
if (drill === 2) return { dir: me.st === "move" || shots.length ? -p.f : 0, down: !!(me.mv && me.mv.low) };
if (me.flurry > 0 || scene_) return { dir: 0 };
if (D > p.c.mv.M.reach - 60) return { dir: p.f };
if (clk < drT) return { dir: 0 };
drT = clk + 1.3 + Math.random() * 1.1;
return { dir: 0, cmd: { id: pick(["M", "H", "K"]) } };
};
// the clock stops the fight: a phone has no Escape
clock.setAttribute("aria-label", "Pause");
clock.onclick = () => pause();

// ── Where they fight ──
// The night of the sakura screen (scene/) is always there. The other places (arenas/, modelled and lit by ../arenas/) are four
// pictures each, loaded when they are wanted: what is far (back), the place itself (main), what frames it near us (near), and the
// ground, a tile that repeats. A staged move can also go to one of them: stage_("ice"), stage_("garden").
const PLACES = {
sakura: { name: "Blossom Hill", text: "The pagoda, under the pink moon" },
ice: { name: "Frozen Strait", text: "A boat the winter never gave back", haze: "46,70,150", air: "snow" },
garden: { name: "Lost Garden", text: "The temple the plants took over", haze: "34,72,96", air: "glow" },
pool: { name: "Deep Pool", text: "Lights set adrift under the falls", haze: "30,70,110", air: "glow" },
banquet: { name: "Drowned Banquet", text: "Every candle lit, and no guest came", haze: "30,26,84", air: "glow" },
bridge: { name: "Bridge at the Last Lamp", text: "The old town, across the misty river", haze: "74,98,128", air: "none" }
};
const PLANES = { back: [2048, 1096], main: [2048, 1096], near: [2048, 1152], ground: [2304, 450] },
placeT = {}, // the pictures of the places that are loaded
placing = {}; // and the loadings on their way
let place = "sakura",
placeSel = "random"; // what the menu asks for
try {
const v = localStorage.getItem("duel-arena");
if (PLACES[v]) placeSel = v;
} catch (e) {}

const bringPlace = id =>
placeT[id] || id === "sakura"
? Promise.resolve(true)
: placing[id] ||
(placing[id] = (async () => {
const T = {},
K = Object.keys(PLANES),
// all four of them, or none on the graphics card
I = await Promise.all(
K.map(async k => {
const i = new Image();
i.src = `arenas/${id}/${k}.webp`;
await i.decode();
return i;
})
);
for (let n = 0; n < K.length; n++) {
// one at a time: the fight may have begun
if (n) await new Promise(r => setTimeout(r, 8));
T[K[n]] = tex(smaller(I[n]));
}
placeT[id] = T;
return true;
})()
.catch(() => false) // no picture: the fight stays where it is
.then(ok => {
delete placing[id];
return ok;
}));
// the pictures nobody will see in this fight leave the graphics card
const leavePlaces = keep => {
for (const id of Object.keys(placeT))
if (keep.indexOf(id) < 0) {
for (const k of Object.keys(PLANES)) gl.deleteTexture(placeT[id][k]);
delete placeT[id];
}
};
// where the next fight is: what was chosen; drawn at random, often the home of the one we meet, never twice the same in a row
const nextPlace = () => {
if (placeSel !== "random") return placeSel;
const home = CH[foe].place;
if (home && home !== place && Math.random() < 0.6) return home;
const L = Object.keys(PLACES).filter(i => i !== place);
return L[(Math.random() * L.length) | 0];
};
const goPlace = async id => {
if (await bringPlace(id)) place = id;
};
// chosen in the menu: remembered, and shown at once behind it. The one shown before it stays too (one looks at two of them in turn), no other
let before = "sakura";
const choosePlace = id => {
placeSel = id;
try {
localStorage.setItem("duel-arena", id);
} catch (e) {}
if (id === "random") return;
bringPlace(id).then(ok => {
const pick = phase === "pick";
if (ok && pick && placeSel === id && place !== id) {
before = place;
place = id;
}
leavePlaces(pick ? [place, before] : [place, me.c.place, him.c.place]);
});
};

const hazes = {};
const hazeOf = rgb =>
hazes[rgb] ||
(hazes[rgb] = (() => {
const c = mk(4, 256),
g = c.getContext("2d"),
q = g.createLinearGradient(0, 0, 0, 256);
for (const [k, a] of [
[0, 0.04],
[0.4, 0.16],
[0.8, 0.46],
[1, 0.62]
])
q.addColorStop(k, `rgba(${rgb},${a})`);
g.fillStyle = q;
g.fillRect(0, 0, 4, 256);
return tex(c);
})());
// its planes, behind the two of them. The pictures are drawn for a frame 1536 wide whose ground line is at 880, as the sakura's
const drawPlace = (id, W, H, gy, par, al) => {
const T = placeT[id],
o = { al, far: 0.001 };
if (!T) return;
const bs = Math.max(W * 1.12, H * 1.42) / 1536,
s = bs * 0.75,
x = k => W / 2 - 768 * bs + par * k,
y = gy - 800 * bs;
// the sky never leaves the top of the window, however high the camera looks
draw(T.back, [s, 0, x(0.06), 0, s, Math.min(0, y)], ...PLANES.back, 0, o);
draw(T.main, [s, 0, x(0.15), 0, s, y], ...PLANES.main, 0, o);
draw(hazeOf(PLACES[id].haze), [W / 4, 0, 0, 0, (gy * 1.02) / 256, 0], 4, 256, 0, o);
const n = Math.max(W * 1.16, (H * 2048) / 1152) / 2048;
draw(T.near, [n, 0, W / 2 - 1024 * n + par * 0.3, 0, n, Math.min(0, (gy - H * 0.87) * 0.2) - H * 0.1], ...PLANES.near, 0, o);
};
// the tile of ground: gs is the size of a point of the 1536 wide one, i its number
const drawGround = (id, m, al, k) => {
if (id === "sakura") draw(X.ground, m, 1536, 300, 2, { m: P.ground, al });
else if (placeT[id]) draw(placeT[id].ground, [m[0] / 1.5, 0, m[2], 0, m[4] / 1.5, m[5]], ...PLANES.ground, 0, { al, far: k });
};

// ── what floats in the air: petals, snow, or the lights of the garden ──
const airS = {};
const airOf = k =>
airS[k] ||
(airS[k] = [0, 1, 2].map(i => {
const c = mk(48, 48),
g = c.getContext("2d");
g.translate(24, 24);
if (k === "snow") {
// a flake cut in facets, as all there is here
const T = ["#ffffff", "#dcebff", "#b9d3f6"];
for (let j = 0; j < 6; j++) {
const a = (j / 6) * TAU + i,
b = ((j + 1) / 6) * TAU + i,
r = 15 + ((j * 7 + i * 5) % 5);
g.fillStyle = T[(j + i) % 3];
g.beginPath();
g.moveTo(0, 0);
g.lineTo(Math.cos(a) * r, Math.sin(a) * r);
g.lineTo(Math.cos(b) * r, Math.sin(b) * r);
g.fill();
}
} else {
const q = g.createRadialGradient(0, 0, 0, 0, 0, 24),
rgb = ["190,255,180", "255,226,150", "150,255,220"][i];
q.addColorStop(0, "rgba(255,255,240,1)");
q.addColorStop(0.16, `rgba(${rgb},.95)`);
q.addColorStop(0.4, `rgba(${rgb},.28)`);
q.addColorStop(1, `rgba(${rgb},0)`);
g.fillStyle = q;
g.fillRect(-24, -24, 48, 48);
}
return c;
}));
const stepAir = (s, k, t, dt, W, H) => {
if (k === "glow") {
// they wander, and rise a little
s.x += (dt * 0.02 * Math.sin(t * 0.5 + s.p * 3) * s.z * H) / W;
s.y += dt * (0.014 * Math.cos(t * 0.7 + s.p * 5) - 0.006 * s.z);
} else {
const v = k === "snow" ? 1.5 : 1;
s.x -= (dt * (0.03 + s.v * 0.03) * s.z * 1.6 * H) / W + (k === "snow" ? dt * 0.012 * Math.sin(t + s.p) : 0);
s.y += dt * (0.03 + s.v * 0.03) * s.z * v;
}
if (s.x < -0.03 || s.x > 1.23 || s.y > 1.03 || s.y < -0.06) {
s.y = s.y > 1.03 ? -0.03 : s.y < -0.06 ? 1.02 : Math.random() * 0.7;
s.x = s.x < -0.03 ? 1.03 : Math.random() * 1.2;
}
};
const drawAir = (g, t, dt, W, H, w2, h2) => {
const at = bgNow && PLACES[bgNow.k] && bgA > 0.5 ? bgNow.k : place,
k = PLACES[at].air,
n = innerWidth < 760 ? 22 : 40,
q = h2 / 810;
if (k === "none") return; // nothing falls there
for (let i = 0; i < n; i++) {
const s = petals[i];
stepAir(s, k, t, dt, W, H);
if (k === "glow") {
const z = (9 + s.z * 11) * q,
a = 0.5 + 0.5 * Math.sin(t * (1.1 + s.v) + s.p * 9);
g.setTransform(1, 0, 0, 1, s.x * w2, s.y * h2);
g.globalAlpha = (0.15 + 0.85 * a * a) * (1 - dim * 0.6);
g.drawImage(airOf(k)[i % 3], -z, -z, z * 2, z * 2);
continue;
}
const z = (5 + s.z * 6) * q * 0.85,
a = t * (0.6 + s.v) + s.p,
f = 0.3 + 0.7 * Math.abs(Math.sin(t * 1.5 + s.p)),
c = Math.cos(a),
e = Math.sin(a);
g.setTransform(c, e, -e * f, c * f, s.x * w2, s.y * h2);
g.globalAlpha = 1 - dim * 0.6;
if (k === "snow") g.drawImage(airOf(k)[i % 3], -z * 0.62, -z * 0.62, z * 1.24, z * 1.24);
else g.drawImage(PET[s.c], -z, -z * 0.75, z * 2, z * 1.5);
}
g.globalAlpha = 1;
};

// ── What is behind the two of them: the sky and its moon, the paper of the final blow, the backdrops of the staged moves ──
const solid = c => {
const k = mk(4, 4),
g = k.getContext("2d");
g.fillStyle = c;
g.fillRect(0, 0, 4, 4);
return tex(k);
};
const paper = () => {
const c = mk(1024, 640),
g = c.getContext("2d");
g.fillStyle = "#eee4d2";
g.fillRect(0, 0, 1024, 640);
const r = R(5);
for (let i = 0; i < 5200; i++) {
g.fillStyle = r() < 0.5 ? "rgba(120,90,60,.05)" : "rgba(255,255,255,.10)";
g.fillRect(r() * 1024, r() * 640, 1 + r() * 26, 1);
}
const v = g.createRadialGradient(512, 300, 200, 512, 320, 640);
v.addColorStop(0, "rgba(90,50,30,0)");
v.addColorStop(1, "rgba(90,50,30,.36)");
g.fillStyle = v;
g.fillRect(0, 0, 1024, 640);
return tex(c);
};
const sun = () => {
const c = mk(512, 512),
g = c.getContext("2d"),
r = R(9);
g.fillStyle = "#c8132b";
g.beginPath();
for (let i = 0; i <= 120; i++) {
const a = (i / 120) * TAU,
q = 232 + 4 * Math.sin(a * 5) + r() * 7;
g.lineTo(256 + Math.cos(a) * q, 256 + Math.sin(a) * q);
}
g.fill();
g.globalCompositeOperation = "destination-out";
for (let i = 0; i < 70; i++) {
g.globalAlpha = 0.1 + r() * 0.16;
g.fillRect(0, r() * 512, 512, 1 + r() * 3);
}
return tex(c);
};
// the sky and its moon, drawn once for a size of the window: flat tones, as the moon of the sakura screen (js/skscene.js)
const SEAS = new Path2D(
"M-60-38C-44-62-12-60-6-42-2-28 14-34 18-20 22-4 2 2-8-6-20-14-26 4-42 2-60 0-70-22-60-38zM26 8C38-2 58 4 60 20 62 38 44 40 36 50 26 60 8 56 6 42 4 28 16 18 26 8zM-46 26C-38 18-24 22-24 34-24 46-40 50-48 42-54 36-52 30-46 26zM30-50C40-56 52-46 48-38 44-30 28-34 26-42 26-46 28-48 30-50z"
),
LIMB = new Path2D("M74-20C78 40 30 86-34 72 20 70 62 36 52-54 66-48 72-34 74-20z");
const backdrop = (W, H) => {
const tall = H > W * 1.1,
mr = Math.min(H * 0.37, W * 0.42),
mx = W / 2,
my = tall ? H * 0.33 : H * 0.4,
c = mk(W, H),
g = c.getContext("2d"),
q = g.createLinearGradient(0, 0, 0, H),
r = R(31);
q.addColorStop(0, "#0e0f38");
q.addColorStop(0.42, "#26245f");
q.addColorStop(0.78, "#6a4a8c");
g.fillStyle = q;
g.fillRect(0, 0, W, H);
g.fillStyle = "#e6e4ff";
for (let i = 0; i < 240; i++) {
const x = r() * W,
y = Math.pow(r(), 1.2) * H * 0.7,
k = r(),
z = ((k > 0.9 ? 1.7 : 0.9) * H) / 810;
g.globalAlpha = k > 0.9 ? 1 : 0.7;
g.beginPath();
g.arc(x, y, z, 0, TAU);
g.fill();
}
g.globalAlpha = 1;
g.translate(mx, my);
g.scale(mr / 74, mr / 74);
const h = g.createRadialGradient(0, 0, 60, 0, 0, 210);
h.addColorStop(0, "rgba(255,196,220,.42)");
h.addColorStop(0.5, "rgba(229,154,208,.13)");
h.addColorStop(1, "rgba(192,128,216,0)");
g.fillStyle = h;
g.fillRect(-210, -210, 420, 420);
const disc = (k, cc) => {
g.fillStyle = cc;
g.beginPath();
g.arc(0, 0, k, 0, TAU);
g.fill();
};
disc(94, "rgba(255,215,230,.10)");
disc(83, "rgba(255,215,230,.14)");
disc(74, "#ffeef0");
g.save();
g.beginPath();
g.arc(0, 0, 74, 0, TAU);
g.clip();
g.fillStyle = "#f9cfdc";
g.fill(SEAS);
g.globalAlpha = 0.55;
g.fillStyle = "#e9a3c4";
g.fill(LIMB);
g.restore();
far = { t: tex(c), moon: [mx, my, mr] };
};
let coldA = 0,
bgA = 0,
bgNow = null;
const backs = {};
const back_ = (k, rgb) =>
backs[k + rgb] ||
(backs[k + rgb] = (() => {
const r = R(k.length * 7 + rgb.length);
// streaks: long thin leaves of light on the dark, across the whole picture
if (k === "speed") {
const c = mk(1024, 512),
g = c.getContext("2d");
for (let i = 0; i < 190; i++) {
const y = r() * 512,
w = 0.6 + Math.pow(r(), 4) * 15,
l = 160 + r() * 620,
x = r() * 1024,
q = r();
for (const dx of [-1024, 0]) {
g.fillStyle = q < 0.16 ? "rgba(255,255,255,.85)" : `rgba(${rgb},${0.16 + q * 0.5})`;
g.beginPath();
g.moveTo(x + dx, y);
g.quadraticCurveTo(x + dx + l * 0.3, y - w, x + dx + l, y);
g.quadraticCurveTo(x + dx + l * 0.3, y + w, x + dx, y);
g.fill();
}
}
return tex(c);
}
// the same from the middle outwards
if (k === "burst") {
const c = mk(1024, 1024),
g = c.getContext("2d");
g.translate(512, 512);
for (let i = 0; i < 230; i++) {
const a = r() * TAU,
q = r(),
s = 190 + q * 180,
w = 0.004 + Math.pow(r(), 3) * 0.03;
g.fillStyle = q < 0.2 ? "rgba(255,255,255,.9)" : `rgba(${rgb},${0.2 + q * 0.5})`;
g.beginPath();
g.moveTo(Math.cos(a) * s, Math.sin(a) * s);
g.lineTo(Math.cos(a - w) * 760, Math.sin(a - w) * 760);
g.lineTo(Math.cos(a + w) * 760, Math.sin(a + w) * 760);
g.fill();
}
return tex(c);
}
// the moon filling the sky, its flat seas (the sky's own moon, much bigger)
if (k === "moon") {
const c = mk(1024, 1024),
g = c.getContext("2d");
g.translate(512, 512);
g.scale(512 / 92, 512 / 92);
const disc = (q, cc) => {
g.fillStyle = cc;
g.beginPath();
g.arc(0, 0, q, 0, TAU);
g.fill();
};
disc(92, "rgba(255,215,230,.12)");
disc(83, "rgba(255,215,230,.20)");
disc(74, "#ffeef0");
g.save();
g.beginPath();
g.arc(0, 0, 74, 0, TAU);
g.clip();
g.fillStyle = "#f9cfdc";
g.fill(SEAS);
g.globalAlpha = 0.55;
g.fillStyle = "#e9a3c4";
g.fill(LIMB);
g.restore();
return tex(c);
}
const c = mk(4, 4);
return tex(c);
})());
// the glass of a pocket game: its pale green, the scenery printed on it in thin colours, a line for the ground
let lcdT = null;
const lcdBack = (W, H, gy, al) => {
const w = 1280,
h = 720;
if (!lcdT) {
const c = mk(w, h),
g = c.getContext("2d"),
q = g.createLinearGradient(0, 0, w, h),
r = R(12);
q.addColorStop(0, "#d3dcb8");
q.addColorStop(0.5, "#c6d0aa");
q.addColorStop(1, "#b7c39c");
g.fillStyle = q;
g.fillRect(0, 0, w, h);
g.lineJoin = "round";
const line = (cc, lw, f) => {
g.strokeStyle = cc;
g.lineWidth = lw;
g.beginPath();
f();
g.stroke();
};
// hills, a tower and its clock, houses, a moon: printed, never lit
line("rgba(46,92,150,.5)", 3, () => {
g.moveTo(0, 520);
g.quadraticCurveTo(150, 380, 320, 500);
g.quadraticCurveTo(470, 360, 660, 505);
g.quadraticCurveTo(860, 390, 1010, 500);
g.quadraticCurveTo(1150, 420, 1280, 500);
});
line("rgba(178,62,50,.55)", 3, () => {
for (const [x, y, s] of [
[90, 560, 1],
[250, 560, 0.8],
[960, 560, 1.1],
[1130, 560, 0.85]
]) {
g.moveTo(x - 46 * s, y);
g.lineTo(x - 46 * s, y - 60 * s);
g.lineTo(x, y - 104 * s);
g.lineTo(x + 46 * s, y - 60 * s);
g.lineTo(x + 46 * s, y);
g.moveTo(x - 14 * s, y);
g.lineTo(x - 14 * s, y - 34 * s);
g.lineTo(x + 14 * s, y - 34 * s);
g.lineTo(x + 14 * s, y);
}
});
line("rgba(46,92,150,.55)", 3, () => {
g.moveTo(596, 560);
g.lineTo(596, 250);
g.lineTo(640, 170);
g.lineTo(684, 250);
g.lineTo(684, 560);
g.moveTo(596, 330);
g.lineTo(684, 330);
g.moveTo(668, 290);
g.arc(640, 290, 28, 0, TAU);
g.moveTo(640, 290);
g.lineTo(640, 270);
g.moveTo(640, 290);
g.lineTo(652, 296);
});
line("rgba(190,140,40,.55)", 3, () => {
g.arc(1090, 130, 52, 0, TAU);
});
// the frame of the screen
g.strokeStyle = "rgba(23,26,31,.75)";
g.lineWidth = 5;
g.strokeRect(26, 26, w - 52, h - 52);
g.strokeStyle = "rgba(23,26,31,.3)";
g.lineWidth = 2;
g.strokeRect(38, 38, w - 76, h - 76);
for (let i = 0; i < 2600; i++) {
g.fillStyle = r() < 0.5 ? "rgba(255,255,255,.05)" : "rgba(40,50,20,.045)";
g.fillRect(r() * w, r() * h, 2, 2);
}
lcdT = tex(c);
}
const s = Math.max(W / w, H / h);
draw(lcdT, [s, 0, (W - w * s) / 2, 0, s, (H - h * s) / 2], w, h, 0, { al, far: 0.001 });
draw(X.dark, [W / 4, 0, 0, 0, (H * 0.006) / 4, gy + 4], 4, 4, 0, { al: al * 0.8, far: 0.001 });
};
let duskA = 0; // a staged move may put out the lights of the place it goes to (scene_.dusk, from 0 to 1)
const backing = (W, H, gy, t, dt, par, view) => {
const b = scene_ && scene_.bg;
if (b && (!bgNow || bgNow.k !== b.k || bgNow.rgb !== b.rgb))
bgNow = { ...b, s: 0, paper: scene_.p.c.brush, manga: scene_.p.c.manga, own: (scene_.p.c.stages || {})[b.k] };
bgA += ((b ? b.a : 0) - bgA) * Math.min(1, dt * (b ? 16 : 7));
if (bgA < 0.01 || !bgNow) return;
bgNow.s += dt;
const k = bgNow.k,
rgb = bgNow.rgb || "255,170,214",
s = bgNow.s,
F = scene_ ? scene_.p.f : 1;
// (a backdrop of his own: `stages` in the fighter's file)
if (bgNow.own) {
bgNow.own(W, H, gy, t, bgA, par, view);
return;
}
if (PLACES[k]) {
if (k !== place) drawPlace(k, W, H, gy, par, bgA);
if (scene_ && scene_.lamps) scene_.lamps(W, H, gy, par, bgA); // (its lamps one by one: arnaud.js)
duskA += (((scene_ && scene_.dusk) || 0) - duskA) * Math.min(1, dt * 7);
if (duskA > 0.01) draw(X.dark, [W / 4, 0, 0, 0, H / 4, 0], 4, 4, 0, { al: bgA * duskA, far: 0.001 });
return;
}
if (k === "lcd") {
(CH.tick.px ? pixBack : lcdBack)(W, H, gy, bgA);
return;
}
if (bgNow.manga) {
mgPage(W, H, gy, t, dt, s, k, F, bgA, view);
return;
}
if (bgNow.paper) {
inkStage(W, H, gy, t, s, k, F, bgA, par);
return;
}
draw(X.dark, [W / 4, 0, 0, 0, H / 4, 0], 4, 4, 0, { al: bgA * (k === "moon" ? 0.8 : 0.93), far: 0.001 });
if (k === "void") return;
const T = back_(k, rgb);
if (k === "speed") {
const w = Math.max(W, H * 1.6),
x = (-F * s * w * 3.1) % w;
for (const i of [-1, 0, 1]) draw(T, [w / 1024, 0, x + i * w, 0, H / 512, 0], 1024, 512, 0, { al: bgA, far: 0.001 });
return;
}
if (k === "burst") {
const z = (Math.hypot(W, H) * 1.12) / 1024,
a = Math.floor(t * 22) * 1.7,
j = 1 + 0.06 * Math.sin(a * 3);
draw(T, mul(mul(tr(W / 2, H / 2), ro(a)), mul(sc(z * j), tr(-512, -512))), 1024, 1024, 0, { al: bgA, far: 0.001 });
return;
}
if (k === "moon") {
const r = Math.min(H * 0.62, W * 0.75);
draw(T, [(r * 2) / 1024, 0, W / 2 - r + par * 0.05, 0, (r * 2) / 1024, H * 0.44 - r - (s * 14 * H) / 810], 1024, 1024, 0, {
al: bgA,
far: 0.001
});
}
};

// ── The picture: the camera, the size of the drawing, every plane from the sky to the petals ──
let far = null,
still_ = false,
Qk = 1,
slowMs = 0,
slowN = 0,
frN = 0,
frT = 0;
const base = () => Math.min(devicePixelRatio || 1, 1.5);
const fit = () => {
if (!opened) return;
const d = base() * Qk,
was = cv.height;
cv.width = innerWidth * d;
cv.height = innerHeight * d;
// the camera counts in points: with more or fewer of them it goes on showing the same thing (or the picture jumps for an instant)
if (was) cam.v *= cv.height / was;
const e = Math.min(d, innerWidth < 760 ? 1.1 : 1.2);
ov.width = innerWidth * e;
ov.height = innerHeight * e;
still_ = false;
if (far) gl.deleteTexture(far.t);
far = null;
};
addEventListener("resize", () => fit());
// slower than the screen for a while: fewer points, never a slower fight. Before the picture is drawn: a new size empties it
const keepUp = raw => {
if (phase === "pick") return;
frN++;
frT += Math.min(raw, 0.2);
if (frN >= 50) {
const ms = (frT / frN) * 1000;
// three steps down, then judged once: if they changed nothing (a screen at 30 Hz), sharp again for good
if (ms > 21 && slowMs < 1e9) {
if (Qk <= 0.56) {
if (ms > slowMs * 0.93) {
Qk = 1;
fit();
}
slowMs = 1e9;
} else if (++slowN >= 2) {
if (!slowMs) slowMs = ms;
Qk *= 0.82;
slowN = 0;
fit();
}
} else slowN = 0;
frN = frT = 0;
}
};
// a computer that was busy a while is given its sharpness back at the next fight: three times at most
let again_ = 3;
const sharpAgain = () => {
if (Qk >= 1 || again_-- <= 0) return;
Qk = 1;
slowMs = slowN = frN = frT = 0;
fit();
};
const picture = (t, dt, d) => {
const W = cv.width,
H = cv.height,
q = H / 810,
tall = H > W * 1.1,
L_ = scene_ && scene_.look;
const gap = Math.abs(him.x - me.x),
hi = Math.max(0, -Math.min(me.y, him.y) - 120),
pick = phase === "pick";
let v = Math.min(H / (2250 + hi * 1.12), W / (gap + (tall ? 1250 : 1650) + hi * 0.3));
v = Math.max(v, W / 7600);
let tx = (me.x + him.x) / 2,
z = 1 + cam.punch * 0.075;
if (cine) {
z = 1.55;
tx = cine.p.x + cine.p.f * 160;
} else if (scene_ && scene_.name !== "finish") z *= hi > 700 ? 1 : 1.1;
else if (me.flurry > 0 || him.flurry > 0) z *= 1.16;
if (pick) {
// he stands on his side of the screen, the menu on the other; on an upright phone, above it
const p = turn ? him : me;
v = Math.min(H / (tall ? 3250 : 1950), W / (tall ? 1620 : 2700));
tx = p.x + (tall ? 0 : p.f * 0.31 * (W / v));
} else if (phase === "over" && !tall) {
// at the end, the winner beside the result (menus.js: the sheet hangs on the other side)
const w = me.wins > him.wins ? me : him;
tx -= (Math.sign(w.x - other(w).x) * 0.17 * W) / v;
}
// a super opens on his face
const face_ =
cine && cine.p.b
? {
who: cine.p,
y: F0 - at2(cine.p, cine.p.b, ap(cine.p.b.HEAD, ...cine.p.body.look.R.joints.neck))[1] + 90,
vh: cine.t < 0.55 ? 860 : 1500,
k: cine.t < 0.55 ? 60 : 11,
roll: cine.t < 0.55 ? -0.05 * cine.p.f : 0
}
: null,
L = face_ || L_;
let ly = 0;
if (L) {
v = Math.min(H / L.vh, W / (L.vh * (tall ? 0.8 : 0.95)));
// on an upright phone, a scene that looks at both of them keeps both in the picture
if (tall && L.who === "mid") v = Math.min(v, W / (Math.min(gap, 2600) + 900));
z = 1 + cam.punch * 0.05;
tx = typeof L.who === "number" ? L.who : L.who === "mid" ? (me.x + him.x) / 2 : L.who.x + (face_ ? L.who.f * 60 : 0);
ly = typeof L.y === "function" ? L.y() : L.y;
}
const k = Math.min(1, dt * (mgHit && W > H ? 3.5 : L ? L.k : phase === "fight" && !scene_ && hi < 200 ? 7 : 13));
cam.v += (v * z - cam.v) * k;
cam.x += (tx - cam.x) * k;
cam.ly = (cam.ly || 0) + ((L ? ly : 760) - (cam.ly || 0)) * k;
cam.lk = (cam.lk || 0) + ((L ? 1 : 0) - (cam.lk || 0)) * Math.min(1, dt * (L ? L.k : 9));
cam.ro = (cam.ro || 0) + ((L ? L.roll || 0 : 0) - (cam.ro || 0)) * Math.min(1, k * 1.4);
const V = cam.v,
lim = Math.max(0, ARENA + 520 - W / 2 / V);
if (!L) cam.x = cl(cam.x, -lim, lim);
const gy0 = H * (pick ? (tall ? 0.45 : 0.93) : tall ? (phase === "over" ? 0.4 : 0.68) : 0.87) + hi * V * 0.07,
gy = lerp(gy0, H / 2 + cam.ly * V, cam.lk),
sx = Math.sin(t * 71) * shk * q * 0.8,
sy = Math.cos(t * 83) * shk * q * 0.8,
flat = [V, 0, W / 2 - cam.x * V + sx, 0, V, gy - F0 * V + sy],
view = Math.abs(cam.ro) > 0.002 ? mul(mul(mul(tr(W / 2, H / 2), ro(cam.ro)), tr(-W / 2, -H / 2)), flat) : flat,
par = -cam.x * V;
cam.gy = gy / H;
CLIP = [2 / W, 0, -1, 0, -2 / H, 1];
gl.useProgram(pr);
gl.uniform1f(U.t, t % 3000);
gl.uniform1f(U.wind, wind);
gl.uniform1f(U.gust, 0);
gl.uniform1f(U.N, 0);
if (!far && place === "sakura") backdrop(W, H);
post.pale = scene_ && scene_.bg && scene_.p.c.brush ? 0.1 : scene_ && scene_.bg && scene_.bg.k === "moon" ? 0.3 : 1;
post.base = (scene_ && scene_.name !== "throw") || cine ? 0.6 : me.flurry > 0 || him.flurry > 0 ? 0.35 : 0;
post.to = me.flurry > 0 || him.flurry > 0 ? 0.62 : 1;
post.vig += ((scene_ || cine || me.flurry > 0 || him.flurry > 0 ? 0.55 : 0) - post.vig) * Math.min(1, dt * 6);
mgFrame(dt);
// a page neither shines nor darkens at its edges
if (mgWorld()) post.base = post.vig = post.glow = 0;
const through = postStart(W, H);
PXV.view = view;
PXV.all = CH.tick.px && bgNow && bgNow.k === "lcd" && bgA > 0.4 ? CH.tick.px : 0;
PXV.fb = through ? FX_.buf.A.f : null;
gl.viewport(0, 0, W, H);
// the night, plane after plane (scene/): the clouds, the mountains, the pagoda on its rock before the moon, the great tree
// (under a printed page nothing of it is seen)
const seen = inkT < 0.99 && !mgCovers();
if (seen && place !== "sakura") drawPlace(place, W, H, gy, par, 1);
else if (seen) {
const bs = Math.max(W * 1.12, H * 1.42) / 1536,
bx = (k, x) => W / 2 - x * bs + par * k,
by = y => gy - y * bs;
draw(far.t, [1.06, 0, -W * 0.03 + par * 0.03, 0, 1.03, -H * 0.015], W, H);
draw(X.clouds, [bs, 0, bx(0.05, 768), 0, bs, by(880)], 1536, 700);
draw(X.far, [bs, 0, bx(0.09, 768), 0, bs, by(880 - 330)], 1536, 694);
draw(X.peak, [bs, 0, bx(0.16, 708), 0, bs, by(880 - 239)], 1536, 785);
// the evening mist rises between the land and the two of them: they stand out
draw(X.haze, [W / 4, 0, 0, 0, (gy * 1.02) / 256, 0], 4, 256);
const ts = Math.max(W, H * 1.25) / 1536;
draw(X.tree, [ts, 0, W - 1240 * ts + par * 0.3, 0, ts, -150 * ts], 1536, 800, 1, { m: X.wind });
}
if (dim > 0.01 && inkT < 0.99) draw(X.dark, [W / 4, 0, 0, 0, H / 4, 0], 4, 4, 0, { al: dim, far: 0.001 });
// slowed time is cold; a scene has its own backdrop
coldA += ((me.flurry > 0 || him.flurry > 0 || (scene_ && scene_.name === "flurry") ? 0.62 : 0) - coldA) * Math.min(1, dt * 9);
if (coldA > 0.01) draw(X.cold, [W / 4, 0, 0, 0, H / 4, 0], 4, 4, 0, { al: coldA, far: 0.001 });
backing(W, H, gy, t, dt, par, view);
if (inkT > 0.01) {
draw(X.paper, [W / 1024, 0, 0, 0, H / 640, 0], 1024, 640, 0, { al: inkT, far: 0.001 });
const r = Math.min(H * 0.36, W * 0.4);
draw(X.sun, [r / 256, 0, W / 2 - r + par * 0.04, 0, r / 256, H * (tall ? 0.33 : 0.42) - r], 512, 512, 0, { al: inkT, far: 0.001 });
}
const gs = Math.max(1.1 * q, (H - gy) / 205),
gw = 1536 * gs,
k0 = Math.floor((-W / 2 - par) / gw) - 1;
if (inkT < 0.99) {
// a staged move that goes to another place takes its ground too
const to = bgNow && PLACES[bgNow.k] && placeT[bgNow.k] && bgNow.k !== place ? bgNow.k : null,
here = bgNow && PLACES[bgNow.k] ? (to ? bgA : 0) : bgA * (bgNow && bgNow.k === "lcd" ? 1 : 0.86),
al = 1 - Math.max(inkT, dim * 0.55, here, mgA);
for (let i = k0; i < k0 + Math.ceil(W / gw) + 3; i++) {
const m = [gs, 0, W / 2 + par + i * gw + sx, 0, gs, gy - 90 * gs + sy];
if (al > 0.004) drawGround(place, m, al);
if (to) drawGround(to, m, bgA * (1 - Math.max(inkT, dim * 0.55)));
}
}
if (inkT > 0.01) draw(X.dark, [W / 4, 0, 0, 0, H / 4, gy + 6 * q + sy], 4, 4, 0, { al: inkT, far: 0.001 });
// shadows, then the two of them
const wh = imp > 0 ? (imp > 3 ? 1 : 2) : 0,
fdt = dt * (hs > 0 ? 0.14 : cine ? 0.55 : slowF > 0 ? Math.max(0.3, slowK) : 1);
if (wh) draw(wh === 1 ? X.white : X.dark, [W / 4, 0, 0, 0, H / 4, 0], 4, 4, 0, { far: 0.001 });
else drawFx(view, true);
// what stands on the ground under their feet (marks.js)
if (!wh) for (const q of STAND) if (q.under) q.under(view, 1 - q.t / q.life);
if (inkT < 0.5 && !wh && mgA < 0.5)
for (const p of [me, him])
if (p.on) {
const h = cl(1 + p.y / 1900),
w = 620 * p.c.size * (0.6 + 0.4 * h);
draw(X.shade, mul(view, [w / 128, 0, p.x - w / 2, 0, 0.5, F0 - 34]), 128, 128, 0, { al: 0.62 * h, far: 0.001 });
}
if (!wh) {
drawStrokes(view, true);
mgBehind(view);
}
nT = 0;
for (const p of [me, him]) p.flash = Math.max(0, (p.flash || 0) - dt * (cine ? 3 : 13));
const front = me.st === "move" || (scene_ && scene_.p === me) ? me : him,
back_ = front === me ? him : me,
// the one who strikes is drawn over the other; not the giant: up against his belly nobody would be seen
order = front.c.under && !scene_ ? [front, back_] : [back_, front];
for (const p of order) {
const S1_ = p.c.size,
Mf = [-p.f * S1_, 0, p.x + p.f * 555 * S1_, 0, S1_, F0 * (1 - S1_) + p.y + (p.dip || 0)],
o = p.body;
setBones(o, p.b, p.c);
simBody(
o,
p.b,
t,
Math.max(1e-4, d),
wind,
(-(p.x - (p.px === undefined ? p.x : p.px)) * p.f) / S1_,
(p.y - (p.py || 0)) / S1_,
1480 - p.y / S1_
);
p.px = p.x;
p.py = p.y;
skinBody(o);
if (o.cutAt) cutHead(p, o);
inkFollow(p, o, d);
if (p.rope)
stepRope(
p.rope,
p.c.whip ? null : at2(p, p.b, ap(p.b.blade, ...o.look.R.joints.butt)),
p.c.whip ? at2(p, p.b, ap(p.b.blade, ...p.c.weapon.tip)) : at2(p, p.b, p.b.hands.N),
p.lock && (scene_ || p.k.tie) ? p.lock : at2(p, p.b, p.b.weight),
d,
F0,
p.c.whip
);
const last = p.ghosts[p.ghosts.length - 1];
if (p.gT > 0 && d && (!last || clk - last.t > 0.022)) {
const L = o.look,
pts = L.pool.pop() || new Float32Array(o.out.length);
pts.set(o.out);
p.ghosts.push({ look: L, order: o.order, flip: [...o.flip], vb: o.vb, pts, M: Mf, t: clk });
}
while (p.ghosts.length && clk - p.ghosts[0].t > 0.2) {
const g = p.ghosts.shift();
g.look.pool.push(g.pts);
}
const rgb = p.c.glow.split(",").map(n => n / 255),
sm = p.c.smear;
for (const g of p.ghosts)
if (p.c.manga) mgGhost(p, g, view);
else
drawBody(
g,
mul(view, g.M),
(sm ? (scene_ ? 0.16 : 0.42) : 0.34) * (1 - (clk - g.t) / 0.2),
inkT > 0.5 ? [0.78, 0.07, 0.17, 1] : sm ? [...sm, 0.92] : [...rgb, 0.7]
);
// struck, he shakes while everything is stopped
if (p.on) {
const f = p.flash || 0,
jolt =
hs > 0 && !cine && (p.st === "hit" || p.st === "juggle" || p.st === "block")
? Math.sin(t * 150) * (p.st === "block" ? 7 : 15) * Math.min(1, hs / 6)
: 0,
V_ = jolt ? mul(view, tr(jolt, 0)) : view,
tint = wh
? wh === 1
? p === front
? [0.02, 0.01, 0.05, 1]
: [...impRGB, 1]
: p === front
? [...rgb, 1]
: [1, 1, 1, 1]
: inkT > 0.05
? [0.045, 0.03, 0.06, inkT]
: !PXV.all && bgNow && bgNow.k === "lcd" && bgA > 0.05 && p.c.id !== "tick"
? [0.09, 0.1, 0.122, 0.93 * bgA]
: f > 0.02
? [1, 0.94, 0.96, f * 0.75]
: p.inv > 0 && p.st === "rise"
? [1, 1, 1, 0.18 + 0.12 * Math.sin(t * 40)]
: cine
? cine.p === p
? [...rgb, 0.08]
: [0.05, 0.03, 0.1, 0.86]
: scene_ && scene_.dark
? [0.04, 0.03, 0.11, 0.6 * scene_.dark] // (the light is on somebody else: varvara.js)
: [0, 0, 0, 0];
// charged: his own shape, larger, burning behind him
if (p.aura > 0) {
p.aura -= fdt;
if (!wh && p.c.manga) fxAura(p, fdt, p.c.glow, Math.min(1, p.aura * 2));
else if (!wh) {
fxAura(p, fdt, p.flurry > 0 ? "150,205,255" : p.c.glow, Math.min(1, p.aura * 2));
gl.blendFunc(gl.ONE, gl.ONE);
lit = true;
const u = Math.min(1, p.aura * 2.5);
for (let i = 0; i < 3; i++) {
const z = 1.02 + 0.026 * i + 0.012 * Math.sin(t * 31 + i * 2);
drawBody(o, mul(V_, mul(Mf, mul(mul(tr(555, 1000 + i * 14), sc(z, z * 1.015)), tr(-555, -1000)))), (0.3 * u) / (1 + i * 0.6), [
...(p.flurry > 0 ? [0.58, 0.8, 1] : rgb),
1
]);
}
lit = false;
gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
}
}
if (p.c.manga && !wh) mgTrail(p, V_);
if (mgPrinted(p) && !wh) {
if (p.arms > 0) mgArms(p, V_, 6);
mgStanding(o, mul(V_, Mf), Math.max(3, H / 170), !p.c.manga);
} else {
// (sunk: gone down in his own water, fuchi.js: nothing of him is seen under that height of the room; dip: how deep)
if (p.sunk) {
gl.enable(gl.SCISSOR_TEST);
gl.scissor(0, Math.max(0, Math.round(H - view[4] * p.sunk - view[5])), W, H);
}
drawBody(o, mul(V_, Mf), 1, tint);
if (p.sunk) gl.disable(gl.SCISSOR_TEST);
}
if (p.rope) drawRope(p.rope, o, V_, 1, tint, S1_);
}
}
if (scene_ && scene_.D.front) scene_.D.front(view, t, wh); // (her sisters who pass before them: varvara.js)
if (!wh) {
for (const p of order) drawBeam(view, p, fdt);
drawStrokes(view, false);
drawFx(view, false);
mgBefore(view, W, H, PXV.fb);
}
mgStep(fdt, dt);
stepFx(fdt);
stepPost(dt);
if (through) postEnd(W, H, view);
over(t, dt, W, H, view, q, wh);
};
// the rings that close on him: press as they meet. Before the rush, how long the moment lasts, and what to press
const rhythm = (t, on) => {
const F = me.flurry > 0 ? me : null;
o2.textAlign = "center";
const key = (x, y, s, a) => {
o2.globalAlpha = a;
o2.font = "700 74px system-ui,sans-serif";
const w = Math.max(110, o2.measureText(s).width + 54);
o2.fillStyle = "#101532";
o2.strokeStyle = "#dff0ff";
o2.lineWidth = 7;
o2.beginPath();
const r = 24;
o2.moveTo(x - w / 2 + r, y - 58);
o2.arcTo(x + w / 2, y - 58, x + w / 2, y + 58, r);
o2.arcTo(x + w / 2, y + 58, x - w / 2, y + 58, r);
o2.arcTo(x - w / 2, y + 58, x - w / 2, y - 58, r);
o2.arcTo(x - w / 2, y - 58, x + w / 2, y - 58, r);
o2.fill();
o2.stroke();
o2.fillStyle = "#fff";
o2.fillText(s, x, y + 27);
o2.globalAlpha = 1;
};
if (F && !scene_) {
const o = other(F),
x = o.x,
y = F0 + o.y - 820 * scaleOf(o),
k = cl(F.flurry / 1.9);
o2.lineWidth = 12;
o2.strokeStyle = "rgba(200,232,255,.25)";
o2.beginPath();
o2.arc(x, y, 300, 0, TAU);
o2.stroke();
o2.strokeStyle = "#dff0ff";
o2.beginPath();
o2.arc(x, y, 300, -Math.PI / 2, -Math.PI / 2 + TAU * k);
o2.stroke();
key(x, y + 470, kb("L"), 0.75 + 0.25 * Math.sin(t * 14));
return;
}
if (!scene_ || !scene_.beats) return;
const v = scene_.v,
x = v.x,
y = F0 + v.y - 820 * scaleOf(v),
mineS = scene_.p === me;
let shown_ = 0;
for (const b of scene_.beats) {
const d = b.t - scene_.t;
if (d > 24 || d < -9 || b.got) continue;
const near = Math.abs(d) <= 4,
r = 170 + Math.max(0, d) * 21,
a = cl((24 - d) / 6) * (d < 0 ? cl(1 + d / 9) : 1);
o2.lineWidth = 9;
o2.strokeStyle = `rgba(${mgWorld() ? mgBeat() : "255,255,255"},${0.5 * a})`;
o2.beginPath();
o2.arc(x, y, 170, 0, TAU);
o2.stroke();
o2.lineWidth = near ? 22 : 13;
o2.strokeStyle = `rgba(${mgWorld() ? mgBeat(near) : near ? "255,224,120" : "170,222,255"},${a})`;
o2.beginPath();
o2.arc(x, y, r, 0, TAU);
o2.stroke();
if (mineS && d > -2 && !shown_) {
shown_ = 1;
key(x, y + 430, kb("L"), a); // (under the ring: above it, it would hide his face)
}
}
};
// over them: trails, waves, sparks, petals
const over = (t, dt, W, H, view, q, wh) => {
const e = ov.width / W;
o2.setTransform(1, 0, 0, 1, 0, 0);
o2.clearRect(0, 0, ov.width, ov.height);
const on = () => o2.setTransform(view[0] * e, view[3] * e, view[1] * e, view[4] * e, view[2] * e, view[5] * e);
on();
if (scene_ && scene_.D.back) scene_.D.back(o2, scene_.p, scene_.v, scene_.t);
for (const p of [me, him]) {
const T = p.trail,
I = inkT > 0.5;
if (p.c.brush) continue;
const c = [
[0.06, I ? "200,16,40" : p.c.glow, 0.22],
[0.36, I ? "200,16,40" : p.c.glow, 0.34],
[0.66, I ? "220,60,70" : p.c.core, 0.4],
[0.88, "255,255,255", 0.85]
];
for (const [k0, cc, z] of p.c.manga ? [] : c)
for (let i = 1; i < T.length; i++) {
const a = T[i - 1],
b = T[i];
if (!a || !b || !b.j) continue;
const ag = (clk - b.t) / 0.15,
al = cl((b.sp - 2400) / 5000) * Math.pow(1 - ag, 1.4);
if (al < 0.02) continue;
const k = lerp(k0, 1, ag * 0.8),
r = 1 - k;
o2.fillStyle = `rgba(${cc},${(al * z).toFixed(3)})`;
o2.beginPath();
o2.moveTo(a.a[0] * r + a.p[0] * k, a.a[1] * r + a.p[1] * k);
o2.lineTo(a.p[0], a.p[1]);
o2.lineTo(b.p[0], b.p[1]);
o2.lineTo(b.a[0] * r + b.p[0] * k, b.a[1] * r + b.p[1] * k);
o2.fill();
}
if ((p.mv && p.mv.counter && p.s > p.mv.counter[0] && p.s < p.mv.counter[1]) || (p.st === "parry" && p.stT < (p.held ? 22 : 11))) {
o2.strokeStyle = `rgba(${p.c.glow},.75)`;
o2.lineWidth = 9;
o2.beginPath();
o2.arc(
p.x + p.f * 70,
F0 - 780 * scaleOf(p),
560 * scaleOf(p) + 16 * Math.sin(t * 22),
p.f > 0 ? -0.95 : Math.PI - 0.95,
p.f > 0 ? 0.95 : Math.PI + 0.95
);
o2.stroke();
}
}
drawMarks(o2);
if (!scene_) for (const p of [me, him]) kit_(p, "draw", o2, t);
for (const s of shots)
if (s.t < 9) {
const c = s.own.c.glow,
k = Math.min(1, s.t * 9);
if (s.own.c.shot && s.own.c.shot(o2, s, t, k)) continue;
if (s.kind === "wave") {
o2.save();
o2.translate(s.x, F0 - (s.hi ? 1240 : 740));
o2.scale(s.f * (0.92 + 0.06 * Math.sin(t * 40)) * (s.hi ? 0.62 : 1), s.hi ? 0.58 : 1);
for (const [w, cc, x] of [
[250, `rgba(${c},.26)`, -70],
[180, `rgba(${c},.55)`, -26],
[88, "rgba(255,255,255,.96)", 0]
]) {
o2.fillStyle = cc;
o2.beginPath();
o2.moveTo(x - 150, -430 * k);
o2.quadraticCurveTo(x + w + 90, 0, x - 150, 430 * k);
o2.quadraticCurveTo(x + 90 - w * 0.35, 0, x - 150, -430 * k);
o2.fill();
}
o2.restore();
if (Math.random() < dt * 40)
spk(s.x - s.f * 90, F0 - (s.hi ? 1240 : 740) + rnd(-300, 300) * (s.hi ? 0.5 : 1), 1, 300, "petal", 60, 200);
} else {
for (let i = 0; i < 6; i++) {
const x = s.x - s.f * i * 72,
h = (330 - i * 42) * (0.75 + 0.25 * Math.sin(t * 37 + i * 2)) * k;
o2.fillStyle = i % 2 ? `rgba(${c},.7)` : "rgba(255,214,150,.9)";
o2.beginPath();
o2.moveTo(x - 46, F0 + 8);
o2.lineTo(x + s.f * 36, F0 - h);
o2.lineTo(x + 40, F0 + 8);
o2.fill();
}
}
}
for (const s of traps) {
if (s.own.c.trap && s.own.c.trap(o2, s, t)) continue;
const c = s.own.c.glow,
g = s.t < 0.72,
k = g ? s.t / 0.72 : 1 - (s.t - 0.72) / 0.38;
o2.strokeStyle = `rgba(${c},${g ? 0.4 + 0.5 * k : k})`;
o2.lineWidth = g ? 7 : 16;
o2.beginPath();
o2.ellipse(s.x, F0, g ? 330 - 60 * k : 340, g ? 52 : 60, 0, 0, TAU);
o2.stroke();
for (let i = 0; i < (g ? 9 : 26); i++) {
const a = t * (g ? 5 : 13) + ((i * TAU) / (g ? 9 : 26)) * 3,
h = g ? 60 + 40 * Math.sin(a * 2 + i) : (i / 26) * 1700,
r = g ? 300 - 60 * k : 110 + h * 0.17;
o2.globalAlpha = g ? 0.9 : cl(k * 1.5);
const x = s.x + Math.cos(a) * r,
y = F0 - h + Math.sin(a) * r * 0.16,
z = g ? 26 : 40;
o2.drawImage(PET[i % 4], x - z, y - z * 0.75, z * 2, z * 1.5);
}
o2.globalAlpha = 1;
}
for (const s of fx) {
const k = 1 - s.a / s.l;
if (s.c === "line") {
const L_ = 1150 * s.k * (1 - Math.pow(1 - cl(s.a / 0.07), 3)),
w = 30 * Math.min(2.2, s.k) * k * k;
o2.save();
o2.translate(s.x, s.y);
o2.rotate(s.an);
for (const [m, cc] of [
[2.4, `rgba(${s.rgb},${0.42 * k})`],
[1, s.rgb === "211,18,43" ? `rgba(211,18,43,${Math.min(1, k * 2)})` : `rgba(255,255,255,${k})`]
]) {
o2.fillStyle = cc;
o2.beginPath();
o2.moveTo(-L_ / 2, 0);
o2.quadraticCurveTo(0, -w * m, L_ / 2, 0);
o2.quadraticCurveTo(0, w * m, -L_ / 2, 0);
o2.fill();
}
o2.restore();
continue;
}
if (s.c === "star") {
const u = 1 - k,
z = s.r * (0.55 + 0.75 * Math.pow(u, 0.5)),
n = s.P.length;
o2.save();
o2.translate(s.x, s.y);
o2.rotate(s.an);
for (const [m, cc] of [
[1.22, `rgba(${s.rgb},${0.75 * Math.min(1, k * 2)})`],
[0.8 * Math.min(1, k * 1.8), "#fff"]
]) {
o2.fillStyle = cc;
o2.beginPath();
for (let i = 0; i < n; i += 2) o2.lineTo(s.P[i] * z * m, s.P[i + 1] * z * m);
o2.fill();
}
o2.restore();
continue;
}
if (s.c === "ring") {
const r = s.r * (1 - Math.pow(k, 3));
o2.strokeStyle = `rgba(${s.rgb},${k * 0.9})`;
o2.lineWidth = 2 + 34 * k * k;
o2.beginPath();
o2.ellipse(s.x, s.y, r, r * s.flat, 0, 0, TAU);
o2.stroke();
continue;
}
if (s.c === "crack") {
o2.strokeStyle = `rgba(${s.rgb},${k})`;
o2.lineWidth = 16 * k;
const L_ = s.k * (1 - Math.pow(1 - cl(s.a / 0.12), 3));
o2.beginPath();
o2.moveTo(s.x, s.y);
o2.lineTo(s.x + Math.cos(s.an) * L_ * 0.5 + 30, s.y + Math.sin(s.an) * L_ * 0.12);
o2.lineTo(s.x + Math.cos(s.an) * L_, s.y + Math.sin(s.an) * L_ * 0.2);
o2.stroke();
continue;
}
if (s.c === "lcd") {
const z = s.z * (k > 0.8 ? 1.25 - (1 - k) * 1.2 : 1);
lcdPic(o2, s.sp, s.x, s.y, z, s.ro || 0, k > 0.25 ? 1 : (s.a * 24) & 1);
continue;
}
if (s.c === "moon") {
const r = 760 * (1 - Math.pow(k, 4) * 0.4);
o2.save();
o2.translate(s.x - s.f * 160, s.y + 190);
o2.scale(s.f, 1);
for (const [i, cc] of [
[1, `rgba(${s.rgb},${0.4 * k})`],
[0.55, `rgba(255,255,255,${0.9 * k})`]
]) {
o2.fillStyle = cc;
o2.beginPath();
o2.arc(0, 0, r, -1.65, 1.15);
o2.arc(-170 * i, 30 * i, r - 60 * i * k, 1.05, -1.6, true);
o2.fill();
}
o2.restore();
continue;
}
const h = hs > 0 || cine ? dt * 0.12 : dt;
s.vy += s.g * h;
s.vx *= Math.exp(-h * 2.4);
s.vy *= Math.exp(-h * 1.4);
s.x += s.vx * h;
s.y += s.vy * h;
if (s.y > F0) {
s.y = F0;
s.vy *= -0.3;
}
if (s.c === "drop") {
const v = Math.hypot(s.vx, s.vy) || 1,
l = Math.min(170, v * 0.05),
w = s.w * Math.min(1, k * 1.7),
ux = s.vx / v,
uy = s.vy / v;
o2.fillStyle = `rgba(${s.rgb},${Math.min(1, k * 2.4)})`;
o2.beginPath();
o2.moveTo(s.x - ux * l, s.y - uy * l);
o2.quadraticCurveTo(s.x - uy * w * 1.3, s.y + ux * w * 1.3, s.x + ux * w, s.y + uy * w);
o2.quadraticCurveTo(s.x + uy * w * 1.3, s.y - ux * w * 1.3, s.x - ux * l, s.y - uy * l);
o2.fill();
continue;
}
}
if (scene_ && scene_.D.over) {
on();
scene_.D.over(o2, scene_.p, scene_.v, scene_.t);
}
if (wh === 1) {
o2.setTransform(1, 0, 0, 1, 0, 0);
o2.globalCompositeOperation = "source-atop";
o2.fillStyle = "#0a0616";
o2.fillRect(0, 0, ov.width, ov.height);
o2.globalCompositeOperation = "source-over";
}
rhythm(t, on);
const w2 = ov.width,
h2 = ov.height;
drawAir(o2, t, dt, W, H, w2, h2);
o2.setTransform(1, 0, 0, 1, 0, 0);
if (wash_ > 0.012) {
o2.fillStyle = `rgba(${washRGB},${wash_})`;
o2.fillRect(0, 0, w2, h2);
}
if (cine && !cine.p.c.manga) {
const k = Math.min(1, cine.t * 9) * Math.min(1, (0.8 - cine.t) * 8),
c = cine.p.c.glow;
o2.save();
o2.globalCompositeOperation = "lighter";
for (let i = 0; i < 26; i++) {
const y = ((i * 0.137 + cine.t * (1.2 + (i % 5) * 0.3)) % 1) * h2;
o2.fillStyle = `rgba(${c},${0.05 + ((0.1 * (i % 3)) / 2) * k})`;
o2.fillRect(0, y, w2, h2 * (0.002 + 0.006 * (i % 4)));
}
o2.restore();
}
};

// ── The fight's course: rounds, time, results; the fighters' pictures; what the page calls (GAMES.profil) ──
let ai = brain(),
ai2 = brain();
const reset4 = () => {
begun++; // a fight still waiting for its pictures is not wanted any more
shots = [];
traps = [];
STAND = [];
fx = [];
STK = [];
lead_ = null;
mgReset();
scene_ = cine = null;
PP = [];
post.waves = [];
post.ab = post.rb = post.glow = 0;
imp = 0;
hs = slowF = shk = ink = inkT = dim = dimT = wash_ = redMoon = 0;
coldA = bgA = 0;
cam.lk = 0;
cam.ro = 0;
press.length = 0;
hist.length = 0;
};
let begun = 0; // the last fight asked for: one that loads its pictures for longer gives way to it
const begin4 = async to => {
const n = ++begun,
at = to || nextPlace();
if (at !== place) {
const ok = await bringPlace(at);
if (n !== begun) return;
if (ok) place = at;
}
start4();
};
const start4 = () => {
reset4();
tipsF = 0;
round = 1;
for (const id of [mine, foe]) use(id, true);
me = makeFighter(mine, -900, 1);
him = makeFighter(foe, 900, -1);
pickE.hidden = true;
pickE.innerHTML = ""; // (made again next time: one of its buttons may still say that it loads)
hud.hidden = false;
pad.hidden = !touch;
panel.hidden = true;
sharpAgain();
// a staged move may go to its fighter's own country
leavePlaces([place, me.c.place, him.c.place]);
for (const p of [me, him]) if (p.c.place) bringPlace(p.c.place);
openFight();
LS.v = {};
RS.v = {};
LS.show = RS.show = 1;
UI.marks();
newRound(true);
};
const newRound = first => {
if (!first) {
const w = [me.wins, him.wins],
k = [me.ki, him.ki];
reset4();
for (const id of [mine, foe]) use(id, true);
me = makeFighter(mine, -900, 1);
him = makeFighter(foe, 900, -1);
[me.wins, him.wins] = w;
[me.ki, him.ki] = k;
}
ai = brain();
timer = 90;
phase = "intro";
pt = 0;
LS.show = RS.show = 1;
fin.hidden = true;
for (const p of [me, him]) {
setSt(p, "intro", first ? "intro" : "stand", 1);
if (!first) setSt(p, "idle", "stand", 1);
}
SND.steel(0.4);
pop(big, roundName(), 1100);
};
const update = (dt, t) => {
inT += dt;
for (let i = fx.length; i--;) {
fx[i].a += dt * (hs > 0 ? 0.35 : slowF > 0 ? slowK : 1);
if (fx[i].a > fx[i].l) fx.splice(i, 1);
}
shk *= Math.exp(-dt * 9);
cam.punch *= Math.exp(-dt * 6);
wash_ *= Math.exp(-dt * 7);
dim += ((cine ? 0.9 : dimT) - dim) * Math.min(1, dt * (cine || dimT > dim ? 14 : 5));
inkT += (ink - inkT) * Math.min(1, dt * (ink ? 16 : 4));
const c = phase === "pick" ? { dir: 0 } : read();
// the final blow has fallen: any key, any touch goes to its end
const any = c.cmd || hurry;
hurry = false;
if (scene_ && any && scene_.name === "finish" && scene_.t > 212) scene_.t = scene_.len;
// during a staged move his keys keep the beat
// a throw can be escaped once it is seen: until he is lifted
if (scene_ && c.cmd && c.cmd.id === "throw" && scene_.v === me && scene_.name === "throw" && scene_.t <= 12) {
freed();
c.cmd = null;
}
if (scene_ && c.cmd && scene_.p === me) {
press_();
c.cmd = null;
}
if (cine) {
cine.t += dt;
if (cine.t > 0.8) cine = null;
if (c.cmd) me.buf = { ...c.cmd, t: 0.2 };
return 0;
}
if (hs > 0) {
hs -= dt * 60;
// the picture that stays is the one where the blow touches: he goes on to it, the other one is already held
if (lead_) {
const q = lead_;
if (q.st === "move" && q.mv && q.s < q.mv.at) {
clk += dt;
stepF(q, Math.min(dt, (q.mv.at - q.s + 0.01) / 60), t);
} else lead_ = null;
}
if (c.cmd) {
if (!(phase === "fight" && me.st === "move" && /^sp/.test(me.mv.key) && c.cmd.k && doCmd(me, c.cmd)))
keep(me, c.cmd, c.cmd.id[0] === "s" ? 0.36 : 0.2);
}
return 0;
}
let d = dt;
if (slowF > 0) {
slowF -= dt;
d *= slowK;
}
const n = Math.max(1, Math.ceil(d / 0.0112)),
h = d / n;
for (let i = 0; i < n; i++) {
clk += h;
pt += h;
const idle = { dir: 0 };
let a = i ? { ...c, cmd: null } : c,
b = idle;
if (phase === "fight") {
b = mode === "train" ? drill_(him) : window.BOT2 ? window.BOT2(him) : thinks(him, ai, h);
if (window.BOT1) a = window.BOT1(me);
else if (window.BOT) a = thinks(me, ai2, h);
if (mode !== "train") {
if (!scene_ && !(me.flurry > 0 || him.flurry > 0)) timer -= h;
tally.t += h;
if (timer <= 0) {
timer = 0;
const k = me.hp / me.max - him.hp / him.max;
// level: ten seconds more
if (!k) {
timer = 10;
pop(big, "Ten more seconds", 900);
} else {
const l = k > 0 ? him : me;
endRound(other(l), l, {}, false);
if (!l.y) setSt(l, "lose", "lose", 10);
}
}
} else
for (const p of [me, him]) {
if (free(p) && p.st !== "guard" && other(p).st !== "move") {
p.hp = p.max;
// (a body that changed comes back with the life)
if (p.k.form) {
p.k.form = 0;
become(p, 0);
setSt(p, "idle", "stand", 6);
}
}
p.ki = Math.min(KI_MAX, p.ki + h * 40);
}
} else if (phase === "finish") {
const w = me.st === "dizzy" ? him : me,
q = a.cmd || me.buf;
if (w === me && q && (q.id[0] === "s" || q.id === "H")) w.fin = true;
forget(me);
const go = w === me ? w.fin : pt > 1.3;
if (w === me) {
b = idle;
if (window.BOT && pt > 0.6) a = { dir: 0, cmd: { id: "sp1" } };
} else {
b = { dir: 0 };
a = idle;
}
if ((go || (window.BOT && w === me && pt > 0.6)) && (free(w) || w.st === "move" || w.st === "land") && !scene_) {
fin.hidden = true;
startScene(w, "finish");
} else if (!scene_ && pt > 3.6) {
endRound(w, other(w), {});
}
if (a.cmd) a = idle;
} else a = b = idle;
if (!scene_) {
control(me, a, h * rate(me));
if (!scene_) control(him, b, h * rate(him));
}
if (scene_) stepScene(h * 60);
// two blows on the same image: neither side always comes first
for (const p of Math.random() < 0.5 ? [me, him] : [him, me]) {
if (p.ts > 0) p.ts -= h;
stepF(p, h * rate(p), t);
}
stepShots(h);
stepKits(h);
stepMarks(h);
const gap = him.x - me.x,
thr = p => (p.mv && (p.mv.through || p.mv.gone)) || down_(p) || p.st === "scene" || p.st === "bdash" || (p.k.tie && p.k.tie.zip);
if (Math.abs(gap) < gapOf() && me.y > -560 && him.y > -560 && !thr(me) && !thr(him)) {
const s = ((gapOf() - Math.abs(gap)) / 2) * (gap < 0 ? -1 : 1) * Math.min(1, h * 34);
me.x = cl(me.x - s, -ARENA, ARENA);
him.x = cl(him.x + s, -ARENA, ARENA);
}
if (hs > 0 || cine) break;
}
if (phase === "intro" && pt > (round === 1 && mode !== "train" ? 1.35 : 0.9)) {
phase = "fight";
pt = 0;
for (const p of [me, him]) if (p.st === "intro") setSt(p, "idle", "stand", 6);
pop(big, "Fight!", 650);
SND.drum();
}
if (phase === "ko" && !scene_) {
const W = me.hp <= 0 ? him : him.hp <= 0 ? me : wonBy,
L = other(W);
// beaten by the time while he was in the air: he gives up once he is on his feet
if (L.hp > 0 && L.y === 0 && free(L)) setSt(L, "lose", "lose", 10);
if (pt > 1.4 && free(W) && W.y === 0) {
setSt(W, "win", W.c.saya ? "noto" : "win", 10);
}
// the fight is won: its end is not made to wait, and a key brings it at once
const last = mode !== "train" && (me.wins > 1 || him.wins > 1);
if (pt > (last ? 2.1 : 2.8) || (any && pt > (last ? 1.4 : 1.9))) {
rounds.push(W === me);
if (mode === "train") {
newRound(true);
me.wins = him.wins = 0;
UI.marks();
} else if (last) result();
else {
round++;
newRound(false);
}
}
}
return d;
};
// ── loading: the fighters' pictures, one after the other ──
// SHEETS: where a fighter's pieces are in <fighter>-front34.webp. ART: who has a second sheet, -art, the same pieces at the
// same places but in a drawing that is his alone (ink, print, lacquer...): the game moves both the same way.
const SIDE0 = "front34",
coming = {},
sets = {},
lost = {}; // whose own art did not come
let ready = null,
rest = null,
art = /[?&]art=1/.test(location.search) ? 1 : 0;
try {
if (!art) art = +localStorage.getItem("duel-art") || 0;
} catch (e) {}
const suf = id => (art && !lost[id] && ART.indexOf(id) >= 0 ? "-art" : "");
// one who is fighting keeps his drawing, and the light that goes with it, until the next round (now)
const use = (id, now) => {
const s = sets[id + suf(id)],
busy = !now && phase !== "pick" && phase !== "off" && (id === mine || id === foe);
if (!s || busy || looks[id] === s.look) return;
wear(id, !!suf(id));
looks[id] = s.look;
IMGS[id] = s.img;
ports[id] = null;
};
// a phone shows the drawings small: half the size is a quarter of the memory
const smaller = i => {
if (Math.min(innerWidth, innerHeight) >= 500 || (devicePixelRatio || 1) * Math.max(innerWidth, innerHeight) >= 2700) return i;
const c = mk(i.width / 2, i.height / 2);
c.getContext("2d").drawImage(i, 0, 0, c.width, c.height);
return c;
};
const bring = id => {
const a = suf(id),
k = id + a;
return (
coming[k] ||
(coming[k] = (async () => {
const i = new Image();
i.src = SKIN(id, SIDE0 + a);
await i.decode();
const px = (a && ARTS[id].px) || 0;
const pic = px ? i : smaller(i);
sets[k] = { img: i, look: { [SIDE0]: makeLook(RIGS[id][SIDE0], SHEETS[id][SIDE0], WEAPS[id], pic, px) } };
use(id);
})().catch(e => {
delete coming[k];
if (!a) throw e;
lost[id] = 1; // his own art does not come: he alone stays as in the film
return bring(id);
}))
);
};
// the other drawing: the one on screen stays until its own is there, then leaves the graphics card
// the drawings nobody wears are given back. Not during a fight: its two fighters keep theirs until the next round
const tidy = () => {
if (phase !== "pick") return;
const L = [];
for (const id of ART) {
const o = id + (suf(id) ? "" : "-art");
if (!sets[o] || !sets[id + suf(id)]) continue;
use(id); // (he was fighting when it came)
L.push(sets[o].look[SIDE0]);
delete sets[o];
delete coming[o];
}
// the one on the screen begins again only when it is his that changes
const seen = turn ? him : me,
other_ = turn ? me : him;
if (seen.body.sides !== looks[seen.id]) pose2(turn);
else if (other_.body.sides !== looks[other_.id]) other_.body = makeBody(looks[other_.id]);
L.forEach(freeLook);
};
const setArt = async v => {
art = v;
for (const id in lost) delete lost[id];
try {
localStorage.setItem("duel-art", v);
} catch (e) {}
await rest;
for (const id of ART) {
try {
await bring(id);
} catch (e) {} // not even the film's: he cannot be chosen
if (art !== v) return;
use(id);
tidy();
}
if (phase === "pick" && panel.hidden) showPick();
};
const prep = () =>
ready ||
(ready = (async () => {
const get = async id => {
await bring(id);
buildFighter(id);
await new Promise(r => setTimeout(r, 8));
};
// two of them and the game opens; the others arrive while you choose, one at a time
await get(IDS[0]);
await get(IDS[1]);
rest = (async () => {
await new Promise(r => setTimeout(r, 400));
for (const id of IDS.slice(2)) {
try {
await get(id);
} catch (e) {
continue; // no picture: he cannot be chosen, the ones after him come all the same
}
if (opened && phase === "pick" && !pickE.hidden && panel.hidden) showPick();
await new Promise(r => setTimeout(r, 60));
}
})();
const c0 = [cv.width, cv.height];
gl.uniform4fv(
U.B,
boughs.flatMap(q => q.B)
);
gl.uniform1fv(
U.Ba,
boughs.map(() => 0)
);
const rad = (n, a, b) => {
const c = mk(n, n),
g = c.getContext("2d"),
q = g.createRadialGradient(n / 2, n / 2, n * 0.16, n / 2, n / 2, n / 2);
q.addColorStop(0, a);
q.addColorStop(1, b);
g.fillStyle = q;
g.fillRect(0, 0, n, n);
return tex(c);
};
X.shade = rad(128, "rgba(8,3,14,.9)", "rgba(8,3,14,0)");
X.dark = solid("#0d0714");
X.cold = solid("#0f2a5e");
X.white = solid("#f6f1ff");
{
const c = mk(4, 256),
g = c.getContext("2d"),
q = g.createLinearGradient(0, 0, 0, 256);
q.addColorStop(0, "rgba(44,36,104,.10)");
q.addColorStop(0.35, "rgba(50,40,112,.34)");
q.addColorStop(0.8, "rgba(62,50,130,.62)");
q.addColorStop(1, "rgba(74,62,148,.74)");
g.fillStyle = q;
g.fillRect(0, 0, 4, 256);
X.haze = tex(c);
}
X.paper = paper();
X.sun = sun();
})());
// What a browser does once and that stops the picture for a second or more, done while it loads: the programs it prepares to draw a sheet
// of paper (the first pause of all), and the sound (the first click). The sheet is there, too faint to be seen: hidden, it would not be drawn
const warmUp = () => {
const e = H_("div", "panel");
e.style.cssText = "opacity:.01;pointer-events:none";
e.setAttribute("aria-hidden", "true");
e.innerHTML = MENUS.list({
mark: "待",
title: "Pause",
text: "",
acts: [
["resume", "Resume"],
["moves", "Moves"]
]
});
root.append(e);
setTimeout(audio, 0);
return e;
};
GAMES.profil = {
enter() {
night = 1;
document.body.className = "side fighting";
root.hidden = false;
opened = true;
Qk = 1;
hud.hidden = pad.hidden = fin.hidden = panel.hidden = tips.hidden = true;
pickE.hidden = false;
pickE.innerHTML = MENUS.loading;
const cold = warmUp();
return prep().then(() => {
cold.remove();
if (!opened) return;
fit();
toPick();
});
},
playing: () => phase !== "pick" && phase !== "over" && !paused,
esc() {
if (waitK) {
waitK.cancel();
return true;
}
// a list opened over the menu or the pause: its own Close button
const shut = !panel.hidden && panel.querySelector("[data-shut]");
if (shut) {
shut.click();
return true;
}
if (phase === "pick") {
if (turn) {
begun++;
turn = 0;
showPick();
return true;
}
return false;
}
if (phase === "off" || phase === "over") return false;
pause();
return true;
},
// a key the page must not use for itself (a quick search, a scroll)
takes: c => !!waitK || (!!KEYS[c] && phase !== "pick" && !paused && phase !== "over"),
key(c, d) {
if (waitK) {
if (d) waitK.key(c);
else if (KEYS[c]) held[KEYS[c]] = false;
return;
}
const a = KEYS[c];
if (inMenu()) {
if (d) menuKey(c, a);
else if (a) held[a] = false; // held since the fight, let go here
return;
}
if (a === "pause") {
if (d) pause();
return;
}
if (!a) return;
onKey(a, d);
},
state: () =>
me && {
phase,
round,
me: me.hp,
him: him.hp,
ki: me.ki,
ki2: him.ki,
mx: me.x,
hx: him.x,
my: me.y,
hy: him.y,
a: me.st + ":" + (me.mv ? me.mv.key : me.po),
b: him.st + ":" + (him.mv ? him.mv.key : him.po),
combo: me.combo,
wins: [me.wins, him.wins],
scene: scene_ && scene_.name,
Qk
},
api: {
ids: IDS,
get loaded() {
return IDS.every(i => looks[i]);
},
moves: id => buildFighter(id).mv,
start(a, b, l = 1, m = "vs") {
mine = a;
foe = b;
level = l;
mode = m;
start4();
},
place: goPlace,
bringPlace,
get me() {
return me;
},
get him() {
return him;
},
set phase(v) {
phase = v;
},
startScene,
super: p => cineStart(p),
get cam() {
return cam;
},
shotPose(p, k, s) {
p.po = "";
p.st = "x";
p.mv = null;
p.anim = p.c.po[k] || p.c.mv[k].anim;
p.s = s;
p.bt = 99;
p.lastX = 0;
p.f_ = 1;
},
startMove,
setSt,
act,
get CH() {
return CH;
},
get fx() {
return fx;
},
get scene() {
return scene_;
},
press: () => press_(),
evade,
get traps() {
return traps;
},
get stand() {
return STAND;
},
get shots() {
return shots;
},
draw: t => GAMES.profil.scene(t, 1 / 60),
tick: t => update(1 / 60, t),
tickAt: (d, t) => update(d, t)
},
scene(t, dt) {
if (phase === "off" || !me || !looks[me.id] || !looks[him.id]) {
gl.clearColor(0.05, 0.03, 0.08, 1);
gl.clear(gl.COLOR_BUFFER_BIT);
return;
}
pollPad();
if (paused && still_ && !window.HOLD) return;
keepUp(tickRaw);
still_ = paused;
wind = 0.7 + 0.2 * Math.sin(t * 0.4);
const go = !paused && !document.hidden && !window.HOLD,
d = go ? update(dt, t) : 0;
if (!me.b || !him.b) {
stepF(me, 1e-4, t);
stepF(him, 1e-4, t);
}
if (window.HOLD) {
for (const p of [me, him]) {
posed(p, t, p.q);
p.b = face(p.body, p.q.v, p.q.flip).fk(p.q, t, p.c);
}
}
picture(t, go ? dt : 0, d);
if (phase !== "pick") bars(dt);
showTips();
}
};

}
// ── The game begins: its loop, its keys, its first pictures. Last of all the files ──
const G = GAMES.profil;
let lastN = 0;
const tick = n => {
requestAnimationFrame(tick);
const t = n / 1000,
dt = Math.min(0.04, t - lastN || 0.016);
tickRaw = t - lastN;
lastN = t;
if (!document.hidden) G.scene(t, dt);
};
document.getElementById("back").onclick = () => {
if (!(G.playing() && G.esc())) tell("leave");
};
addEventListener("keydown", e => {
if ((e.ctrlKey && !/^Control/.test(e.code)) || e.metaKey || e.altKey) return;
if (e.code === "Escape") {
if (!G.esc()) tell("leave");
return;
}
if (G.takes(e.code)) e.preventDefault();
else if (/^(Arrow|Space)/.test(e.code) && !(e.code === "Space" && e.target.tagName === "BUTTON" && !G.playing())) e.preventDefault();
audio();
if (!e.repeat) G.key(e.code, true);
});
addEventListener("keyup", e => G.key(e.code, false));
addEventListener("contextmenu", e => e.preventDefault());
addEventListener("pointerdown", audio);
cv.addEventListener("webglcontextlost", () => tell("fail"));
window.FIGHT = G.api;
window.DUEL = () => G.state();
(async () => {
const I = {};
await Promise.all(
Object.keys(IMG).map(async k => {
const i = new Image();
i.src = IMG[k];
await i.decode();
I[k] = i;
X[k] = tex(i);
})
);
// the ground's grass moves, less and less towards its foot
{
const c = mk(4, 64),
g = c.getContext("2d"),
q = g.createLinearGradient(0, 0, 0, 64);
q.addColorStop(0, "#fff");
q.addColorStop(0.3, "#fff");
q.addColorStop(0.55, "#000");
g.fillStyle = q;
g.fillRect(0, 0, 4, 64);
P.ground = tex(c);
}
await G.enter();
requestAnimationFrame(tick);
up = true;
tell("ready");
})().catch(e => {
console.error(e);
tell("fail");
});
})();
