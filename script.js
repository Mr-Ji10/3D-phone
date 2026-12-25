	// variables
	const htm = document.documentElement 
	, element = document.getElementById("all") 
	, powerBtn = document.getElementById("powerBtn") 
	, mainPage = document.querySelector(".mainPage")
	, lockPage = document.querySelector(".lockPage")
	, lightPowerApp = document.querySelector(".mainPage .apps > .app > .lightPower")
	, lightPower = document.querySelector("#lightPower")
	, backToHome = document.querySelector(".backToHome")
	, videoApp = document.querySelector(".videoApp")
	, videoPlayer = document.querySelector(".videoPlayer")

	let conditionVideo = "pause"

	// UI/UX functions
	function guideline(){
		alert("key1/2/3/4/5/6:Change View || space:Close the Lock Page/Pause & Play Video || ControlLeft:Turn on/off The Phone|| key9:Open Video || key0 : Turn on/off LightPower")
	}
	backToHome.addEventListener("click" , ()=>{
		videoPlayer.classList.remove("active")
		videoPlayer.firstElementChild.pause()
		videoPlayer.firstElementChild.currentTime = 0;
	})
	videoApp.addEventListener("click" , ()=>{
		videoPlayer.classList.add("active")
	})
	lightPowerApp.addEventListener("click" , ()=>{
		lightPowerApp.classList.toggle("active")
		lightPower.classList.toggle("active")
	})
	lockPage.addEventListener("click" , ()=>{
		lockPage.classList.add("active")
	})
	mainPage.addEventListener("dblclick" , ()=>{
		mainPage.classList.add("active")
	})
	powerBtn.addEventListener("click" , ()=>{
		videoPlayer.firstElementChild.pause()
		mainPage.classList.toggle("active")
		if(mainPage.classList.contains("active") == false){
			lockPage.classList.remove("active")
		}
	})
	powerBtn.addEventListener("mouseover" , ()=>{
		powerBtn.addEventListener("mousedown" , ()=>{
			powerBtn.classList.add("active")
		})
		powerBtn.addEventListener("mouseup" , ()=>{
			powerBtn.classList.remove("active")
		})
	})
	powerBtn.addEventListener("mouseleave" , ()=>{
		powerBtn.classList.remove("active")
	})

	// phone move
	let startX , startY , newX , newY , currentX = 0 , currentY = 0
	window.addEventListener("mousedown" , (e)=>{
		startX = e.clientX
		startY = e.clientY
		newY = e.clientY
		newX = e.clientX
		htm.style.cursor="move"
		window.addEventListener("mousemove" , move)
	})

	function move(f){
		newX = f.clientX
		newY = f.clientY
		element.style.transform = `rotateY(${newX - startX + currentX}deg) rotateX(${-newY - -startY + currentY}deg) rotateZ(0deg)`
	}

	window.addEventListener("mouseup" , (f)=>{
		htm.style.cursor="auto"
		currentX = newX - startX + currentX
		currentY = -newY - -startY + currentY
		window.removeEventListener("mousemove" , move)
	})

	// keys event
	document.addEventListener('keyup' , (e)=>{
		if(e.code == "ControlLeft"){
			powerBtn.classList.remove("active")
		};
	})
	document.addEventListener('keydown', (e)=>{
		if(lockPage.classList.contains("active")){
			if(e.code == "Digit0"){
			lightPower.classList.toggle("active")
			lightPowerApp.classList.toggle("active")
			}
			if(e.code == "Digit9"){
				videoPlayer.classList.toggle("active")
				videoPlayer.firstElementChild.pause()
				videoPlayer.firstElementChild.currentTime = 0;
			}
		}
		if(e.code == "Space" && mainPage.classList.contains("active")){
			lockPage.classList.add("active")
		};
		if(e.code == "Space" && videoPlayer.classList.contains("active")){
			if(conditionVideo == "pause"){
				videoPlayer.firstElementChild.play()
				conditionVideo = "play"
			}else if(conditionVideo == "play"){
				videoPlayer.firstElementChild.pause()
				conditionVideo = "pause"
			}
		};
		if(e.code == "ControlLeft"){
			videoPlayer.firstElementChild.pause()
			mainPage.classList.toggle("active")
			powerBtn.classList.add("active")
			if(mainPage.classList.contains("active") == false){
				lockPage.classList.remove("active")
			}
		};
		if(e.code == "Digit1"){
			element.style.transform = `rotateY(${0}deg) rotateX(${0}deg)`
			currentX = 0
			currentY = 0
		}else if(e.code == "Digit2"){
			element.style.transform = `rotateY(${-90}deg) rotateX(${0}deg)`
			currentX = -90
			currentY = 0
		}else if(e.code == "Digit3"){
			element.style.transform = `rotateY(${-180}deg) rotateX(${0}deg)`
			currentX = -180
			currentY = 0
		}else if(e.code == "Digit4"){
			element.style.transform = `rotateY(${90}deg) rotateX(${0}deg)`
			currentX = 90
			currentY = 0
		}else if(e.code == "Digit5"){
			element.style.transform = `rotateY(${0}deg) rotateX(${-90}deg)`
			currentX = 0
			currentY = -90
		}else if(e.code == "Digit6"){
			element.style.transform = `rotateY(${0}deg) rotateX(${90}deg)`
			currentX = 0
			currentY = 90
		}
	})

	// Clock
	const daysOfWeek = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"] , monthNames = [
	"January", "February", "March", "April", "May", "June",
	"July", "August", "September", "October", "November", "December"
	];
	function clock(){
		let date = new Date()
		hour.innerText = date.getHours() < 10 ? "0" + date.getHours() : date.getHours();
		minute.innerText = date.getMinutes() < 10 ? "0" + date.getMinutes() : date.getMinutes();
		second.innerText = date.getSeconds() < 10 ? "0" + date.getSeconds() : date.getSeconds();
		monthName.innerText = monthNames[date.getMonth()]
		monthNumber.innerText = date.getDate()
		weekDay.innerText = daysOfWeek[date.getDay()]
	}
	clock()
	setInterval(clock , 1000)