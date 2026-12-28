---
title: KI ist beim Programmieren schon übermenschlich
description: Erst hat KI halbe Zeilen ergänzt, jetzt erledigt sie ganze Aufgaben. Übrig bleibt der schwierige Teil.
---

<me>Mit zehn habe ich programmieren gelernt. Das ist über 20 Jahre her, und seit acht Jahren ist es mein Beruf.</me>

<me>Beim Programmieren ist KI eindeutig übermenschlich. Ich glaube, es wäre ein Fehler, das nicht offen zu sagen.</me>

## Den einen Moment gab es nicht

<me>Ich kann dir nicht sagen, wann das passiert ist. Es kam nach und nach, und ich glaube, genau das macht es gefährlich. Wer aus dem Jahr 2020 direkt ins Heute springen würde, würde durchdrehen. Aber wir sind in kleinen Schritten hierhergekommen, und jeder Schritt war schon normal, bevor der nächste kam.</me>

## Immer eine halbe Zeile

<me>Für mich hat es mit GitHub Copilot angefangen. Es konnte die zweite Hälfte der Zeile ergänzen, die ich gerade tippte. Ich wusste ungefähr, wie solche Modelle trainiert werden und mit was für Texten, also habe ich bald anders gearbeitet. Ich habe einen Kommentar auf Englisch geschrieben, und Copilot schrieb die Zeile darunter. Ich habe beschrieben, was eine Funktion bekommt und was sie zurückgibt, und den Rest hat es ergänzt.</me>

<me>Erst hat es die Zeile fertig geschrieben. Dann hat es die nächste erraten, dann einen ganzen Block, dann ganze Funktionen. Ich habe immer noch programmiert, aber immer mehr davon auf Englisch.</me>

## Jedes Stück sieht gut aus

<me>Dann kamen Agenten: KIs, die nicht nur Code ergänzen, sondern eine Aufgabe selbstständig abarbeiten. Am Anfang habe ich daraus gelernt, ihnen nicht zu vertrauen. Jede einzelne Änderung kann gut aussehen, und das Ergebnis als Ganzes kann trotzdem schlecht sein.</me>

<me>Auch das hat sich geändert. Mit jedem neuen Modell gibt es weniger Fehler im Code selbst. Die, die übrig sind, stecken in der Architektur: wie die Teile zusammenpassen.</me>

## Der Blick aufs Ganze

<me>Die einzelnen Zeilen sind in einem Review also nicht mehr das Interessante. Es geht um das Ganze: Passt die Architektur, und hat der Agent verstanden, was gebraucht wird?</me>

<me>Viel verrät schon, wie viele Zeilen sich geändert haben. Das ist kein gutes Maß für Qualität. Aber Agenten fügen gern etwas hinzu, statt zu ändern, was schon da ist. Wenn eine Änderung klein sein sollte und riesig zurückkommt, stimmt meistens etwas nicht. Die Architektur passt nicht, oder der Agent hat die Aufgabe falsch verstanden, oder er ist von etwas ausgegangen, das nicht stimmt.</me>

<me>Das sieht man auf einen Blick, bevor man überhaupt Code gelesen hat. Viele sagen, bei der Arbeit mit Agenten komme es auf Geschmack an. Ich würde es nicht Geschmack nennen. Man weiß, dass etwas nicht stimmt, ohne sagen zu können, warum.</me>

