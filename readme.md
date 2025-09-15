<!-- Let's make a small project to understand use of hooks -->
=> Project is about increment & decrement number counter
=> Will make a Counter fn component while we will create
our H1 tag, 2 buttons.
1. Increment button
2. Decrement button

=> Now we can direct apply event add event listener on these button by writting in below format:-

<button onClick={Increment}>
=> Here we are mentioning event "onClick" and it will takes a callback fn
which we are as just mentioning that callback fn name and creating those both Increment & Decrement fn above
=> We have to write both fn in this Counter fn component as those 
fn values will be use in this fn component.

=> Let's create both fn and before it let declare a count variable
which will store counts.

function Counter() {
  let count = 0;

  // Increment
  function Increment() {
     count = count+1;
     console.log(`Count increase by:${count}`);
  }

  // Decrement
  function Decrement() {
     count = count-1;
    console.log(`Count decreases by:${count}`);
  }

  return(
  <div className="container">
    <h1>Count is:{count}</h1>
    <button onClick={Increment}>Increment</button>
    <button onClick={Decrement}>Decrement</button>
  </div>
  )
}

// Render
const Reactroot = createRoot(document.getElementById("root"));
Reactroot.render(<Counter />);

<!-- Above code explanation & issues -->
=> Now if we click on those button that nothing will chnage on UI but if if check those increment and decrent values on console then they will shows there, hence all things are running smoothly expect that changes reflects on UI.
=> As, we know that we have to pass those changes value to that h1 element which we already done alot of time in js, means to refelct on that line :- Count is {count} on UI
=> So, will get access of that h1 elemnt and then put value of that count inside it as "innerText" or "InnerHTML" or "InnerContent". Like below code:-

function Increment() {
     count = count+1;
    => document.querySelector('h1').innerText = `Count is ${count}`;
  }

 function Decrement() {
     count = count-1;
    =>  document.querySelector('h1').innerText = `Count is ${count}`;
  }

=> Now if i write {count} in button as well, & want that increment & decremnt will change here too, like:-

    <button onClick={Increment}>Increment {count}</button>
    <button onClick={Decrement}>Decrement {count}</button>

=> Then, we have to do same above task, to get access of these buttons and make changes in there innerText,.
=> But, This is not the good habbit and approch in react & as we learned in previous lec that react tells us that hume kudh se nhi krna h "DOM Manipulation", hume bas user interface smbhaalna h. Yhe DOM Manipulation wala kaam jo hum kr rhe h apne elements ki andar ki value change krne wala kaam jese upar kiya yhe react apne aap kr lega.

<!-- Why react tells us not o do DOM manipulation
by yourself -->
=> Bcoz, React knows that hum bhasad macha denge code mein bcoz hume nhi aata aache taarike se optimized way se DOM ko manipulate krna.
=> Aur, jab hum kudh se krte h toh hum baar baar DOM ko manipulate krte h jo ki shi nhi h.
=> So, "React" kese krega isko handle ? => With help of "Hooks"

<!-- Problem statement => Variable changes value not reflected
on UI -->
=> Solution:- "React" will solve this problem by using "Hook".
=> Means ek essa function dega react jo automatically yhe change value
reflect kr dega UI pr, hume bas yhe fn ko use krna h.

<!-- HOOKS -->
=> "Hooks" ek "Function" h bas aur kuch nhi h.
=> We have many types of Hooks, but main famous hook which we 
will use many time is "Use State Hook".
=> So, in this lec we will use and discuss about this hook.

<!-- "Use State" Hook -->
=> "State" means, when our any data change that means "State" changed.
=> Like in our example here:- Count value change ho rhi h value, means apne variable ki state change ho gyi.
=> Means, In simple words: Koi bhi value change ho rhi h mtlb
uski state change ho rhi h.

<!-- Step to use "Use State Hook" -->
=> It's just a fn which is present inside "React" in react folder in our node modules.
1. import React, {useState} from 'react'; => Ab iss "useState" waaalo ko  culry braces mein kyu likha h, yhe apn ne pichle lec me padha tha ki jo direct export hote h without using "default" keyword unko issi way mein "import" kiya jata h.
2. let count = useState(0); => useState kheta h ki isski value mein initlize krunga aap mat kro, means jo variable ki value apni change hogi baar baar usko "useState(value)" iss way mein likhenge/

=> Yhe "useState" return krke deta h ek "Array" aur 2 value laale deta h,
=> 1. That value jo useState(0) se aarhi h, jese yha h "count"
=> 2. And "Ek function", kuch bhi naam de skte h iss fn ko

So, will write Like this:-

3. let [count,setCount] = useState(0);
   => means yhe 0 jaayega iss count mein, jisko initlized kiya h useState ne.

   => Yhe fn kyu laake diya => Isne kha ki Jab bhi iss "count" waale ki
   value change ho tb iss fn "setCount" waale ko call kr dena, means
   will call that fn after that count increment line & usme wo count waali value pass kr dena, like below code:-

4. According to above line:-

  count=count+1;
  setCount(count)

  => Call isliye krna h kyunki hume apne UI mein show krna h wo change.
  => Hence, wo UI mein render kraanw wala kaam yhe apna "setCount" fn krega.
  => So, will write this call line with both increent and decrement fn, and now no need of this manual DOM manipulation line that we generally uses in js =>  document.querySelector('h1').innerText = `Count is ${count};
  => Ab aapne jha jha uss "count" variable ko use kiya h wha sab jgh changes honge, useState check krega jha jha likha h wo variable wha sab jh changes kr dega, So no need to write that too much code jo hum phele likh rhe the.

  => Bas, yhi h "useState Hook" ka khel aur iski shaandar power.

<!-- Internal Working of "useState Hook" in this example -->
=> When we write this line => setCount(count) below internal working will happens:-
=> Here, it will call that "Counter" fn again which we are using while rendering.
=> And when it call again, then it's updated value will be given to that =>
  
  => useState(count_value);

  Example:- 
  => Initial let 0 h count value:- let[count,setCount] = useState(0);
  => Then we call our setCount when count value changes:-   
  function Increment(){
            count=count+1;
            setCount(count); 
    }
  => Here, this setCount again call that "Counter" fn component & this time 1 will
  be pass as => let[count,setcount] = useState(1);
  => Similarly, this process will continiue again and again whenever we click
     on buttons as those button using callback fn (Increment & Decrement).
  => Hence, this is the internal wokring behind the scence of this "useState" hook.

  => Can write direct =>  
  function Increment(){
            <!--count=count+1;--> comment kr diya yhe line
            setCount(count+1); // Yhe direct likh skte h, bhuat jane he bhi follow krte h.
    }

   => Let's use this "useState" hook concept in our myntra project, will add a button to filter out the cards on price basis. 




