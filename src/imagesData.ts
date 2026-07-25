import diceOne from "./assets/dice-six-faces-one.png";
import diceTwo from "./assets/dice-six-faces-two.png";
import diceThree from "./assets/dice-six-faces-three.png";
import diceFour from "./assets/dice-six-faces-four.png";
import diceFive from "./assets/dice-six-faces-five.png";
import diceSix from "./assets/dice-six-faces-six.png";


const imageMap = new Map<number, string>([
  [1, diceOne],
  [2, diceTwo],
  [3, diceThree],
  [4, diceFour],
  [5, diceFive],
  [6, diceSix]
]);

export default imageMap;
