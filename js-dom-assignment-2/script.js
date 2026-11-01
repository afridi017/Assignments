// ==========================================
// Student: IB AFRIDI (Ishaq Afridi)
// Batch: SMIT Web & App Development (Batch 6)
// Course: JavaScript DOM Assignment #2 - Element Selectors
// ==========================================

// ------------------------------------------
// Task 1: Select Element by ID
// ------------------------------------------
var task1Element = document.getElementById("headingTask1");
console.log("Task 1 Selected Element:", task1Element);
task1Element.innerText = "DOM Element Selected by ID";

// ------------------------------------------
// Task 2: Select Elements by Tag Name
// ------------------------------------------
var taskContainer = document.getElementById("tagTaskContainer");
var paragraphs = taskContainer.getElementsByTagName("p");
console.log("Task 2 Selected Paragraphs:", paragraphs);

if (paragraphs.length > 0) {
  paragraphs[0].innerText = "First paragraph updated";
}

// ------------------------------------------
// Task 3: Select Elements by Class Name
// ------------------------------------------
var buttons = document.getElementsByClassName("action-btn");
console.log("Task 3 Selected Buttons:", buttons);

if (buttons.length > 1) {
  buttons[1].innerText = "Click Me";
}

// ------------------------------------------
// Task 4: Use querySelector
// ------------------------------------------
var queryHeading = document.querySelector(".query-heading");
console.log("Task 4 Selected Heading via querySelector:", queryHeading);
queryHeading.style.color = "blue";

// ------------------------------------------
// Task 5: Use querySelectorAll
// ------------------------------------------
var listItems = document.querySelectorAll("#skillsList li");
console.log("Task 5 Selected List Items via querySelectorAll:", listItems);

for (var i = 0; i < listItems.length; i++) {
  listItems[i].style.color = "green";
}

// ------------------------------------------
// Task 6: Change Style Using Selected Element
// ------------------------------------------
var styledParagraph = document.querySelector(".custom-styled-paragraph");
console.log("Task 6 Selected Styled Paragraph:", styledParagraph);

styledParagraph.style.fontSize = "18px";
styledParagraph.style.color = "#ffffff";
styledParagraph.style.backgroundColor = "#1e293b";
