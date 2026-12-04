---
title: "The Meter of Names"
date: 2026-11-23 09:00:00 +0200
categories: [Music, Language]
tags: [rhythm, meter, stress, names, brands, abc-notation]
subtitle: "Why Ben & Jerry's, Lennon-McCartney and Simon & Garfunkel work, and their reversals don't"
description: "Say a famous pairing of names out loud, then say it backwards. The difference is rhythm, and you can write it down as sheet music."
abc: true
---

You are probably familiar with many name couplings, such as "Ben & Jerry's", "Lennon-McCartney", "Dolce & Gabbana", "Rodgers and Hammerstein" or "Wells Fargo". Why are they set in this manner, and what makes the familiar coupling feel natural, whereas the opposite feels weird?

Some of these couplings are set as [Irreversible binomial](https://en.wikipedia.org/wiki/Irreversible_binomial); they are so familiar we find it hard to think of them as anything else. This is especially true where the two names have equal meters and emphasis, such as in the case of "Hewlett-Packard" or "Rolls-Royce". In the particular case of Johnson & Johnson it's really hard to tell how they figured who's on first and what's on second.

Some cases, such as "Baskin-Robbins", the alternative is hard to pronounce: trying to say "Robbins-Baskin" combines a hard to hit "B" along with too many "s" sounds.

But here I'd like to discuss the musicality of names, and particularly their meter.

## Understanding Musical Beats

When looking at a musical measure, we identify the notes as a sequence of decaying strong note, followed by a weak one. More concretely, we consider a 4-beat bar as having 4 distinct weights. Notice the first beat of the measure is always the strongest, the 3rd beat is less strong, and the 2nd and 4th beats are both weak:
<pre class="abc">
X:1
T: Beat weights of the measure
Q:(1/4=120)
L:1/4
M:4/4
K:none clef=perc style=rhythm stafflines=1
 "S"B "w"B "s"B "w"B | "S"B "w"B "s"B "w"B |]
w: 1 2 3 4| 1 2 3 4
W: S = strongest, s = strong, w = weak
</pre>

Let's pick a few words for example. The words "Apple", "Orange" and "Watermelon" emphasize the first syllable, with the latter possessing a 2nd emphasis on the 3rd syllable. I will position them accordingly, starting on the 1st, strongest beat:
<pre class="abc">
X:2
T: 1st Syllable Emphasis
L:1/4
M:4/4
K:none clef=perc style=rhythm stafflines=1
 "S"B "w"B z2 | "S"B "w"B z2 | "S"B "w"B "s"B "w"B |]
w: A-pple | Or-ange | WA-ter-ME-lon
</pre>

The words "Banana", "Tomato" and "Vanilla" emphasize the 2nd syllable; I will therefore shift them around to position the emphasized syllable over the strongest (1st beat) of the measure:

<pre class="abc">
X:3
T: 2nd-Syllable Examples
L:1/4
M:4/4
K:none clef=perc style=rhythm stafflines=1
"w"B | "S"B "w"B z "w"B | "S"B "w"B z "w"B | "S"B "w"B z2|]
w: ba-|NA-na  to-| MA-to   va- |NI-lla
</pre>

Similarly, here are some words that emphasize the 3rd syllable.

<pre class="abc">
X:4
T: 3rd-Syllable Examples
L:1/4
M:4/4
K:none clef=perc style=rhythm stafflines=1
"s"B "w"B | "S"B "w"B z2 | z2 "s"B "w"B | "S"B z z2|]
w: a-vo-|CA-do  |    tan-ge-| RINE  |
</pre>

Lastly, let's consider a case where a strong first syllable is followed by two (as opposed to one) weak syllables. I will convey those as musical Triplets - three notes put into the space of 2 beats, emphasizing only the first.

