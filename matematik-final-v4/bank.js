// Created by ChatGPT | GPT-6.2 | 2026-12-27 | Original V4 question bank, verified against the approved preview.
const bank = [
  {
    "t": "Trigonometri",
    "q": "tan x = 2, 0 < x < π/2 ise sin x · cos x = ?",
    "a": "2/5",
    "o": [
      "2/5",
      "1/5",
      "4/5",
      "2/3",
      "2/(2+1)"
    ],
    "s": "tan x=sin x/cos x=2. 1+tan²x=1/cos²x, dolayısıyla sin x cos x=tan x/(1+tan²x)=2/(1+4)=2/5."
  },
  {
    "t": "Trigonometri",
    "q": "tan x = 3, 0 < x < π/2 ise sin x · cos x = ?",
    "a": "3/10",
    "o": [
      "3/10",
      "1/10",
      "9/10",
      "3/8",
      "3/(3+1)"
    ],
    "s": "tan x=sin x/cos x=3. 1+tan²x=1/cos²x, dolayısıyla sin x cos x=tan x/(1+tan²x)=3/(1+9)=3/10."
  },
  {
    "t": "Trigonometri",
    "q": "tan x = 4, 0 < x < π/2 ise sin x · cos x = ?",
    "a": "4/17",
    "o": [
      "4/17",
      "1/17",
      "16/17",
      "4/15",
      "4/(4+1)"
    ],
    "s": "tan x=sin x/cos x=4. 1+tan²x=1/cos²x, dolayısıyla sin x cos x=tan x/(1+tan²x)=4/(1+16)=4/17."
  },
  {
    "t": "Trigonometri",
    "q": "tan x = 5, 0 < x < π/2 ise sin x · cos x = ?",
    "a": "5/26",
    "o": [
      "5/26",
      "1/26",
      "25/26",
      "5/24",
      "5/(5+1)"
    ],
    "s": "tan x=sin x/cos x=5. 1+tan²x=1/cos²x, dolayısıyla sin x cos x=tan x/(1+tan²x)=5/(1+25)=5/26."
  },
  {
    "t": "Trigonometri",
    "q": "tan x = 6, 0 < x < π/2 ise sin x · cos x = ?",
    "a": "6/37",
    "o": [
      "6/37",
      "1/37",
      "36/37",
      "6/35",
      "6/(6+1)"
    ],
    "s": "tan x=sin x/cos x=6. 1+tan²x=1/cos²x, dolayısıyla sin x cos x=tan x/(1+tan²x)=6/(1+36)=6/37."
  },
  {
    "t": "Trigonometri",
    "q": "tan x = 7, 0 < x < π/2 ise sin x · cos x = ?",
    "a": "7/50",
    "o": [
      "7/50",
      "1/50",
      "49/50",
      "7/48",
      "7/(7+1)"
    ],
    "s": "tan x=sin x/cos x=7. 1+tan²x=1/cos²x, dolayısıyla sin x cos x=tan x/(1+tan²x)=7/(1+49)=7/50."
  },
  {
    "t": "Trigonometri",
    "q": "tan x = 8, 0 < x < π/2 ise sin x · cos x = ?",
    "a": "8/65",
    "o": [
      "8/65",
      "1/65",
      "64/65",
      "8/63",
      "8/(8+1)"
    ],
    "s": "tan x=sin x/cos x=8. 1+tan²x=1/cos²x, dolayısıyla sin x cos x=tan x/(1+tan²x)=8/(1+64)=8/65."
  },
  {
    "t": "Trigonometri",
    "q": "tan x = 9, 0 < x < π/2 ise sin x · cos x = ?",
    "a": "9/82",
    "o": [
      "9/82",
      "1/82",
      "81/82",
      "9/80",
      "9/(9+1)"
    ],
    "s": "tan x=sin x/cos x=9. 1+tan²x=1/cos²x, dolayısıyla sin x cos x=tan x/(1+tan²x)=9/(1+81)=9/82."
  },
  {
    "t": "Trigonometri",
    "q": "(2sin²x + cos²x − 1)/sin x = ?",
    "a": "1sin x",
    "o": [
      "1sin x",
      "2sin x",
      "3sin x",
      "1cos x",
      "2cos x"
    ],
    "s": "cos²x−1=−sin²x. Pay 2sin²x−sin²x=1sin²x olur. sin x ile sadeleştirince 1sin x."
  },
  {
    "t": "Trigonometri",
    "q": "(3sin²x + cos²x − 1)/sin x = ?",
    "a": "2sin x",
    "o": [
      "2sin x",
      "3sin x",
      "4sin x",
      "2cos x",
      "3cos x"
    ],
    "s": "cos²x−1=−sin²x. Pay 3sin²x−sin²x=2sin²x olur. sin x ile sadeleştirince 2sin x."
  },
  {
    "t": "Trigonometri",
    "q": "(4sin²x + cos²x − 1)/sin x = ?",
    "a": "3sin x",
    "o": [
      "3sin x",
      "4sin x",
      "5sin x",
      "3cos x",
      "4cos x"
    ],
    "s": "cos²x−1=−sin²x. Pay 4sin²x−sin²x=3sin²x olur. sin x ile sadeleştirince 3sin x."
  },
  {
    "t": "Trigonometri",
    "q": "(5sin²x + cos²x − 1)/sin x = ?",
    "a": "4sin x",
    "o": [
      "4sin x",
      "5sin x",
      "6sin x",
      "4cos x",
      "5cos x"
    ],
    "s": "cos²x−1=−sin²x. Pay 5sin²x−sin²x=4sin²x olur. sin x ile sadeleştirince 4sin x."
  },
  {
    "t": "Trigonometri",
    "q": "(6sin²x + cos²x − 1)/sin x = ?",
    "a": "5sin x",
    "o": [
      "5sin x",
      "6sin x",
      "7sin x",
      "5cos x",
      "6cos x"
    ],
    "s": "cos²x−1=−sin²x. Pay 6sin²x−sin²x=5sin²x olur. sin x ile sadeleştirince 5sin x."
  },
  {
    "t": "Trigonometri",
    "q": "(7sin²x + cos²x − 1)/sin x = ?",
    "a": "6sin x",
    "o": [
      "6sin x",
      "7sin x",
      "8sin x",
      "6cos x",
      "7cos x"
    ],
    "s": "cos²x−1=−sin²x. Pay 7sin²x−sin²x=6sin²x olur. sin x ile sadeleştirince 6sin x."
  },
  {
    "t": "Trigonometri",
    "q": "(8sin²x + cos²x − 1)/sin x = ?",
    "a": "7sin x",
    "o": [
      "7sin x",
      "8sin x",
      "9sin x",
      "7cos x",
      "8cos x"
    ],
    "s": "cos²x−1=−sin²x. Pay 8sin²x−sin²x=7sin²x olur. sin x ile sadeleştirince 7sin x."
  },
  {
    "t": "Trigonometri",
    "q": "(9sin²x + cos²x − 1)/sin x = ?",
    "a": "8sin x",
    "o": [
      "8sin x",
      "9sin x",
      "10sin x",
      "8cos x",
      "9cos x"
    ],
    "s": "cos²x−1=−sin²x. Pay 9sin²x−sin²x=8sin²x olur. sin x ile sadeleştirince 8sin x."
  },
  {
    "t": "Trigonometri",
    "q": "(sin 5x + sin x)/(cos 5x + cos x) = ?",
    "a": "tan 3x",
    "o": [
      "tan 3x",
      "tan 2x",
      "cot 3x",
      "sin 3x",
      "tan 5x"
    ],
    "s": "Toplamı çarpıma dönüştür: pay 2sin 3x cos 2x, payda 2cos 3x cos 2x. Ortak çarpanı sadeleştir: tan 3x."
  },
  {
    "t": "Trigonometri",
    "q": "(sin 7x + sin x)/(cos 7x + cos x) = ?",
    "a": "tan 4x",
    "o": [
      "tan 4x",
      "tan 3x",
      "cot 4x",
      "sin 4x",
      "tan 7x"
    ],
    "s": "Toplamı çarpıma dönüştür: pay 2sin 4x cos 3x, payda 2cos 4x cos 3x. Ortak çarpanı sadeleştir: tan 4x."
  },
  {
    "t": "Trigonometri",
    "q": "(sin 9x + sin x)/(cos 9x + cos x) = ?",
    "a": "tan 5x",
    "o": [
      "tan 5x",
      "tan 4x",
      "cot 5x",
      "sin 5x",
      "tan 9x"
    ],
    "s": "Toplamı çarpıma dönüştür: pay 2sin 5x cos 4x, payda 2cos 5x cos 4x. Ortak çarpanı sadeleştir: tan 5x."
  },
  {
    "t": "Trigonometri",
    "q": "(sin 11x + sin x)/(cos 11x + cos x) = ?",
    "a": "tan 6x",
    "o": [
      "tan 6x",
      "tan 5x",
      "cot 6x",
      "sin 6x",
      "tan 11x"
    ],
    "s": "Toplamı çarpıma dönüştür: pay 2sin 6x cos 5x, payda 2cos 6x cos 5x. Ortak çarpanı sadeleştir: tan 6x."
  },
  {
    "t": "Trigonometri",
    "q": "(sin 13x + sin x)/(cos 13x + cos x) = ?",
    "a": "tan 7x",
    "o": [
      "tan 7x",
      "tan 6x",
      "cot 7x",
      "sin 7x",
      "tan 13x"
    ],
    "s": "Toplamı çarpıma dönüştür: pay 2sin 7x cos 6x, payda 2cos 7x cos 6x. Ortak çarpanı sadeleştir: tan 7x."
  },
  {
    "t": "Trigonometri",
    "q": "(sin 15x + sin x)/(cos 15x + cos x) = ?",
    "a": "tan 8x",
    "o": [
      "tan 8x",
      "tan 7x",
      "cot 8x",
      "sin 8x",
      "tan 15x"
    ],
    "s": "Toplamı çarpıma dönüştür: pay 2sin 8x cos 7x, payda 2cos 8x cos 7x. Ortak çarpanı sadeleştir: tan 8x."
  },
  {
    "t": "Trigonometri",
    "q": "(sin 17x + sin x)/(cos 17x + cos x) = ?",
    "a": "tan 9x",
    "o": [
      "tan 9x",
      "tan 8x",
      "cot 9x",
      "sin 9x",
      "tan 17x"
    ],
    "s": "Toplamı çarpıma dönüştür: pay 2sin 9x cos 8x, payda 2cos 9x cos 8x. Ortak çarpanı sadeleştir: tan 9x."
  },
  {
    "t": "Trigonometri",
    "q": "(sin 19x + sin x)/(cos 19x + cos x) = ?",
    "a": "tan 10x",
    "o": [
      "tan 10x",
      "tan 9x",
      "cot 10x",
      "sin 10x",
      "tan 19x"
    ],
    "s": "Toplamı çarpıma dönüştür: pay 2sin 10x cos 9x, payda 2cos 10x cos 9x. Ortak çarpanı sadeleştir: tan 10x."
  },
  {
    "t": "Trigonometri",
    "q": "Kenarları 6, 8, 10 olan üçgenin iç teğet çember yarıçapı?",
    "a": "2",
    "o": [
      "2",
      "4",
      "6",
      "8",
      "10"
    ],
    "s": "Alan=24, yarı çevre=12; r=A/u=2."
  },
  {
    "t": "Trigonometri",
    "q": "Kenarları 9, 12, 15 olan üçgenin iç teğet çember yarıçapı?",
    "a": "3",
    "o": [
      "3",
      "6",
      "9",
      "12",
      "15"
    ],
    "s": "Alan=54, yarı çevre=18; r=A/u=3."
  },
  {
    "t": "Trigonometri",
    "q": "Kenarları 12, 16, 20 olan üçgenin iç teğet çember yarıçapı?",
    "a": "4",
    "o": [
      "4",
      "8",
      "12",
      "16",
      "20"
    ],
    "s": "Alan=96, yarı çevre=24; r=A/u=4."
  },
  {
    "t": "Trigonometri",
    "q": "Kenarları 15, 20, 25 olan üçgenin iç teğet çember yarıçapı?",
    "a": "5",
    "o": [
      "5",
      "10",
      "15",
      "20",
      "25"
    ],
    "s": "Alan=150, yarı çevre=30; r=A/u=5."
  },
  {
    "t": "Trigonometri",
    "q": "Kenarları 18, 24, 30 olan üçgenin iç teğet çember yarıçapı?",
    "a": "6",
    "o": [
      "6",
      "12",
      "18",
      "24",
      "30"
    ],
    "s": "Alan=216, yarı çevre=36; r=A/u=6."
  },
  {
    "t": "Trigonometri",
    "q": "Kenarları 21, 28, 35 olan üçgenin iç teğet çember yarıçapı?",
    "a": "7",
    "o": [
      "7",
      "14",
      "21",
      "28",
      "35"
    ],
    "s": "Alan=294, yarı çevre=42; r=A/u=7."
  },
  {
    "t": "Trigonometri",
    "q": "Kenarları 24, 32, 40 olan üçgenin iç teğet çember yarıçapı?",
    "a": "8",
    "o": [
      "8",
      "16",
      "24",
      "32",
      "40"
    ],
    "s": "Alan=384, yarı çevre=48; r=A/u=8."
  },
  {
    "t": "Trigonometri",
    "q": "Kenarları 27, 36, 45 olan üçgenin iç teğet çember yarıçapı?",
    "a": "9",
    "o": [
      "9",
      "18",
      "27",
      "36",
      "45"
    ],
    "s": "Alan=486, yarı çevre=54; r=A/u=9."
  },
  {
    "t": "Trigonometri",
    "q": "sin 75° = ?",
    "a": "(√6+√2)/4",
    "o": [
      "(√6+√2)/4",
      "(√6−√2)/4",
      "√3/2",
      "1/2",
      "√2/2"
    ],
    "s": "sin(45°+30°)."
  },
  {
    "t": "Trigonometri",
    "q": "tan 15° = ?",
    "a": "2−√3",
    "o": [
      "2−√3",
      "2+√3",
      "√3−1",
      "1/√3",
      "√3"
    ],
    "s": "tan(45°−30°)."
  },
  {
    "t": "Trigonometri",
    "q": "sin x + cos x = 1/2 ise sin x cos x?",
    "a": "−3/8",
    "o": [
      "−3/8",
      "3/8",
      "−1/2",
      "1/4",
      "−1/4"
    ],
    "s": "Kare al: 1+2sin x cos x=1/4."
  },
  {
    "t": "Trigonometri",
    "q": "0 ≤ x < 2π için 2sin²x=1 çözüm sayısı?",
    "a": "4",
    "o": [
      "4",
      "0",
      "1",
      "2",
      "3"
    ],
    "s": "sin x=±√2/2; dört bölgede birer kök."
  },
  {
    "t": "Trigonometri",
    "q": "arcsin(sin 2π/3) = ?",
    "a": "π/3",
    "o": [
      "π/3",
      "2π/3",
      "−π/3",
      "π/6",
      "−2π/3"
    ],
    "s": "Arcsin değer aralığı [−π/2,π/2]."
  },
  {
    "t": "Trigonometri",
    "q": "cos(arctan 3/4) = ?",
    "a": "4/5",
    "o": [
      "4/5",
      "3/5",
      "5/4",
      "3/4",
      "5/3"
    ],
    "s": "3-4-5 üçgeni."
  },
  {
    "t": "Trigonometri",
    "q": "Kenarları 13,14,15 olan üçgenin alanı?",
    "a": "84",
    "o": [
      "84",
      "42",
      "63",
      "90",
      "105"
    ],
    "s": "Heron: √(21·8·7·6)=84."
  },
  {
    "t": "Trigonometri",
    "q": "sin x=1/3 ise cos 2x?",
    "a": "7/9",
    "o": [
      "7/9",
      "1/9",
      "8/9",
      "−7/9",
      "2/3"
    ],
    "s": "cos 2x=1−2sin²x."
  },
  {
    "t": "Trigonometri",
    "q": "cos x=1/2 ise cos 3x?",
    "a": "-1",
    "o": [
      "-1",
      "0",
      "1",
      "1/2",
      "−1/2"
    ],
    "s": "cos 3x=4cos³x−3cos x."
  },
  {
    "t": "Trigonometri",
    "q": "sec²x−tan²x = ?",
    "a": "1",
    "o": [
      "1",
      "0",
      "-1",
      "2",
      "cos²x"
    ],
    "s": "Temel özdeşlik."
  },
  {
    "t": "Trigonometri",
    "q": "2sin x cos 3x = ?",
    "a": "sin 4x−sin 2x",
    "o": [
      "sin 4x−sin 2x",
      "sin 4x+sin 2x",
      "cos 4x−cos 2x",
      "sin 2x",
      "cos 2x"
    ],
    "s": "2sin a cos b=sin(a+b)+sin(a−b)."
  },
  {
    "t": "Trigonometri",
    "q": "sin x+cos x ifadesinin en büyük değeri?",
    "a": "√2",
    "o": [
      "√2",
      "1",
      "2",
      "√3",
      "1/2"
    ],
    "s": "√2 sin(x+π/4)."
  },
  {
    "t": "Trigonometri",
    "q": "Bir üçgende b=5,c=7,A=60° ise a²?",
    "a": "39",
    "o": [
      "39",
      "25",
      "49",
      "74",
      "109"
    ],
    "s": "Kosinüs teoremi: 25+49−35."
  },
  {
    "t": "Trigonometri",
    "q": "sin x=3/5, x II. bölgede ise tan x?",
    "a": "−3/4",
    "o": [
      "−3/4",
      "3/4",
      "−4/3",
      "4/3",
      "3/5"
    ],
    "s": "cos x=−4/5."
  },
  {
    "t": "Trigonometri",
    "q": "750° açısının esas ölçüsü?",
    "a": "30°",
    "o": [
      "30°",
      "60°",
      "90°",
      "120°",
      "150°"
    ],
    "s": "750−720=30."
  },
  {
    "t": "Trigonometri",
    "q": "150 grad kaç derecedir?",
    "a": "135°",
    "o": [
      "135°",
      "150°",
      "120°",
      "90°",
      "180°"
    ],
    "s": "1 grad=0,9°."
  },
  {
    "t": "Trigonometri",
    "q": "sin x=1/2, 0≤x<2π ise köklerin toplamı?",
    "a": "π",
    "o": [
      "π",
      "π/2",
      "2π",
      "π/3",
      "3π/2"
    ],
    "s": "π/6+5π/6=π."
  },
  {
    "t": "Trigonometri",
    "q": "Bir üçgende a=6, A=30°, B=90°. b?",
    "a": "12",
    "o": [
      "12",
      "3",
      "6",
      "9",
      "18"
    ],
    "s": "Sinüs teoremi: b/1=6/(1/2)."
  },
  {
    "t": "Trigonometri",
    "q": "cos²(x/2) = ?",
    "a": "(1+cos x)/2",
    "o": [
      "(1+cos x)/2",
      "(1−cos x)/2",
      "sin x/2",
      "cos x/2",
      "1+cos x"
    ],
    "s": "Yarım açı özdeşliği."
  },
  {
    "t": "Trigonometri",
    "q": "arccos(−1/2) = ?",
    "a": "2π/3",
    "o": [
      "2π/3",
      "π/3",
      "−π/3",
      "4π/3",
      "π/6"
    ],
    "s": "Arccos aralığı [0,π]."
  },
  {
    "t": "Türev",
    "q": "f(x)=e^(2x) ise f⁽⁴⁰⁾(0)=?",
    "a": "2⁴⁰",
    "o": [
      "2⁴⁰",
      "2⁴¹",
      "2³⁹",
      "40·2",
      "40!·2"
    ],
    "s": "Her türevde üs katsayısı çarpan olarak gelir."
  },
  {
    "t": "Türev",
    "q": "f(x)=1/(2x+1) ise f⁽⁴⁰⁾(0)=?",
    "a": "40!·2⁴⁰",
    "o": [
      "40!·2⁴⁰",
      "−40!·2⁴⁰",
      "2⁴⁰",
      "40·2⁴⁰",
      "40!·2³⁹"
    ],
    "s": "n. türev: (−1)^n n! a^n/(ax+1)^(n+1)."
  },
  {
    "t": "Türev",
    "q": "f(x)=x^2eˣ ise f′(1)=?",
    "a": "3e",
    "o": [
      "3e",
      "2e",
      "1e",
      "4e",
      "e"
    ],
    "s": "Çarpım kuralı: eˣ(nx^(n−1)+x^n)."
  },
  {
    "t": "Türev",
    "q": "f(x)=(x+1)²(2x+a), f″(1)=4 ise a=?",
    "a": "-8",
    "o": [
      "-8",
      "-7",
      "-6",
      "-9",
      "-10"
    ],
    "s": "f″(x)=12x+2a+8; x=1 için 20+2a."
  },
  {
    "t": "Türev",
    "q": "f(x)=ln(2x²+1) ise f′(1)=?",
    "a": "4/3",
    "o": [
      "4/3",
      "2/3",
      "4/2",
      "3/4",
      "4/4"
    ],
    "s": "Zincir kuralı: 2nx/(nx²+1)."
  },
  {
    "t": "Türev",
    "q": "f(x)=e^(3x) ise f⁽⁴⁰⁾(0)=?",
    "a": "3⁴⁰",
    "o": [
      "3⁴⁰",
      "3⁴¹",
      "3³⁹",
      "40·3",
      "40!·3"
    ],
    "s": "Her türevde üs katsayısı çarpan olarak gelir."
  },
  {
    "t": "Türev",
    "q": "f(x)=1/(3x+1) ise f⁽⁴⁰⁾(0)=?",
    "a": "40!·3⁴⁰",
    "o": [
      "40!·3⁴⁰",
      "−40!·3⁴⁰",
      "3⁴⁰",
      "40·3⁴⁰",
      "40!·3³⁹"
    ],
    "s": "n. türev: (−1)^n n! a^n/(ax+1)^(n+1)."
  },
  {
    "t": "Türev",
    "q": "f(x)=x^3eˣ ise f′(1)=?",
    "a": "4e",
    "o": [
      "4e",
      "3e",
      "2e",
      "5e",
      "e"
    ],
    "s": "Çarpım kuralı: eˣ(nx^(n−1)+x^n)."
  },
  {
    "t": "Türev",
    "q": "f(x)=(x+1)²(2x+a), f″(1)=6 ise a=?",
    "a": "-7",
    "o": [
      "-7",
      "-6",
      "-5",
      "-8",
      "-9"
    ],
    "s": "f″(x)=12x+2a+8; x=1 için 20+2a."
  },
  {
    "t": "Türev",
    "q": "f(x)=ln(3x²+1) ise f′(1)=?",
    "a": "6/4",
    "o": [
      "6/4",
      "3/4",
      "6/3",
      "4/6",
      "6/5"
    ],
    "s": "Zincir kuralı: 2nx/(nx²+1)."
  },
  {
    "t": "Türev",
    "q": "f(x)=e^(4x) ise f⁽⁴⁰⁾(0)=?",
    "a": "4⁴⁰",
    "o": [
      "4⁴⁰",
      "4⁴¹",
      "4³⁹",
      "40·4",
      "40!·4"
    ],
    "s": "Her türevde üs katsayısı çarpan olarak gelir."
  },
  {
    "t": "Türev",
    "q": "f(x)=1/(4x+1) ise f⁽⁴⁰⁾(0)=?",
    "a": "40!·4⁴⁰",
    "o": [
      "40!·4⁴⁰",
      "−40!·4⁴⁰",
      "4⁴⁰",
      "40·4⁴⁰",
      "40!·4³⁹"
    ],
    "s": "n. türev: (−1)^n n! a^n/(ax+1)^(n+1)."
  },
  {
    "t": "Türev",
    "q": "f(x)=x^4eˣ ise f′(1)=?",
    "a": "5e",
    "o": [
      "5e",
      "4e",
      "3e",
      "6e",
      "e"
    ],
    "s": "Çarpım kuralı: eˣ(nx^(n−1)+x^n)."
  },
  {
    "t": "Türev",
    "q": "f(x)=(x+1)²(2x+a), f″(1)=8 ise a=?",
    "a": "-6",
    "o": [
      "-6",
      "-5",
      "-4",
      "-7",
      "-8"
    ],
    "s": "f″(x)=12x+2a+8; x=1 için 20+2a."
  },
  {
    "t": "Türev",
    "q": "f(x)=ln(4x²+1) ise f′(1)=?",
    "a": "8/5",
    "o": [
      "8/5",
      "4/5",
      "8/4",
      "5/8",
      "8/6"
    ],
    "s": "Zincir kuralı: 2nx/(nx²+1)."
  },
  {
    "t": "Türev",
    "q": "f(x)=e^(5x) ise f⁽⁴⁰⁾(0)=?",
    "a": "5⁴⁰",
    "o": [
      "5⁴⁰",
      "5⁴¹",
      "5³⁹",
      "40·5",
      "40!·5"
    ],
    "s": "Her türevde üs katsayısı çarpan olarak gelir."
  },
  {
    "t": "Türev",
    "q": "f(x)=1/(5x+1) ise f⁽⁴⁰⁾(0)=?",
    "a": "40!·5⁴⁰",
    "o": [
      "40!·5⁴⁰",
      "−40!·5⁴⁰",
      "5⁴⁰",
      "40·5⁴⁰",
      "40!·5³⁹"
    ],
    "s": "n. türev: (−1)^n n! a^n/(ax+1)^(n+1)."
  },
  {
    "t": "Türev",
    "q": "f(x)=x^5eˣ ise f′(1)=?",
    "a": "6e",
    "o": [
      "6e",
      "5e",
      "4e",
      "7e",
      "e"
    ],
    "s": "Çarpım kuralı: eˣ(nx^(n−1)+x^n)."
  },
  {
    "t": "Türev",
    "q": "f(x)=(x+1)²(2x+a), f″(1)=10 ise a=?",
    "a": "-5",
    "o": [
      "-5",
      "-4",
      "-3",
      "-6",
      "-7"
    ],
    "s": "f″(x)=12x+2a+8; x=1 için 20+2a."
  },
  {
    "t": "Türev",
    "q": "f(x)=ln(5x²+1) ise f′(1)=?",
    "a": "10/6",
    "o": [
      "10/6",
      "5/6",
      "10/5",
      "6/10",
      "10/7"
    ],
    "s": "Zincir kuralı: 2nx/(nx²+1)."
  },
  {
    "t": "Türev",
    "q": "f(x)=e^(6x) ise f⁽⁴⁰⁾(0)=?",
    "a": "6⁴⁰",
    "o": [
      "6⁴⁰",
      "6⁴¹",
      "6³⁹",
      "40·6",
      "40!·6"
    ],
    "s": "Her türevde üs katsayısı çarpan olarak gelir."
  },
  {
    "t": "Türev",
    "q": "f(x)=1/(6x+1) ise f⁽⁴⁰⁾(0)=?",
    "a": "40!·6⁴⁰",
    "o": [
      "40!·6⁴⁰",
      "−40!·6⁴⁰",
      "6⁴⁰",
      "40·6⁴⁰",
      "40!·6³⁹"
    ],
    "s": "n. türev: (−1)^n n! a^n/(ax+1)^(n+1)."
  },
  {
    "t": "Türev",
    "q": "f(x)=x^6eˣ ise f′(1)=?",
    "a": "7e",
    "o": [
      "7e",
      "6e",
      "5e",
      "8e",
      "e"
    ],
    "s": "Çarpım kuralı: eˣ(nx^(n−1)+x^n)."
  },
  {
    "t": "Türev",
    "q": "f(x)=(x+1)²(2x+a), f″(1)=12 ise a=?",
    "a": "-4",
    "o": [
      "-4",
      "-3",
      "-2",
      "-5",
      "-6"
    ],
    "s": "f″(x)=12x+2a+8; x=1 için 20+2a."
  },
  {
    "t": "Türev",
    "q": "f(x)=ln(6x²+1) ise f′(1)=?",
    "a": "12/7",
    "o": [
      "12/7",
      "6/7",
      "12/6",
      "7/12",
      "12/8"
    ],
    "s": "Zincir kuralı: 2nx/(nx²+1)."
  },
  {
    "t": "Türev",
    "q": "f(x)=e^(7x) ise f⁽⁴⁰⁾(0)=?",
    "a": "7⁴⁰",
    "o": [
      "7⁴⁰",
      "7⁴¹",
      "7³⁹",
      "40·7",
      "40!·7"
    ],
    "s": "Her türevde üs katsayısı çarpan olarak gelir."
  },
  {
    "t": "Türev",
    "q": "f(x)=1/(7x+1) ise f⁽⁴⁰⁾(0)=?",
    "a": "40!·7⁴⁰",
    "o": [
      "40!·7⁴⁰",
      "−40!·7⁴⁰",
      "7⁴⁰",
      "40·7⁴⁰",
      "40!·7³⁹"
    ],
    "s": "n. türev: (−1)^n n! a^n/(ax+1)^(n+1)."
  },
  {
    "t": "Türev",
    "q": "f(x)=x^7eˣ ise f′(1)=?",
    "a": "8e",
    "o": [
      "8e",
      "7e",
      "6e",
      "9e",
      "e"
    ],
    "s": "Çarpım kuralı: eˣ(nx^(n−1)+x^n)."
  },
  {
    "t": "Türev",
    "q": "f(x)=(x+1)²(2x+a), f″(1)=14 ise a=?",
    "a": "-3",
    "o": [
      "-3",
      "-2",
      "-1",
      "-4",
      "-5"
    ],
    "s": "f″(x)=12x+2a+8; x=1 için 20+2a."
  },
  {
    "t": "Türev",
    "q": "f(x)=ln(7x²+1) ise f′(1)=?",
    "a": "14/8",
    "o": [
      "14/8",
      "7/8",
      "14/7",
      "8/14",
      "14/9"
    ],
    "s": "Zincir kuralı: 2nx/(nx²+1)."
  },
  {
    "t": "Türev",
    "q": "f(x)=e^(8x) ise f⁽⁴⁰⁾(0)=?",
    "a": "8⁴⁰",
    "o": [
      "8⁴⁰",
      "8⁴¹",
      "8³⁹",
      "40·8",
      "40!·8"
    ],
    "s": "Her türevde üs katsayısı çarpan olarak gelir."
  },
  {
    "t": "Türev",
    "q": "f(x)=1/(8x+1) ise f⁽⁴⁰⁾(0)=?",
    "a": "40!·8⁴⁰",
    "o": [
      "40!·8⁴⁰",
      "−40!·8⁴⁰",
      "8⁴⁰",
      "40·8⁴⁰",
      "40!·8³⁹"
    ],
    "s": "n. türev: (−1)^n n! a^n/(ax+1)^(n+1)."
  },
  {
    "t": "Türev",
    "q": "f(x)=x^8eˣ ise f′(1)=?",
    "a": "9e",
    "o": [
      "9e",
      "8e",
      "7e",
      "10e",
      "e"
    ],
    "s": "Çarpım kuralı: eˣ(nx^(n−1)+x^n)."
  },
  {
    "t": "Türev",
    "q": "f(x)=(x+1)²(2x+a), f″(1)=16 ise a=?",
    "a": "-2",
    "o": [
      "-2",
      "-1",
      "0",
      "-3",
      "-4"
    ],
    "s": "f″(x)=12x+2a+8; x=1 için 20+2a."
  },
  {
    "t": "Türev",
    "q": "f(x)=ln(8x²+1) ise f′(1)=?",
    "a": "16/9",
    "o": [
      "16/9",
      "8/9",
      "16/8",
      "9/16",
      "16/10"
    ],
    "s": "Zincir kuralı: 2nx/(nx²+1)."
  },
  {
    "t": "Türev",
    "q": "f(x)=e^(9x) ise f⁽⁴⁰⁾(0)=?",
    "a": "9⁴⁰",
    "o": [
      "9⁴⁰",
      "9⁴¹",
      "9³⁹",
      "40·9",
      "40!·9"
    ],
    "s": "Her türevde üs katsayısı çarpan olarak gelir."
  },
  {
    "t": "Türev",
    "q": "f(x)=1/(9x+1) ise f⁽⁴⁰⁾(0)=?",
    "a": "40!·9⁴⁰",
    "o": [
      "40!·9⁴⁰",
      "−40!·9⁴⁰",
      "9⁴⁰",
      "40·9⁴⁰",
      "40!·9³⁹"
    ],
    "s": "n. türev: (−1)^n n! a^n/(ax+1)^(n+1)."
  },
  {
    "t": "Türev",
    "q": "f(x)=x^9eˣ ise f′(1)=?",
    "a": "10e",
    "o": [
      "10e",
      "9e",
      "8e",
      "11e",
      "e"
    ],
    "s": "Çarpım kuralı: eˣ(nx^(n−1)+x^n)."
  },
  {
    "t": "Türev",
    "q": "f(x)=(x+1)²(2x+a), f″(1)=18 ise a=?",
    "a": "-1",
    "o": [
      "-1",
      "0",
      "1",
      "-2",
      "-3"
    ],
    "s": "f″(x)=12x+2a+8; x=1 için 20+2a."
  },
  {
    "t": "Türev",
    "q": "f(x)=ln(9x²+1) ise f′(1)=?",
    "a": "18/10",
    "o": [
      "18/10",
      "9/10",
      "18/9",
      "10/18",
      "18/11"
    ],
    "s": "Zincir kuralı: 2nx/(nx²+1)."
  },
  {
    "t": "Türev",
    "q": "f(x)=e^(10x) ise f⁽⁴⁰⁾(0)=?",
    "a": "10⁴⁰",
    "o": [
      "10⁴⁰",
      "10⁴¹",
      "10³⁹",
      "40·10",
      "40!·10"
    ],
    "s": "Her türevde üs katsayısı çarpan olarak gelir."
  },
  {
    "t": "Türev",
    "q": "f(x)=1/(10x+1) ise f⁽⁴⁰⁾(0)=?",
    "a": "40!·10⁴⁰",
    "o": [
      "40!·10⁴⁰",
      "−40!·10⁴⁰",
      "10⁴⁰",
      "40·10⁴⁰",
      "40!·10³⁹"
    ],
    "s": "n. türev: (−1)^n n! a^n/(ax+1)^(n+1)."
  },
  {
    "t": "Türev",
    "q": "f(x)=x^10eˣ ise f′(1)=?",
    "a": "11e",
    "o": [
      "11e",
      "10e",
      "9e",
      "12e",
      "e"
    ],
    "s": "Çarpım kuralı: eˣ(nx^(n−1)+x^n)."
  },
  {
    "t": "Türev",
    "q": "f(x)=(x+1)²(2x+a), f″(1)=20 ise a=?",
    "a": "0",
    "o": [
      "0",
      "1",
      "2",
      "-1",
      "-2"
    ],
    "s": "f″(x)=12x+2a+8; x=1 için 20+2a."
  },
  {
    "t": "Türev",
    "q": "f(x)=ln(10x²+1) ise f′(1)=?",
    "a": "20/11",
    "o": [
      "20/11",
      "10/11",
      "20/10",
      "11/20",
      "20/12"
    ],
    "s": "Zincir kuralı: 2nx/(nx²+1)."
  },
  {
    "t": "Türev",
    "q": "f(x)=e^(11x) ise f⁽⁴⁰⁾(0)=?",
    "a": "11⁴⁰",
    "o": [
      "11⁴⁰",
      "11⁴¹",
      "11³⁹",
      "40·11",
      "40!·11"
    ],
    "s": "Her türevde üs katsayısı çarpan olarak gelir."
  },
  {
    "t": "Türev",
    "q": "f(x)=1/(11x+1) ise f⁽⁴⁰⁾(0)=?",
    "a": "40!·11⁴⁰",
    "o": [
      "40!·11⁴⁰",
      "−40!·11⁴⁰",
      "11⁴⁰",
      "40·11⁴⁰",
      "40!·11³⁹"
    ],
    "s": "n. türev: (−1)^n n! a^n/(ax+1)^(n+1)."
  },
  {
    "t": "Türev",
    "q": "f(x)=x^11eˣ ise f′(1)=?",
    "a": "12e",
    "o": [
      "12e",
      "11e",
      "10e",
      "13e",
      "e"
    ],
    "s": "Çarpım kuralı: eˣ(nx^(n−1)+x^n)."
  },
  {
    "t": "Türev",
    "q": "f(x)=(x+1)²(2x+a), f″(1)=22 ise a=?",
    "a": "1",
    "o": [
      "1",
      "2",
      "3",
      "0",
      "-1"
    ],
    "s": "f″(x)=12x+2a+8; x=1 için 20+2a."
  },
  {
    "t": "Türev",
    "q": "f(x)=ln(11x²+1) ise f′(1)=?",
    "a": "22/12",
    "o": [
      "22/12",
      "11/12",
      "22/11",
      "12/22",
      "22/13"
    ],
    "s": "Zincir kuralı: 2nx/(nx²+1)."
  },
  {
    "t": "Türev",
    "q": "f(x)=|x−2| ise x=2 noktasında türev?",
    "a": "Yok",
    "o": [
      "Yok",
      "0",
      "1",
      "-1",
      "2"
    ],
    "s": "Sağ türev 1, sol türev −1."
  },
  {
    "t": "Türev",
    "q": "f(x)=(x−3)|x−3| ise f′(3)=?",
    "a": "0",
    "o": [
      "0",
      "1",
      "-1",
      "2",
      "3"
    ],
    "s": "Fark oranı |x−3| → 0."
  },
  {
    "t": "Türev",
    "q": "f(x)=x³+7x ise (f⁻¹)′(8)=?",
    "a": "1/10",
    "o": [
      "1/10",
      "1/7",
      "1/8",
      "10",
      "1/3"
    ],
    "s": "f(1)=8, f′(1)=10."
  },
  {
    "t": "Türev",
    "q": "x²+y²=25 ise (3,4) noktasında dy/dx?",
    "a": "−3/4",
    "o": [
      "−3/4",
      "3/4",
      "−4/3",
      "4/3",
      "0"
    ],
    "s": "2x+2yy′=0."
  },
  {
    "t": "Türev",
    "q": "x=t², y=t³ ise t=2 için dy/dx?",
    "a": "3",
    "o": [
      "3",
      "2",
      "4",
      "6",
      "12"
    ],
    "s": "(dy/dt)/(dx/dt)=3t/2."
  },
  {
    "t": "Türev",
    "q": "f(x)=arcsin(2x) ise f′(0)=?",
    "a": "2",
    "o": [
      "2",
      "0",
      "1",
      "3",
      "4"
    ],
    "s": "2/√(1−4x²)."
  },
  {
    "t": "Türev",
    "q": "f(x)=arctan(3x) ise f′(0)=?",
    "a": "3",
    "o": [
      "3",
      "0",
      "1",
      "2",
      "9"
    ],
    "s": "3/(1+9x²)."
  },
  {
    "t": "Türev",
    "q": "f(x)=xˣ ise f′(1)=?",
    "a": "1",
    "o": [
      "1",
      "0",
      "2",
      "e",
      "ln 2"
    ],
    "s": "xˣ(ln x+1)."
  },
  {
    "t": "Türev",
    "q": "f(x)=ln(cos²2x) ise f′(π/12)=?",
    "a": "−4/√3",
    "o": [
      "−4/√3",
      "4/√3",
      "−2/√3",
      "−4√3",
      "0"
    ],
    "s": "f′=−4tan 2x."
  },
  {
    "t": "Türev",
    "q": "f(x)=x² ise x=2 noktasındaki normal eğimi?",
    "a": "−1/4",
    "o": [
      "−1/4",
      "1/4",
      "4",
      "−4",
      "0"
    ],
    "s": "Normal eğimi −1/f′(2)."
  },
  {
    "t": "Türev",
    "q": "f(x)=⌊x⌋ ise f′(2,5)=?",
    "a": "0",
    "o": [
      "0",
      "1",
      "-1",
      "2",
      "Yok"
    ],
    "s": "Tam değer fonksiyonu tam sayı olmayan noktada yerel sabittir."
  },
  {
    "t": "Türev",
    "q": "f(x)=sgn(x) ise f′(0)=?",
    "a": "Yok",
    "o": [
      "Yok",
      "0",
      "1",
      "-1",
      "2"
    ],
    "s": "Sıfırda süreksiz."
  },
  {
    "t": "Türev",
    "q": "f(2)=3, g(2)=4, f′(2)=5, g′(2)=6 ise (fg)′(2)=?",
    "a": "38",
    "o": [
      "38",
      "20",
      "18",
      "30",
      "24"
    ],
    "s": "5·4+3·6=38."
  },
  {
    "t": "Türev",
    "q": "f(x)=|x³−15|−3x² ise f″(−2)=?",
    "a": "6",
    "o": [
      "6",
      "-6",
      "0",
      "12",
      "18"
    ],
    "s": "−2 çevresinde f=−x³+15−3x²; f″=−6x−6."
  },
  {
    "t": "Türev",
    "q": "P(x)=2x³+mx²+4x+n, (x+1)² ile tam bölünüyor. n=?",
    "a": "1",
    "o": [
      "1",
      "0",
      "2",
      "3",
      "5"
    ],
    "s": "P′(−1)=10−2m=0 ⇒ m=5; P(−1)=n−1=0."
  },
  {
    "t": "Kümeler",
    "q": "3 elemanlı kümenin alt küme sayısı?",
    "a": "8",
    "o": [
      "8",
      "7",
      "4",
      "9",
      "16"
    ],
    "s": "Her eleman alt kümeye alınabilir veya alınmayabilir. 3 bağımsız seçim için 2^3=8."
  },
  {
    "t": "Fonksiyonlar",
    "q": "f(x)=3x+2. f⁻¹(11)=?",
    "a": "3",
    "o": [
      "3",
      "1",
      "2",
      "4",
      "5"
    ],
    "s": "f(x)=11 yaz: 3x+2=11 → 3x=9 → x=3. Dolayısıyla ters fonksiyonun değeri 3."
  },
  {
    "t": "Limit",
    "q": "lim x→3 (x²−9)/(x−3)=?",
    "a": "6",
    "o": [
      "6",
      "3",
      "9",
      "7",
      "5"
    ],
    "s": "x²−9=(x−3)(x+3). x≠3 için sadeleştir: x+3. x→3 iken sonuç 6."
  },
  {
    "t": "Süreklilik",
    "q": "x<2 için ax+1, x≥2 için 7 ise x=2 noktasında sürekli ise a=?",
    "a": "3",
    "o": [
      "3",
      "2",
      "4",
      "5",
      "1"
    ],
    "s": "Sol limit 2a+1; sağ limit ve fonksiyon değeri 7. Eşitle: 2a+1=7 → 2a=6 → a=3."
  },
  {
    "t": "Kümeler",
    "q": "4 elemanlı kümenin alt küme sayısı?",
    "a": "16",
    "o": [
      "16",
      "15",
      "8",
      "17",
      "32"
    ],
    "s": "Her eleman alt kümeye alınabilir veya alınmayabilir. 4 bağımsız seçim için 2^4=16."
  },
  {
    "t": "Fonksiyonlar",
    "q": "f(x)=4x+2. f⁻¹(14)=?",
    "a": "3",
    "o": [
      "3",
      "1",
      "2",
      "4",
      "5"
    ],
    "s": "f(x)=14 yaz: 4x+2=14 → 4x=12 → x=3. Dolayısıyla ters fonksiyonun değeri 3."
  },
  {
    "t": "Limit",
    "q": "lim x→4 (x²−16)/(x−4)=?",
    "a": "8",
    "o": [
      "8",
      "4",
      "16",
      "9",
      "7"
    ],
    "s": "x²−16=(x−4)(x+4). x≠4 için sadeleştir: x+4. x→4 iken sonuç 8."
  },
  {
    "t": "Süreklilik",
    "q": "x<2 için ax+1, x≥2 için 9 ise x=2 noktasında sürekli ise a=?",
    "a": "4",
    "o": [
      "4",
      "3",
      "5",
      "6",
      "2"
    ],
    "s": "Sol limit 2a+1; sağ limit ve fonksiyon değeri 9. Eşitle: 2a+1=9 → 2a=8 → a=4."
  },
  {
    "t": "Kümeler",
    "q": "5 elemanlı kümenin alt küme sayısı?",
    "a": "32",
    "o": [
      "32",
      "31",
      "16",
      "33",
      "64"
    ],
    "s": "Her eleman alt kümeye alınabilir veya alınmayabilir. 5 bağımsız seçim için 2^5=32."
  },
  {
    "t": "Fonksiyonlar",
    "q": "f(x)=5x+2. f⁻¹(17)=?",
    "a": "3",
    "o": [
      "3",
      "1",
      "2",
      "4",
      "5"
    ],
    "s": "f(x)=17 yaz: 5x+2=17 → 5x=15 → x=3. Dolayısıyla ters fonksiyonun değeri 3."
  },
  {
    "t": "Limit",
    "q": "lim x→5 (x²−25)/(x−5)=?",
    "a": "10",
    "o": [
      "10",
      "5",
      "25",
      "11",
      "9"
    ],
    "s": "x²−25=(x−5)(x+5). x≠5 için sadeleştir: x+5. x→5 iken sonuç 10."
  },
  {
    "t": "Süreklilik",
    "q": "x<2 için ax+1, x≥2 için 11 ise x=2 noktasında sürekli ise a=?",
    "a": "5",
    "o": [
      "5",
      "4",
      "6",
      "7",
      "3"
    ],
    "s": "Sol limit 2a+1; sağ limit ve fonksiyon değeri 11. Eşitle: 2a+1=11 → 2a=10 → a=5."
  },
  {
    "t": "Kümeler",
    "q": "6 elemanlı kümenin alt küme sayısı?",
    "a": "64",
    "o": [
      "64",
      "63",
      "32",
      "65",
      "128"
    ],
    "s": "Her eleman alt kümeye alınabilir veya alınmayabilir. 6 bağımsız seçim için 2^6=64."
  },
  {
    "t": "Fonksiyonlar",
    "q": "f(x)=6x+2. f⁻¹(20)=?",
    "a": "3",
    "o": [
      "3",
      "1",
      "2",
      "4",
      "5"
    ],
    "s": "f(x)=20 yaz: 6x+2=20 → 6x=18 → x=3. Dolayısıyla ters fonksiyonun değeri 3."
  },
  {
    "t": "Limit",
    "q": "lim x→6 (x²−36)/(x−6)=?",
    "a": "12",
    "o": [
      "12",
      "6",
      "36",
      "13",
      "11"
    ],
    "s": "x²−36=(x−6)(x+6). x≠6 için sadeleştir: x+6. x→6 iken sonuç 12."
  },
  {
    "t": "Süreklilik",
    "q": "x<2 için ax+1, x≥2 için 13 ise x=2 noktasında sürekli ise a=?",
    "a": "6",
    "o": [
      "6",
      "5",
      "7",
      "8",
      "4"
    ],
    "s": "Sol limit 2a+1; sağ limit ve fonksiyon değeri 13. Eşitle: 2a+1=13 → 2a=12 → a=6."
  },
  {
    "t": "Kümeler",
    "q": "7 elemanlı kümenin alt küme sayısı?",
    "a": "128",
    "o": [
      "128",
      "127",
      "64",
      "129",
      "256"
    ],
    "s": "Her eleman alt kümeye alınabilir veya alınmayabilir. 7 bağımsız seçim için 2^7=128."
  },
  {
    "t": "Fonksiyonlar",
    "q": "f(x)=7x+2. f⁻¹(23)=?",
    "a": "3",
    "o": [
      "3",
      "1",
      "2",
      "4",
      "5"
    ],
    "s": "f(x)=23 yaz: 7x+2=23 → 7x=21 → x=3. Dolayısıyla ters fonksiyonun değeri 3."
  },
  {
    "t": "Limit",
    "q": "lim x→7 (x²−49)/(x−7)=?",
    "a": "14",
    "o": [
      "14",
      "7",
      "49",
      "15",
      "13"
    ],
    "s": "x²−49=(x−7)(x+7). x≠7 için sadeleştir: x+7. x→7 iken sonuç 14."
  },
  {
    "t": "Süreklilik",
    "q": "x<2 için ax+1, x≥2 için 15 ise x=2 noktasında sürekli ise a=?",
    "a": "7",
    "o": [
      "7",
      "6",
      "8",
      "9",
      "5"
    ],
    "s": "Sol limit 2a+1; sağ limit ve fonksiyon değeri 15. Eşitle: 2a+1=15 → 2a=14 → a=7."
  },
  {
    "t": "Kümeler",
    "q": "8 elemanlı kümenin alt küme sayısı?",
    "a": "256",
    "o": [
      "256",
      "255",
      "128",
      "257",
      "512"
    ],
    "s": "Her eleman alt kümeye alınabilir veya alınmayabilir. 8 bağımsız seçim için 2^8=256."
  },
  {
    "t": "Fonksiyonlar",
    "q": "f(x)=8x+2. f⁻¹(26)=?",
    "a": "3",
    "o": [
      "3",
      "1",
      "2",
      "4",
      "5"
    ],
    "s": "f(x)=26 yaz: 8x+2=26 → 8x=24 → x=3. Dolayısıyla ters fonksiyonun değeri 3."
  },
  {
    "t": "Limit",
    "q": "lim x→8 (x²−64)/(x−8)=?",
    "a": "16",
    "o": [
      "16",
      "8",
      "64",
      "17",
      "15"
    ],
    "s": "x²−64=(x−8)(x+8). x≠8 için sadeleştir: x+8. x→8 iken sonuç 16."
  },
  {
    "t": "Süreklilik",
    "q": "x<2 için ax+1, x≥2 için 17 ise x=2 noktasında sürekli ise a=?",
    "a": "8",
    "o": [
      "8",
      "7",
      "9",
      "10",
      "6"
    ],
    "s": "Sol limit 2a+1; sağ limit ve fonksiyon değeri 17. Eşitle: 2a+1=17 → 2a=16 → a=8."
  },
  {
    "t": "Kümeler",
    "q": "9 elemanlı kümenin alt küme sayısı?",
    "a": "512",
    "o": [
      "512",
      "511",
      "256",
      "513",
      "1024"
    ],
    "s": "Her eleman alt kümeye alınabilir veya alınmayabilir. 9 bağımsız seçim için 2^9=512."
  },
  {
    "t": "Fonksiyonlar",
    "q": "f(x)=9x+2. f⁻¹(29)=?",
    "a": "3",
    "o": [
      "3",
      "1",
      "2",
      "4",
      "5"
    ],
    "s": "f(x)=29 yaz: 9x+2=29 → 9x=27 → x=3. Dolayısıyla ters fonksiyonun değeri 3."
  },
  {
    "t": "Limit",
    "q": "lim x→9 (x²−81)/(x−9)=?",
    "a": "18",
    "o": [
      "18",
      "9",
      "81",
      "19",
      "17"
    ],
    "s": "x²−81=(x−9)(x+9). x≠9 için sadeleştir: x+9. x→9 iken sonuç 18."
  },
  {
    "t": "Süreklilik",
    "q": "x<2 için ax+1, x≥2 için 19 ise x=2 noktasında sürekli ise a=?",
    "a": "9",
    "o": [
      "9",
      "8",
      "10",
      "11",
      "7"
    ],
    "s": "Sol limit 2a+1; sağ limit ve fonksiyon değeri 19. Eşitle: 2a+1=19 → 2a=18 → a=9."
  }
];
