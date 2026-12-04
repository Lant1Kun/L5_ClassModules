import { Library } from "./Library.js";
import { ChildrenLibrary } from "./ChildrenLibrary.js";

const lib = [new Library("5-ая городская", "ул.Пушкина 67", 526), new Library("6-ая городская", "ул.Гоголя 23", 1000)];
const chlib = [new ChildrenLibrary("1-ая городская", "ул.Минская 52", 670, 2.12), new ChildrenLibrary("2-ая городская", "ул.Красивая 34", 200, 0.1)];
lib.forEach(el => el.show());
chlib.forEach(el => el.show());