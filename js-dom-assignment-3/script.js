// ==========================================
// Student: IB AFRIDI (Ishaq Afridi)
// Batch: SMIT Web & App Development (Batch 6)
// Course: JavaScript DOM Assignment #3 - Attribute Manipulation
// ==========================================

// ------------------------------------------
// Task 1: Get an Attribute Value
// ------------------------------------------
var task1Image = document.getElementById("task1Image");
var imageSrc = task1Image.getAttribute("src");
console.log("Task 1 Image SRC Attribute Value:", imageSrc);

// ------------------------------------------
// Task 2: Change Image Source
// ------------------------------------------
var task2Image = document.getElementById("task2Image");
var changeImgBtn = document.getElementById("changeImgBtn");

changeImgBtn.onclick = function () {
  task2Image.setAttribute("src", "https://picsum.photos/id/237/300/150");
};

// ------------------------------------------
// Task 3: Set Attribute to Input Field
// ------------------------------------------
var task3Input = document.getElementById("task3Input");
task3Input.setAttribute("placeholder", "Enter your name");

// ------------------------------------------
// Task 4: Remove an Attribute
// ------------------------------------------
var task4Input = document.getElementById("task4Input");
var enableInputBtn = document.getElementById("enableInputBtn");

enableInputBtn.onclick = function () {
  task4Input.removeAttribute("disabled");
  task4Input.value = "Input is now active! Type here...";
};

// ------------------------------------------
// Task 5: Check if Attribute Exists
// ------------------------------------------
var task5Paragraph = document.getElementById("task5Paragraph");
var attributeStatus = document.getElementById("attributeStatus");

var hasClass = task5Paragraph.hasAttribute("class");
console.log("Task 5 - Does paragraph have 'class' attribute?:", hasClass);

attributeStatus.innerText = "Paragraph has 'class' attribute: " + hasClass;

// ------------------------------------------
// Task 6: Change Link Destination
// ------------------------------------------
var task6Link = document.getElementById("task6Link");
var changeLinkBtn = document.getElementById("changeLinkBtn");

changeLinkBtn.onclick = function () {
  task6Link.setAttribute("href", "https://github.com/afridi017");
  task6Link.innerText = "https://github.com/afridi017";
};
