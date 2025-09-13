//selecting popup-overlay, popupbox, button
var popupoverlay=document.querySelector(".popup-overlay")
var popupbox=document.querySelector(".popup-box")
var addbutton=document.getElementById("popup-btn")

addbutton.addEventListener("click",function(){
    popupoverlay.style.display="block"
    popupbox.style.display="block"
})

//selecting cancel button
//stopping the automatic cancel
var cancelbutton=document.getElementById("cancel-course")
cancelbutton.addEventListener("click",function(event){
    event.preventDefault()
    popupoverlay.style.display="none"
    popupbox.style.display="none"
})

//selecting container,course-name-input,course-desc-input,enroll-course
var container=document.querySelector(".container")
var enrollcourse=document.getElementById("enroll-course")
var coursename=document.getElementById("course-name-input")
var coursedesc=document.getElementById("course-desc-input")

//adding content to the div
enrollcourse.addEventListener("click",function(event){
    event.preventDefault()
    var div=document.createElement("div") //creating div
    div.setAttribute("class","course-container") //setting class attribute
    //with innerHTML we can add that div
    div.innerHTML=` <h2>${coursename.value}</h2>
            <p>${coursedesc.value}</p>
            <button onclick="success()">Enroll for free</button>
            <button onclick="deletecourse(event)">Cancel</button>`
    container.append(div)
    // clear text fields after adding
    document.querySelector("#course-name-input").value = "";
    document.querySelector("#course-desc-input").value = "";
    //after adding both overlay and popup should disappear
    popupoverlay.style.display="none"
    popupbox.style.display="none"

})

function addCourse() {
        alert("Course Added Successfully!"); 
    }
//for deleting the course
function deletecourse(event){
    event.target.parentElement.remove()
}

//selecting enroll free
//when user clicks enroll for free it will show as successfully enrolled
var enrolledcourses=document.querySelector(".enrolled-courses")
var enrollfree=document.getElementById("enrollfree")
enrollfree.addEventListener("click",function(){
    popupoverlay.style.display="block"
    enrolledcourses.style.display="block"  
})
function success(){
    popupoverlay.style.display="block"
    enrolledcourses.style.display="block"  
}