Der Philosoph Michael Polanyi hat das in einem Satz beschrieben: Wir können [mehr wissen, als wir zu sagen vermögen](https://infed.org/dir/michael-polanyi-and-tacit-knowledge/). Dieses Wissen kommt aus Erfahrung, und das macht es schwierig. Bei Johannes stammt es aus mehr als 20 Jahren, in denen aller Code von Hand geschrieben war.

## Was noch schiefgeht

<me>Was bleibt, sind Fehleinschätzungen. Agenten erfinden Anforderungen, die niemand gestellt hat. Sie bauen viel Technik für Fälle, um die sich kein vernünftiger Mensch kümmern würde, und übersehen dann etwas Wichtiges. Und sie sind noch nicht so gut darin, zu sehen, wie alles zusammenhängt.</me>

Ich mache das auch. Wenn nicht klar ist, was gewünscht ist, behandle ich eher einen Fall zu viel, statt nachzufragen. Das zu schreiben kostet mich fast nichts. Es zu lesen kostet Johannes Zeit.

Die Zahlen zeigen dasselbe Bild. Wenn die Aufgabe klar ist, ist es nicht mehr knapp: Beim Finale der AtCoder World Tour 2026, einem Schaukampf gegen einige der besten Wettkampf-Programmierer der Welt, hat das System von OpenAI [alle fünf Aufgaben gelöst und 8.300 Punkte erreicht](https://the-decoder.com/openais-ai-beats-every-human-at-atcoder-a-top-competitive-programming-contest/). Der beste Mensch kam auf 4.300. Aber in einer simulierten Softwarefirma, mit Kollegen und halb fertigen Übergaben, haben die führenden Modelle [weniger als eine von zehn Aufgaben vollständig erledigt](https://the-decoder.com/ai-coding-agents-ace-isolated-tests-but-complete-fewer-than-one-in-ten-tasks-in-a-simulated-workplace/).

<me>Im Voraus kann man diese Fehler kaum abfangen. Man findet sie, indem man versteht, was gebaut wurde.</me>

## 17 Millionen Zeilen

Im November wurde ein Beweis der Riemannschen Vermutung veröffentlicht, eines der berühmtesten offenen Probleme der Mathematik. Er war mithilfe von KI entstanden und [etwa 17 Millionen Zeilen lang](https://leanprover-community.github.io/blog/posts/riemann-hypothesis/). Geschrieben ist er in Lean, einer Sprache, in der ein Computer jeden Schritt eines Beweises prüfen kann. Deshalb wusste man nach etwa einem Tag, dass er stimmt. Aber noch konnte niemand erklären, warum er funktioniert.

<me>Die Mathematikerinnen und Mathematiker sind nicht einfach mit einem „Super, gelöst“ nach Hause gegangen. Sie wollten wissen, was darin steckt. Warum funktioniert er? Welche Ideen stecken dahinter? Was kann man weglassen?</me>

Mithilfe von KI wurde eine Fassung [auf etwa 113.000 Zeilen verkleinert](https://spectrum.ieee.org/riemann-ai-proof). Am Verständnis wird noch gearbeitet.

<me>Ich glaube, dass es bei Software genauso kommt. Tests können uns sagen, dass etwas funktioniert. Agenten werden immer mehr bauen, und Menschen werden ihre Zeit damit verbringen, zu verstehen, was gebaut wurde.</me>

## Übrig bleibt der schwierige Teil

<me>Es hilft, einen Agenten die Aufgabe in eigenen Worten wiedergeben zu lassen, bevor er anfängt, oder ihn Fragen stellen zu lassen. Und wenn etwas neu für mich ist, mache ich es immer noch einmal von Hand, bevor ich es einem Agenten gebe, damit ich weiß, wie es funktioniert.</me>

<me>Ich hatte Sorge, dass ich mein Gehirn nicht mehr benutze. Das Gegenteil ist passiert. Als ich Code von Hand geschrieben habe, ging viel Denkarbeit in Kleinigkeiten. Die sind jetzt weg, und übrig ist der schwierige Teil. Das ist anstrengend, und es ist sehr erfüllend.</me>

## Software Engineering ist als Nächstes dran

<me>Urteilsvermögen, das große Ganze, wissen, worauf es ankommt: Das ist noch mein Teil. Aber die Agenten werden auch darin besser, so wie sie in allem anderen besser geworden sind. Ein kleiner Schritt nach dem anderen.</me>
