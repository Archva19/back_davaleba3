// საშინაო დავალება - ლექცია 3

// 1. trim

// დაბეჭდეთ input, მერე input.trim(), და ორივეს სიგრძე.
// რა განსხვავებაა სიგრძეებს შორის და რატომ?

let input = "     nika     ";
console.log(input);
console.log(input.trim());
console.log(input.length, input.trim().length); // 14, 4. trim-მა თავში და ბოლოში წაშალა 10 სფეისი

// 2. ცარიელი ველის შემოწმება

// trim-ის გამოყენებით შეამოწმეთ: თუ ველი ცარიელია (ან მხოლოდ ჰარებია),
// დაბეჭდეთ "ველი ცარიელია", თუ არა - `გამარჯობა, ${userInput.trim()}`.
// შეცვალეთ userInput სამი სხვადასხვა მნიშვნელობით ("   ", "giorgi", "  luka  ")
// და ნახეთ, რომ სამივე შემთხვევაში სწორად მუშაობს.

let userInput1 = "      ";
let userInput2 = "giorgi";
let userInput3 = "  luka  ";

function checkInput(input) {
  if (input.trim()) {
    console.log(`გამარჯობა, ${input.trim()}`);
  } else {
    console.log("ველი ცარიელია");
  }
}

checkInput(userInput1);
checkInput(userInput2);
checkInput(userInput3);

// 3. split

// split-ით გადააქციეთ მასივად და დაბეჭდეთ:
// - მთლიანი მასივი
// - სიტყვების რაოდენობა
// - პირველი სიტყვა
// - ბოლო სიტყვა

let sentence = "I love JavaScript very much";
let splittedSentence = sentence.split(" ");

console.log(splittedSentence);
console.log(splittedSentence.length);
console.log(splittedSentence[0]);
console.log(splittedSentence[splittedSentence.length - 1]);

// 4. destructuring

// split და destructuring-ით ამოიღეთ firstName, lastName, age, city
// და template literal-ით დაბეჭდეთ: "nika bakradze, 25 წლის, ცხოვრობს tbilisi-ში"

let data = "nika bakradze 25 tbilisi";
let [firstName, lastName, age, city] = data.split(" ");
console.log(`${firstName} ${lastName}, ${age} წლის, ცხოვრობს ${city}-ში`);

// 5. თარიღი, მეორე გზა

// ლექცია 2-ში slice-ით გავყავით. ახლა split("-") და destructuring-ით
// ამოიღეთ year, month, day და დაბეჭდეთ: "წელი: 2026, თვე: 12, დღე: 08"
// რომელი გზა გირჩევნიათ (slice თუ split) და რატომ?

let date = "2026-12-08";

let [year, month, day] = date.split("-");
console.log(`წელი: ${year}, თვე: ${month}, დღე: ${day}`);

// split უფრო მოსახერხებელია, ინდექსების დათვლა აღარ არის საჭირო

// 6. REST თეორია

// თითოეული მოქმედებისთვის დაწერეთ რომელ მეთოდს გამოვიყენებდით
// (GET, POST, PUT თუ DELETE) და ერთი წინადადებით რატომ:

// ა) საიტზე პროდუქტების სიის ჩატვირთვა // GET - მონაცემების წამოღება
// ბ) ახალი მომხმარებლის რეგისტრაცია // POST - ახალი ჩანაწერის შექმნა
// გ) id-ით მომხმარებლის სახელის შეცვლა // PUT - ჩანაწერის შეცვლა
// დ) id-ით კომენტარის წაშლა // DELETE - ჩანაწერის წაშლა
// ე) ჩემი პროფილის გვერდის გახსნა // GET - მონაცემების წამოღება

// 7. request და response

// თქვენი სიტყვებით, ერთი-ორი წინადადებით ახსენით:

// - რა არის request და response
// request არის მოთხოვნა, რომელსაც front უგზავნის back-ს, მონაცემების წამოღების (GET) ან ისეთი ოპერაციების სახით
// როგორიცაა POST, PUT, DELETE. response არის back-ის მიერ დაბრუნებული შედეგი ამ მოთხოვნაზე.

// - რა არის front და back, და რა კავშირი აქვთ ერთმანეთთან
// front არის ის ნაწილი რომელსაც მომხმარებელი ხედავს ინტერფეისის სახით, back არის სერვერის მხარე, რომელიც ამუშავებს
// მონაცემებს. front არექვესთებს, back არესფონსებს. ისინი ერთმანეთს REST API-ის საშუალებით უკავშირდებიან.

// 8. ბონუსი: დაწერეთ request

// ლექციაზე ნახულის მსგავსად, დაწერეთ ტექსტად (კოდი არ სჭირდება),
// როგორი იქნებოდა request, რომლითაც ვამატებთ ახალ პროდუქტს:
// მეთოდი, და body (მაგ: name, price)

// მეთოდი: POST
// body: {
//   name: "Iphone 17",
//   price: 3000
// }
