const loadLessons = () => {
    fetch('https://openapi.programming-hero.com/api/levels/all')
        .then(res => res.json())
        .then(res => displayLesson(res.data));
};
loadLessons();

const displayLesson=(lessons)=>{
    // gettinng the container and making it empty
   const levelContainer= document.getElementById('level-container');
   levelContainer.innerHTML="";
   
   //loop through all desired elements 
   for( let lesson of lessons)
   {
    //create the html element 
    const btnDiv=document.createElement("div");
    btnDiv.innerHTML=`
    <button id="lesson-btn-${lesson.level_no}" class="btn btn-outline btn-primary lesson-btn" onclick="loadLevelWords(${lesson.level_no})"> <i class="fa-solid fa-book-open"></i>Learn - ${lesson.level_no}</button>
    
    `
    //append the child 
    levelContainer.append(btnDiv);

   }

};
// displayLesson();
///////////////////////////////////eikhane bujte hobe , load level words func agey lesson.level_no nicchilo, eikhane amra seita id hisebe disi
// const loadLevelWords=(id)=>{
//     const url = `https://openapi.programming-hero.com/api/level/${id}`;
//     console.log(url);
//     fetch(url)
//     .then(res=>res.json())
//     .then((json)=>
//         {
//             const clickedBtn=document.getElementById(`lesson-btn-${id}`);
//             clickedBtn.classList.add("active");
//             displayLevelWords(json.data);
//         });
//     }

const removeActive=()=>{
    const lessonButton=document.querySelectorAll(".lesson-btn");
    // console.log(lessonButton);
    lessonButton.forEach((btn)=>{
        btn.classList.remove("active");

    });
    

};




const loadLevelWords = (id) => {
    const url = `https://openapi.programming-hero.com/api/level/${id}`;
    manageSpinner(true);
    console.log(url);
    fetch(url)
        .then(res => res.json())
        .then((json) => {
            removeActive();  //removes all active class before adding one 
            const clickedBtn = document.getElementById(`lesson-btn-${id}`);
            clickedBtn.classList.add("active");
            displayLevelWords(json.data);
        });
};




const displayLevelWords=(words)=>{

    //get the container and empty it 
    const wordContainer=document.getElementById('word-container');
    wordContainer.innerHTML='';

    if(words.length==0){
        wordContainer.innerHTML=`
        <div class="text-center bg-sky-100  rounded col-span-3">
        <img src="assets/alert-error.png" alt="" class="mx-auto">
    <p class="text-xl font-medium text-gray-400">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
    <h2 class="text-4xl font-bold">নেক্সট Lesson এ যান</h2>
 </div>
        
        `
        manageSpinner(false);
        return;
    }

    // loop through the elements and create the div html element 
    words.forEach((word)=>{
        console.log(word);




        const wordCard=document.createElement('div');
    wordCard.innerHTML=`

   <div class="bg-white rounded-xl shadow-sm text-center py-10 px-5 space-y-4">
       <h2 class="font-bold text-2xl ">${word.word ? word.word : "No word found"}</h2>
       <p class="font-semibold">meaning/pronounciation</p>
     <div class="font-medium text-2xl font-bangla">"${word.meaning ? word.meaning : " no meaning found"} / ${word.pronunciation}"</div>
     <div class="flex justify-between items-center">
         <button onclick="loadWordDetails(${word.id})" class="btn bg-[#1A91FF10] hover:bg-[#1A91FF60]"><i class=" fa-solid fa-circle-info "></i></button>
         <button onclick="pronounceWord('${word.word}')" class="btn bg-[#1A91FF10] hover:bg-[#1A91FF60]"> <i class="  fa-solid fa-volume-high"></i></button>
        
     </div>

    </div>

    `
    wordContainer.append(wordCard);

    });
    manageSpinner(false);
    
};

const loadWordDetails = async (id) => {
    const url = `https://openapi.programming-hero.com/api/word/${id}`;
    const res = await fetch(url);
    const details = await res.json();
    displayWordDetails(details.data);
};

const displayWordDetails=(word)=>{

    console.log(word);
    const detailBox=document.getElementById('details-container');


    detailBox.innerHTML= `
    
     <div>
            <h2 class="text-2xl font-bold ">${word.word} (    <i class="fa-solid fa-microphone-lines"></i> ${word.pronunciation})</h2>
        </div>
        <div>
            <h2>meaning</h2>
            <p>${word.meaning}</p>
        </div>
        <div>
            <h2 class="font-bold ">Example</h2>
            <p>${word.sentence}</p>
        </div>
        <div>
            <h2 class="font-bold ">সমার্থক শব্দ গুলো</h2>
            <span class="btn">${word.synonyms[0]}</span>
            <span class="btn">${word.synonyms[1]}</span>
            <span class="btn">${word.synonyms[2]}</span>
        </div>  
    
    `
    
    
            
     document.getElementById("word_modal").showModal();
};

const manageSpinner = (isLoading) => {
    const spinner = document.getElementById("spinner");
    if (isLoading) {
        spinner.classList.remove("hidden");
        document.getElementById("word-container").classList.add("hidden");
    } else {
        spinner.classList.add("hidden");
        document.getElementById("word-container").classList.remove("hidden");
    }
};

//search functionality
document.getElementById('btn-search').addEventListener('click',function(){
    const searchField=document.getElementById('input-search');
    const searchText=searchField.value;
    console.log(searchText);

    fetch("https://openapi.programming-hero.com/api/words/all")
        .then(res => res.json())
        .then((json) => {
            const allWords = json.data;
            console.log(allWords);
            //filtering the words
            const matchedWords = allWords.filter(word => word.word.toLowerCase().includes(searchText.toLowerCase()));
            console.log(matchedWords);
            displayLevelWords(matchedWords);
        });
});

//speech functionality
function pronounceWord(word) {
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = "en-EN"; // English
  window.speechSynthesis.speak(utterance);
}