<pre class="abc">
X:5
T: Single emphasized syllable
L:1/4
M:4/4
K:none clef=perc style=rhythm stafflines=1
(3"S"B"w"B"w"B z2 | (3"S"B"w"B"w"B z2 | (3"S"B"w"B"w"B z2 |]
w: BLUE-be-rry   | PINE-a-pple   | CO-co-nut
</pre>

Other words combine two heavily accented syllables, which we will position so that the strongest of them is put on the first, strongest beat. The word Encyclopedia is arguably pushing the emphasis towards "PEdia", with a softer emphasis on "CYClo". In notation, it would look like so:

<pre class="abc">
X:6
T: Multiple-emphasized syllables
L:1/4
K:none clef=perc style=rhythm stafflines=1
"S"z "w"B "s"B "w"B | (3"S"B"w"B"w"B z2 |]
w: en-CYC-lo | PE-di-a
</pre>

## What makes a satisfying phrasing?
A few ideas working together here:
1. Don't trip over open syllables and don't jam consonants together; don't put "&" after "y", and place possessives ('s) so they don't clash. For example: "dry and wet's" is worse than "wet and dry's".
2. A satisfying musical beat incorporates one or more Strong beats, and benefits from leading towards the strongest beat close to the end.
3. Starting on a weak beat (also known as a pickup), is elegant.
4. Diversity is important, so that the phrase doesn't sound like a machine gun (see the mixed weights in Encyclopedia above).
5. Avoid ending on the last, weak 4th note, which is the least stable and naturally leads to the next Strong beat.

With this in mind, let's consider:

<pre class="abc">
X:7
T: Beethoven's 5th
L:1/8
M:2/4
K:none clef=perc style=rhythm stafflines=1
"S"z "w"B "s"B "w"B | "S"B4 | "S"z "w"B "s"B "w"B | "S"B4 |]
w:  ta-ta-ta | TAA! |   ta-ta-ta | TAA!
</pre>

Beethoven's once-in-a-lifetime motif is rhythmically powerful - it starts on a weak beat and drives forward to ending on the strongest, first beat.

<pre class="abc">
X:8
T: Twinkling Stars
L:1/4
M:4/4
K:none clef=perc style=rhythm stafflines=1
%%staffsep 80pt
"S"B "w"B "s"B "w"B | "S"B "w"B "s"B "w"z |]
w: TWIN-kle twin-kle | LIT-tle star
w: HOW I won-der | WHAT you are |
L:1/8
M:4/4
"w"B2 | "S"B2 "w"B_B "s"B2 "w"B2 | "S"B2 "w"B2 "s"B2 "w"z2 |]
w: The | WHEELS on the bus go | round and round
L:1/4
M:4/4
"w"B | "S"B-"w"B "s"B "w"B | "S"B-"w"B "s"B "w"z |]
w: It's | RAIN - ing it's | POUR - ing

</pre>
Simple nursery rhymes demonstrate the sense of balance we get by naturally finishing a phrase on one of the strong beats.

<pre class="abc">
X:8
T: We will rock you
L:1/4
M:4/4
K:none clef=perc style=rhythm stafflines=1
"S"B-"w"B "s"B-"w"B | "S"B-"w"B "s"B-"w"B | "S"B "w"B z2 |]
w:  We  -  will | we  -  will | rock you
</pre>

Queen's "We Will Rock You" walks over the strong beats, until the "rock you", literally shaking things around; if "rock you" didn't shake things around, nobody would have remembered the motif. Ending on the 2nd (weak) beat is acceptable, but it requires some justification.


## Looking at Real World Duos

What makes "Tom & Jerry" better than "Jerry and Tom"? With such short names, and a total of 4 syllables, the focus of attention moves to the second name, which receives the "heavy" syllable. And still, which one should it be?

