// Bus Ticket Price Calculator

// একজন যাত্রীর বয়স ইনপুট নাও।
// ফুল ভাড়া 100 টাকা।

// যদি বয়স ≤ 5 → ভাড়া 0 টাকা (Free)             
// যদি বয়স 6–17 → ভাড়া 50% ডিসকাউন্ট
// যদি বয়স ≥ 60 → ভাড়া 30% ডিসকাউন্ট
// অন্যথায় → ফুল ভাড়া 100 টাকা।

// আউটপুটে আসল ভাড়াটা দেখাতে হবে।

const fullBara = 200;
let jatrirBoys = 70;
let discount;

if (jatrirBoys <= 5) {
  console.log("vara free");
} else if (jatrirBoys >= 6 && jatrirBoys <= 17) {
  discount = (fullBara * 50) / 100;
  console.log("50% discount");
} else if (jatrirBoys >= 60) {
  discount = (fullBara * 30) / 100;
  console.log("30% discount");
} else {
  console.log("full vara 100 taka");
}

let discountSohoBara = fullBara - discount;

console.log("Discount diye bara = " + discountSohoBara);
