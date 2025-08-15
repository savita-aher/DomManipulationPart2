/* Menu data structure
var menuLinks = [
  { text: 'about', href: '/about' },
  { text: 'catalog', href: '/catalog' },
  { text: 'orders', href: '/orders' },
  { text: 'account', href: '/account' },
];
*/
var menuLinks = [
  {text: 'about', href: '/about'},
  {text: 'catalog', href: '#', subLinks: [
    {text: 'all', href: '/catalog/all'},
    {text: 'top selling', href: '/catalog/top'},
    {text: 'search', href: '/catalog/search'},
  ]},
  {text: 'orders', href: '#' , subLinks: [
    {text: 'new', href: '/orders/new'},
    {text: 'pending', href: '/orders/pending'},
    {text: 'history', href: '/orders/history'},
  ]},
  {text: 'account', href: '#', subLinks: [
    {text: 'profile', href: '/account/profile'},
    {text: 'sign out', href: '/account/signout'},
  ]},
];

//Part 1 --------------------------------------------------------------------------------
// : Select and cache the <main> element in a variable named mainEl.
let mainEl = document.querySelector("main");

/*2 : Set the background color of mainEl to the value stored in the --main-bg CSS custom property.
Hint: Assign a string that uses the CSS var() function like this: 'var(--main-bg)'.*/
mainEl.style.backgroundColor='var(--main-bg)';

//3 :Set the content of mainEl to <h1>DOM Manipulation</h1>. 
// There are a variety of ways to do this; 
// pick whichever one that you think works best in this situation.
mainEl.innerHTML= "<h1>DOM Manipulation</h1>";

//4 : Add a class of flex-ctr to mainEl.
//Hint: Use the Element.classList API.
mainEl.classList.add("flex-ctr");



//Part 2 -----------------------------------------------------------------------------------
//  :Next, create a blank menu bar that we can use to later add some interactivity to the page:
// 1: Select and cache the <nav id="top-menu"> element in a variable named topMenuEl.
let topMenuEl=document.getElementById("top-menu");

//2:Set the height of the topMenuEl element to be 100%.
topMenuEl.style.height='100%';

//3:Set the background color of topMenuEl to the value stored in the --top-menu-bg CSS custom property.
topMenuEl.style.backgroundColor="var(--top-menu-bg)";

//4:Add a class of flex-around to topMenuEl.
console.log(mainEl); 
mainEl.classList.add("flex-around");

/// Part 3 -------------------------------------------------|
// Iterate over the entire menuLinks array and for each "link" object:
for(let link of menuLinks){
    //  // Create an <a> element.
    let menuButton = document.createElement('a');

    //  // On the new element, add an href attribute with its value set to the href property of the "link" object.
    menuButton.setAttribute("href", link.href);
    
    //  // Set the new element's content to the value of the text property of the "link" object.
    menuButton.textContent = link.text;
    // console.log(menuButton);

    //  // Append the new element to the topMenuEl element.
    topMenuEl.appendChild(menuButton);
    
}

//DOM Manilpulation Part 3
//Part 3: Creating the Submenu
//1 . Select and cache the <nav id="sub-menu"> element in a 
// variable named subMenuEl.

let subMenuEL= document.getElementById("sub-menu");

//Set the height subMenuEl element to be "100%".
subMenuEL.style.height='100%';

//Set the background color of subMenuEl to the value 
//stored in the --sub-menu-bg CSS custom property.
subMenuEL.style.backgroundColor="var(--sub-menu-bg)";

//Add the class of flex-around to the subMenuEl element.
//console.log(mainEl); 
subMenuEL.classList.add("flex-around");


//subMenuEl.style.position = 'absolute';
//subMenuEl.style.top = '0';


//Part 4: Adding Menu Interaction
//Select and cache the all of the <a> elements inside of topMenuEl in a variable named topMenuLinks.
// Select and cache all <a> elements inside topMenuEl

// Part 4: Add click event listener to topMenuEl
topMenuEl.addEventListener('click', function (event) {
  event.preventDefault();

  if (event.target.tagName !== 'A') return;

  const clickedText = event.target.textContent.toLowerCase();
  const clickedLink = menuLinks.find(link => link.text === clickedText);

  // Remove active class from all top menu links
  const topMenuLinks = topMenuEl.querySelectorAll('a');
  topMenuLinks.forEach(link => {
    link.classList.remove('active');
    link.style.backgroundColor = '';
    link.style.fontWeight = '';
    link.style.color = '#fff';
  });

  // Add active class to clicked link
  event.target.classList.add('active');
  event.target.style.backgroundColor = 'var(--sub-menu-bg)';
  event.target.style.color = 'var(--main-bg)';
  
  // Clear submenu
  subMenuEL.innerHTML = '';

  if (clickedLink && clickedLink.subLinks) {
    subMenuEL.style.top = '3rem';
    for (let subLink of clickedLink.subLinks) {
      const subMenuItem = document.createElement('a');
      subMenuItem.setAttribute('href', subLink.href);
      subMenuItem.textContent = subLink.text;
      subMenuEL.appendChild(subMenuItem);
    }
  } else {
    // Special case for ABOUT
    subMenuEL.style.top = '0';
    mainEl.innerHTML = `<h1>${clickedText.charAt(0).toUpperCase() + clickedText.slice(1)}</h1>`;
  }
});

subMenuEL.addEventListener('click', function (event) {
  event.preventDefault(); // Step 1: Prevent default link behavior

  if (event.target.tagName !== 'A') return; // Step 2: Exit if not an <a> element

  console.log(event.target.textContent.toLowerCase()); // Step 3: Log clicked link text

  subMenuEL.style.top = '0'; // Step 4: Hide submenu

  // Step 5: Remove 'active' class from all top menu links
  const topMenuLinks = topMenuEl.querySelectorAll('a');
  topMenuLinks.forEach(link => link.classList.remove('active'));

  // Step 6: Update mainEl content with clicked submenu item
  const clickedText = event.target.textContent;
  mainEl.innerHTML = `<h1>${clickedText.charAt(0).toUpperCase() + clickedText.slice(1)}</h1>`;
});