<pre class="abc">
X:9
T: Tom & Jerry
L:1/4
M:4/4
K:none clef=perc style=rhythm stafflines=1
z2 "s"B "w"B | "S"B "w"B z2 | z2 (3"S"B"w"B"w"B | "S"B2 z2
w:  Tom & | JE-rry |   Je-rry & | TOM
</pre>

From a meter perspective, there's nothing wrong with "Jerry & Tom"; Pronouncing "ta-da-da-TA" is as fun as "ta-da-TA-da", and evidence shows both combinations exist:

<pre class="abc">
X:10
T: Other duos
L:1/4
M:4/4
K:none clef=perc style=rhythm stafflines=1
z2 "s"B "w"B | "S"B "w"B z2 | z2 (3"s"B"w"B"w"B | "S"B2 z2 |]
w:  Ben & | JE-rry's |   More-cambe & | WISE
w:  Fry & | LAU-rie | So-nny & | Cher
w:  Jeeves & | WOOS-ter | Cal-vin and | HOBBES
w:  Bert & | ER-nie | Lew-is and | CLARK
w:  Ren & | STIM-py | Bo-nnie and | CLYDE
w:  | |
</pre>


A clearer winning case is the following:

<pre class="abc">
X:11
T: Simon & Garfunkel
L:1/4
M:4/4
K:none clef=perc style=rhythm stafflines=1
(3"s"B"w"B"w"B | (3"S"B"w"B"w"B z2 |]
w:  SI-mon & | GAR-fun-kel
w:  ROD-gers & | HAM-mer-stein
w:  GIL-bert & | SUL-li-van
</pre>

The waltz-like, [dactylic](https://en.wikipedia.org/wiki/Dactyl_(poetry)) "TA-da-da-TA-da-da" rhythm of "Simon & Garfunkel" is musically satisfying, much more than the stuttering, machine-gun [trochaic](https://en.wikipedia.org/wiki/Trochee) "TA-da-ta-da-TA-da" of the alternative:

<pre class="abc">
X:12
T: Garfunkel & Simon
L:1/4
M:4/4
K:none clef=perc style=rhythm stafflines=1
"S"B "w"B "s"B "w"B | "S"B "w"B z2 |]
w: GAR-fun-kel & | SI-mon
w: HAM-mer-stein & | ROD-gers
w: SUL-li-van & | GIL-bert
</pre>

Many partners argue who's on first, and Abbott & Costello took it to an entirely new level. So why is machine gun spatter appropriate for their moniker? If you consider the alternative, you will see an asymmetric shape, with a dangling void at the end of the final triplet.

<pre class="abc">
X:13
T: Costello and Abbott
L:1/4
M:4/4
K:none clef=perc style=rhythm stafflines=1
"S"B "w"B "s"B "w"B | "S"B "w"B z2 |]
w: A-bbott & Cos- | TEL-lo
M:4/4
(3"s"z"w"z"w"B (3"S"B"w"B"w"B | (3"s"B"w"B"w"z z2 |]
w:  Cos- TEL-lo & | A-bbott
</pre>

Which is not too different than Thelma and Louise:
<pre class="abc">
X:14
T: Thelma and Louise
L:1/4
M:4/4
K:none clef=perc style=rhythm stafflines=1
"S"B "w"B "s"B "w"B | "S"B z z2 |]
w: THEL-ma & Lou- | ISE
M:4/4
"S"z "w"B "s"B "w"B | "S"B "w"B z2 |]
w:  Lou-ISE & | THEL-ma
</pre>


Lennon and McCartney were famous for sharing the credit for the songs they wrote together during their Beatles years, written as "Lennon-McCartney" without "and" or "&". But McCartney resented - and having many more years than Lennon to take care of his frustration - he effectively re-credited his own composition to put his name first. But was Lennon right to insist?

<pre class="abc">
X:15
T: Beatlemania
L:1/4
M:4/4
%%staffsep 60pt
K:none clef=perc style=rhythm stafflines=1
(3"s"B"w"B"w"B | (3"S"B"w"B"w"z z2 |]
w: LEN-non Mc- | CART-ney
M:4/4
"S"z "w"B "s"B "w"B | "S"B "w"B z2  |]
w:  Mc-CART-ney | LEN-non
</pre>

Neither option is "by the book". The waltz-like (dactylic) meter of "Lennon-McCartney" is somewhat marred by a dangling weak beat, but the alternative "McCartney-Lennon" further encumbers the meter with a pickup that doesn't land. So yes, on this one - Lennon was right.

# Goldman Sachs vs Wells Fargo

<pre class="abc">
X:13
T: First Tune
Q:(1/4=120)
L:1/8
B2 B2 B2 B2 | B2 B2 B2 B2 |]
w: S W s w | S W s w
W: S = strongest, s = strong, W = weak, w = weakest
</pre>


